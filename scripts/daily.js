'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const start = '<!-- daily:auto:start -->';
const end = '<!-- daily:auto:end -->';
const prefixes = { ai: 'ai', semi: 's', fin: 'f', opt: 'o' };
const reportPlaceholders = [
  '待实际抽查后填写。',
  '待核实后填写；无异常时明确写“无”。',
  '待数据与浏览器检查完成后填写；本脚本不核实新闻真实性、不执行浏览器验收。'
];
const text = value => typeof value === 'string' && value.trim().length > 0;
const date = value => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
function need(condition, message) { if (!condition) throw new Error(message); }
function read(file) {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context, { filename: file, timeout: 1000 });
  return context.window;
}
function link(source) {
  need(source && text(source.name), '来源缺少 name');
  const url = new URL(source.url);
  need(['https:', 'http:'].includes(url.protocol), '来源 URL 必须使用 HTTP(S)');
}
function validate(b) {
  need(b && date(b.date), '日报日期无效');
  need(b.dateLabel === b.date.replaceAll('-', '.'), 'dateLabel 与日期不一致');
  need(/^([01]\d|2[0-3]):[0-5]\d$/.test(b.cutoff), 'cutoff 无效');
  need(text(b.tzLabel) && text(b.disclaimer), '缺少时区或免责声明');
  need(Array.isArray(b.dates) && b.dates[0] === b.date, '数据内 dates 首项不一致');
  need(Array.isArray(b.sectors) && b.sectors.length === 4 &&
    Object.keys(prefixes).every(id => b.sectors.filter(s => s.id === id).length === 1), '板块必须为 ai/semi/fin/opt');
  for (const s of b.sectors) for (const key of ['num', 'en', 'name', 'core']) need(text(s[key]), s.id + ': ' + key);
  need(Array.isArray(b.news), 'news 必须为数组');
  const ids = new Set(), counts = { ai: 0, semi: 0, fin: 0, opt: 0 };
  for (const n of b.news) {
    need(Object.hasOwn(prefixes, n.sector), n.id + ': sector');
    need(Number.isInteger(n.rank) && n.rank >= 1 && n.rank <= (n.sector === 'opt' ? 7 : 10) &&
      n.id === prefixes[n.sector] + n.rank, n.id + ': id/rank');
    need(!ids.has(n.id), '重复新闻 ID: ' + n.id); ids.add(n.id); counts[n.sector]++;
    for (const key of ['org', 'title', 'fact', 'why', 'reported', 'reportedISO', 'analysis']) need(text(n[key]), n.id + ': ' + key);
    need(date(n.reportedISO.slice(0, 10)) && (n.reportedISO.length === 10 ||
      /^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?\+08:00$/.test(n.reportedISO)), n.id + ': reportedISO');
    need(n.event === null || text(n.event), n.id + ': event 应为文字或 null');
    need(n.image === null, n.id + ': image 必须为 null');
    need(n.lead === undefined || typeof n.lead === 'boolean', n.id + ': lead');
    need(n.lead !== true || n.id === 'ai1', n.id + ': 仅 ai1 可为头条');
    link(n.source);
    for (const key of ['moreSources', 'opinions', 'tags']) need(Array.isArray(n[key]), n.id + ': ' + key);
    n.moreSources.forEach(link);
    need(n.tags.every(text), n.id + ': tags');
    for (const o of n.opinions) {
      for (const key of ['who', 'when', 'quote', 'url']) need(text(o[key]), n.id + ': opinion.' + key);
      link({ name: o.who, url: o.url });
    }
  }
  need(Object.values(counts).every(n => n <= 10), '单板块超过 10 条');
  need(Array.isArray(b.signals) && b.signals.length <= 3, 'signals 最多 3 条');
  need(Array.isArray(b.trends) && b.trends.length >= 3 && b.trends.length <= 5, 'trends 应为 3–5 条');
  for (const [items, keys] of [[b.signals, ['title', 'text']], [b.trends, ['title', 'basis', 'counter', 'watch']]]) {
    for (const item of items) {
      for (const key of keys) need(text(item[key]), '信号/趋势缺少 ' + key);
      need(Array.isArray(item.refs) && item.refs.length > 0 && item.refs.every(id => ids.has(id)), '信号/趋势引用无效');
    }
  }
  return counts;
}
function sources(b, counts) {
  const lines = [start, `- 报告日：${b.date}；截至 ${b.tzLabel} ${b.cutoff}`, `- 新闻总数：${b.news.length}；板块条数：${JSON.stringify(counts)}`, '', '## 来源清单', ''];
  for (const s of b.sectors) {
    lines.push('### ' + s.name, '');
    for (const n of b.news.filter(n => n.sector === s.id).sort((a, b) => a.rank - b.rank)) {
      lines.push(`- ${n.id} · ${n.title}｜${n.org}｜${n.reported}｜${n.source.name}：${n.source.url}`);
      for (const source of n.moreSources) lines.push(`  - 补充：${source.name}：${source.url}`);
      for (const o of n.opinions) lines.push(`  - 观点出处：${o.who}｜${o.when}｜${o.url}`);
    }
    lines.push('');
  }
  return lines.concat(end).join('\n');
}
function ensureReportComplete(markdown) {
  for (const placeholder of reportPlaceholders)
    need(!markdown.includes(placeholder), 'README 仍有未完成占位：' + placeholder);
}
function run(dir, mode) {
  need(['prepare', 'check'].includes(mode), '用法：node scripts/daily.js prepare|check|self-test');
  const file = name => path.join(dir, name);
  const bytes = fs.readFileSync(file('data.js')), b = read(file('data.js')).BRIEFING;
  const counts = validate(b), old = read(file('dates.js')).DAILY_DATES;
  new vm.Script(fs.readFileSync(file('app.js'), 'utf8'), { filename: 'app.js' });
  need(Array.isArray(old) && old.every(date) && new Set(old).size === old.length &&
    old.every((d, i) => i === 0 || old[i - 1] > d), '日期清单无效、重复或未按新到旧排列');
  need(!old.length || b.date >= old[0], '禁止把历史日期发布为最新一期');
  const dates = [b.date, ...old.filter(d => d !== b.date)];
  need(JSON.stringify(b.dates) === JSON.stringify(dates), '数据内 dates 应包含新日期及全部既有日期');
  for (const d of old.filter(d => d !== b.date)) need(read(file(`daily/${d}.js`)).BRIEFING.date === d, '历史文件日期不一致: ' + d);
  const archive = file(`daily/${b.date}.js`), report = file(`daily/${b.date}.README.md`);
  if (fs.existsSync(archive)) need(bytes.equals(fs.readFileSync(archive)), '已有归档与根数据不同，请人工核对，拒绝覆盖');
  const block = sources(b, counts);
  if (mode === 'prepare') {
    let markdown = fs.existsSync(report) ? fs.readFileSync(report, 'utf8') :
      `# DailyNews · ${b.date}\n\n${block}\n\n## 原文抽查\n\n${reportPlaceholders[0]}\n\n## 未确认或受限链接\n\n${reportPlaceholders[1]}\n\n## 自检结果\n\n${reportPlaceholders[2]}\n`;
    if (fs.existsSync(report)) {
      need(markdown.split(start).length === 2 && markdown.split(end).length === 2 &&
        markdown.indexOf(start) < markdown.indexOf(end), '已有 README 没有唯一生成区块，拒绝覆盖人工记录');
      const from = markdown.indexOf(start), to = markdown.indexOf(end) + end.length;
      markdown = markdown.slice(0, from) + block + markdown.slice(to);
    }
    fs.mkdirSync(file('daily'), { recursive: true });
    if (!fs.existsSync(archive)) fs.writeFileSync(archive, bytes, { flag: 'wx' });
    fs.writeFileSync(file('dates.js'), '/* 按新到旧排列；新增日报时在此登记日期。 */\nwindow.DAILY_DATES = ' + JSON.stringify(dates) + ';\n');
    fs.writeFileSync(report, markdown);
  } else {
    need(old[0] === b.date, 'dates.js 首项与日报日期不一致');
    need(fs.existsSync(archive), '缺少当日归档');
    const markdown = fs.readFileSync(report, 'utf8');
    if (markdown.includes(start) || markdown.includes(end)) need(markdown.includes(block), 'README 生成区块与数据不一致');
    ensureReportComplete(markdown);
    // 历史人工 README 维持原样；来源核实与浏览器结果仍须执行 agent 人工确认。
  }
  console.log(`${mode} OK ${b.date} ${JSON.stringify(counts)}；来源核实和浏览器验收须另行完成`);
}
function completeReport(file) {
  let markdown = fs.readFileSync(file, 'utf8');
  for (const placeholder of reportPlaceholders)
    markdown = markdown.split(placeholder).join('已完成人工核对。');
  fs.writeFileSync(file, markdown);
}
function selfTest() {
  const b = JSON.parse(JSON.stringify(read(path.join(root, 'data.js')).BRIEFING));
  b.news[0].event = null; delete b.news[0].lead;
  validate(b);
  const invalid = [
    x => x.news.push(x.news[0]),
    x => { x.signals[0].refs = ['missing']; },
    x => { x.news[0].source.url = 'javascript:alert(1)'; },
    x => { x.news[0].reportedISO = '2026-02-30'; },
    x => { x.news[0].image = 'image.png'; }
  ];
  for (const change of invalid) {
    const copy = JSON.parse(JSON.stringify(b)); change(copy); assert.throws(() => validate(copy));
  }
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'dailynews-test-'));
  try {
    b.dates = [b.date];
    fs.writeFileSync(path.join(dir, 'data.js'), 'window.BRIEFING=' + JSON.stringify(b));
    fs.writeFileSync(path.join(dir, 'dates.js'), 'window.DAILY_DATES=[];');
    fs.copyFileSync(path.join(root, 'app.js'), path.join(dir, 'app.js'));
    run(dir, 'prepare');
    const report = path.join(dir, `daily/${b.date}.README.md`);
    assert.throws(() => run(dir, 'check'), /未完成占位/);
    fs.appendFileSync(report, '\n人工核实记录：必须保留。\n');
    completeReport(report);
    run(dir, 'prepare'); run(dir, 'check');
    assert.ok(fs.readFileSync(report, 'utf8').endsWith('人工核实记录：必须保留。\n'));
    assert.ok(fs.readFileSync(report, 'utf8').includes(b.news[0].source.url));
    for (const n of b.news) {
      for (const source of n.moreSources) assert.ok(fs.readFileSync(report, 'utf8').includes(source.url));
      for (const o of n.opinions) assert.ok(fs.readFileSync(report, 'utf8').includes(o.url));
    }
    fs.appendFileSync(path.join(dir, `daily/${b.date}.js`), '\n// difference');
    assert.throws(() => run(dir, 'prepare'), /拒绝覆盖/);
    assert.throws(() => run(dir, 'check'));
    fs.writeFileSync(path.join(dir, `daily/${b.date}.js`), fs.readFileSync(path.join(dir, 'data.js')));
    const next = JSON.parse(JSON.stringify(b));
    next.date = new Date(Date.parse(b.date) + 86400000).toISOString().slice(0, 10);
    next.dateLabel = next.date.replaceAll('-', '.'); next.dates = [next.date, b.date];
    fs.writeFileSync(path.join(dir, 'data.js'), 'window.BRIEFING=' + JSON.stringify(next));
    run(dir, 'prepare');
    completeReport(path.join(dir, `daily/${next.date}.README.md`));
    run(dir, 'check');
    assert.equal(JSON.stringify(read(path.join(dir, 'dates.js')).DAILY_DATES), JSON.stringify(next.dates));
    assert.ok(fs.readFileSync(report, 'utf8').endsWith('人工核实记录：必须保留。\n'));
    const legacy = path.join(dir, `daily/${next.date}.README.md`);
    fs.writeFileSync(legacy, '已有人工 README，不得覆盖。');
    assert.throws(() => run(dir, 'prepare'), /拒绝覆盖人工记录/);
    assert.equal(fs.readFileSync(legacy, 'utf8'), '已有人工 README，不得覆盖。');
  } finally {
    const temp = path.resolve(require('node:os').tmpdir());
    need(path.dirname(dir) === temp && path.basename(dir).startsWith('dailynews-test-'), '临时目录路径异常');
    fs.rmSync(dir, { recursive: true });
  }
  console.log('self-test OK：空事件、可选头条、重复 ID、引用、URL、日期、图片、生成、重跑、历史日期及覆盖保护');
}
try {
  if (process.argv[2] === 'self-test') selfTest();
  else run(root, process.argv[2] || 'check');
} catch (error) {
  console.error('FAIL: ' + error.message);
  process.exitCode = 1;
}
