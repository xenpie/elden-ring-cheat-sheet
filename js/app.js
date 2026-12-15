/* Elden Ring Cheat Sheet - application logic. Data comes from js/data.js (window.ER_DATA). */
(function () {
  'use strict';

  var DATA = window.ER_DATA || { pages: [] };
  var STORE_KEY = 'er-cheatsheet-v1';
  var WIKI = 'https://eldenring.wiki.fextralife.com/';
  // Pages whose progress is reset by "Begin next journey" (NG+). Collections and achievements persist.
  var JOURNEY_PAGES = { walkthrough: 1, dlc: 1, quests: 1, bosses: 1 };
  var TAG_GROUPS = [
    { label: 'Progress', tags: ['boss', 'elite', 'invader', 'npc', 'missable', 'key', 'map'] },
    { label: 'Gear', tags: ['weapon', 'armor', 'talisman', 'aow', 'spirit'] },
    { label: 'Magic', tags: ['sorcery', 'incantation'] },
    { label: 'Upgrades', tags: ['upgrade', 'smithing', 'crystal'] },
    { label: 'Collectibles', tags: ['bell', 'cookbook', 'gesture', 'misc'] }
  ];
  var TAG_LABELS = {
    boss: 'Bosses', elite: 'Elites', invader: 'Invaders', npc: 'NPCs', missable: 'Missable', key: 'Key items', map: 'Maps',
    weapon: 'Weapons', armor: 'Armor', talisman: 'Talismans', aow: 'Ashes of War', spirit: 'Spirit Ashes',
    sorcery: 'Sorceries', incantation: 'Incantations', upgrade: 'Upgrades', smithing: 'Smithing',
    crystal: 'Crystal Tears', bell: 'Bell Bearings', cookbook: 'Cookbooks', gesture: 'Gestures', misc: 'Misc'
  };
  var PAGE_TAG_LABELS = {
    remembrance: 'Remembrance', legendary: 'Legendary', somber: 'Somber', 'great-enemy': 'Great Enemy',
    field: 'Field boss', night: 'Night boss', evergaol: 'Evergaol', dungeon: 'Dungeon', dragon: 'Dragon',
    npc: 'NPC', optional: 'Optional', required: 'Required', merchant: 'Merchant', quest: 'Quest'
  };

  /* ------------------------------------------------------------------ */
  /* utilities                                                           */
  /* ------------------------------------------------------------------ */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) continue;
        if (k === 'class') e.className = attrs[k];
        else if (k === 'text') e.textContent = attrs[k];
        else e.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
      }
    }
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function unesc(s) {
    return String(s).replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  }
  function fold(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/[‘’]/g, "'");
  }
  var aliases = {};
  (function () {
    var a = DATA.aliases || {};
    for (var k in a) aliases[fold(k)] = a[k];
  })();
  function wikiUrl(target) {
    var t = String(target).trim();
    var alias = aliases[fold(t)];
    if (alias === '') return '';  // no wiki page for this name
    if (alias) t = alias;
    t = t.replace(/\[(\d+)\]/g, '($1)').replace(/\s+/g, '_');
    return WIKI + encodeURI(t).replace(/\?/g, '%3F').replace(/#/g, '%23');
  }
  function wikiLink(target, label) {
    var url = wikiUrl(target);
    if (!url) return label;
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + label + '</a>';
  }
  // [[Target]] / [[Target|label]] / **bold**  (input is raw text; output is safe HTML)
  function md(s) {
    if (!s) return '';
    var h = esc(s);
    h = h.replace(/\[\[(.+?)\]\](?!\])/g, function (_, inner) {
      var i = inner.indexOf('|');
      var target = i >= 0 ? inner.slice(0, i) : inner;
      var label = i >= 0 ? inner.slice(i + 1) : inner;
      return wikiLink(unesc(target), label);
    });
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return h;
  }
  function toast(msg) {
    var t = el('div', { class: 'toast', role: 'status', text: msg });
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function debounce(fn, ms) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  }

  /* ------------------------------------------------------------------ */
  /* storage                                                             */
  /* ------------------------------------------------------------------ */

  function newProfile() {
    return { checked: {}, collapsed: {}, hiddenTags: {}, hideCompleted: false, journey: 1 };
  }
  function normalizeStore(s) {
    if (!s || typeof s !== 'object') s = {};
    if (!s.profiles || typeof s.profiles !== 'object') s.profiles = {};
    if (!Object.keys(s.profiles).length) s.profiles['Default'] = newProfile();
    for (var name in s.profiles) {
      var p = s.profiles[name] || {};
      var base = newProfile();
      for (var k in base) if (p[k] === undefined || p[k] === null) p[k] = base[k];
      s.profiles[name] = p;
    }
    if (!s.current || !s.profiles[s.current]) s.current = Object.keys(s.profiles)[0];
    s.settings = s.settings || {};
    var defs = { theme: 'dark', showDlc: true, showTp: false, sync: true, showVerify: true, lastTab: null };
    for (var d in defs) if (s.settings[d] === undefined) s.settings[d] = defs[d];
    s.version = 1;
    return s;
  }
  function loadStore() {
    try { return normalizeStore(JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
    catch (e) { return normalizeStore({}); }
  }
  var store = loadStore();
  var storageOk = true;
  function saveNow() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
    catch (e) {
      if (storageOk) toast('Could not save progress: browser storage is unavailable.');
      storageOk = false;
    }
  }
  var saveLocal = debounce(saveNow, 150);
  // Every change goes through save(): stamp it, keep it in this browser, and copy it to the
  // viewer's claude.ai account when the page runs there (see "cloud save" below).
  function save() {
    store.savedAt = Date.now();
    saveLocal();
    cloudPush();
  }
  window.addEventListener('beforeunload', saveNow);
  function prof() { return store.profiles[store.current]; }
  function isChecked(k) { return !!prof().checked[k]; }
  function setChecked(k, v) {
    if (v) prof().checked[k] = 1; else delete prof().checked[k];
  }

  /* ------------------------------------------------------------------ */
  /* data index                                                          */
  /* ------------------------------------------------------------------ */

  var pages = DATA.pages.slice();
  var byKey = {};      // item key -> {it, page}
  var partOwner = {};  // part key -> item

  function eachItem(page, fn) {
    page.sections.forEach(function (s) {
      (s.items || []).forEach(function (it) { fn(it, s, null); });
      (s.groups || []).forEach(function (g) { g.items.forEach(function (it) { fn(it, s, g); }); });
    });
  }
  pages.forEach(function (page) {
    eachItem(page, function (it, s, g) {
      if (!byKey[it.k]) byKey[it.k] = { it: it, page: page, sec: s, grp: g };
      (it.parts || []).forEach(function (p) { partOwner[p.k] = it; });
    });
  });

  // Missables tab: every missable step or item from all tabs, grouped by source tab and section.
  (function buildMissablesAuto() {
    var sections = [];
    pages.forEach(function (page) {
      var groups = [];
      page.sections.forEach(function (s) {
        var items = [];
        var collect = function (it) {
          var partMiss = (it.parts || []).some(function (p) { return p.miss !== undefined; });
          if (it.miss !== undefined || partMiss) items.push(it);
        };
        (s.items || []).forEach(collect);
        (s.groups || []).forEach(function (g) { g.items.forEach(collect); });
        if (items.length) {
          groups.push({ id: 'miss-' + page.id + '-' + s.id, title: s.title, items: items, dlc: s.dlc });
        }
      });
      if (groups.length) {
        sections.push({ id: 'miss-' + page.id, title: page.title, groups: groups, auto: true, dlc: allDlc(page) ? 1 : 0 });
      }
    });
    if (!sections.length) return;
    pages.push({
      id: 'missables', title: 'Missables', nav: 'Missables', kind: 'list', order: 35, sections: sections,
      intro: 'Everything on the other tabs that can be permanently lost in a playthrough, in one place. ' +
        'Read these before you progress past a region, kill an NPC or make a quest choice. ' +
        'Checking an entry here checks it on its own tab too.'
    });
  })();

  // Farming tab: append every item that carries a `farm` note, grouped by its source tab.
  (function buildFarmingAuto() {
    var farmPage = pages.filter(function (p) { return p.id === 'farming'; })[0];
    var groups = [];
    pages.forEach(function (page) {
      if (page.id === 'farming') return;
      var items = [];
      eachItem(page, function (it) {
        var hasPartFarm = (it.parts || []).some(function (p) { return p.farm; });
        if (it.farm || hasPartFarm) items.push(it);
      });
      if (items.length) {
        groups.push({ id: 'auto-' + page.id, title: page.title, items: items, ref: page.id });
      }
    });
    if (!groups.length) return;
    var sec = {
      id: 'auto-drops', title: 'Drops worth farming (collected from every tab)', groups: groups, auto: true,
      note: 'Every item on the other tabs that has to be farmed from enemies. Checking an item here checks it on its own tab too.'
    };
    if (!farmPage) {
      farmPage = { id: 'farming', title: 'Farming Guide', nav: 'Farming', kind: 'list', sections: [], order: 140 };
      pages.push(farmPage);
    }
    farmPage.sections.push(sec);
  })();

  pages.sort(function (a, b) { return (a.order || 1000) - (b.order || 1000); });

  function itemDlc(page, sec, grp, it) { return !!(it.dlc || (grp && grp.dlc) || sec.dlc); }
  function itemTp(page, sec, grp, it) { return !!(it.tp || (grp && grp.tp) || sec.tp); }
  // content the viewer switched off under Options (the DLC, the Tarnished Pack)
  function contentHidden(page, sec, grp, it) {
    return (!store.settings.showDlc && itemDlc(page, sec, grp, it)) ||
      (!store.settings.showTp && itemTp(page, sec, grp, it));
  }
  function tagHidden(page, it) {
    if (page.kind !== 'steps' || !it.tags || !it.tags.length) return false;
    var hidden = prof().hiddenTags[page.id] || [];
    if (!hidden.length) return false;
    for (var i = 0; i < it.tags.length; i++) if (hidden.indexOf(it.tags[i]) < 0) return false;
    return true;
  }
  function itemVisible(page, sec, grp, it) {
    if (contentHidden(page, sec, grp, it)) return false;
    return !tagHidden(page, it);
  }
  function units(it) {
    if (it.parts && it.parts.length) {
      var ps = it.parts;
      if (!store.settings.showDlc) ps = ps.filter(function (p) { return !p.dlc || it.dlc; });
      return ps.map(function (p) { return p.k; });
    }
    return [it.k];
  }
  function tally(items, page, sec, grp, acc) {
    acc = acc || { done: 0, total: 0 };
    items.forEach(function (it) {
      if (!itemVisible(page, sec, grp, it)) return;
      units(it).forEach(function (k) { acc.total++; if (isChecked(k)) acc.done++; });
    });
    return acc;
  }
  function tallyGroup(page, sec, g) { return tally(g.items, page, sec, g); }
  function tallySection(page, sec) {
    var acc = tally(sec.items || [], page, sec, null);
    (sec.groups || []).forEach(function (g) { tally(g.items, page, sec, g, acc); });
    return acc;
  }
  function tallyPage(page) {
    var acc = { done: 0, total: 0 };
    page.sections.forEach(function (s) {
      var t = tallySection(page, s);
      acc.done += t.done; acc.total += t.total;
    });
    return acc;
  }
  function tallyOverall() {
    var seen = {}, acc = { done: 0, total: 0 };
    pages.forEach(function (page) {
      if (page.noOverall) return;
      eachItem(page, function (it, s, g) {
        if (contentHidden(page, s, g, it)) return;
        units(it).forEach(function (k) {
          if (seen[k]) return;
          seen[k] = 1; acc.total++; if (isChecked(k)) acc.done++;
        });
      });
    });
    return acc;
  }
  function countHtml(t) {
    var cls = t.total === 0 ? 'count empty' : (t.done === t.total ? 'count done' : 'count');
    var txt = t.total === 0 ? '0' : (t.done === t.total ? 'DONE ' + t.total : t.done + '/' + t.total);
    return '<span class="' + cls + '">' + txt + '</span>';
  }
  function pct(t) { return t.total ? Math.floor((t.done / t.total) * 100) : 0; }

  /* ------------------------------------------------------------------ */
  /* rendering                                                           */
  /* ------------------------------------------------------------------ */

  var cbSeq = 0;
  var cbByKey = {};     // key -> [checkbox elements]
  var rendered = {};    // page id -> pane element
  var panes = $('#panes');
  var tabsEl = $('#tabs');

  function registerCb(k, cb) { (cbByKey[k] = cbByKey[k] || []).push(cb); }

  function renderParts(it, page) {
    if (!it.parts || !it.parts.length) return '';
    var long = it.parts.some(function (p) { return p.t || p.farm || p.miss; });
    var h = '<ul class="parts' + (long ? ' long' : '') + '">';
    it.parts.forEach(function (p) {
      var id = 'cb' + (++cbSeq);
      var extra = [];
      if (p.t) extra.push(md(p.t));
      if (p.miss) extra.push('<span class="miss-text">Missable: ' + md(p.miss) + '</span>');
      if (p.farm) extra.push('<span class="farm-text">Farm: ' + md(p.farm) + '</span>');
      if (p.note) extra.push(md(p.note));
      if (p.verify) extra.push('<span class="verify-text">Unverified: ' + md(p.verify) + '</span>');
      h += '<li class="part' + (p.dlc && !it.dlc ? ' is-dlc' : '') + '" data-k="' + esc(p.k) + '">' +
        '<input type="checkbox" id="' + id + '" data-k="' + esc(p.k) + '">' +
        '<label for="' + id + '"><span class="part-main">' + wikiLink(p.wiki || p.n, esc(p.n)) + '</span>' +
        (p.dlc && !it.dlc ? ' <span class="badge dlc">DLC</span>' : '') +
        (extra.length ? ' <span class="part-extra">&mdash; ' + extra.join(' &middot; ') + '</span>' : '') +
        '</label></li>';
    });
    return h + '</ul>';
  }

  function renderItem(page, sec, grp, it, isRef) {
    var li = el('li', { class: 'item', 'data-k': it.k });
    var id = 'cb' + (++cbSeq);
    var hasParts = it.parts && it.parts.length;
    var dlc = itemDlc(page, sec, grp, it) && !sec.dlc;
    var tp = itemTp(page, sec, grp, it) && !sec.tp;
    if (isRef) {
      var src = byKey[it.k];
      dlc = src && !!src.it.dlc;
      tp = src && !!src.it.tp;
    }
    var badges = '';
    if (dlc) badges += ' <span class="badge dlc">DLC</span>';
    if (tp) badges += ' <span class="badge tp" title="Tarnished Pack (paid add-on)">TP</span>';
    var srcKind = isRef && byKey[it.k] ? byKey[it.k].page.kind : page.kind;
    if (srcKind === 'list' && it.tags) {
      it.tags.forEach(function (t) {
        badges += ' <span class="badge tag ' + esc(t) + '">' + esc(PAGE_TAG_LABELS[t] || t) + '</span>';
      });
    }
    if (it.miss !== undefined) badges += ' <span class="badge miss">Missable</span>';
    if (it.farm && page.id !== 'farming') badges += ' <span class="badge farm">Farm</span>';
    if (it.verify) badges += ' <span class="badge tag verify" title="' + esc(it.verify) + '">?</span>';

    var main;
    if (it.n) {
      main = '<span class="name">' + wikiLink(it.wiki || it.n, esc(it.n)) + '</span>' + badges +
        (it.t ? '<div class="text">' + md(it.t) + '</div>' : '');
    } else {
      main = '<span class="text">' + md(it.t) + '</span>' + badges;
    }
    var extra = [];
    if (it.miss) extra.push('<span class="miss-text"><strong>Missable:</strong> ' + md(it.miss) + '</span>');
    if (it.farm) extra.push('<span class="farm-text"><strong>Farm:</strong> ' + md(it.farm) + '</span>');
    if (it.note) extra.push('<span class="note-text">' + md(it.note) + '</span>');
    if (it.verify) extra.push('<span class="verify-text"><strong>Unverified:</strong> ' + md(it.verify) + '</span>');
    if (isRef && byKey[it.k]) {
      var src = byKey[it.k];
      var trail = [src.page.nav || src.page.title, src.sec.title];
      if (src.grp) trail.push(src.grp.title);
      var anchor = src.page.id + '/' + (src.grp ? src.grp.id : src.sec.id);
      extra.push('<span class="note-text">Found under <a href="#' + esc(anchor) + '">' + trail.map(esc).join(' &rsaquo; ') + '</a></span>');
    }

    li.innerHTML =
      '<input type="checkbox" id="' + id + '" ' + (hasParts ? 'data-parent="' + esc(it.k) + '"' : 'data-k="' + esc(it.k) + '"') + '>' +
      '<div class="item-body"><label class="item-main" for="' + id + '">' + main + '</label>' +
      (extra.length ? '<div class="extra">' + extra.join('') + '</div>' : '') +
      renderParts(it, page) + '</div>';
    if (it.tags) li.dataset.tags = it.tags.join(' ');
    if (itemDlc(page, sec, grp, it)) li.dataset.dlc = '1';
    if (itemTp(page, sec, grp, it) || (isRef && byKey[it.k] && byKey[it.k].it.tp)) li.dataset.tp = '1';
    return li;
  }

  function renderPage(page) {
    var pane = el('section', { class: 'pane', id: 'pane-' + page.id, 'aria-labelledby': 'tab-' + page.id, role: 'tabpanel' });
    var head = el('div', { class: 'pane-head' });
    head.innerHTML = '<h2>' + esc(page.title) + '</h2><span class="page-count"></span><div class="bar" aria-hidden="true"><span></span></div>';
    pane.appendChild(head);
    if (page.intro) pane.appendChild(el('p', { class: 'intro' }, md(page.intro)));

    // toolbar
    var tb = el('div', { class: 'toolbar' });
    tb.innerHTML =
      '<label class="search"><span class="sr-only" hidden>Search</span><input type="search" placeholder="Filter this tab... (press / to focus)" aria-label="Filter ' + esc(page.title) + '"></label>' +
      '<button type="button" class="btn" data-act="expand">Expand all</button>' +
      '<button type="button" class="btn" data-act="collapse">Collapse all</button>';
    if (page.kind === 'steps') {
      var present = {};
      eachItem(page, function (it) { (it.tags || []).forEach(function (t) { present[t] = 1; }); });
      var hidden = prof().hiddenTags[page.id] || [];
      var f = '<div class="filters" role="group" aria-label="Show or hide step types">';
      TAG_GROUPS.forEach(function (g) {
        var tags = g.tags.filter(function (t) { return present[t]; });
        if (!tags.length) return;
        f += '<div class="filter-group"><span class="fg-label">' + g.label + '</span>';
        tags.forEach(function (t) {
          f += '<button type="button" class="chip-toggle" data-tag="' + t + '" aria-pressed="' + (hidden.indexOf(t) < 0) + '">' + TAG_LABELS[t] + '</button>';
        });
        f += '</div>';
      });
      f += '<div class="filter-note">A step is hidden only when every one of its types is switched off. Steps without a type are always shown.</div></div>';
      tb.insertAdjacentHTML('beforeend', f);
    }
    pane.appendChild(tb);

    // table of contents
    var toc = el('ul', { class: 'toc' });
    page.sections.forEach(function (s) {
      var li = el('li', { 'data-sec': s.id, class: s.dlc ? 'toc-dlc' : (s.tp ? 'toc-tp' : null) });
      li.innerHTML = '<a href="#' + page.id + '/' + s.id + '">' + esc(s.title) + '</a> <span class="toc-count"></span>';
      toc.appendChild(li);
    });
    if (page.sections.length > 1) pane.appendChild(toc);

    var body = el('div', { class: 'sections' });
    page.sections.forEach(function (s) {
      var ck = page.id + ':' + s.id;
      var sec = el('div', { class: 'section' + (prof().collapsed[ck] ? ' collapsed' : ''), id: 's-' + page.id + '-' + s.id, 'data-sec': s.id });
      if (s.dlc) sec.dataset.dlc = '1';
      var title = s.wiki ? wikiLink(s.wiki, esc(s.title)) : esc(s.title);
      sec.innerHTML = '<div class="sec-head"><button type="button" class="collapse-btn" data-collapse="' + esc(ck) + '" aria-label="Collapse or expand ' + esc(s.title) + '"></button>' +
        '<h3>' + title + '</h3>' + (s.dlc && !allDlc(page) ? '<span class="badge dlc">DLC</span>' : '') + (s.tp ? '<span class="badge tp">TP</span>' : '') + '<span class="sec-count"></span></div>';
      var meta = [];
      if (s.level) meta.push('<span class="level">Recommended: ' + esc(s.level) + '</span>');
      if (s.note) meta.push(md(s.note));
      if (meta.length) sec.appendChild(el('div', { class: 'sec-meta' }, meta.join(' &middot; ')));
      var sb = el('div', { class: 'sec-body' });
      if (s.items && s.items.length) {
        var ul = el('ul', { class: 'items' });
        s.items.forEach(function (it) { ul.appendChild(renderItem(page, s, null, it, false)); });
        sb.appendChild(ul);
      }
      (s.groups || []).forEach(function (g) {
        var gk = page.id + ':' + s.id + ':' + g.id;
        var gd = el('div', { class: 'group' + (prof().collapsed[gk] ? ' collapsed' : ''), id: 'g-' + page.id + '-' + g.id, 'data-grp': g.id });
        if (g.dlc) gd.dataset.dlc = '1';
        var gt = g.wiki ? wikiLink(g.wiki, esc(g.title)) : esc(g.title);
        gd.innerHTML = '<div class="grp-head"><button type="button" class="collapse-btn" data-collapse="' + esc(gk) + '" aria-label="Collapse or expand ' + esc(g.title) + '"></button>' +
          '<h4>' + gt + '</h4>' + (g.dlc && !s.dlc ? '<span class="badge dlc">DLC</span>' : '') + (g.tp && !s.tp ? '<span class="badge tp">TP</span>' : '') + '<span class="grp-count"></span></div>';
        var gm = [];
        if (g.level) gm.push('<span class="level">Recommended: ' + esc(g.level) + '</span>');
        if (g.note) gm.push(md(g.note));
        if (gm.length) gd.appendChild(el('div', { class: 'grp-meta' }, gm.join(' &middot; ')));
        var gb = el('div', { class: 'grp-body' });
        var gul = el('ul', { class: 'items' });
        g.items.forEach(function (it) { gul.appendChild(renderItem(page, s, g, it, !!s.auto)); });
        gb.appendChild(gul);
        gd.appendChild(gb);
        sb.appendChild(gd);
      });
      sec.appendChild(sb);
      body.appendChild(sec);
    });
    pane.appendChild(body);

    // register checkboxes
    $all('input[type="checkbox"][data-k]', pane).forEach(function (cb) {
      registerCb(cb.dataset.k, cb);
      cb.checked = isChecked(cb.dataset.k);
    });
    $all('input[type="checkbox"][data-parent]', pane).forEach(function (cb) {
      registerCb('parent:' + cb.dataset.parent, cb);
    });

    // wire toolbar
    var search = $('.search input', tb);
    search.addEventListener('input', debounce(function () { applySearch(page, pane, search.value); }, 140));
    tb.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'expand' || b.dataset.act === 'collapse') {
        var collapse = b.dataset.act === 'collapse';
        $all('[data-collapse]', pane).forEach(function (btn) {
          var box = btn.closest('.section, .group');
          box.classList.toggle('collapsed', collapse);
          if (collapse) prof().collapsed[btn.dataset.collapse] = 1; else delete prof().collapsed[btn.dataset.collapse];
        });
        save();
      } else if (b.dataset.tag) {
        var list = prof().hiddenTags[page.id] = prof().hiddenTags[page.id] || [];
        var t = b.dataset.tag, i = list.indexOf(t);
        if (i >= 0) list.splice(i, 1); else list.push(t);
        b.setAttribute('aria-pressed', String(i >= 0));
        save();
        applyVisibility(page, pane);
        refreshPage(page);
        refreshTabs();
      }
    });
    toc.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      goTo(page.id, a.closest('li').dataset.sec);
    });

    panes.appendChild(pane);
    rendered[page.id] = pane;
    refreshAllCheckboxStates(pane);
    applyVisibility(page, pane);
    refreshPage(page);
    return pane;
  }

  function allDlc(page) {
    return page.sections.length > 0 && page.sections.every(function (s) { return s.dlc; });
  }

  function refreshAllCheckboxStates(pane) {
    $all('li.item', pane).forEach(function (li) { syncItemRow(li); });
  }

  function syncItemRow(li) {
    var k = li.dataset.k;
    var cb = li.querySelector(':scope > input[type="checkbox"]');
    var parts = $all('.part', li);
    if (parts.length) {
      var visibleParts = parts.filter(function (p) { return store.settings.showDlc || !p.classList.contains('is-dlc'); });
      var n = 0;
      parts.forEach(function (p) {
        var c = isChecked(p.dataset.k);
        p.classList.toggle('checked', c);
        p.querySelector('input').checked = c;
      });
      visibleParts.forEach(function (p) { if (isChecked(p.dataset.k)) n++; });
      cb.checked = n === visibleParts.length && n > 0;
      cb.indeterminate = n > 0 && n < visibleParts.length;
      li.classList.toggle('checked', cb.checked);
    } else {
      var c = isChecked(k);
      cb.checked = c;
      li.classList.toggle('checked', c);
    }
  }

  function applyVisibility(page, pane) {
    var showDlc = store.settings.showDlc, showTp = store.settings.showTp;
    $all('li.item', pane).forEach(function (li) {
      var hide = (!showDlc && li.dataset.dlc === '1') || (!showTp && li.dataset.tp === '1');
      if (!hide && page.kind === 'steps' && li.dataset.tags) {
        var hidden = prof().hiddenTags[page.id] || [];
        if (hidden.length) {
          var tags = li.dataset.tags.split(' ');
          hide = tags.every(function (t) { return hidden.indexOf(t) >= 0; });
        }
      }
      li.classList.toggle('filtered-out', hide);
    });
    $all('.part.is-dlc', pane).forEach(function (p) { p.classList.toggle('filtered-out', !showDlc); });
    $all('.group', pane).forEach(function (g) {
      g.classList.toggle('filtered-out', !g.querySelector('li.item:not(.filtered-out)'));
    });
    $all('.section', pane).forEach(function (s) {
      s.classList.toggle('filtered-out', !s.querySelector('li.item:not(.filtered-out)'));
    });
    $all('.toc li', pane).forEach(function (li) {
      var s = $('#s-' + page.id + '-' + li.dataset.sec, pane);
      li.classList.toggle('filtered-out', !s || s.classList.contains('filtered-out'));
    });
  }

  function refreshPage(page) {
    var pane = rendered[page.id];
    if (!pane) return;
    var total = tallyPage(page);
    $('.page-count', pane).innerHTML = countHtml(total);
    $('.bar > span', pane).style.width = pct(total) + '%';
    page.sections.forEach(function (s) {
      var secEl = $('#s-' + page.id + '-' + s.id, pane);
      if (!secEl) return;
      var t = tallySection(page, s);
      $('.sec-count', secEl).innerHTML = countHtml(t);
      secEl.classList.toggle('all-done', t.total > 0 && t.done === t.total);
      var tocLi = $('.toc li[data-sec="' + s.id + '"] .toc-count', pane);
      if (tocLi) tocLi.innerHTML = countHtml(t);
      (s.groups || []).forEach(function (g) {
        var gEl = $('#g-' + page.id + '-' + g.id, pane);
        if (!gEl) return;
        var gt = tallyGroup(page, s, g);
        $('.grp-count', gEl).innerHTML = countHtml(gt);
        gEl.classList.toggle('all-done', gt.total > 0 && gt.done === gt.total);
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* tabs & navigation                                                   */
  /* ------------------------------------------------------------------ */

  var SPECIAL = [
    { id: 'faq', nav: 'Help & Sources' },
    { id: 'options', nav: 'Options' }
  ];
  var activeTab = null;

  function buildTabs() {
    tabsEl.innerHTML = '';
    tabsEl.setAttribute('role', 'tablist');
    pages.forEach(function (p) {
      var b = el('button', { type: 'button', class: 'tab', id: 'tab-' + p.id, role: 'tab', 'data-tab': p.id, 'aria-selected': 'false', 'aria-controls': 'pane-' + p.id });
      b.innerHTML = esc(p.nav || p.title) + ' <span class="tab-pct"></span>';
      if (allDlc(p)) b.dataset.dlc = '1';
      tabsEl.appendChild(b);
    });
    tabsEl.appendChild(el('span', { class: 'tab-sep', 'aria-hidden': 'true' }));
    SPECIAL.forEach(function (p) {
      tabsEl.appendChild(el('button', { type: 'button', class: 'tab', id: 'tab-' + p.id, role: 'tab', 'data-tab': p.id, 'aria-selected': 'false', 'aria-controls': 'pane-' + p.id, text: p.nav }));
    });
    tabsEl.addEventListener('click', function (e) {
      var b = e.target.closest('.tab');
      if (b) { activate(b.dataset.tab); history.replaceState(null, '', '#' + b.dataset.tab); }
    });
  }

  function refreshTabs() {
    pages.forEach(function (p) {
      var b = $('#tab-' + p.id);
      if (!b) return;
      var t = tallyPage(p);
      $('.tab-pct', b).textContent = t.total ? pct(t) + '%' : '';
      b.hidden = !store.settings.showDlc && b.dataset.dlc === '1';
    });
    var o = tallyOverall();
    $('#overallProgress').innerHTML = 'Overall ' + countHtml(o) + ' <span class="tab-pct">' + pct(o) + '%</span>';
    $('#profileBadge').textContent = store.current + (prof().journey > 1 ? ' · Journey ' + prof().journey : '');
  }

  function activate(id) {
    var page = pages.filter(function (p) { return p.id === id; })[0];
    if (!page && !SPECIAL.some(function (s) { return s.id === id; })) id = pages.length ? pages[0].id : 'faq';
    if (!rendered[id]) {
      if (id === 'options') renderOptions();
      else if (id === 'faq') renderFaq();
      else renderPage(page);
    }
    $all('.pane', panes).forEach(function (p) { p.hidden = p.id !== 'pane-' + id; });
    $all('.tab', tabsEl).forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === id)); });
    activeTab = id;
    store.settings.lastTab = id;
    saveLocal();  // remembering the tab is not a change worth syncing
    if (id === 'options') refreshOptions();
  }

  function goTo(pageId, secId) {
    activate(pageId);
    var pane = rendered[pageId];
    if (!pane || !secId) { window.scrollTo(0, 0); return; }
    var target = $('#s-' + pageId + '-' + secId, pane) || $('#g-' + pageId + '-' + secId, pane);
    if (!target) return;
    var box = target;
    while (box) {
      if (box.classList && box.classList.contains('collapsed')) {
        box.classList.remove('collapsed');
        var btn = $('[data-collapse]', box);
        if (btn) delete prof().collapsed[btn.dataset.collapse];
      }
      box = box.parentElement;
    }
    save();
    target.scrollIntoView({ block: 'start' });
    history.replaceState(null, '', '#' + pageId + '/' + secId);
  }

  function routeFromHash() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (!h) return false;
    var parts = h.split('/');
    goTo(parts[0], parts[1]);
    return true;
  }

  /* ------------------------------------------------------------------ */
  /* checking                                                            */
  /* ------------------------------------------------------------------ */

  function pageOfKey(k) { return k.split(':')[0]; }

  function updateKeyViews(k, touched) {
    (cbByKey[k] || []).forEach(function (cb) {
      var row = cb.closest('li.item');
      if (row) syncItemRow(row);
    });
    var owner = partOwner[k];
    if (owner) (cbByKey['parent:' + owner.k] || []).forEach(function (cb) { syncItemRow(cb.closest('li.item')); });
    touched[pageOfKey(k)] = 1;
  }

  function applyCheck(k, value, touched) {
    setChecked(k, value);
    updateKeyViews(k, touched);
  }

  function applyLinks(k, touched) {
    if (!store.settings.sync) return;
    var rec = byKey[k];
    if (!rec || !rec.it.links) return;
    rec.it.links.forEach(function (lk) {
      var target = byKey[lk];
      if (target && target.it.parts && target.it.parts.length) {
        target.it.parts.forEach(function (p) { if (!isChecked(p.k)) applyCheck(p.k, true, touched); });
      } else if (!isChecked(lk)) {
        applyCheck(lk, true, touched);
      }
    });
  }

  function afterChange(touched) {
    save();
    pages.forEach(function (p) {
      if (touched[p.id] || p.id === 'farming') refreshPage(p);
    });
    refreshTabs();
  }

  document.addEventListener('change', function (e) {
    var cb = e.target;
    if (!(cb instanceof HTMLInputElement) || cb.type !== 'checkbox') return;
    var touched = {};
    if (cb.dataset.k) {
      applyCheck(cb.dataset.k, cb.checked, touched);
      if (cb.checked) applyLinks(cb.dataset.k, touched);
      afterChange(touched);
    } else if (cb.dataset.parent) {
      var rec = byKey[cb.dataset.parent];
      if (!rec) return;
      var keys = units(rec.it);
      var value = !keys.every(isChecked);
      keys.forEach(function (k) { applyCheck(k, value, touched); });
      afterChange(touched);
    }
  });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-collapse]');
    if (!btn) return;
    var box = btn.closest('.section, .group');
    var c = box.classList.toggle('collapsed');
    if (c) prof().collapsed[btn.dataset.collapse] = 1; else delete prof().collapsed[btn.dataset.collapse];
    save();
  });

  /* ------------------------------------------------------------------ */
  /* search                                                              */
  /* ------------------------------------------------------------------ */

  var origHtml = new WeakMap();
  function clearMarks(pane) {
    $all('.item-main, .parts', pane).forEach(function (n) {
      if (origHtml.has(n)) { n.innerHTML = origHtml.get(n); origHtml.delete(n); }
    });
  }
  function highlight(node, q) {
    if (!origHtml.has(node)) origHtml.set(node, node.innerHTML);
    var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
    var texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(function (t) {
      var f = fold(t.nodeValue);
      var i = f.indexOf(q);
      if (i < 0 || f.length !== t.nodeValue.length) {
        if (i < 0) return;
      }
      var frag = document.createDocumentFragment();
      var pos = 0, src = t.nodeValue;
      while (i >= 0) {
        frag.appendChild(document.createTextNode(src.slice(pos, i)));
        var m = document.createElement('mark');
        m.textContent = src.slice(i, i + q.length);
        frag.appendChild(m);
        pos = i + q.length;
        i = f.indexOf(q, pos);
      }
      frag.appendChild(document.createTextNode(src.slice(pos)));
      t.parentNode.replaceChild(frag, t);
    });
  }
  function applySearch(page, pane, raw) {
    var q = fold(raw.trim());
    clearMarks(pane);
    pane.classList.toggle('searching', !!q);
    var items = $all('li.item', pane);
    items.forEach(function (li) {
      if (!q) { li.classList.remove('search-miss'); return; }
      var hit = fold(li.textContent).indexOf(q) >= 0;
      li.classList.toggle('search-miss', !hit);
      if (hit) {
        var main = $('.item-main', li); if (main) highlight(main, q);
        var parts = $('.parts', li); if (parts) highlight(parts, q);
      }
    });
    $all('.group', pane).forEach(function (g) {
      g.classList.toggle('search-miss', !!q && !g.querySelector('li.item:not(.search-miss)'));
      if (q) g.classList.remove('collapsed');
    });
    $all('.section', pane).forEach(function (s) {
      s.classList.toggle('search-miss', !!q && !s.querySelector('li.item:not(.search-miss)'));
      if (q) s.classList.remove('collapsed');
    });
    if (!q) {
      // restore collapse state after a search is cleared
      $all('[data-collapse]', pane).forEach(function (btn) {
        btn.closest('.section, .group').classList.toggle('collapsed', !!prof().collapsed[btn.dataset.collapse]);
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* dialog                                                              */
  /* ------------------------------------------------------------------ */

  function ask(title, html, buttons) {
    var d = $('#dialog');
    $('#dialogTitle').textContent = title;
    $('#dialogContent').innerHTML = html;
    var acts = $('#dialogActions');
    acts.innerHTML = '';
    buttons.forEach(function (b) {
      acts.appendChild(el('button', { class: 'btn ' + (b.cls || ''), value: b.value, text: b.label }));
    });
    return new Promise(function (resolve) {
      d.addEventListener('close', function onClose() {
        d.removeEventListener('close', onClose);
        var input = $('#dialogContent input');
        resolve({ value: d.returnValue, input: input ? input.value.trim() : null });
      });
      d.returnValue = '';
      d.showModal();
      var inp = $('#dialogContent input');
      if (inp) { inp.focus(); inp.select(); }
    });
  }

  /* ------------------------------------------------------------------ */
  /* options                                                             */
  /* ------------------------------------------------------------------ */

  function renderOptions() {
    var pane = el('section', { class: 'pane', id: 'pane-options', role: 'tabpanel' });
    pane.innerHTML =
      '<div class="pane-head"><h2>Options</h2></div>' +
      '<div class="opt-grid">' +
      '<div class="opt-label">Theme</div><div class="opt-row"><select id="optTheme"><option value="dark">Dark (Elden gold)</option><option value="light">Light (parchment)</option></select></div>' +
      '<div class="opt-label">Profile<small>Use one profile per character.</small></div>' +
      '<div class="opt-row"><select id="optProfile" aria-label="Active profile"></select>' +
      '<button class="btn" id="profAdd" type="button">Add</button><button class="btn" id="profRename" type="button">Rename</button>' +
      '<button class="btn danger" id="profDelete" type="button">Delete</button></div>' +
      '<div class="opt-label">Next journey (NG+)<small>Clears Walkthrough, DLC Walkthrough, NPC Quests and Bosses; keeps collections and achievements.</small></div>' +
      '<div class="opt-row"><button class="btn" id="profNg" type="button">Begin next journey</button><span id="journeyInfo"></span></div>' +
      '<div class="opt-label">Shadow of the Erdtree<small>Hide everything from the DLC if you do not own it yet.</small></div>' +
      '<div class="opt-row"><label class="switch"><input type="checkbox" id="optDlc"> Show DLC content</label></div>' +
      '<div class="opt-label">Tarnished Pack<small>The small paid add-on from patch 1.17 (included in the Switch 2 Tarnished Edition): two starting classes, 8 armaments, 4 armor sets, 3 Torrent skins and 2 NPC invasions. Off by default.</small></div>' +
      '<div class="opt-row"><label class="switch"><input type="checkbox" id="optTp"> Show Tarnished Pack content</label></div>' +
      '<div class="opt-label">Walkthrough sync<small>Checking a walkthrough, quest or boss step also checks the items it awards on the collection tabs.</small></div>' +
      '<div class="opt-row"><label class="switch"><input type="checkbox" id="optSync"> Auto-check awarded items</label></div>' +
      '<div class="opt-label">Unverified facts<small>Entries where the sources disagree are marked with a "?" and an explanation.</small></div>' +
      '<div class="opt-row"><label class="switch"><input type="checkbox" id="optVerify"> Show unverified markers</label></div>' +
      '<div class="opt-label">Backup<small>Progress is saved in this browser. Export it for a backup or to move it to another device.</small><small id="cloudInfo"></small></div>' +
      '<div class="opt-row"><button class="btn" id="expFile" type="button">Export file</button><button class="btn" id="impFile" type="button">Import file</button>' +
      '<button class="btn" id="expText" type="button">Copy to text box</button><button class="btn" id="impText" type="button">Import from text box</button></div>' +
      '<div></div><div><textarea id="profileText" spellcheck="false" placeholder="Exported data appears here; paste data here to import it."></textarea></div>' +
      '<div class="opt-label">Reset<small>Unchecks everything in the active profile.</small></div>' +
      '<div class="opt-row"><button class="btn danger" id="profReset" type="button">Reset this profile</button></div>' +
      '</div>';
    panes.appendChild(pane);
    rendered.options = pane;

    $('#optTheme').addEventListener('change', function () {
      store.settings.theme = this.value;
      document.documentElement.dataset.theme = this.value;
      save();
    });
    $('#optProfile').addEventListener('change', function () { switchProfile(this.value); });
    $('#optDlc').addEventListener('change', function () { store.settings.showDlc = this.checked; save(); rerenderAll(); });
    $('#optTp').addEventListener('change', function () { store.settings.showTp = this.checked; save(); rerenderAll(); });
    $('#optSync').addEventListener('change', function () { store.settings.sync = this.checked; save(); });
    $('#optVerify').addEventListener('change', function () {
      store.settings.showVerify = this.checked; save();
      document.body.classList.toggle('hide-verify', !this.checked);
    });
    $('#profAdd').addEventListener('click', function () {
      ask('Add profile', '<input type="text" maxlength="40" placeholder="Character name">', [
        { label: 'Cancel', value: 'cancel' }, { label: 'Add', value: 'ok', cls: 'primary' }
      ]).then(function (r) {
        if (r.value !== 'ok' || !r.input) return;
        if (store.profiles[r.input]) { toast('A profile with that name already exists.'); return; }
        store.profiles[r.input] = newProfile();
        switchProfile(r.input);
      });
    });
    $('#profRename').addEventListener('click', function () {
      ask('Rename profile', '<input type="text" maxlength="40" value="' + esc(store.current) + '">', [
        { label: 'Cancel', value: 'cancel' }, { label: 'Rename', value: 'ok', cls: 'primary' }
      ]).then(function (r) {
        if (r.value !== 'ok' || !r.input || r.input === store.current) return;
        if (store.profiles[r.input]) { toast('A profile with that name already exists.'); return; }
        store.profiles[r.input] = store.profiles[store.current];
        delete store.profiles[store.current];
        store.current = r.input;
        saveNow(); refreshOptions(); refreshTabs();
      });
    });
    $('#profDelete').addEventListener('click', function () {
      if (Object.keys(store.profiles).length < 2) { toast('You need at least one profile.'); return; }
      ask('Delete profile', '<p>Delete the profile <strong>' + esc(store.current) + '</strong> and all its progress? This cannot be undone.</p>', [
        { label: 'Cancel', value: 'cancel' }, { label: 'Delete', value: 'ok', cls: 'danger' }
      ]).then(function (r) {
        if (r.value !== 'ok') return;
        delete store.profiles[store.current];
        switchProfile(Object.keys(store.profiles)[0]);
      });
    });
    $('#profNg').addEventListener('click', function () {
      ask('Begin next journey?', '<p>This clears your progress on the Walkthrough, DLC Walkthrough, NPC Quests and Bosses tabs of <strong>' +
        esc(store.current) + '</strong>. Collections and achievements are kept. Consider exporting a backup first.</p>', [
        { label: 'Cancel', value: 'cancel' }, { label: 'Begin journey ' + (prof().journey + 1), value: 'ok', cls: 'danger' }
      ]).then(function (r) {
        if (r.value !== 'ok') return;
        var c = prof().checked;
        Object.keys(c).forEach(function (k) { if (JOURNEY_PAGES[pageOfKey(k)]) delete c[k]; });
        prof().journey++;
        saveNow(); rerenderAll(); toast('Journey ' + prof().journey + ' begins.');
      });
    });
    $('#profReset').addEventListener('click', function () {
      ask('Reset profile?', '<p>Uncheck <strong>everything</strong> in ' + esc(store.current) + '? This cannot be undone.</p>', [
        { label: 'Cancel', value: 'cancel' }, { label: 'Reset', value: 'ok', cls: 'danger' }
      ]).then(function (r) {
        if (r.value !== 'ok') return;
        store.profiles[store.current] = newProfile();
        saveNow(); rerenderAll();
      });
    });
    $('#expText').addEventListener('click', function () {
      var t = $('#profileText');
      t.value = exportJson();
      t.select();
      if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(function () { toast('Copied to clipboard.'); }, function () {});
    });
    $('#impText').addEventListener('click', function () { importJson($('#profileText').value); });
    $('#expFile').addEventListener('click', function () {
      var blob = new Blob([exportJson()], { type: 'application/json' });
      var a = el('a', { href: URL.createObjectURL(blob), download: 'elden-ring-cheat-sheet-' + new Date().toISOString().slice(0, 10) + '.json' });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    $('#impFile').addEventListener('click', function () { $('#fileInput').click(); });
    $('#fileInput').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () { importJson(String(r.result)); };
      r.readAsText(f);
      this.value = '';
    });
  }

  function refreshOptions() {
    if (!rendered.options) return;
    $('#optTheme').value = store.settings.theme;
    var sel = $('#optProfile');
    sel.innerHTML = '';
    Object.keys(store.profiles).forEach(function (n) {
      sel.appendChild(el('option', { value: n, text: n, selected: n === store.current }));
    });
    $('#optDlc').checked = store.settings.showDlc;
    $('#optTp').checked = store.settings.showTp;
    $('#optSync').checked = store.settings.sync;
    $('#optVerify').checked = store.settings.showVerify;
    $('#journeyInfo').textContent = 'Current journey: ' + prof().journey;
    $('#expFile').hidden = isArtifact;  // downloads are blocked in the artifact frame
    $('#cloudInfo').textContent = cloudDoc ? 'Progress is also saved to your claude.ai account.' : '';
  }

  function exportJson() {
    return JSON.stringify({ app: 'elden-ring-cheat-sheet', version: 1, exported: new Date().toISOString(), current: store.current, profiles: store.profiles }, null, 1);
  }
  function importJson(text) {
    var obj;
    try { obj = JSON.parse(text); } catch (e) { toast('That is not valid exported data.'); return; }
    if (!obj || typeof obj.profiles !== 'object') { toast('No profiles found in that data.'); return; }
    var names = Object.keys(obj.profiles);
    ask('Import profiles', '<p>Import ' + names.length + ' profile(s): <strong>' + names.map(esc).join(', ') +
      '</strong>? Profiles with the same name are replaced; others are kept.</p>', [
      { label: 'Cancel', value: 'cancel' }, { label: 'Import', value: 'ok', cls: 'primary' }
    ]).then(function (r) {
      if (r.value !== 'ok') return;
      names.forEach(function (n) { store.profiles[n] = obj.profiles[n]; });
      store = normalizeStore(store);
      if (obj.current && store.profiles[obj.current]) store.current = obj.current;
      saveNow(); rerenderAll(); toast('Imported.');
    });
  }

  function switchProfile(name) {
    store.current = name;
    saveNow();
    rerenderAll();
  }

  function rerenderAll() {
    var keep = activeTab;
    Object.keys(rendered).forEach(function (id) {
      if (id === 'options' || id === 'faq') return;
      rendered[id].remove();
      delete rendered[id];
    });
    cbByKey = {};
    document.body.classList.toggle('hide-completed', !!prof().hideCompleted);
    $('#toggleHideCompleted').setAttribute('aria-pressed', String(!!prof().hideCompleted));
    refreshTabs();
    activate(keep || (pages[0] && pages[0].id));
    refreshOptions();
  }

  /* ------------------------------------------------------------------ */
  /* help & sources                                                      */
  /* ------------------------------------------------------------------ */

  function renderFaq() {
    var rows = pages.map(function (p) {
      var n = 0, ref = 0;
      eachItem(p, function (it, s) {
        var c = it.parts && it.parts.length ? it.parts.length : 1;
        if (s.auto) ref += c; else n += c;
      });
      var label = n ? String(n) : '';
      if (ref) label += (n ? ' + ' : '') + ref + ' from other tabs';
      if (p.noOverall) label += ' (not in overall)';
      return '<tr><td>' + esc(p.title) + '</td><td class="num">' + label + '</td></tr>';
    }).join('') + '<tr><th>Counted in the overall progress</th><th class="num">' + tallyOverall().total + '</th></tr>';
    var pane = el('section', { class: 'pane faq', id: 'pane-faq', role: 'tabpanel' });
    pane.innerHTML =
      '<div class="pane-head"><h2>Help &amp; Sources</h2></div>' +
      '<h3>How do I use this?</h3>' +
      '<p>Follow the <strong>Walkthrough</strong> tab region by region (it is ordered along a recommended route, and NPC questline steps are placed where they must happen), then the <strong>DLC Walkthrough</strong>. ' +
      'The collection tabs (Weapons, Armor, Talismans, Spells, Ashes of War, Spirit Ashes, Upgrades, Collectibles) list every item with every way to get it, so you can hunt down whatever you missed. ' +
      'NPC Quests has each questline step by step, Bosses lists every boss placement, and Achievements covers all achievements and the six endings.</p>' +
      '<p>Use the filter box on each tab to search (press <kbd>/</kbd>), the collapse buttons to fold regions away, and the <em>Hide completed</em> button (or <kbd>H</kbd>) to only see what is left. On walkthrough-style tabs, the type buttons hide whole categories of steps.</p>' +
      '<h3>What do the markers mean?</h3><ul>' +
      '<li><span class="badge miss">Missable</span> can be permanently lost in a playthrough; the red text says how.</li>' +
      '<li><span class="badge farm">Farm</span> drops from enemies and may take a while; the teal text says where to farm it. Every such item is also collected on the Farming tab.</li>' +
      '<li><span class="badge dlc">DLC</span> Shadow of the Erdtree content (hide it under Options if you do not own the DLC).</li>' +
      '<li><span class="badge tp">TP</span> Tarnished Pack content (the small paid add-on from patch 1.17, built into the Switch 2 Tarnished Edition). Hidden until you switch it on under Options.</li>' +
      '<li><span class="badge tag verify">?</span> the sources disagreed on a detail and it could not be settled; the purple text explains what to double-check.</li></ul>' +
      '<h3>How is my progress saved?</h3>' +
      '<p>In your browser\'s local storage, per profile. Clearing site data deletes it, so use <em>Options &rarr; Export</em> for backups or to move progress to another device. When this page is opened as a claude.ai artifact while you are signed in, progress is also saved privately to your claude.ai account and follows you to your other devices; nothing is sent anywhere else.</p>' +
      '<h3>Can I track several characters? What about NG+?</h3>' +
      '<p>Yes: add one profile per character under Options. <em>Begin next journey</em> clears the playthrough tabs (Walkthrough, DLC, NPC Quests, Bosses) but keeps collections and achievements, which carry over to NG+ in the game.</p>' +
      '<h3>Where does the data come from?</h3>' +
      '<p>Every list was compiled from several independent sources and cross-checked: anything missing or different in one source was settled with a third, and anything still disputed is marked with a <span class="badge tag verify">?</span>. ' +
      'The cross-check reports are in the <code>research/</code> folder next to this page.</p><ul>' +
      '<li><a href="https://eldenring.wiki.fextralife.com/" target="_blank" rel="noopener">Elden Ring Wiki (Fextralife)</a>: item, boss and NPC pages; Game Progress Route and Shadow Lands Game Progress Route. All item links point here.</li>' +
      '<li><a href="https://eldenring.wiki.gg/" target="_blank" rel="noopener">Elden Ring Wiki (wiki.gg)</a>, content under CC BY-SA.</li>' +
      '<li><a href="https://roundtablehold.net/" target="_blank" rel="noopener">Roundtable Guides</a> (Ben Lambeth and contributors, GPL-3.0): used as a fact source.</li>' +
      '<li><a href="https://scripterswar.com/EldenRing/completion" target="_blank" rel="noopener">scripterswar Elden Ring completion checklist</a> (RainingChain and contributors): item lists and counts.</li>' +
      '<li>Community NPC questline guides by u/Stellarwand and u/firesynth, by Tolnin, and the "All Elden Ring side quests in order" document.</li>' +
      '<li>The <a href="https://www.wow-pro.com/elden-ring-100-walkthrough-ultimate-guide/" target="_blank" rel="noopener">WoW-Pro Elden Ring 100% walkthrough</a>.</li>' +
      '<li>Tarnished Pack: the wiki.gg item pages and patch 1.17 notes and Fextralife\'s Tarnished Pack page, checked against item-location guides from Game Rant, PC Gamer, KeenGamer and AllThings.How.</li></ul>' +
      '<p>Layout and features are modelled on the <a href="https://zkjellberg.github.io/dark-souls-3-cheat-sheet/" target="_blank" rel="noopener">Dark Souls 3 Cheat Sheet</a> (MIT) and its Dark Souls 1 and 2 siblings.</p>' +
      '<h3>How can I fix or add something?</h3>' +
      '<p>All content lives in <code>data/*.yaml</code>; see <code>SCHEMA.md</code>. Run <code>python tools/build.py</code> to validate and rebuild <code>js/data.js</code>.</p>' +
      '<h3>What is in here?</h3><table class="stats-table"><thead><tr><th>Tab</th><th>Checkboxes</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="intro">Data built ' + esc(DATA.built || 'unknown') + '. ELDEN RING is a trademark of FromSoftware and Bandai Namco; this is an unofficial fan checklist.</p>';
    panes.appendChild(pane);
    rendered.faq = pane;
  }

  /* ------------------------------------------------------------------ */
  /* global controls                                                     */
  /* ------------------------------------------------------------------ */

  var hideBtn = $('#toggleHideCompleted');
  function setHideCompleted(v) {
    prof().hideCompleted = v;
    document.body.classList.toggle('hide-completed', v);
    hideBtn.setAttribute('aria-pressed', String(v));
    save();
  }
  hideBtn.addEventListener('click', function () { setHideCompleted(!prof().hideCompleted); });

  var topBtn = $('#backToTop');
  topBtn.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  window.addEventListener('scroll', debounce(function () {
    topBtn.classList.toggle('show', window.scrollY > 600);
  }, 60), { passive: true });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') {
      var pane = rendered[activeTab];
      var s = pane && $('.search input', pane);
      if (s) { e.preventDefault(); s.focus(); }
    } else if (e.key === 'h' || e.key === 'H') {
      setHideCompleted(!prof().hideCompleted);
    }
  });
  window.addEventListener('hashchange', routeFromHash);
  function adoptStore(json) {
    try { store = normalizeStore(JSON.parse(json)); } catch (err) { return false; }
    document.documentElement.dataset.theme = store.settings.theme;
    document.body.classList.toggle('hide-verify', !store.settings.showVerify);
    rerenderAll();
    return true;
  }
  // Keep several open browser tabs in step: adopt progress saved by another tab.
  window.addEventListener('storage', function (e) {
    if (e.key !== STORE_KEY || !e.newValue) return;
    adoptStore(e.newValue);
  });

  /* ------------------------------------------------------------------ */
  /* cloud save                                                          */
  /* ------------------------------------------------------------------ */
  // Only when the page is hosted as a claude.ai artifact that declares the db and user
  // capabilities: progress is then also kept in a private per-person document, so it follows
  // the viewer to other devices. Anywhere else window.claude is missing and nothing happens.

  var isArtifact = !!(window.claude && typeof window.claude.use === 'function');
  var bootSavedAt = store.savedAt || 0;
  var cloudDoc = null, cloudTimer = null, cloudBusy = false, cloudAgain = false, cloudLoaded = false;
  function cloudPush() {
    if (!cloudDoc) return;
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(cloudWrite, 1500);
  }
  function cloudWrite() {
    if (!cloudDoc) return;
    if (cloudBusy) { cloudAgain = true; return; }
    cloudBusy = true;
    var doc = cloudDoc;
    Promise.resolve()
      .then(function () { return doc.set({ store: JSON.stringify(store), savedAt: store.savedAt || Date.now() }); })
      .catch(function () {
        cloudDoc = null;
        toast('Could not save to your claude.ai account; progress is still kept in this browser.');
      })
      .then(function () {
        cloudBusy = false;
        if (cloudAgain) { cloudAgain = false; cloudWrite(); }
      });
  }
  function cloudInit() {
    var c = window.claude;
    if (!c || typeof c.use !== 'function') return;
    Promise.all([c.use('db'), c.use('user')]).then(function (r) {
      var db = r[0], user = r[1];
      if (!db || !user) return null;
      return Promise.resolve(user.id()).then(function (id) {
        if (!id) return;
        var doc = db.doc('data/users/' + id + '/progress');
        doc.onSnapshot(function (snap) {
          var remote = snap.exists ? snap.data() : null;
          var fromCache = !!(snap.metadata && snap.metadata.fromCache);
          // Until the account copy has been read, compare with what this browser had at load,
          // so a tick made in the first moments on a new device cannot overwrite it.
          var mine = cloudLoaded ? (store.savedAt || 0) : bootSavedAt;
          if (remote && typeof remote.store === 'string' && (remote.savedAt || 0) > mine) {
            if (adoptStore(remote.store)) {
              store.savedAt = remote.savedAt;
              saveNow();
              if (!cloudLoaded) toast('Loaded your progress from your claude.ai account.');
            }
          }
          if (!fromCache && !cloudDoc) {
            // A confirmed server answer: from now on changes are written back.
            cloudDoc = doc;
            cloudLoaded = true;
            if ((!remote || (remote.savedAt || 0) < (store.savedAt || 0)) && store.savedAt) cloudWrite();
            refreshOptions();
          }
        }, function () { cloudDoc = null; });
      });
    }).catch(function () { cloudDoc = null; });
  }

  /* ------------------------------------------------------------------ */
  /* boot                                                                */
  /* ------------------------------------------------------------------ */

  document.documentElement.dataset.theme = store.settings.theme;
  document.body.classList.toggle('hide-verify', !store.settings.showVerify);
  document.body.classList.toggle('hide-completed', !!prof().hideCompleted);
  hideBtn.setAttribute('aria-pressed', String(!!prof().hideCompleted));
  buildTabs();
  setTimeout(cloudInit, 0);
  refreshTabs();
  if (!pages.length) {
    panes.appendChild(el('p', { class: 'notice warn' }, 'No checklist data found. Run <code>python tools/build.py</code> to generate <code>js/data.js</code>.'));
  }
  if (!routeFromHash()) activate(store.settings.lastTab || (pages[0] && pages[0].id) || 'faq');
})();
