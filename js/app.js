/* The Bootcamp Bookstall. Plain JavaScript, no build step.
   All content comes from data/books.js. */
(function () {
  "use strict";

  var D = window.BOOKSTALL;
  if (!D || !D.books) return;

  /* ------------------------------------------------------------ helpers */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); };
  var icon = function (id) { return '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  var root = document.documentElement;
  var mq = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
  var reduceMotion = mq("(prefers-reduced-motion: reduce)");
  var smooth = reduceMotion ? "auto" : "smooth";

  var COURSE = { id: "course-text", name: "Course text", cloth: "#cdb07a" };
  var topics = D.topics;
  var topicBy = {};
  var books = D.books;
  var bookBy = {};
  books.forEach(function (b, i) { b._i = i; bookBy[b.id] = b; });
  topics.forEach(function (t) { topicBy[t.id] = t; t._n = books.filter(function (b) { return b.topic === t.id; }).length; });
  var liveTopics = topics.filter(function (t) { return t._n; });
  var topicOf = function (b) { return b.topic === COURSE.id ? COURSE : topicBy[b.topic]; };
  var anchorOf = function (b) { return b.topic === COURSE.id ? "course-text" : "topic-" + b.topic; };
  var nBooks = function (n) { return n + (n === 1 ? " book" : " books"); };

  function joinAnd(a) {
    if (a.length < 2) return a.join("");
    if (a.length === 2) return a.join(" and ");
    return a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  }
  var authors = function (b) { return joinAnd(b.authors); };
  function surname(n) {
    if (/^The /.test(n)) return "";
    var p = n.replace(/,? (Jr\.?|Sr\.?|II|III)$/, "").trim().split(" ");
    return p[p.length - 1];
  }
  function surnames(b) {
    var s = b.authors.map(surname).filter(Boolean);
    if (s.length > 2) return s.slice(0, -1).join(", ") + " & " + s[s.length - 1];
    return s.join(" & ");
  }
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function dateParts(iso) {
    var p = iso.split("-").map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    return { day: DAYS[d.getUTCDay()], n: p[2], month: MONTHS[p[1] - 1], year: p[0] };
  }
  function shortDate(iso) { var d = dateParts(iso); return d.day.slice(0, 3) + " " + d.n + " " + d.month.slice(0, 3); }
  function longDate(iso) { var d = dateParts(iso); return d.n + " " + d.month + " " + d.year; }

  /* colour */
  function hexRgb(h) {
    h = h.replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbHex(c) { return "#" + c.map(function (v) { return ("0" + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); }).join(""); }
  function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
  function lum(c) {
    var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  /* A book's spine colour: taken from its cover when known, otherwise the cloth colour of its topic. */
  function colourOf(b) {
    if (b._c) return b._c;
    if (b.color) return (b._c = b.color);
    var base = hexRgb(topicOf(b).cloth);
    var amt = ((hash(b.id) % 9) - 4) * 0.04;
    return (b._c = rgbHex(amt < 0 ? mix(base, [0, 0, 0], -amt) : mix(base, [255, 255, 255], amt)));
  }
  /* The light a cover throws on the dark around it. */
  function glowOf(b) { return b.glow || rgbHex(mix(hexRgb(topicOf(b).cloth), [255, 255, 255], 0.25)); }
  var isLight = function (hex) { return lum(hexRgb(hex)) > 0.36; };

  /* ------------------------------------------------------------ the book as an object */
  var SIZES = { card: "(max-width: 620px) 100px, 200px", big: "(max-width: 820px) 230px, 300px" };
  function coverHTML(b, size, eager) {
    size = size || "card";
    var c = colourOf(b), light = isLight(c);
    var len = b.title.length;
    var cls = len > 42 ? " xlong" : len > 24 ? " long" : "";
    var style = "--cl:" + c + ";--glow:" + glowOf(b) + ";" + (b.coverRatio ? "--arn:" + b.coverRatio + ";" : "");
    var img = "";
    if (b.cover) {
      var small = b.thumb || b.cover, load = ' alt="" loading="' + (eager ? "eager" : "lazy") + '" decoding="async">';
      if (size === "tiny" || !b.thumb) img = '<img src="' + esc(size === "big" ? b.cover : small) + '"' + load;
      else {
        /* the small cover shows at once while the sharp one arrives */
        if (size === "big") img = '<img class="lo" src="' + esc(b.thumb) + '" alt="" decoding="async">';
        img += '<img src="' + esc(size === "big" ? b.cover : small) + '" srcset="' + esc(b.thumb) + " 300w, " + esc(b.cover) + ' 560w" sizes="' + SIZES[size] + '"' + load;
      }
    }
    return '<span class="book" style="' + style + '">' +
      '<span class="cloth-cover' + cls + '" style="--ct:' + (light ? "#1c2a3a" : "#f4ede1") + ";--cg:" + (light ? "#4a3912" : "#d8b76c") + '" aria-hidden="true">' +
      '<span class="cloth-title">' + esc(b.title) + "</span>" +
      '<span class="cloth-author">' + esc(surnames(b) || b.authors[0]) + "</span></span>" + img + "</span>";
  }
  /* covers fade in when they arrive; a cover that fails to load leaves the cloth cover showing */
  var isCoverImg = function (t) { return t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("book"); };
  document.addEventListener("load", function (e) { if (isCoverImg(e.target)) e.target.classList.add("in"); }, true);
  document.addEventListener("error", function (e) { if (isCoverImg(e.target)) e.target.remove(); }, true);

  /* ------------------------------------------------------------ the shelf and the book pulled out of it */
  var mast = $(".masthead"), shelf = $("#shelf"), scroller = $("#shelf-scroller"), stage = $("#stage");
  var featured = null;
  var sharpStage = mq("(min-width: 980px)") && (window.devicePixelRatio || 1) > 1.2;

  function stageHTML(b) {
    var t = topicOf(b);
    return '<a class="stage-book" href="#book-' + b.id + '" tabindex="-1" aria-hidden="true">' + coverHTML(b, sharpStage ? "big" : "tiny", true) + "</a>" +
      '<div class="stage-cap">' +
      '<p class="stage-topic" style="--cl:' + t.cloth + '"><span class="dot" aria-hidden="true"></span>' + esc(t.name) + "</p>" +
      '<p class="stage-title">' + esc(b.title) + "</p>" +
      '<p class="stage-by">' + esc(authors(b)) + (b.pages ? "<span>" + b.pages + " pages</span>" : "") + "</p>" +
      '<a class="btn" href="#book-' + b.id + '">Open this book</a></div>';
  }
  function feature(id) {
    var b = bookBy[id];
    if (!b || featured === id) return;
    featured = id;
    $$(".spine.is-on", shelf).forEach(function (s) { s.classList.remove("is-on"); });
    var sp = $('.spine[data-id="' + id + '"]', shelf);
    if (sp) sp.classList.add("is-on");
    mast.style.setProperty("--amb", glowOf(b));
    stage.innerHTML = stageHTML(b);
    stage.classList.remove("swap"); void stage.offsetWidth; stage.classList.add("swap");
    return sp;
  }

  function renderShelf() {
    var groups = [COURSE].concat(liveTopics), i = 0, html = "", leads = [];
    groups.forEach(function (g) {
      var list = books.filter(function (b) { return b.topic === g.id; });
      if (!list.length) return;
      leads.push(list[0].id);
      var total = 0;
      var spines = list.map(function (b) {
        var pages = b.pages || 200, h = hash(b.id);
        var w = Math.round(26 + pages / 16);
        total += w;
        var tall = 76 + (h % 23);
        if (pages >= 500) tall = Math.max(tall, 93);
        var c = colourOf(b);
        var size = pages < 130 ? " thin" : pages >= 550 ? " brick" : pages >= 300 ? " thick" : "";
        var face = ["", " sans", " ital", " band"][(h >>> 3) % 4];
        var a = surnames(b);
        return '<a class="spine' + size + face + '" href="#book-' + b.id + '" data-id="' + b.id + '" tabindex="' + (i === 0 ? 0 : -1) + '"' +
          ' style="--w:' + w + ";--h:" + tall + "%;--c:" + c + ";--g:" + glowOf(b) + ";--t:" + (isLight(c) ? "#1c2a3a" : "#f6efe2") + ";--i:" + (i++) + '"' +
          ' aria-label="' + esc(b.title + " by " + authors(b) + (b.pages ? ", " + b.pages + " pages" : "")) + '">' +
          '<span class="spine-title">' + esc(b.spine || b.title) + "</span>" + (a ? '<span class="spine-author">' + esc(a) + "</span>" : "") + "</a>";
      }).join("");
      html += '<div class="shelf-group' + (g.id === COURSE.id ? " solo" : "") + '" style="flex:' + total + " 1 0;--cl:" + g.cloth + '"><div class="spines">' + spines + "</div>" +
        '<a class="shelf-label" href="#' + (g.id === COURSE.id ? "course-text" : "topic-" + g.id) + '" tabindex="-1">' + esc(g.name) + "</a></div>";
    });
    shelf.innerHTML = html;
    fitSpines();
    var refit; window.addEventListener("resize", function () { clearTimeout(refit); refit = setTimeout(fitSpines, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSpines);

    /* one tab stop for the whole shelf; arrow keys move along it */
    shelf.addEventListener("keydown", function (e) {
      var all = $$(".spine", shelf), at = all.indexOf(document.activeElement);
      if (at < 0) return;
      var to = e.key === "ArrowRight" ? at + 1 : e.key === "ArrowLeft" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : -1;
      if (to < 0 || to >= all.length) return;
      e.preventDefault();
      all[at].tabIndex = -1; all[to].tabIndex = 0; all[to].focus();
      all[to].scrollIntoView({ block: "nearest", inline: "nearest" });
    });

    /* The stage shows one book face out. It walks along the shelf by itself until someone takes over. */
    var at = 0, timer = null, inView = true, taken = false;
    function take() { taken = true; if (timer) { clearInterval(timer); timer = null; } }
    feature(leads[0]);
    if (!reduceMotion && leads.length > 1) {
      timer = setInterval(function () {
        if (taken || document.hidden || !inView || $("dialog[open]")) return;
        at = (at + 1) % leads.length;
        var sp = feature(leads[at]);
        if (sp && scroller.scrollWidth > scroller.clientWidth + 4) {
          scroller.scrollTo({ left: Math.max(0, sp.offsetLeft - scroller.clientWidth * 0.35), behavior: "smooth" });
        }
      }, 6500);
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { inView = en[0].isIntersecting; }, { threshold: 0.35 }).observe(mast);
      ["pointerdown", "wheel", "keydown", "touchstart"].forEach(function (ev) { scroller.addEventListener(ev, take, { passive: true }); });
      stage.addEventListener("pointerenter", take);
      stage.addEventListener("focusin", take);
    }

    var lastPointer = "mouse", wasOut = null;
    shelf.addEventListener("pointerdown", function (e) { lastPointer = e.pointerType || "mouse"; wasOut = featured; });
    shelf.addEventListener("pointerover", function (e) {
      if (e.pointerType === "touch") return;
      var s = e.target.closest(".spine");
      if (s) { take(); feature(s.dataset.id); }
    });
    shelf.addEventListener("focusin", function (e) {
      var s = e.target.closest(".spine"); if (!s) return;
      take(); feature(s.dataset.id);
    });
    /* by touch, the first tap pulls a book out and the second opens it */
    shelf.addEventListener("click", function (e) {
      var s = e.target.closest(".spine"); if (!s) return;
      take();
      if (lastPointer === "touch" && wasOut !== s.dataset.id) { e.preventDefault(); feature(s.dataset.id); }
    });
  }

  /* Wide spines take a two-line title. If a title still will not fit, the author's name gives way. */
  function fitSpines() {
    var all = $$(".spine", shelf);
    all.forEach(function (el) { el.classList.remove("two", "noauthor"); });
    var wide = all.map(function (el) { return el.getBoundingClientRect().width >= 31; });
    all.forEach(function (el, i) { if (wide[i]) el.classList.add("two"); });
    var cut = all.map(function (el) { var t = el.firstElementChild; return t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1; });
    all.forEach(function (el, i) { if (cut[i]) el.classList.add("noauthor"); });
  }

  /* ------------------------------------------------------------ sections: the bar, the jump menu, the tiles */
  var SECTIONS = [{ id: "contents", name: "All topics", nav: "All topics" }];
  if (D.courseText && bookBy[D.courseText.book]) SECTIONS.push({ id: "course-text", name: "The course text", nav: "Course text", n: 1, cl: COURSE.cloth });
  liveTopics.forEach(function (t) { SECTIONS.push({ id: "topic-" + t.id, name: t.name, nav: t.nav || t.name, n: t._n, cl: t.cloth, topic: t }); });
  if (D.program && D.program.length) SECTIONS.push({ id: "program", name: "The six evenings", nav: "Six evenings" });

  function eveningsFor(t) { return (D.program || []).filter(function (e) { return (e.topics || []).indexOf(t.id) > -1; }).length; }
  function fanHTML(list) {
    var n = Math.min(list.length, 3);
    return '<span class="fan" aria-hidden="true">' + list.slice(0, n).map(function (b, i) {
      return '<span class="fan-b" style="--i:' + (i + (3 - n) / 2) + '">' + coverHTML(b, "tiny") + "</span>";
    }).join("") + "</span>";
  }
  function renderWay() {
    $("#way-tabs").innerHTML = SECTIONS.map(function (s) {
      return '<a href="#' + s.id + '" data-sec="' + s.id + '"' + (s.topic ? ' class="is-topic" style="--cl:' + s.cl + '"' : "") + ">" +
        (s.id === "contents" ? icon("grid") : "") + esc(s.nav) + "</a>";
    }).join("");
    $("#jump-list").innerHTML = '<a href="#top" data-sec="top"><span class="dot none" aria-hidden="true"></span><b>Top of the page</b><span class="here">You are here</span></a>' + SECTIONS.map(function (s) {
      return '<a href="#' + s.id + '" data-sec="' + s.id + '"' + (s.cl ? ' style="--cl:' + s.cl + '"' : "") + '><span class="dot' + (s.cl ? "" : " none") + '" aria-hidden="true"></span><b>' + esc(s.name) + "</b>" +
        (s.n ? '<span class="n">' + nBooks(s.n) + "</span>" : "") + '<span class="here">You are here</span></a>';
    }).join("");
  }
  function renderTiles() {
    var html = "";
    var cb = D.courseText && bookBy[D.courseText.book];
    if (cb) {
      var nr = D.courseText.readings.length;
      html += '<li><a class="tile" href="#course-text" style="--cl:' + glowOf(cb) + '">' + fanHTML([cb]) +
        '<b class="tile-name">The course text</b><span class="tile-n">One book for everyone</span><small>Set reading for ' + nr + (nr === 1 ? " evening" : " evenings") + "</small></a></li>";
    }
    liveTopics.forEach(function (t) {
      var list = books.filter(function (b) { return b.topic === t.id; }), ev = eveningsFor(t);
      html += '<li><a class="tile" href="#topic-' + t.id + '" style="--cl:' + t.cloth + '">' + fanHTML(list) +
        '<b class="tile-name">' + esc(t.name) + '</b><span class="tile-n">' + nBooks(list.length) + "</span>" +
        (ev ? "<small>Taught on " + ev + (ev === 1 ? " evening" : " evenings") + "</small>" : "") + "</a></li>";
    });
    if (D.program && D.program.length) {
      var first = dateParts(D.program[0].date);
      html += '<li><a class="tile tile-dates" href="#program" style="--cl:#cdb07a"><span class="dates" aria-hidden="true">' +
        D.program.map(function (e) { return "<i>" + dateParts(e.date).n + "</i>"; }).join("") + "</span>" +
        '<b class="tile-name">The six evenings</b><span class="tile-n">' + first.month + " " + first.year + "</span><small>What is taught each night</small></a></li>";
    }
    $("#tiles").innerHTML = html;
    $("#contents-p").textContent = "The " + books.length + " books sit on " + liveTopics.length + " shelves, one for each topic. Pick a shelf to see what is on it.";
  }

  /* which section is on screen */
  var way = $("#way"), tabsBox = $("#way-tabs"), hereId = null;
  SECTIONS.forEach(function (s) { s.el = document.getElementById(s.id); });
  function setHere(s) {
    var id = s ? s.id : "top";
    if (id === hereId) return;
    hereId = id;
    $$("[data-sec]").forEach(function (a) {
      if (a.dataset.sec === id) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    $("#way-here-k").textContent = s ? "You are here" : "Jump to";
    $("#way-here-v").textContent = s ? s.name : "Choose a topic";
    var tab = $('[data-sec="' + id + '"]', tabsBox);
    if (tab && tabsBox.scrollWidth > tabsBox.clientWidth + 2) {
      tabsBox.scrollTo({ left: Math.max(0, tab.offsetLeft - (tabsBox.clientWidth - tab.offsetWidth) / 2), behavior: smooth });
    }
  }
  function spy() {
    var line = way.getBoundingClientRect().bottom + Math.min(window.innerHeight * 0.3, 240), cur = null;
    SECTIONS.forEach(function (s) {
      if (!s.el || s.el.hidden) return;
      if (s.el.getBoundingClientRect().top <= line) cur = s;
    });
    setHere(cur);
  }
  var spyQueued = false;
  function queueSpy() { if (spyQueued) return; spyQueued = true; requestAnimationFrame(function () { spyQueued = false; spy(); }); }
  function goTo(id) {
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: smooth, block: "start" });
    try { history.replaceState(null, "", id === "top" ? location.pathname + location.search : "#" + id); } catch (e) {}
  }

  /* ------------------------------------------------------------ course text */
  function readingsHTML(title) {
    return (title ? '<p class="readings-h">' + esc(title) + "</p>" : "") + '<ol class="readings">' +
      D.courseText.readings.map(function (r) {
        return '<li><time datetime="' + r.date + '">' + shortDate(r.date) + "</time><b>" + esc(r.chapters) + "</b><span>" + esc(r.about) + "</span></li>";
      }).join("") + "</ol>";
  }
  function renderCourse() {
    var b = D.courseText && bookBy[D.courseText.book];
    var sec = $("#course-text");
    if (!b) { sec.hidden = true; return; }
    sec.style.setProperty("--glow", glowOf(b));
    var facts = [b.edition, b.pages ? b.pages + " pages" : ""].filter(Boolean).join(", ");
    $("#course-in").innerHTML = '<div class="course-grid">' +
      '<a class="course-cover" href="#book-' + b.id + '" tabindex="-1" aria-hidden="true">' + coverHTML(b, "big", true) + "</a>" +
      "<div>" +
      '<h2 id="course-h">The course text</h2>' +
      '<h3><a href="#book-' + b.id + '">' + esc(b.title) + "</a></h3>" +
      '<p class="by">' + esc(authors(b)) + (facts ? ". " + esc(facts) + "." : "") + "</p>" +
      (b.short ? '<p class="blurb">' + esc(b.short) + "</p>" : "") +
      readingsHTML("Reading set for the bootcamp") +
      '<p class="course-actions"><a class="btn" href="#book-' + b.id + '">About the book and where to buy</a>' +
      '<button class="btn quiet" type="button" data-save="' + b.id + '" data-save-label aria-pressed="false">Save to my list</button></p>' +
      "</div></div>";
  }

  /* ------------------------------------------------------------ topics and cards */
  var MARK = '<svg aria-hidden="true" viewBox="0 0 24 24" stroke-linejoin="round"><path d="M6.5 3.5h11v17L12 16.2l-5.5 4.3z"/></svg>';
  function storeNames(b) {
    return D.stores.filter(function (s) { return b.links && b.links[s.id]; }).map(function (s) { return s.name; }).join(", ");
  }
  function cardHTML(b) {
    var inside = b.preview || b.excerpt;
    return '<li class="card" data-id="' + b.id + '" style="--glow:' + glowOf(b) + '">' +
      '<div class="card-stage">' + coverHTML(b) + "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-title"><a href="#book-' + b.id + '">' + esc(b.title) + "</a></h3>" +
      (b.subtitle && !b.short ? '<p class="card-sub">' + esc(b.subtitle) + "</p>" : "") +
      '<p class="card-author">' + esc(authors(b)) + "</p>" +
      (b.short ? '<p class="card-blurb">' + esc(b.short) + "</p>" : "") +
      '<p class="card-meta">' + (b.pages ? "<span>" + b.pages + " pages</span>" : "") + (inside ? '<span class="pill">' + icon("open") + "Look inside</span>" : "") + "</p>" +
      '<p class="card-stores print-only">Stocked by ' + esc(storeNames(b)) + "</p>" +
      "</div>" +
      '<button class="save" type="button" data-save="' + b.id + '" aria-pressed="false" aria-label="Save ' + esc(b.title) + ' to my list">' + MARK + "</button>" +
      "</li>";
  }
  function renderTopics() {
    var html = "";
    liveTopics.forEach(function (t, i) {
      var list = books.filter(function (b) { return b.topic === t.id; });
      var prog = "";
      if (t.program && t.program.length) {
        prog = '<div class="on-program"><h3>At the bootcamp</h3><ul>' +
          t.program.map(function (p) { return "<li><b>" + esc(p.when) + "</b><span>" + esc(p.what) + "</span></li>"; }).join("") +
          '</ul><p><a class="text-link" href="#program">See all six evenings</a></p></div>';
      }
      var next = liveTopics[i + 1];
      var after = next
        ? '<a class="next" href="#topic-' + next.id + '" style="--cl:' + next.cloth + '"><span>Next shelf</span><b>' + esc(next.name) + "</b><small>" + nBooks(next._n) + "</small>" + icon("down") + "</a>"
        : (D.program && D.program.length ? '<a class="next" href="#program" style="--cl:#cdb07a"><span>After the shelves</span><b>The six evenings</b>' + icon("down") + "</a>" : "");
      html += '<section class="topic" id="topic-' + t.id + '" aria-labelledby="h-' + t.id + '" style="--cl:' + t.cloth + '">' +
        '<div class="topic-head"><div><h2 id="h-' + t.id + '">' + esc(t.name) + "</h2>" +
        '<p class="topic-count"><span class="count">' + nBooks(list.length) + "</span><span>Shelf " + (i + 1) + " of " + liveTopics.length + "</span></p>" +
        (t.intro ? '<p class="topic-intro">' + esc(t.intro) + "</p>" : "") + "</div>" + prog + "</div>" +
        '<ul class="grid">' + list.map(cardHTML).join("") + "</ul>" +
        '<p class="topic-foot">' + after + '<a class="all" href="#contents">' + icon("up") + "All topics</a></p></section>";
    });
    $("#topics").innerHTML = html;
  }

  function renderProgram() {
    if (!D.program || !D.program.length) { $("#program").hidden = true; return; }
    var readingOn = {};
    (D.courseText ? D.courseText.readings : []).forEach(function (r) { readingOn[r.date] = r.chapters; });
    $("#evenings").innerHTML = D.program.map(function (e) {
      var d = dateParts(e.date);
      var links = (e.topics || []).filter(function (id) { return topicBy[id] && topicBy[id]._n; }).map(function (id) {
        return '<a class="text-link" href="#topic-' + id + '">' + esc(topicBy[id].name) + "</a>";
      });
      return '<li class="evening"><time datetime="' + e.date + '"><span class="day">' + d.day + '</span><span class="num">' + d.n + "<small>" + d.month + "</small></span></time>" +
        "<ul>" + e.sessions.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
        '<div class="for">' + (links.length ? "<p>On the bookstall: " + links.join(", ") + "</p>" : "") +
        (readingOn[e.date] ? '<p class="reading">Course text: ' + esc(readingOn[e.date].replace(/^C/, "c")) + "</p>" : "") + "</div></li>";
    }).join("");
  }

  /* ------------------------------------------------------------ search and sort */
  var state = { q: "", sort: "list" };
  var norm = function (s) {
    s = String(s || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return s.replace(/[‘’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  };
  var hay = {};
  books.forEach(function (b) {
    hay[b.id] = " " + norm([b.title, b.subtitle, b.authors.join(" "), b.publisher, b.series, topicOf(b).name, b.short, b.isbn].filter(Boolean).join(" ")) + " ";
  });
  function applySearch() {
    var tokens = norm(state.q).split(" ").filter(Boolean), total = 0;
    liveTopics.forEach(function (t) {
      var sec = $("#topic-" + t.id); if (!sec) return;
      var n = 0;
      $$(".card", sec).forEach(function (li) {
        var h = hay[li.dataset.id], ok = tokens.every(function (k) { return h.indexOf(k) > -1; });
        li.hidden = !ok; if (ok) n++;
      });
      sec.hidden = n === 0; total += n;
      var cnt = $(".topic-count .count", sec);
      if (cnt) cnt.textContent = tokens.length && n !== t._n ? n + " of " + nBooks(t._n) : nBooks(t._n);
      $$('[data-sec="topic-' + t.id + '"]').forEach(function (a) { a.classList.toggle("is-empty", n === 0); });
    });
    root.classList.toggle("is-searching", tokens.length > 0);
    var status = $("#status");
    if (tokens.length) {
      status.hidden = false;
      status.innerHTML = "<span><strong>" + nBooks(total) + "</strong> " + (total === 1 ? "matches" : "match") + " “" + esc(state.q.trim()) + '”</span><button class="btn quiet small" type="button" data-clear-search>Clear search</button>';
    } else { status.hidden = true; status.textContent = ""; }
    $("#empty").hidden = total > 0;
    queueSpy();
  }
  var titleKey = function (b) { return b.title.replace(/^(The|A|An) /, "").toLowerCase(); };
  var SORTS = {
    list: function (a, b) { return a._i - b._i; },
    short: function (a, b) { return (a.pages || 9999) - (b.pages || 9999) || a._i - b._i; },
    long: function (a, b) { return (b.pages || 0) - (a.pages || 0) || a._i - b._i; },
    title: function (a, b) { return titleKey(a) < titleKey(b) ? -1 : 1; },
    "new": function (a, b) { return (b.year || 0) - (a.year || 0) || a._i - b._i; }
  };
  function applySort() {
    var cmp = SORTS[state.sort] || SORTS.list;
    $$(".grid").forEach(function (grid) {
      $$(".card", grid).sort(function (x, y) { return cmp(bookBy[x.dataset.id], bookBy[y.dataset.id]); })
        .forEach(function (li) { grid.appendChild(li); });
    });
  }

  /* ------------------------------------------------------------ my list */
  var KEY = "bookstall-list";
  var saved = (function () {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (id) { return bookBy[id]; }) : [];
    } catch (e) { return []; }
  })();
  var isSaved = function (id) { return saved.indexOf(id) > -1; };
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* private mode: the list lasts for this visit only */ } }
  function syncSaved() {
    $$("[data-save]").forEach(function (btn) {
      var on = isSaved(btn.dataset.save);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var b = bookBy[btn.dataset.save];
      if (btn.hasAttribute("data-save-label")) btn.textContent = on ? "Saved to my list" : "Save to my list";
      else if (b) btn.setAttribute("aria-label", (on ? "Remove " + b.title + " from my list" : "Save " + b.title + " to my list"));
    });
    var n = $("#list-n"); n.textContent = saved.length; n.dataset.n = saved.length;
    var cur = currentId && $("#book-save");
    if (cur) {
      var on = isSaved(currentId);
      cur.setAttribute("aria-pressed", on ? "true" : "false");
      cur.setAttribute("aria-label", on ? "Remove from my list" : "Save to my list");
    }
    if ($("#list").open) renderList();
  }
  function toggleSave(id) {
    var at = saved.indexOf(id);
    if (at > -1) saved.splice(at, 1); else saved.push(id);
    persist(); syncSaved();
    toast(at > -1 ? "Removed from your list" : "Saved to your list");
  }
  function savedBooks() { return saved.map(function (id) { return bookBy[id]; }).filter(Boolean).sort(function (a, b) { return a._i - b._i; }); }
  function renderList() {
    var list = savedBooks(), body = $("#list-body");
    $("#list-foot").hidden = !list.length;
    if (!list.length) {
      body.innerHTML = '<div class="drawer-empty"><b>Nothing saved yet.</b>Tap the bookmark on any book to keep it here while you decide. Your list stays on this device.</div>';
      return;
    }
    var html = '<ul class="saved">' + list.map(function (b) {
      return "<li>" + coverHTML(b, "tiny") + '<div><a href="#book-' + b.id + '" data-close-list>' + esc(b.title) + "</a><small>" + esc(authors(b)) + "</small></div>" +
        '<button class="icon-btn" type="button" data-save="' + b.id + '" aria-pressed="true" aria-label="Remove ' + esc(b.title) + ' from my list">' + icon("x") + "</button></li>";
    }).join("") + "</ul>";
    html += '<div class="where"><h3>Where to buy your list</h3>';
    D.stores.forEach(function (s) {
      var has = list.filter(function (b) { return b.links && b.links[s.id]; });
      if (!has.length) return;
      html += '<div class="where-row"><p>' + esc(s.name) + "<span>" + (has.length === list.length ? (list.length === 1 ? "stocks it" : "stocks all " + list.length) : "stocks " + has.length + " of " + list.length) + "</span></p><ul>" +
        has.map(function (b) { return '<li><a class="text-link" href="' + esc(b.links[s.id]) + '" target="_blank" rel="noopener">' + esc(b.title) + '<span class="vh"> at ' + esc(s.name) + ", opens in a new tab</span></a></li>"; }).join("") + "</ul></div>";
    });
    body.innerHTML = html + "</div>";
  }
  function listText() {
    return "My list from " + D.site.title + "\n\n" + savedBooks().map(function (b) { return "- " + b.title + ", " + authors(b); }).join("\n") + "\n\n" + location.href.split("#")[0];
  }

  /* ------------------------------------------------------------ book page (dialog) */
  var currentId = null, lastTrigger = null, openedHere = false;
  var bookDlg = $("#book"), readerDlg = $("#reader"), listDlg = $("#list"), jumpDlg = $("#jump");
  var baseTitle = document.title;

  function insideHTML(b) {
    var h = "", p = b.preview;
    if (p && p.googleId && p.embed !== false && D.site.embedPreviews !== false) h += '<button class="btn" type="button" data-reader="' + b.id + '">' + icon("open") + "Look inside</button>";
    else if (p && p.googleId) h += '<a class="btn" href="https://books.google.com/books?id=' + encodeURIComponent(p.googleId) + '&printsec=frontcover" target="_blank" rel="noopener">' + icon("open") + "Look inside at Google Books</a>";
    if (b.excerpt) h += '<a class="btn quiet" href="' + esc(b.excerpt) + '" target="_blank" rel="noopener">' + icon("page") + "Read an excerpt (PDF)</a>";
    if (p && p.note) h += '<p class="inside-note">' + esc(p.note) + "</p>";
    return h ? '<div class="inside">' + h + "</div>" : "";
  }
  function storesHTML(b) {
    return D.stores.filter(function (s) { return b.links && b.links[s.id]; }).map(function (s) {
      var note = (b.linkNotes && b.linkNotes[s.id]) || s.about;
      return '<a class="store" href="' + esc(b.links[s.id]) + '" target="_blank" rel="noopener"><span class="store-t"><b>' + esc(s.name) + "</b>" +
        (note ? "<small>" + esc(note) + "</small>" : "") + "</span>" + icon("out") + '<span class="vh">Opens in a new tab</span></a>';
    }).join("");
  }
  function publisherHTML(b) {
    var u = b.publisherUrl; if (!u) return "";
    for (var k in b.links) if (b.links[k] === u) return "";
    var name = String(b.publisher || "").replace(/\s*\(.*\)$/, "");
    return '<p class="more"><a class="text-link" href="' + esc(u) + '" target="_blank" rel="noopener">Read the publisher’s description' + (name ? " at " + esc(name) : "") + '<span class="vh">, opens in a new tab</span></a></p>';
  }
  function factsHTML(b) {
    var rows = [];
    rows.push([b.authors.length > 1 ? "Authors" : "Author", authors(b)]);
    rows.push(["Publisher", b.publisher + (b.series ? " (" + b.series + ")" : "")]);
    var pub = [b.year, b.edition ? (b.year ? b.edition.charAt(0).toLowerCase() + b.edition.slice(1) : b.edition) : ""].filter(Boolean).join(", ");
    if (pub) rows.push(["This edition", pub]);
    if (b.firstPublished && b.firstPublished !== b.year) rows.push(["First published", b.firstPublished]);
    if (b.pages) rows.push(["Length", b.pages + " pages"]);
    if (b.isbn) rows.push(["ISBN", b.isbn]);
    return '<dl class="facts">' + rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>";
  }
  function alsoHTML(b, sib, t) {
    var rest = sib.filter(function (x) { return x !== b; });
    if (!rest.length) return "";
    return '<section class="also" aria-labelledby="also-h"><h3 id="also-h">Also on the ' + esc(t.name) + ' shelf</h3><ul>' +
      rest.map(function (x) {
        return '<li><a href="#book-' + x.id + '" data-step aria-label="' + esc(x.title + " by " + authors(x)) + '">' + coverHTML(x, "tiny") + "</a></li>";
      }).join("") + "</ul></section>";
  }
  function fillBook(b) {
    var t = topicOf(b);
    var sib = books.filter(function (x) { return x.topic === b.topic; });
    var cover = $("#book-cover");
    cover.style.setProperty("--glow", glowOf(b));
    cover.innerHTML = (b.thumb ? '<span class="sheet-amb" aria-hidden="true" style="background-image:url(&quot;' + esc(b.thumb) + '&quot;)"></span>' : "") + coverHTML(b, "big", true) + insideHTML(b);
    var nStores = D.stores.filter(function (s) { return b.links && b.links[s.id]; }).length;
    var onlyAmazon = nStores === 1 && b.links.amazon;
    var isCourse = D.courseText && D.courseText.book === b.id;
    $("#book-body").innerHTML =
      '<h2 id="book-title">' + esc(b.title) + "</h2>" +
      (b.subtitle ? '<p class="sheet-sub">' + esc(b.subtitle) + "</p>" : "") +
      '<p class="sheet-author">' + esc(authors(b)) + "</p>" +
      (b.short ? '<p class="sheet-lede">' + esc(b.short) + "</p>" : "") +
      '<section class="buy" aria-labelledby="buy-h"><h3 id="buy-h">Where to buy</h3><div class="stores">' + storesHTML(b) + "</div>" +
      '<p class="fine">' + (onlyAmazon ? "We could not find the current edition at the Australian Christian bookshops we checked. " : "Each button opens the shop’s page for this book. ") + "Prices and stock change.</p></section>" +
      (isCourse ? '<section class="about" aria-labelledby="read-h"><h3 id="read-h">Reading set for the bootcamp</h3>' + readingsHTML("") + "</section>" : "") +
      '<section class="about" aria-labelledby="about-h"><h3 id="about-h">About the book</h3>' +
      (b.long && b.long.length ? b.long.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") : '<p class="pending">A fuller description is on its way.</p>') +
      publisherHTML(b) + "</section>" +
      (b.note ? '<p class="note">' + esc(b.note) + "</p>" : "") +
      factsHTML(b) + alsoHTML(b, sib, t);
    var back = $("#book-back");
    back.href = "#" + anchorOf(b);
    back.style.setProperty("--cl", t.cloth);
    $("#book-back-t").textContent = isCourse ? "The course text" : t.name;
    $("#book-pos").textContent = sib.length > 1 ? "Book " + (sib.indexOf(b) + 1) + " of " + sib.length : "";
    var on = isSaved(b.id), sv = $("#book-save");
    sv.setAttribute("aria-pressed", on ? "true" : "false");
    sv.setAttribute("aria-label", on ? "Remove from my list" : "Save to my list");
    document.title = b.title + " | " + D.site.title;
  }
  function showBook(id) {
    var b = bookBy[id]; if (!b) return;
    currentId = id;
    fillBook(b);
    if (!bookDlg.open) bookDlg.showModal();
    var body = $("#book-body");
    body.scrollTop = 0; $(".sheet-in", bookDlg).scrollTop = 0;
    body.focus({ preventScroll: true });
  }
  function openBook(id) {
    var lt = lastTrigger && lastTrigger.isConnected ? lastTrigger : null;
    var src = lt && (lt.closest(".card, .course-grid, .stage") || (lt.classList.contains("spine") && lt.dataset.id === featured ? stage : null));
    var from = src && $(".book", src);
    if (bookDlg.open || !from || reduceMotion || !document.startViewTransition) { bookDlg.classList.remove("morph"); showBook(id); return; }
    /* The cover travels from the stall to the book page. */
    bookDlg.classList.add("morph");
    from.style.viewTransitionName = "cover";
    var vt;
    try {
      vt = document.startViewTransition(function () {
        from.style.viewTransitionName = "";
        showBook(id);
        var to = $("#book-cover .book"); if (to) to.style.viewTransitionName = "cover";
      });
    } catch (e) { from.style.viewTransitionName = ""; showBook(id); return; }
    var done = function () { var to = $("#book-cover .book"); if (to) to.style.viewTransitionName = ""; from.style.viewTransitionName = ""; };
    vt.finished.then(done, done);
  }
  function hideBook() {
    if (bookDlg.open) bookDlg.close();
    currentId = null; document.title = baseTitle;
  }
  function leaveBook() { /* close button, backdrop, Escape */
    if (/^#book-/.test(location.hash)) {
      if (openedHere && history.length > 1) { history.back(); }
      else { history.replaceState(null, "", location.pathname + location.search); route(); }
    } else hideBook();
  }
  function step(dir) {
    if (!currentId) return;
    var i = bookBy[currentId]._i + dir;
    if (i < 0) i = books.length - 1; if (i >= books.length) i = 0;
    location.replace("#book-" + books[i].id);
  }
  function route(fromEvent) {
    var m = location.hash.match(/^#book-([\w-]+)$/);
    if (m && bookBy[m[1]]) {
      if (!bookDlg.open) openedHere = fromEvent === true;
      if (listDlg.open) listDlg.close();
      if (jumpDlg.open) jumpDlg.close();
      openBook(m[1]);
    } else {
      var was = bookDlg.open;
      hideBook();
      if (was && lastTrigger && lastTrigger.isConnected && !/^#topic-|^#course|^#program|^#books|^#contents|^#top/.test(location.hash)) {
        try { lastTrigger.focus({ preventScroll: true }); } catch (e) {}
      }
    }
  }

  /* reader (Google Books preview inside the page) */
  function openReader(b) {
    var id = encodeURIComponent(b.preview.googleId);
    $("#reader-title").innerHTML = "<b>" + esc(b.title) + "</b>, preview from Google Books";
    $("#reader-out").href = "https://books.google.com/books?id=" + id + "&printsec=frontcover";
    $("#reader-frame").innerHTML = '<iframe title="Preview of ' + esc(b.title) + ' from Google Books" src="https://books.google.com/books?id=' + id + '&printsec=frontcover&output=embed" allowfullscreen></iframe>';
    readerDlg.showModal();
  }
  readerDlg.addEventListener("close", function () { $("#reader-frame").innerHTML = ""; });

  /* the reading lamp: a light page for the long description */
  var LAMP = "bookstall-lamp";
  function syncLamp() {
    var on = root.dataset.lamp === "on", btn = $("#book-lamp");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Read on a dark page" : "Read on a light page");
    btn.title = on ? "Read on a dark page" : "Read on a light page";
  }
  try { if (localStorage.getItem(LAMP) === "on") root.dataset.lamp = "on"; } catch (e) {}

  /* night (the default) and Bookshop by Day */
  var MODE = "bookstall-mode", themeMeta = $('meta[name="theme-color"]');
  function syncMode() {
    var day = root.dataset.theme === "day";
    $$("[data-mode]").forEach(function (b) {
      b.setAttribute("aria-label", day ? "Switch to the dark version" : "Switch to the light version");
      $(".mode-t", b).textContent = day ? "Dark" : "Light";
      $("use", b).setAttribute("href", day ? "#i-moon" : "#i-sun");
    });
    if (themeMeta) themeMeta.content = day ? "#f4eee2" : "#070b13";
  }
  function setMode(day) {
    try { localStorage.setItem(MODE, day ? "day" : "night"); } catch (e) {}
    var apply = function () { if (day) root.dataset.theme = "day"; else delete root.dataset.theme; syncMode(); };
    if (reduceMotion || !document.startViewTransition || $("dialog[open]")) { apply(); return; }
    root.classList.add("mode-fade");
    var vt; try { vt = document.startViewTransition(apply); } catch (e) { apply(); root.classList.remove("mode-fade"); return; }
    var done = function () { root.classList.remove("mode-fade"); };
    vt.finished.then(done, done);
  }

  /* ------------------------------------------------------------ small things */
  var toastEl = $("#toast"), toastTimer;
  function toast(msg) {
    /* dialogs sit in the top layer, so the toast moves into whichever one is open */
    var host = readerDlg.open ? readerDlg : bookDlg.open ? bookDlg : listDlg.open ? listDlg : document.body;
    if (toastEl.parentNode !== host) host.appendChild(toastEl);
    toastEl.textContent = msg; toastEl.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2200);
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      (bookDlg.open ? bookDlg : listDlg.open ? listDlg : document.body).appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : fail(); } catch (e) { fail(e); } ta.remove();
    });
  }
  function shareBook() {
    var b = bookBy[currentId]; if (!b) return;
    var url = location.href.split("#")[0] + "#book-" + b.id;
    var data = { title: b.title, text: b.title + " by " + authors(b), url: url };
    var copy = function () { copyText(url).then(function () { toast("Link copied"); }, function () { toast("Could not copy the link"); }); };
    if (navigator.share) {
      var p; try { p = navigator.share(data); } catch (e) { copy(); return; }
      if (p && p.catch) p.catch(function (e) { if (!e || e.name !== "AbortError") copy(); });
      return;
    }
    copy();
  }

  /* ------------------------------------------------------------ start */
  renderShelf();
  renderWay();
  renderTiles();
  renderCourse();
  renderTopics();
  renderProgram();
  SECTIONS.forEach(function (s) { s.el = document.getElementById(s.id); });
  $("#lede").textContent = "The " + books.length + " books recommended for the " + D.site.course + ", on one shelf. Browse by topic, read what each book is about, and buy it from an Australian Christian bookshop.";
  if (D.site.linksChecked) $("#checked").textContent = "Shop links were checked on " + longDate(D.site.linksChecked) + ". Stock and prices change, so check with the shop before you order.";
  syncSaved(); syncLamp(); syncMode();

  /* search */
  var q = $("#q");
  function openSearch() {
    way.classList.add("is-open");
    $("#q-open").setAttribute("aria-expanded", "true");
    q.focus(); q.select();
  }
  function closeSearch(refocus) {
    var had = !!state.q;
    q.value = ""; state.q = "";
    way.classList.remove("is-open");
    $("#q-open").setAttribute("aria-expanded", "false");
    if (had) applySearch();
    if (refocus) $("#q-open").focus();
  }
  q.addEventListener("input", function () {
    var was = !!state.q;
    state.q = q.value; applySearch();
    /* a new search starts at the top of the shelves, where the results are */
    if (!was && state.q) $("#books").scrollIntoView({ block: "start" });
  });
  $("#search-form").addEventListener("submit", function (e) { e.preventDefault(); q.blur(); if (state.q) $("#books").scrollIntoView({ block: "start" }); });
  $("#q-open").addEventListener("click", openSearch);
  $("#q-clear").addEventListener("click", function () { closeSearch(true); });
  $("#sort").addEventListener("change", function (e) { state.sort = e.target.value; applySort(); });

  /* clicks */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#book-"]');
    if (a) lastTrigger = a.closest(".card") ? $(".card-title a", a.closest(".card")) : a;
    var mb = e.target.closest("[data-mode]");
    if (mb) { setMode(root.dataset.theme !== "day"); return; }
    var save = e.target.closest("[data-save]");
    if (save) { e.preventDefault(); toggleSave(save.dataset.save); return; }
    var rd = e.target.closest("[data-reader]");
    if (rd) { var rb = bookBy[rd.dataset.reader]; if (rb) openReader(rb); return; }
    if (e.target.closest("[data-clear-search]")) { closeSearch(false); $("#books").scrollIntoView({ block: "start" }); return; }
    /* moving between books inside the book page should not pile up history */
    var st = e.target.closest("a[data-step]");
    if (st && bookDlg.open) { e.preventDefault(); location.replace(st.getAttribute("href")); return; }
    var jl = e.target.closest("#jump-list a");
    if (jl) { e.preventDefault(); jumpDlg.close(); goTo(jl.dataset.sec); }
  });

  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase(), typing = tag === "input" || tag === "select" || tag === "textarea";
    if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !$("dialog[open]")) { e.preventDefault(); openSearch(); }
    else if (e.key === "Escape" && e.target === q) { e.preventDefault(); closeSearch(true); }
    else if (bookDlg.open && !readerDlg.open && !typing && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); }
  });

  $("#book-close").addEventListener("click", leaveBook);
  $("#book-prev").addEventListener("click", function () { step(-1); });
  $("#book-next").addEventListener("click", function () { step(1); });
  $("#book-save").addEventListener("click", function () { if (currentId) toggleSave(currentId); });
  $("#book-share").addEventListener("click", shareBook);
  $("#book-lamp").addEventListener("click", function () {
    var on = root.dataset.lamp !== "on";
    if (on) root.dataset.lamp = "on"; else delete root.dataset.lamp;
    try { localStorage.setItem(LAMP, on ? "on" : "off"); } catch (e) {}
    syncLamp();
  });
  bookDlg.addEventListener("cancel", function (e) { e.preventDefault(); leaveBook(); });
  [bookDlg, readerDlg, listDlg, jumpDlg].forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d) { d === bookDlg ? leaveBook() : d.close(); } });
  });
  $("#reader-close").addEventListener("click", function () { readerDlg.close(); });

  $("#open-list").addEventListener("click", function () { renderList(); listDlg.showModal(); });
  $("#list-close").addEventListener("click", function () { listDlg.close(); });
  $("#list-clear").addEventListener("click", function () { saved.length = 0; persist(); syncSaved(); });
  $("#list-copy").addEventListener("click", function () { copyText(listText()).then(function () { toast("List copied"); }, function () { toast("Could not copy the list"); }); });
  $("#list-print").addEventListener("click", function () {
    var box = $("#print-list") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "print-list" }));
    box.innerHTML = "<h1>My list from " + esc(D.site.title) + "</h1><p>" + esc(D.site.course) + ", " + esc(D.site.church) + "</p><ol>" + savedBooks().map(function (b) {
      return "<li><b>" + esc(b.title) + "</b>" + (b.subtitle ? ": " + esc(b.subtitle) : "") + "<br>" + esc(authors(b)) + ". " + esc(b.publisher) + (b.pages ? ", " + b.pages + " pages" : "") + ". ISBN " + esc(b.isbn) + "<br>Stocked by " + esc(storeNames(b)) + "</li>";
    }).join("") + "</ol>";
    root.classList.add("print-list");
    listDlg.close();
    setTimeout(function () { window.print(); }, 60);
  });
  window.addEventListener("afterprint", function () { root.classList.remove("print-list"); });

  $("#way-here").addEventListener("click", function () {
    jumpDlg.showModal();
    var box = $("#jump-list"), cur = $("[aria-current]", box);
    if (cur) box.scrollTop = Math.max(0, cur.offsetTop - box.offsetTop - box.clientHeight / 2 + cur.offsetHeight / 2);
  });
  $("#jump-close").addEventListener("click", function () { jumpDlg.close(); });

  window.addEventListener("scroll", queueSpy, { passive: true });
  window.addEventListener("resize", queueSpy);
  spy();

  window.addEventListener("hashchange", function () { route(true); queueSpy(); });
  route(false);
  if (location.hash && !/^#book-/.test(location.hash)) {
    var target = null; try { target = $(location.hash); } catch (e) {}
    if (target) target.scrollIntoView();
  }
})();
