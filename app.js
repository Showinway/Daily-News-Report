/* 渲染与交互：读取 data.js 的 window.BRIEFING，无外部依赖 */
(function () {
  "use strict";
  var B = window.BRIEFING;
  var dates = window.DAILY_DATES || [B.date];
  var state = { q: "", sort: "importance" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(id) { return document.getElementById(id); }
  function newsById(id) {
    for (var i = 0; i < B.news.length; i++) if (B.news[i].id === id) return B.news[i];
    return null;
  }
  function sectorById(id) {
    for (var i = 0; i < B.sectors.length; i++) if (B.sectors[i].id === id) return B.sectors[i];
    return null;
  }
  function refLabel(id) {
    var n = newsById(id);
    if (!n) return id;
    var s = sectorById(n.sector);
    return (s ? s.name : "") + " · " + (n.title.length > 16 ? n.title.slice(0, 16) + "…" : n.title);
  }
  function refsHtml(refs) {
    return '<div class="refs">' + refs.map(function (id) {
      return '<button class="refbtn" data-jump="' + esc(id) + '">' + esc(refLabel(id)) + "</button>";
    }).join("") + "</div>";
  }
  function linkHtml(s) {
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a>";
  }

  /* ---------- header ---------- */
  function renderHeader() {
  el("dateLabel").textContent = B.dateLabel;
  el("cutoffLine").textContent = "截至" + B.tzLabel + " " + B.cutoff + " · 共 " + B.news.length + " 条 · 事实与观点分栏标注";
  el("disclaimer").textContent = B.disclaimer;
  el("dateSelect").innerHTML = dates.map(function (d) {
    return '<option value="' + esc(d) + '"' + (d === B.date ? " selected" : "") + ">" + esc(d) + "</option>";
  }).join("");
  el("olderDate").disabled = dates.indexOf(B.date) >= dates.length - 1;
  el("newerDate").disabled = dates.indexOf(B.date) <= 0;
  el("sectorChips").innerHTML = B.sectors.map(function (s) {
    var count = B.news.filter(function (n) { return n.sector === s.id; }).length;
    return '<button class="chip" data-jump-sector="' + esc(s.id) + '"><span class="n">' + esc(s.num) + "</span>" +
      esc(s.name) + "（" + count + "）</button>";
  }).join("");
  }

  /* ---------- signals ---------- */
  function renderSignals() {
  el("signalGrid").innerHTML = B.signals.map(function (s, i) {
    return '<div class="signal"><h3>' + (i + 1) + ". " + esc(s.title) + "</h3><p>" + esc(s.text) + "</p>" + refsHtml(s.refs) + "</div>";
  }).join("");
  }

  /* ---------- detail panel ---------- */
  function detailHtml(n) {
    var h = "";
    h += '<div class="dmeta">报道时间：' + esc(n.reported) + "（" + esc(B.tzLabel) + "）";
    if (n.event) h += "<br>事件时间：" + esc(n.event);
    h += "</div>";
    h += '<div class="dblock"><span class="dlabel fact">已核实事实</span><p>' + esc(n.fact) + "</p></div>";
    h += '<div class="dblock"><span class="dlabel opinion">具名观点</span>';
    if (n.opinions && n.opinions.length) {
      h += n.opinions.map(function (o) {
        return '<div class="opinion-item"><span class="who">' + esc(o.who) + '</span><span class="when">' + esc(o.when) +
          '</span><p class="quote">“' + esc(o.quote) + '” ' + linkHtml({ name: "原始出处", url: o.url }) + "</p></div>";
      }).join("");
    } else {
      h += '<p class="noopinion">暂无可核实的相关观点</p>';
    }
    h += "</div>";
    h += '<div class="dblock"><span class="dlabel analysis">分析判断（编者）</span><p>' + esc(n.analysis) + "</p></div>";
    h += '<div class="dlinks"><span>原始链接：</span>' + linkHtml(n.source);
    (n.moreSources || []).forEach(function (s) { h += linkHtml(s); });
    h += "</div>";
    if (n.tags && n.tags.length) {
      h += '<div class="tags">' + n.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>";
    }
    return h;
  }

  /* ---------- news row / lead ---------- */
  var SECTOR_TAGS = { ai: ["科技", "AI"], semi: ["科技", "半导体"], fin: ["金融", "市场"], opt: ["科研", "光学"] };
  function tagsLine(n) {
    var tags = (SECTOR_TAGS[n.sector] || []).map(function (t) { return '<span class="rtag">' + esc(t) + "</span>"; });
    (n.tags || []).forEach(function (t) { tags.push('<span class="rtag cross">' + esc(t) + "</span>"); });
    return tags.join("");
  }
  function metaHtml(n) {
    return '<p class="rmeta">来源：<b class="org">' + esc(n.org || n.source.name) + "</b> · " + esc(n.reported) +
      ' · <a class="srclink" href="' + esc(n.source.url) + '" target="_blank" rel="noopener">原文链接 ↗</a></p>';
  }
  function rowHtml(n) {
    return '<article class="news" id="news-' + esc(n.id) + '" data-sector="' + esc(n.sector) + '">' +
      '<div class="rowhead" role="button" tabindex="0" aria-expanded="false">' +
      '<span class="rank">' + esc(n.rank) + "</span>" +
      '<div class="rowmain"><div class="rtitleline"><h3 class="rtitle">' + esc(n.title) + "</h3>" + tagsLine(n) + "</div>" +
      '<p class="rfact">' + esc(n.fact) + "</p>" + metaHtml(n) + "</div>" +
      '<button class="expandbtn">展开 ▼</button></div>' +
      '<div class="detail">' + detailHtml(n) + "</div></article>";
  }
  function leadHtml(n) {
    return '<article class="news lead" id="news-' + esc(n.id) + '" data-sector="' + esc(n.sector) + '">' +
      '<div class="ltext"><span class="badge-lead">今日头条</span>' +
      '<div class="rtitleline"><h3>' + esc(n.title) + "</h3>" + tagsLine(n) + "</div>" +
      '<p class="fact">' + esc(n.fact) + "</p>" +
      '<p class="why">为什么重要：' + esc(n.why) + "</p>" +
      metaHtml(n) +
      '<button class="sortbtn leadtoggle" style="margin-top:10px" aria-expanded="false">展开事实 / 观点 / 分析</button></div>' +
      '<div class="detail" style="grid-column:1/-1;padding-left:18px">' + detailHtml(n) + "</div></article>";
  }

  /* ---------- sectors ---------- */
  function matchQ(n) {
    if (!state.q) return true;
    var hay = (n.title + " " + n.fact + " " + n.why + " " + n.source.name + " " + (n.tags || []).join(" ")).toLowerCase();
    return hay.indexOf(state.q.toLowerCase()) !== -1;
  }
  function sortNews(list) {
    var arr = list.slice();
    if (state.sort === "time") {
      arr.sort(function (a, b) { return new Date(b.reportedISO) - new Date(a.reportedISO); });
    } else {
      arr.sort(function (a, b) { return a.rank - b.rank; });
    }
    return arr;
  }
  function renderSectors() {
    var total = 0;
    var html = B.sectors.map(function (s) {
      var list = sortNews(B.news.filter(function (n) { return n.sector === s.id && matchQ(n); }));
      total += list.length;
      var rows;
      if (s.id === "ai" && state.sort === "importance" && !state.q) {
        var lead = list.filter(function (n) { return n.lead; });
        var rest = list.filter(function (n) { return !n.lead; });
        rows = lead.map(leadHtml).join("") + '<div class="newslist">' + rest.map(rowHtml).join("") + "</div>";
      } else {
        rows = '<div class="newslist">' + list.map(rowHtml).join("") + "</div>";
      }
      return '<section class="sector" id="sector-' + esc(s.id) + '">' +
        '<div class="sector-head"><span class="num">' + esc(s.num) + "</span><h2>" + esc(s.name) +
        '</h2><span class="en">' + esc(s.en) + '</span><span class="count">' + list.length + " 条</span></div>" +
        '<div class="core"><b>今日核心变化：</b>' + esc(s.core) + "</div>" +
        (list.length ? rows : '<div class="empty" style="display:block">本板块无匹配新闻</div>') +
        "</section>";
    }).join("");
    el("sectors").innerHTML = html;
    var note = el("searchNote");
    if (state.q) {
      note.style.display = "block";
      note.textContent = "搜索“" + state.q + "”：匹配 " + total + " 条新闻。";
    } else {
      note.style.display = "none";
    }
    bindRows();
  }

  /* ---------- trends ---------- */
  function renderTrends() {
  el("trendGrid").innerHTML = B.trends.map(function (t) {
    return '<div class="trend"><h3>' + esc(t.title) + "</h3>" +
      '<div class="trow basis"><span class="tl">依据</span><p>' + esc(t.basis) + "</p></div>" +
      '<div class="trow counter"><span class="tl">反向情景</span><p>' + esc(t.counter) + "</p></div>" +
      '<div class="trow watch"><span class="tl">下一步观察信号</span><p>' + esc(t.watch) + "</p></div>" +
      refsHtml(t.refs) + "</div>";
  }).join("");
  }

  /* ---------- interactions ---------- */
  function toggleArticle(article, forceOpen) {
    var open = forceOpen === true ? true : !article.classList.contains("open");
    article.classList.toggle("open", open);
    var head = article.querySelector(".rowhead");
    if (head) head.setAttribute("aria-expanded", open ? "true" : "false");
    var eb = article.querySelector(".expandbtn");
    if (eb) eb.textContent = open ? "收起 ▲" : "展开 ▼";
    var lt = article.querySelector(".leadtoggle");
    if (lt) {
      lt.setAttribute("aria-expanded", open ? "true" : "false");
      lt.textContent = open ? "收起事实 / 观点 / 分析" : "展开事实 / 观点 / 分析";
    }
  }
  function bindRows() {
    Array.prototype.forEach.call(document.querySelectorAll("article.news"), function (a) {
      var head = a.querySelector(".rowhead");
      if (head) {
        head.addEventListener("click", function (e) {
          if (e.target.closest("a")) return;
          toggleArticle(a);
        });
        head.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleArticle(a); }
        });
      }
      var lt = a.querySelector(".leadtoggle");
      if (lt) lt.addEventListener("click", function () { toggleArticle(a); });
    });
  }
  function jumpTo(id) {
    var target = el("news-" + id);
    if (!target) {
      if (state.q) { state.q = ""; el("searchInput").value = ""; renderSectors(); target = el("news-" + id); }
      if (!target) return;
    }
    toggleArticle(target, true);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.classList.add("flash");
    setTimeout(function () { target.classList.remove("flash"); }, 1800);
  }
  document.addEventListener("click", function (e) {
    var jump = e.target.closest("[data-jump]");
    if (jump) { jumpTo(jump.getAttribute("data-jump")); return; }
    var sec = e.target.closest("[data-jump-sector]");
    if (sec) {
      var t = el("sector-" + sec.getAttribute("data-jump-sector"));
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  el("searchInput").addEventListener("input", function () {
    state.q = this.value.trim();
    renderSectors();
  });
  function setSort(mode) {
    state.sort = mode;
    el("sortImportance").setAttribute("aria-pressed", mode === "importance" ? "true" : "false");
    el("sortTime").setAttribute("aria-pressed", mode === "time" ? "true" : "false");
    renderSectors();
  }
  el("sortImportance").addEventListener("click", function () { setSort("importance"); });
  el("sortTime").addEventListener("click", function () { setSort("time"); });
  function loadDate(selected) {
    if (selected === B.date) return;
    var previous = B.date;
    el("dateSelect").disabled = true;
    el("olderDate").disabled = true;
    el("newerDate").disabled = true;
    var script = document.createElement("script");
    script.src = "daily/" + selected + ".js";
    script.onload = function () {
      if (!window.BRIEFING || window.BRIEFING.date !== selected) { script.onerror(); return; }
      B = window.BRIEFING;
      state.q = "";
      el("searchInput").value = "";
      renderAll();
      el("dateSelect").disabled = false;
      script.remove();
    };
    script.onerror = function () {
      alert("无法加载 " + selected + " 的简报，请检查 daily/ 中对应文件。");
      el("dateSelect").value = previous;
      window.BRIEFING = B;
      el("dateSelect").disabled = false;
      renderHeader();
      script.remove();
    };
    document.head.appendChild(script);
  }
  el("dateSelect").addEventListener("change", function () { loadDate(this.value); });
  el("olderDate").addEventListener("click", function () {
    var next = dates[dates.indexOf(B.date) + 1];
    if (next) loadDate(next);
  });
  el("newerDate").addEventListener("click", function () {
    var next = dates[dates.indexOf(B.date) - 1];
    if (next) loadDate(next);
  });

  function renderAll() {
    renderHeader();
    renderSignals();
    renderSectors();
    renderTrends();
  }
  renderAll();
})();
