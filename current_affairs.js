/* Pariksha — Standalone Isolated Current Affairs Module (v88)
 * Reads ONLY window.CA_2026 (current_affairs_2026.js).
 * Stores progress ONLY in localStorage['pariksha_ca_v1'].
 * NEVER mixes into static GS banks (ALLQ, MPSI, MP, HPROF, etc.) or pk1 history/mistakes,
 * so outdated Current Affairs can be cleanly replaced by swapping current_affairs_2026.js.
 */
(function(){
  'use strict';

  var CA_KEY = 'pariksha_ca_v1';
  var STATIC_COUNTS = { mp: 391, india: 464, intl: 145, speedy_mcq: 787, speedy_liner: 858 };
  var CA_SCRIPTS = ['./current_affairs_2026.js', './speedy_ca_2026.js', './speedy_monthly_2026.js'];
  var _caLoadState = 0; // 0=idle, 1=loading, 2=loaded
  var _caLoadCallbacks = [];

  function loadScriptOnce(src){
    return new Promise(function(resolve){
      if(document.querySelector('script[data-ca-src="' + src + '"]')) return resolve(true);
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.setAttribute('data-ca-src', src);
      s.onload = function(){ resolve(true); };
      s.onerror = function(){ resolve(false); };
      document.head.appendChild(s);
    });
  }

  function ensureCaLoaded(cb){
    if(window.CA_2026 && window.SPEEDY_CA_2026 && window.SPEEDY_MONTHLY_2026){
      _caLoadState = 2;
      if(cb) cb(true);
      return;
    }
    if(cb) _caLoadCallbacks.push(cb);
    if(_caLoadState === 1) return;
    _caLoadState = 1;
    Promise.all(CA_SCRIPTS.map(loadScriptOnce)).then(function(){
      _caLoadState = (window.CA_2026 && window.SPEEDY_CA_2026 && window.SPEEDY_MONTHLY_2026) ? 2 : 0;
      var q = _caLoadCallbacks.slice();
      _caLoadCallbacks = [];
      updateHomeBanner();
      q.forEach(function(fn){ try{ fn(_caLoadState === 2); }catch(_){} });
    });
  }
  var SUBS = [
    { key: 'mp',            icon: '🏛️', en: 'MP Special',              hi: 'म.प्र. विशेष',             color: '#ea580c' },
    { key: 'india',         icon: '🇮🇳', en: 'India & National',        hi: 'भारत एवं राष्ट्रीय',        color: '#0284c7' },
    { key: 'intl',          icon: '🌍', en: 'International',           hi: 'अंतरराष्ट्रीय',             color: '#7c3aed' },
    { key: 'speedy_mcq',    icon: '⚡', en: 'SPEEDY CURRENT MCQs',     hi: 'SPEEDY CURRENT MCQs',      color: '#059669' },
    { key: 'speedy_liner',  icon: '📅', en: 'SPEEDY CURRENT One Liners', hi: 'SPEEDY CURRENT One Liners', color: '#d97706' }
  ];
  var VALID_SUBS = ['mp', 'india', 'intl', 'speedy_mcq', 'speedy_liner', 'bm', 'wrong'];
  var FMT_LABELS = {
    single_fact:     ['Single Fact', 'एकल तथ्य'],
    statement_based: ['Statement', 'कथन आधारित'],
    negative_not:    ['NOT / False', 'नहीं / असत्य'],
    match_pair:      ['Match Pair', 'सुमेलित']
  };

  function getSpeedy(){
    var sp = window.SPEEDY_CA_2026;
    if(!sp || typeof sp !== 'object') return { meta: { period: 'Apr–Nov 2026', total: 0 }, mcqs: [], oneliners: [] };
    return {
      meta: sp.meta || { period: 'Apr–Nov 2026', total: (sp.mcqs || []).length },
      mcqs: Array.isArray(sp.mcqs) ? sp.mcqs : [],
      oneliners: Array.isArray(sp.oneliners) ? sp.oneliners : []
    };
  }

  function getSpeedyMonthly(){
    var sm = window.SPEEDY_MONTHLY_2026;
    if(!sm || typeof sm !== 'object') return { meta: { period: 'Jun–Nov 2026', total: 0 }, months: [], mcqs: [] };
    return {
      meta: sm.meta || { period: 'Jun–Nov 2026', total: (sm.mcqs || []).length },
      months: Array.isArray(sm.months) ? sm.months : [],
      mcqs: Array.isArray(sm.mcqs) ? sm.mcqs : []
    };
  }

  function getData(){
    var d = window.CA_2026;
    var sp = getSpeedy();
    var smm = getSpeedyMonthly();
    var base = (d && typeof d === 'object') ? d : { meta: { period: 'Jul–Dec 2026', verified: '29 Dec 2026', total: 0, counts: {mp:0,india:0,intl:0} }, mp: [], india: [], intl: [] };
    var mp = base.mp || [], india = base.india || [], intl = base.intl || [];
    var sm = sp.mcqs || [], sl = smm.mcqs || [];
    return {
      meta: {
        period: (base.meta && base.meta.period) || 'Jul–Dec 2026',
        verified: (base.meta && base.meta.verified) || '29 Dec 2026',
        total: (mp.length + india.length + intl.length + sm.length + sl.length) || (STATIC_COUNTS.mp + STATIC_COUNTS.india + STATIC_COUNTS.intl + STATIC_COUNTS.speedy_mcq + STATIC_COUNTS.speedy_liner),
        counts: { mp: mp.length, india: india.length, intl: intl.length, speedy_mcq: sm.length, speedy_liner: sl.length }
      },
      mp: mp,
      india: india,
      intl: intl,
      speedy_mcq: sm,
      speedy_liner: sl,
      speedy_months: smm.months || []
    };
  }

  function isHi(){
    try{
      var hl = (document.documentElement.getAttribute('lang') || '').toLowerCase();
      if(hl === 'hi') return true;
      if(hl === 'en'){
        var b0 = document.getElementById('lgBtn');
        if(b0 && (b0.textContent || '').trim().toUpperCase() === 'EN') return true;
        return false;
      }
      var btn = document.getElementById('lgBtn');
      if(btn && (btn.textContent || '').trim().toUpperCase() === 'EN') return true;
      var pk = JSON.parse(localStorage.getItem('pk1') || '{}');
      if(pk && pk.lang === 'hi') return true;
    }catch(_){}
    return state && state.lang === 'hi';
  }

  function t(en, hi){
    return (state && state.lang === 'hi') ? hi : en;
  }

  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  function defaultStore(){
    return {
      v: 1,
      period: (getData().meta && getData().meta.period) || 'Jul–Dec 2026',
      ans: {},      // id -> { c: chosenIdx, ok: bool, ts: ms }
      bm: {},       // id -> 1
      wrong: {},    // id -> 1
      streak: 0,
      bestStreak: 0,
      scoring: 'mpsi', // 'mpsi' (+3/-1) or 'std' (+1/-0.33)
      lastSub: 'mp'
    };
  }

  function loadStore(){
    try{
      var raw = localStorage.getItem(CA_KEY);
      if(!raw) return defaultStore();
      var p = JSON.parse(raw);
      if(!p || typeof p !== 'object') return defaultStore();
      p.ans = p.ans || {};
      p.bm = p.bm || {};
      p.wrong = p.wrong || {};
      p.scoring = (p.scoring === 'std') ? 'std' : 'mpsi';
      p.lastSub = (VALID_SUBS.indexOf(p.lastSub) !== -1 && p.lastSub !== 'bm' && p.lastSub !== 'wrong') ? p.lastSub : 'mp';
      p.streak = Number(p.streak) || 0;
      p.bestStreak = Number(p.bestStreak) || 0;
      return p;
    }catch(_){
      return defaultStore();
    }
  }

  function saveStore(){
    try{ localStorage.setItem(CA_KEY, JSON.stringify(store)); }catch(_){}
    updateHomeBanner();
  }

  var store = loadStore();
  var state = {
    open: false,
    view: 'hub', // 'hub' | 'quiz' | 'summary'
    lang: (function(){
      try{
        var b = document.getElementById('lgBtn');
        if(b && /हिं/.test(b.textContent || '') && b.classList && b.classList.contains('on')) return 'hi';
        if(localStorage.getItem('pk_lang') === 'hi') return 'hi';
      }catch(_){}
      return 'en';
    })(),
    activeSub: store.lastSub || 'mp', // 'mp' | 'india' | 'intl' | 'bm' | 'wrong'
    cat: 'ALL',
    diff: 'ALL',
    fmt: 'ALL',
    count: 20,
    unseenOnly: false,
    shuffle: true,
    search: '',
    // Quiz session
    deck: [],
    idx: 0,
    sessionAns: {}, // id -> chosenIdx
    score: 0,
    right: 0,
    wrongCount: 0,
    skipped: 0
  };

  function allIndex(){
    var d = getData();
    var map = {};
    ['mp','india','intl','speedy_mcq','speedy_liner'].forEach(function(k){
      (d[k] || []).forEach(function(q){ map[q.id] = { q: q, sub: k }; });
    });
    return map;
  }

  function getSubItems(subKey){
    var d = getData();
    if(subKey === 'mp' || subKey === 'india' || subKey === 'intl' || subKey === 'speedy_mcq' || subKey === 'speedy_liner'){
      return (d[subKey] || []).slice();
    }
    var idx = allIndex();
    var ids = Object.keys(subKey === 'bm' ? store.bm : store.wrong);
    var out = [];
    ids.forEach(function(id){ if(idx[id]) out.push(idx[id].q); });
    return out;
  }

  function getSubStats(subKey){
    var items = getSubItems(subKey);
    var attempted = 0, correct = 0, wrong = 0, bm = 0;
    items.forEach(function(q){
      var a = store.ans[q.id];
      if(a){ attempted++; if(a.ok) correct++; else wrong++; }
      if(store.bm[q.id]) bm++;
    });
    return { total: items.length, attempted: attempted, correct: correct, wrong: wrong, bm: bm };
  }

  function getCategories(subKey){
    if(subKey === 'speedy_liner'){
      var ms = getData().speedy_months || [];
      if(ms.length) return ms.map(function(m){ return { name: m.name, hi: m.hi, short: m.short, count: m.count }; });
    }
    var items = getSubItems(subKey);
    var counts = {};
    items.forEach(function(q){ counts[q.c] = (counts[q.c] || 0) + 1; });
    return Object.keys(counts).sort(function(a,b){ return counts[b]-counts[a]; }).map(function(k){
      return { name: k, count: counts[k] };
    });
  }

  function filteredItems(){
    var items = getSubItems(state.activeSub);
    var srch = (state.search || '').trim().toLowerCase();
    return items.filter(function(q){
      if(state.cat !== 'ALL' && q.c !== state.cat) return false;
      if(state.diff !== 'ALL' && q.d !== state.diff) return false;
      if(state.fmt !== 'ALL' && q.f !== state.fmt) return false;
      if(state.unseenOnly && store.ans[q.id]) return false;
      if(srch){
        var hay = (q.q + ' ' + q.qh + ' ' + q.c + ' ' + q.e + ' ' + q.eh + ' ' + q.o.join(' ') + ' ' + q.oh.join(' ')).toLowerCase();
        if(hay.indexOf(srch) === -1) return false;
      }
      return true;
    });
  }

  function shuffleArr(arr){
    var a = arr.slice();
    for(var i = a.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function scoringVals(){
    return store.scoring === 'std'
      ? { pos: 1, neg: -1/3, label: '+1 / −⅓' }
      : { pos: 3, neg: -1,   label: '+3 / −1' };
  }

  function fmtScore(x){
    if(Math.abs(x - Math.round(x)) < 0.001) return String(Math.round(x));
    return x.toFixed(2);
  }

  function injectStyles(){
    if(document.getElementById('caStyles')) return;
    var st = document.createElement('style');
    st.id = 'caStyles';
    st.textContent = ''
      + '.ca-banner{margin:12px 0;padding:14px 16px;border-radius:16px;border:1px solid rgba(234,88,12,.30);background:linear-gradient(135deg,rgba(234,88,12,.10),rgba(2,132,199,.09) 55%,rgba(124,58,237,.08));color:var(--text,#0f172a);box-shadow:0 4px 16px rgba(15,23,42,.06);font-family:inherit}'
      + '.ca-banner-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}'
      + '.ca-banner h3{margin:0;font-size:15.5px;font-weight:800;letter-spacing:.01em;display:flex;align-items:center;gap:7px;flex-wrap:wrap}'
      + '.ca-pill-tag{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(234,88,12,.16);color:#c2410c;border:1px solid rgba(234,88,12,.25);text-transform:uppercase;letter-spacing:.04em}'
      + '.ca-pill-iso{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,.14);color:#047857;border:1px solid rgba(16,185,129,.28)}'
      + 'body.dark .ca-pill-tag,html.dark .ca-pill-tag,[data-theme="dark"] .ca-pill-tag{color:#fdba74;background:rgba(234,88,12,.24)}'
      + 'body.dark .ca-pill-iso,html.dark .ca-pill-iso,[data-theme="dark"] .ca-pill-iso{color:#6ee7b7;background:rgba(16,185,129,.22)}'
      + '.ca-banner p{margin:4px 0 10px;font-size:12.5px;opacity:.82;line-height:1.45}'
      + '.ca-sub-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'
      + '@media(max-width:480px){.ca-sub-row{grid-template-columns:1fr}}'
      + '.ca-sub-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:12px;border:1px solid rgba(15,23,42,.12);background:var(--card,#fff);color:var(--text,#0f172a);cursor:pointer;text-align:left;transition:transform .12s,box-shadow .12s;font-family:inherit}'
      + 'body.dark .ca-sub-btn,html.dark .ca-sub-btn,[data-theme="dark"] .ca-sub-btn{border-color:rgba(255,255,255,.12);background:rgba(30,41,59,.85)}'
      + '.ca-sub-btn:hover{transform:translateY(-1px);box-shadow:0 6px 14px rgba(15,23,42,.10)}'
      + '.ca-sub-btn strong{display:block;font-size:13px;font-weight:700}'
      + '.ca-sub-btn span{font-size:11.5px;opacity:.75}'
      + '.ca-sub-count{font-size:12px;font-weight:800;padding:3px 8px;border-radius:999px;color:#fff;white-space:nowrap}'
      + '.ca-sub-row-speedy{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}'
      + '@media(max-width:480px){.ca-sub-row-speedy{grid-template-columns:1fr}}'
      + '.ca-liner-card{background:var(--card,#fff);border:1px solid rgba(15,23,42,.10);border-radius:12px;padding:11px 13px;margin-bottom:8px;line-height:1.45;font-size:13.5px}'
      + 'body.dark .ca-liner-card,html.dark .ca-liner-card,[data-theme="dark"] .ca-liner-card{background:#1e293b;border-color:rgba(255,255,255,.10)}'
      + '.ca-liner-empty{text-align:center;padding:28px 18px;border:1.5px dashed rgba(217,119,6,.45);border-radius:14px;background:rgba(217,119,6,.06);margin-top:6px}'
      + '.ca-month-strip{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}'
      + '.ca-mpill{border:1px solid rgba(217,119,6,.32);background:var(--card,#fff);color:inherit;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:700;cursor:pointer;transition:all .12s}'
      + 'body.dark .ca-mpill,html.dark .ca-mpill,[data-theme="dark"] .ca-mpill{background:#1e293b;border-color:rgba(251,191,36,.35)}'
      + '.ca-mpill.active{background:#d97706;color:#fff;border-color:#d97706}'
      + '.ca-mpill:hover:not(.active){border-color:#d97706}'
      + '.ca-banner-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px;flex-wrap:wrap;font-size:11.5px;opacity:.82}'
      + '.ca-mini-link{background:none;border:1px solid rgba(15,23,42,.18);color:inherit;border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:600;cursor:pointer}'
      + 'body.dark .ca-mini-link,html.dark .ca-mini-link,[data-theme="dark"] .ca-mini-link{border-color:rgba(255,255,255,.2)}'
      + '.ca-ov{position:fixed;inset:0;z-index:9940;background:rgba(15,23,42,.72);display:none;align-items:center;justify-content:center;padding:10px}'
      + '.ca-ov.open{display:flex}'
      + '.ca-dlg{width:100%;max-width:760px;max-height:94vh;background:var(--bg,#f8fafc);color:var(--text,#0f172a);border-radius:18px;border:1px solid rgba(15,23,42,.14);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 55px rgba(0,0,0,.35)}'
      + 'body.dark .ca-dlg,html.dark .ca-dlg,[data-theme="dark"] .ca-dlg{background:#0f172a;color:#f1f5f9;border-color:rgba(255,255,255,.12)}'
      + '.ca-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(15,23,42,.10);background:var(--card,#fff)}'
      + 'body.dark .ca-hd,html.dark .ca-hd,[data-theme="dark"] .ca-hd{background:#1e293b;border-bottom-color:rgba(255,255,255,.10)}'
      + '.ca-hd-title{font-size:15px;font-weight:800;display:flex;align-items:center;gap:6px;flex-wrap:wrap}'
      + '.ca-hd-actions{display:flex;align-items:center;gap:6px}'
      + '.ca-icon-btn{border:1px solid rgba(15,23,42,.18);background:var(--card,#fff);color:inherit;border-radius:10px;padding:5px 10px;font-size:12px;font-weight:700;cursor:pointer}'
      + 'body.dark .ca-icon-btn,html.dark .ca-icon-btn,[data-theme="dark"] .ca-icon-btn{background:#0f172a;border-color:rgba(255,255,255,.18)}'
      + '.ca-bd{padding:14px;overflow-y:auto;flex:1}'
      + '.ca-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-top:1px solid rgba(15,23,42,.10);background:var(--card,#fff);flex-wrap:wrap}'
      + 'body.dark .ca-ft,html.dark .ca-ft,[data-theme="dark"] .ca-ft{background:#1e293b;border-top-color:rgba(255,255,255,.10)}'
      + '.ca-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}'
      + '.ca-tab{border:1px solid rgba(15,23,42,.14);background:var(--card,#fff);color:inherit;border-radius:999px;padding:6px 12px;font-size:12.5px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:5px}'
      + 'body.dark .ca-tab,html.dark .ca-tab,[data-theme="dark"] .ca-tab{background:#1e293b;border-color:rgba(255,255,255,.14)}'
      + '.ca-tab.active{background:#0f172a;color:#fff;border-color:#0f172a}'
      + 'body.dark .ca-tab.active,html.dark .ca-tab.active,[data-theme="dark"] .ca-tab.active{background:#38bdf8;color:#0f172a;border-color:#38bdf8}'
      + '.ca-note{padding:9px 12px;border-radius:11px;font-size:12px;line-height:1.45;margin-bottom:12px;background:rgba(16,185,129,.10);border:1px solid rgba(16,185,129,.25)}'
      + '.ca-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:12px}'
      + '@media(max-width:520px){.ca-grid{grid-template-columns:1fr}}'
      + '.ca-field label{display:block;font-size:11px;font-weight:700;opacity:.75;margin-bottom:3px;text-transform:uppercase;letter-spacing:.03em}'
      + '.ca-field select,.ca-field input{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid rgba(15,23,42,.18);background:var(--card,#fff);color:inherit;font-size:13px}'
      + 'body.dark .ca-field select,body.dark .ca-field input,html.dark .ca-field select,html.dark .ca-field input,[data-theme="dark"] .ca-field select,[data-theme="dark"] .ca-field input{background:#1e293b;border-color:rgba(255,255,255,.18);color:#f1f5f9}'
      + '.ca-toggles{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;font-size:12.5px;align-items:center}'
      + '.ca-toggles label{display:flex;align-items:center;gap:5px;cursor:pointer;font-weight:600}'
      + '.ca-primary{background:linear-gradient(135deg,#ea580c,#db2777);color:#fff;border:none;border-radius:12px;padding:10px 18px;font-size:14px;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(234,88,12,.28)}'
      + '.ca-primary:disabled{opacity:.45;cursor:not-allowed}'
      + '.ca-sec{background:var(--card,#fff);color:inherit;border:1px solid rgba(15,23,42,.20);border-radius:11px;padding:8px 14px;font-size:13px;font-weight:700;cursor:pointer}'
      + 'body.dark .ca-sec,html.dark .ca-sec,[data-theme="dark"] .ca-sec{background:#1e293b;border-color:rgba(255,255,255,.2)}'
      + '.ca-prog-wrap{height:7px;border-radius:999px;background:rgba(15,23,42,.10);overflow:hidden;margin-bottom:10px}'
      + 'body.dark .ca-prog-wrap,html.dark .ca-prog-wrap,[data-theme="dark"] .ca-prog-wrap{background:rgba(255,255,255,.12)}'
      + '.ca-prog-bar{height:100%;background:linear-gradient(90deg,#ea580c,#0284c7);transition:width .25s}'
      + '.ca-meta-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;font-size:12px}'
      + '.ca-badges{display:flex;gap:5px;flex-wrap:wrap}'
      + '.ca-badge{padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(2,132,199,.12);color:#0369a1}'
      + 'body.dark .ca-badge,html.dark .ca-badge,[data-theme="dark"] .ca-badge{background:rgba(56,189,248,.18);color:#7dd3fc}'
      + '.ca-badge.diff-Easy{background:rgba(16,185,129,.14);color:#047857}'
      + '.ca-badge.diff-Medium{background:rgba(245,158,11,.15);color:#b45309}'
      + '.ca-badge.diff-Hard{background:rgba(225,29,72,.14);color:#be123c}'
      + 'body.dark .ca-badge.diff-Easy,html.dark .ca-badge.diff-Easy{color:#6ee7b7}'
      + 'body.dark .ca-badge.diff-Medium,html.dark .ca-badge.diff-Medium{color:#fcd34d}'
      + 'body.dark .ca-badge.diff-Hard,html.dark .ca-badge.diff-Hard{color:#fda4af}'
      + '.ca-qcard{background:var(--card,#fff);border:1px solid rgba(15,23,42,.10);border-radius:14px;padding:14px;margin-bottom:10px}'
      + 'body.dark .ca-qcard,html.dark .ca-qcard,[data-theme="dark"] .ca-qcard{background:#1e293b;border-color:rgba(255,255,255,.10)}'
      + '.ca-qstem{font-size:15.5px;font-weight:700;line-height:1.5;white-space:pre-line;margin:0 0 12px}'
      + '.ca-qstem-sub{font-size:12.5px;opacity:.68;font-weight:500;margin-top:6px;white-space:pre-line}'
      + '.ca-opts{display:flex;flex-direction:column;gap:8px}'
      + '.ca-opt{display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;padding:10px 12px;border-radius:11px;border:1.5px solid rgba(15,23,42,.14);background:var(--bg,#f8fafc);color:inherit;font-size:14px;line-height:1.4;cursor:pointer;font-family:inherit;transition:border-color .12s,background .12s}'
      + 'body.dark .ca-opt,html.dark .ca-opt,[data-theme="dark"] .ca-opt{background:#0f172a;border-color:rgba(255,255,255,.16)}'
      + '.ca-opt:hover:not(:disabled){border-color:#0284c7}'
      + '.ca-opt .ca-letter{flex:0 0 24px;height:24px;border-radius:999px;border:1.5px solid currentColor;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;margin-top:1px;opacity:.8}'
      + '.ca-opt.correct{border-color:#10b981;background:rgba(16,185,129,.14);font-weight:700}'
      + '.ca-opt.wrong{border-color:#ef4444;background:rgba(239,68,68,.14)}'
      + '.ca-exp{margin-top:12px;padding:11px 13px;border-radius:12px;border-left:4px solid #0284c7;background:rgba(2,132,199,.08);font-size:13px;line-height:1.5}'
      + 'body.dark .ca-exp,html.dark .ca-exp,[data-theme="dark"] .ca-exp{background:rgba(56,189,248,.12)}'
      + '.ca-exp-ok{border-left-color:#10b981;background:rgba(16,185,129,.10)}'
      + '.ca-exp-bad{border-left-color:#ef4444;background:rgba(239,68,68,.10)}'
      + '.ca-exp b{display:block;margin-bottom:3px;font-size:12.5px}'
      + '.ca-stat-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px}'
      + '@media(max-width:480px){.ca-stat-strip{grid-template-columns:repeat(2,minmax(0,1fr))}}'
      + '.ca-stat-box{background:var(--card,#fff);border:1px solid rgba(15,23,42,.10);border-radius:11px;padding:9px;text-align:center}'
      + 'body.dark .ca-stat-box,html.dark .ca-stat-box,[data-theme="dark"] .ca-stat-box{background:#1e293b;border-color:rgba(255,255,255,.10)}'
      + '.ca-stat-box .num{font-size:19px;font-weight:800;display:block}'
      + '.ca-stat-box .lbl{font-size:11px;opacity:.72}'
      + '.ca-fab{position:fixed;bottom:188px;right:14px;z-index:9744;padding:8px 11px;border-radius:999px;border:1px solid rgba(234,88,12,.38);background:linear-gradient(135deg,#ea580c,#db2777);color:#fff;font-size:12px;font-weight:800;box-shadow:0 6px 18px rgba(234,88,12,.34);cursor:pointer;display:none}'
      + '@media(max-width:560px){.ca-fab{display:inline-flex;align-items:center;gap:4px}}';
    document.head.appendChild(st);
  }

  function ensureModal(){
    var ov = document.getElementById('caModal');
    if(ov) return ov;
    injectStyles();
    ov = document.createElement('div');
    ov.id = 'caModal';
    ov.className = 'ca-ov';
    ov.innerHTML = ''
      + '<div class="ca-dlg" role="dialog" aria-modal="true" aria-labelledby="caTitle">'
      + '  <div class="ca-hd">'
      + '    <div class="ca-hd-title" id="caTitle"></div>'
      + '    <div class="ca-hd-actions">'
      + '      <button type="button" class="ca-icon-btn" id="caLangBtn">हिं / EN</button>'
      + '      <button type="button" class="ca-icon-btn" id="caCloseBtn" aria-label="Close">✕</button>'
      + '    </div>'
      + '  </div>'
      + '  <div class="ca-bd" id="caBody"></div>'
      + '  <div class="ca-ft" id="caFoot"></div>'
      + '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function(e){ if(e.target === ov) closeCA(); });
    ov.querySelector('#caCloseBtn').addEventListener('click', closeCA);
    ov.querySelector('#caLangBtn').addEventListener('click', function(){
      state.lang = (state.lang === 'hi') ? 'en' : 'hi';
      render();
    });
    return ov;
  }

  function openCA(subKey){
    if(subKey && VALID_SUBS.indexOf(subKey) !== -1){
      state.activeSub = subKey;
      state.cat = 'ALL';
      if(subKey === 'mp' || subKey === 'india' || subKey === 'intl' || subKey === 'speedy_mcq' || subKey === 'speedy_liner'){
        store.lastSub = subKey;
        saveStore();
      }
    }
    state.open = true;
    state.view = 'hub';
    // Sync language loosely with main app toggle if user switched it
    try{
      state.lang = isHi() ? 'hi' : 'en';
    }catch(_){}
    var ov = ensureModal();
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    if(_caLoadState === 2 || (window.CA_2026 && window.SPEEDY_CA_2026 && window.SPEEDY_MONTHLY_2026)){
      _caLoadState = 2;
      render();
    } else {
      var body = ov.querySelector('#caBody');
      var foot = ov.querySelector('#caFoot');
      if(body) body.innerHTML = '<div style="text-align:center;padding:42px 16px"><div style="font-size:32px;margin-bottom:8px">⚡</div><div style="font-size:15px;font-weight:800">' + esc(state.lang === 'hi' ? 'समसामयिकी लोड हो रही है...' : 'Loading Current Affairs (offline ready)...') + '</div><div style="font-size:12px;opacity:.7;margin-top:6px">2,645 MCQs</div></div>';
      if(foot) foot.innerHTML = '';
      ensureCaLoaded(function(ok){
        if(!state.open) return;
        if(ok) render();
        else if(body) body.innerHTML = '<div style="text-align:center;padding:36px 16px"><div style="font-size:14px;font-weight:700">' + esc(state.lang === 'hi' ? 'ऑफ़लाइन कैश तैयार होने के लिए एक बार इंटरनेट से खोलें।' : 'Please connect once so offline cache can finish saving.') + '</div></div>';
      });
    }
  }

  function closeCA(){
    state.open = false;
    var ov = document.getElementById('caModal');
    if(ov) ov.classList.remove('open');
    document.body.style.overflow = '';
    updateHomeBanner();
  }

  function startQuiz(items){
    var list = items.slice();
    if(state.shuffle) list = shuffleArr(list);
    if(state.count > 0 && list.length > state.count) list = list.slice(0, state.count);
    if(!list.length) return;
    state.deck = list;
    state.idx = 0;
    state.sessionAns = {};
    state.score = 0;
    state.right = 0;
    state.wrongCount = 0;
    state.skipped = 0;
    state.view = 'quiz';
    render();
  }

  function render(){
    var ov = ensureModal();
    var meta = getData().meta || {};
    var titleEl = ov.querySelector('#caTitle');
    var langBtn = ov.querySelector('#caLangBtn');
    langBtn.textContent = (state.lang === 'hi') ? 'EN Mode' : 'हिंदी Mode';
    titleEl.innerHTML = '🗞️ ' + esc(t('CURRENT AFFAIRS', 'समसामयिकी (CA)'))
      + ' <span class="ca-pill-tag">' + esc(meta.period || 'Jul–Dec 2026') + '</span>'
      + ' <span class="ca-pill-iso">' + esc(t('Isolated', 'अलग सेक्शन')) + '</span>';

    var body = ov.querySelector('#caBody');
    var foot = ov.querySelector('#caFoot');

    if(state.view === 'hub'){
      renderHub(body, foot);
    }else if(state.view === 'quiz'){
      renderQuiz(body, foot);
    }else{
      renderSummary(body, foot);
    }
  }

  function renderHub(body, foot){
    var meta = getData().meta || {};
    var bmCount = Object.keys(store.bm).length;
    var wrongCount = Object.keys(store.wrong).length;
    var curStats = getSubStats(state.activeSub);
    var cats = getCategories(state.activeSub);
    var matched = filteredItems();
    var sv = scoringVals();

    var tabsHtml = '<div class="ca-tabs">';
    SUBS.forEach(function(s){
      var _arr = getData()[s.key] || []; var cnt = _arr.length || STATIC_COUNTS[s.key] || 0;
      tabsHtml += '<button type="button" class="ca-tab' + (state.activeSub === s.key ? ' active' : '') + '" data-sub="' + s.key + '">'
        + s.icon + ' ' + esc(t(s.en, s.hi)) + ' (' + cnt + ')</button>';
    });
    tabsHtml += '<button type="button" class="ca-tab' + (state.activeSub === 'bm' ? ' active' : '') + '" data-sub="bm">🔖 ' + esc(t('Saved', 'सेव्ड')) + ' (' + bmCount + ')</button>';
    tabsHtml += '<button type="button" class="ca-tab' + (state.activeSub === 'wrong' ? ' active' : '') + '" data-sub="wrong">⚠️ ' + esc(t('CA Mistakes', 'CA गलतियाँ')) + ' (' + wrongCount + ')</button>';
    tabsHtml += '</div>';

    var noteHtml = '<div class="ca-note">'
      + '<b>' + esc(t('Separate & Replaceable Bank:', 'अलग एवं बदला जा सकने वाला बैंक:')) + '</b> '
      + esc(t(
          'These ' + (meta.total || 0) + ' Current Affairs MCQs (MP/India/Intl: ' + (meta.period || 'Jul–Dec 2026') + ' · Speedy MCQs: Apr–Nov · Month-wise: Jun–Nov 2026) are kept completely separate from your static GS/Polity/History banks and mistakes so you can cleanly swap them out when outdated.',
          'ये ' + (meta.total || 0) + ' समसामयिकी प्रश्न (MP/India/Intl: ' + (meta.period || 'जुलाई–दिसंबर 2026') + ' · Speedy MCQs: अप्रैल–नवंबर · माहवार: जून–नवंबर 2026) आपके स्थायी GS/राजव्यवस्था/इतिहास बैंक और गलतियों से पूरी तरह अलग रखे गए हैं, ताकि पुराने होने पर आसानी से बदले जा सकें।'
        ))
      + '</div>';

    var monthStripHtml = '';
    if(state.activeSub === 'speedy_liner'){
      var ms = getData().speedy_months || [];
      if(ms.length){
        monthStripHtml = '<div class="ca-month-strip">'
          + '<button type="button" class="ca-mpill' + (state.cat === 'ALL' ? ' active' : '') + '" data-month="ALL">'
          + esc(t('All Months', 'सभी माह')) + ' (' + curStats.total + ')</button>'
          + ms.map(function(m){
              return '<button type="button" class="ca-mpill' + (state.cat === m.name ? ' active' : '') + '" data-month="' + esc(m.name) + '">'
                + esc(state.lang === 'hi' ? m.hi : m.short) + ' (' + m.count + ')</button>';
            }).join('')
          + '</div>';
      }
    }

    var acc = curStats.attempted ? Math.round((curStats.correct / curStats.attempted) * 100) : 0;
    var statsHtml = '<div class="ca-stat-strip">'
      + '<div class="ca-stat-box"><span class="num">' + curStats.total + '</span><span class="lbl">' + esc(t('Total MCQs', 'कुल प्रश्न')) + '</span></div>'
      + '<div class="ca-stat-box"><span class="num">' + curStats.attempted + '</span><span class="lbl">' + esc(t('Attempted', 'हल किए')) + '</span></div>'
      + '<div class="ca-stat-box"><span class="num">' + (curStats.attempted ? acc + '%' : '—') + '</span><span class="lbl">' + esc(t('Accuracy', 'सटीकता')) + '</span></div>'
      + '<div class="ca-stat-box"><span class="num">' + store.bestStreak + '</span><span class="lbl">' + esc(t('Best Streak', 'सर्वश्रेष्ठ स्ट्रीक')) + '</span></div>'
      + '</div>';

    var catOpts = '<option value="ALL">' + esc(t('All Topics', 'सभी विषय')) + ' (' + curStats.total + ')</option>';
    cats.forEach(function(c){
      catOpts += '<option value="' + esc(c.name) + '"' + (state.cat === c.name ? ' selected' : '') + '>' + esc(c.name) + ' (' + c.count + ')</option>';
    });

    var diffOpts = ['ALL','Easy','Medium','Hard'].map(function(d){
      var lbl = d === 'ALL' ? t('All Levels','सभी स्तर') : d;
      return '<option value="' + d + '"' + (state.diff === d ? ' selected' : '') + '>' + esc(lbl) + '</option>';
    }).join('');

    var fmtOpts = '<option value="ALL">' + esc(t('All Formats','सभी प्रकार')) + '</option>'
      + Object.keys(FMT_LABELS).map(function(k){
        return '<option value="' + k + '"' + (state.fmt === k ? ' selected' : '') + '>' + esc(t(FMT_LABELS[k][0], FMT_LABELS[k][1])) + '</option>';
      }).join('');

    var cntOpts = [10,20,30,50,0].map(function(n){
      var lbl = n === 0 ? t('All matched','सभी प्रश्न') : (n + ' ' + t('MCQs','प्रश्न'));
      return '<option value="' + n + '"' + (state.count === n ? ' selected' : '') + '>' + esc(lbl) + '</option>';
    }).join('');

    var filtersHtml = '<div class="ca-grid">'
      + '<div class="ca-field"><label>' + esc(state.activeSub === 'speedy_liner' ? t('Month','माह') : t('Topic / Category','विषय / श्रेणी')) + '</label><select id="caCatSel">' + catOpts + '</select></div>'
      + '<div class="ca-field"><label>' + esc(t('Difficulty','कठिनाई स्तर')) + '</label><select id="caDiffSel">' + diffOpts + '</select></div>'
      + '<div class="ca-field"><label>' + esc(t('Question Format','प्रश्न प्रकार')) + '</label><select id="caFmtSel">' + fmtOpts + '</select></div>'
      + '<div class="ca-field"><label>' + esc(t('Session Size','प्रश्न संख्या')) + '</label><select id="caCntSel">' + cntOpts + '</select></div>'
      + '</div>'
      + '<div class="ca-field" style="margin-bottom:10px"><label>' + esc(t('Keyword Search','कीवर्ड खोजें')) + '</label>'
      + '<input type="text" id="caSearch" value="' + esc(state.search) + '" placeholder="' + esc(t('e.g. UCC, Budget, Nobel, Indore, Operation...','जैसे: UCC, बजट, नोबेल, इंदौर...')) + '"></div>'
      + '<div class="ca-toggles">'
      + '  <label><input type="checkbox" id="caUnseen"' + (state.unseenOnly ? ' checked' : '') + '> ' + esc(t('Unattempted only','केवल नए प्रश्न')) + '</label>'
      + '  <label><input type="checkbox" id="caShuffle"' + (state.shuffle ? ' checked' : '') + '> ' + esc(t('Shuffle','क्रम बदलें')) + '</label>'
      + '  <button type="button" class="ca-icon-btn" id="caScoreMode">' + esc(t('Marking: ','अंक योजना: ')) + sv.label + '</button>'
      + '</div>';

    body.innerHTML = tabsHtml + noteHtml + monthStripHtml + statsHtml + filtersHtml;

    var startLabel = matched.length
      ? (t('Start Practice', 'अभ्यास शुरू करें') + ' (' + (state.count > 0 ? Math.min(state.count, matched.length) : matched.length) + ' / ' + matched.length + ')')
      : t('No matching MCQs', 'कोई प्रश्न नहीं मिला');

    foot.innerHTML = '<button type="button" class="ca-sec" id="caResetBtn">' + esc(t('Reset CA Progress','CA प्रगति रीसेट')) + '</button>'
      + '<button type="button" class="ca-primary" id="caStartBtn"' + (matched.length ? '' : ' disabled') + '>▶ ' + esc(startLabel) + '</button>';

    body.querySelectorAll('[data-sub]').forEach(function(b){
      b.addEventListener('click', function(){
        var sk = b.getAttribute('data-sub');
        state.activeSub = sk;
        state.cat = 'ALL';
        if(sk === 'mp' || sk === 'india' || sk === 'intl' || sk === 'speedy_mcq' || sk === 'speedy_liner'){
          store.lastSub = sk;
          saveStore();
        }
        render();
      });
    });
    body.querySelectorAll('[data-month]').forEach(function(b){
      b.addEventListener('click', function(){
        state.cat = b.getAttribute('data-month');
        render();
      });
    });
    body.querySelector('#caCatSel').addEventListener('change', function(e){ state.cat = e.target.value; render(); });
    body.querySelector('#caDiffSel').addEventListener('change', function(e){ state.diff = e.target.value; render(); });
    body.querySelector('#caFmtSel').addEventListener('change', function(e){ state.fmt = e.target.value; render(); });
    body.querySelector('#caCntSel').addEventListener('change', function(e){ state.count = Number(e.target.value); render(); });
    body.querySelector('#caUnseen').addEventListener('change', function(e){ state.unseenOnly = e.target.checked; render(); });
    body.querySelector('#caShuffle').addEventListener('change', function(e){ state.shuffle = e.target.checked; });
    body.querySelector('#caScoreMode').addEventListener('click', function(){
      store.scoring = (store.scoring === 'mpsi') ? 'std' : 'mpsi';
      saveStore();
      render();
    });
    var srchEl = body.querySelector('#caSearch');
    var srchTimer = null;
    srchEl.addEventListener('input', function(e){
      state.search = e.target.value;
      clearTimeout(srchTimer);
      srchTimer = setTimeout(function(){
        var m = filteredItems();
        var sb = foot.querySelector('#caStartBtn');
        if(sb){
          sb.disabled = !m.length;
          sb.textContent = '▶ ' + (m.length
            ? (t('Start Practice','अभ्यास शुरू करें') + ' (' + (state.count > 0 ? Math.min(state.count, m.length) : m.length) + ' / ' + m.length + ')')
            : t('No matching MCQs','कोई प्रश्न नहीं मिला'));
        }
      }, 150);
    });
    foot.querySelector('#caResetBtn').addEventListener('click', function(){
      if(!confirm(t('Reset ONLY Current Affairs progress (bookmarks, mistakes, score)? Your static GS banks will NOT be touched.','क्या केवल समसामयिकी (Current Affairs) की प्रगति रीसेट करें? आपके स्थायी GS बैंक सुरक्षित रहेंगे।'))) return;
      store = defaultStore();
      saveStore();
      render();
    });
    foot.querySelector('#caStartBtn').addEventListener('click', function(){
      startQuiz(filteredItems());
    });
  }

  function renderQuiz(body, foot){
    var q = state.deck[state.idx];
    if(!q){ state.view = 'summary'; renderSummary(body, foot); return; }
    var chosen = state.sessionAns.hasOwnProperty(q.id) ? state.sessionAns[q.id] : null;
    var answered = chosen !== null;
    var sv = scoringVals();
    var pct = Math.round(((state.idx + (answered ? 1 : 0)) / state.deck.length) * 100);
    var isBm = !!store.bm[q.id];
    var subMeta = SUBS.filter(function(s){
      var list = getData()[s.key] || [];
      return list.some(function(x){ return x.id === q.id; });
    })[0];

    var qText = (state.lang === 'hi') ? (q.qh || q.q) : (q.q || q.qh);
    var opts = (state.lang === 'hi') ? (q.oh || q.o) : (q.o || q.oh);
    var expText = (state.lang === 'hi') ? (q.eh || q.e) : (q.e || q.eh);
    var expOther = (state.lang === 'hi') ? q.e : q.eh;
    var fmtLabel = FMT_LABELS[q.f] ? t(FMT_LABELS[q.f][0], FMT_LABELS[q.f][1]) : q.f;

    var html = ''
      + '<div class="ca-prog-wrap"><div class="ca-prog-bar" style="width:' + pct + '%"></div></div>'
      + '<div class="ca-meta-row">'
      + '  <div class="ca-badges">'
      + '    <span class="ca-badge">' + (subMeta ? subMeta.icon + ' ' + esc(t(subMeta.en, subMeta.hi)) : 'CA') + '</span>'
      + '    <span class="ca-badge">' + esc(q.c) + '</span>'
      + (q.dt ? '    <span class="ca-badge">📅 ' + esc(state.lang === 'hi' ? (q.dth || q.dt) : q.dt) + '</span>' : '')
      + '    <span class="ca-badge diff-' + esc(q.d) + '">' + esc(q.d) + '</span>'
      + '    <span class="ca-badge">' + esc(fmtLabel) + '</span>'
      + '  </div>'
      + '  <div style="display:flex;align-items:center;gap:8px;font-weight:700">'
      + '    <span>Q ' + (state.idx + 1) + ' / ' + state.deck.length + '</span>'
      + '    <span>· ' + esc(t('Score','अंक')) + ': ' + fmtScore(state.score) + '</span>'
      + '    <button type="button" class="ca-icon-btn" id="caBmBtn">' + (isBm ? '🔖 ' + esc(t('Saved','सेव्ड')) : '📑 ' + esc(t('Save','सेव'))) + '</button>'
      + '  </div>'
      + '</div>'
      + '<div class="ca-qcard">'
      + '  <div class="ca-qstem">' + esc(qText) + '</div>'
      + '  <div class="ca-opts">';

    opts.forEach(function(opt, oi){
      var cls = 'ca-opt';
      if(answered){
        if(oi === q.a) cls += ' correct';
        else if(oi === chosen) cls += ' wrong';
      }
      html += '<button type="button" class="' + cls + '" data-oi="' + oi + '"' + (answered ? ' disabled' : '') + '>'
        + '<span class="ca-letter">' + 'ABCD'[oi] + '</span>'
        + '<span>' + esc(opt) + '</span>'
        + '</button>';
    });
    html += '  </div>';

    if(answered){
      var isOk = (chosen === q.a);
      html += '<div class="ca-exp ' + (isOk ? 'ca-exp-ok' : 'ca-exp-bad') + '">'
        + '<b>' + (isOk ? '✅ ' + esc(t('Correct!','सही उत्तर!')) : '❌ ' + esc(t('Wrong — Correct Answer: ','गलत — सही उत्तर: ')) + 'ABCD'[q.a]) + '</b>'
        + '<div>' + esc(expText) + '</div>'
        + (expOther && expOther !== expText ? '<div class="ca-qstem-sub">' + esc(expOther) + '</div>' : '')
        + '</div>';
    }
    html += '</div>';
    body.innerHTML = html;

    var isLast = (state.idx >= state.deck.length - 1);
    foot.innerHTML = ''
      + '<div style="display:flex;gap:6px">'
      + '  <button type="button" class="ca-sec" id="caHubBtn">← ' + esc(t('Hub','मेनू')) + '</button>'
      + '  <button type="button" class="ca-sec" id="caPrevBtn"' + (state.idx === 0 ? ' disabled' : '') + '>‹ ' + esc(t('Prev','पिछला')) + '</button>'
      + '</div>'
      + '<div style="display:flex;gap:6px;align-items:center">'
      + '  <span style="font-size:11.5px;opacity:.7">' + sv.label + '</span>'
      + (answered
          ? '<button type="button" class="ca-primary" id="caNextBtn">' + esc(isLast ? t('Finish','समाप्त करें') : t('Next','अगला')) + ' ›</button>'
          : '<button type="button" class="ca-sec" id="caSkipBtn">' + esc(t('Skip','छोड़ें')) + ' ›</button>')
      + '</div>';

    body.querySelectorAll('[data-oi]').forEach(function(b){
      b.addEventListener('click', function(){
        var oi = Number(b.getAttribute('data-oi'));
        pickAnswer(q, oi);
      });
    });
    body.querySelector('#caBmBtn').addEventListener('click', function(){
      if(store.bm[q.id]) delete store.bm[q.id];
      else store.bm[q.id] = 1;
      saveStore();
      render();
    });
    foot.querySelector('#caHubBtn').addEventListener('click', function(){ state.view = 'hub'; render(); });
    foot.querySelector('#caPrevBtn').addEventListener('click', function(){
      if(state.idx > 0){ state.idx--; render(); }
    });
    var skipBtn = foot.querySelector('#caSkipBtn');
    if(skipBtn) skipBtn.addEventListener('click', function(){
      if(!state.sessionAns.hasOwnProperty(q.id)) state.skipped++;
      if(state.idx < state.deck.length - 1){ state.idx++; render(); }
      else { state.view = 'summary'; render(); }
    });
    var nextBtn = foot.querySelector('#caNextBtn');
    if(nextBtn) nextBtn.addEventListener('click', function(){
      if(state.idx < state.deck.length - 1){ state.idx++; render(); }
      else { state.view = 'summary'; render(); }
    });
  }

  function pickAnswer(q, oi){
    if(state.sessionAns.hasOwnProperty(q.id)) return;
    state.sessionAns[q.id] = oi;
    var ok = (oi === q.a);
    var sv = scoringVals();
    if(ok){
      state.right++;
      state.score += sv.pos;
      store.streak++;
      if(store.streak > store.bestStreak) store.bestStreak = store.streak;
      delete store.wrong[q.id];
    }else{
      state.wrongCount++;
      state.score += sv.neg;
      store.streak = 0;
      store.wrong[q.id] = 1;
    }
    store.ans[q.id] = { c: oi, ok: ok, ts: Date.now() };
    saveStore();
    render();
  }

  function renderSummary(body, foot){
    var attempted = state.right + state.wrongCount;
    var acc = attempted ? Math.round((state.right / attempted) * 100) : 0;
    var wrongItems = state.deck.filter(function(q){
      return state.sessionAns.hasOwnProperty(q.id) && state.sessionAns[q.id] !== q.a;
    });
    var sv = scoringVals();
    body.innerHTML = ''
      + '<div style="text-align:center;padding:10px 0 14px">'
      + '  <div style="font-size:34px;margin-bottom:4px">🏁</div>'
      + '  <h3 style="margin:0;font-size:20px;font-weight:800">' + esc(t('Session Complete!','सत्र पूर्ण!')) + '</h3>'
      + '  <p style="margin:4px 0 0;font-size:13px;opacity:.78">' + esc(t('Scoring: ','अंक योजना: ')) + sv.label + ' · ' + esc(t('Isolated CA Progress','अलग CA प्रगति')) + '</p>'
      + '</div>'
      + '<div class="ca-stat-strip">'
      + '  <div class="ca-stat-box"><span class="num">' + fmtScore(state.score) + '</span><span class="lbl">' + esc(t('Score','अंक')) + '</span></div>'
      + '  <div class="ca-stat-box"><span class="num" style="color:#10b981">' + state.right + '</span><span class="lbl">' + esc(t('Correct','सही')) + '</span></div>'
      + '  <div class="ca-stat-box"><span class="num" style="color:#ef4444">' + state.wrongCount + '</span><span class="lbl">' + esc(t('Wrong','गलत')) + '</span></div>'
      + '  <div class="ca-stat-box"><span class="num">' + (attempted ? acc + '%' : '—') + '</span><span class="lbl">' + esc(t('Accuracy','सटीकता')) + '</span></div>'
      + '</div>';
    foot.innerHTML = ''
      + '<button type="button" class="ca-sec" id="caBackHub">← ' + esc(t('Back to CA Hub','CA मेनू पर लौटें')) + '</button>'
      + '<div style="display:flex;gap:8px">'
      + (wrongItems.length ? '<button type="button" class="ca-sec" id="caRetryWrong">⚠️ ' + esc(t('Retry Wrong','गलत दोहराएँ')) + ' (' + wrongItems.length + ')</button>' : '')
      + '  <button type="button" class="ca-primary" id="caNewSet">↻ ' + esc(t('New Session','नया सत्र')) + '</button>'
      + '</div>';
    foot.querySelector('#caBackHub').addEventListener('click', function(){ state.view = 'hub'; render(); });
    var rw = foot.querySelector('#caRetryWrong');
    if(rw) rw.addEventListener('click', function(){ startQuiz(wrongItems); });
    foot.querySelector('#caNewSet').addEventListener('click', function(){ startQuiz(filteredItems()); });
  }

  function updateHomeBanner(){
    var el = document.getElementById('caBanner');
    if(!el) return;
    var meta = getData().meta || {};
    var bmCount = Object.keys(store.bm).length;
    var wrCount = Object.keys(store.wrong).length;
    var totalAttempted = Object.keys(store.ans).length;
    var footStats = el.querySelector('#caFootStats');
    if(footStats){
      footStats.textContent = (state.lang === 'hi'
        ? ('हल: ' + totalAttempted + '/' + (meta.total || 0) + ' · सेव्ड: ' + bmCount + ' · गलतियाँ: ' + wrCount)
        : ('Solved: ' + totalAttempted + '/' + (meta.total || 0) + ' · Saved: ' + bmCount + ' · CA Mistakes: ' + wrCount));
    }
    SUBS.forEach(function(s){
      var sp = el.querySelector('[data-ca-sub-stat="' + s.key + '"]');
      if(sp){
        if(s.isLiner){
          var lc = (getSpeedy().oneliners || []).length;
          sp.textContent = lc ? (lc + ' items') : 'Ready to add';
        }else{
          var st = getSubStats(s.key);
          var _tot = st.total || STATIC_COUNTS[s.key] || 0; sp.textContent = st.attempted + '/' + _tot + (isHi() ? ' हल' : ' solved');
        }
      }
    });
  }

  function mountHomeBanner(){
    if(document.getElementById('caBanner')) return;
    injectStyles();
    var home = document.getElementById('home');
    if(!home) return;
    var meta = getData().meta || {};
    var b = document.createElement('section');
    b.id = 'caBanner';
    b.className = 'ca-banner';
    b.setAttribute('aria-label', 'Current Affairs');

    var mainSubs = SUBS.slice(0, 3);
    var speedySubs = SUBS.slice(3);
    var subHtml = mainSubs.map(function(s){
      var _arr = getData()[s.key] || []; var cnt = _arr.length || STATIC_COUNTS[s.key] || 0;
      return '<button type="button" class="ca-sub-btn" data-open-ca="' + s.key + '">'
        + '<div><strong>' + s.icon + ' ' + esc(s.en) + '</strong><span data-ca-sub-stat="' + s.key + '">0/' + cnt + ' solved</span></div>'
        + '<span class="ca-sub-count" style="background:' + s.color + '">' + cnt + '</span>'
        + '</button>';
    }).join('');
    var speedyHtml = '<div class="ca-sub-row-speedy">' + speedySubs.map(function(s, idx){
      var _arr = getData()[s.key] || []; var cnt = _arr.length || STATIC_COUNTS[s.key] || 0;
      var subLbl = s.isLiner ? (cnt ? (cnt + ' items') : 'Ready to add') : ('0/' + cnt + ' solved');
      return '<button type="button" class="ca-sub-btn" data-open-ca="' + s.key + '">'
        + '<div><strong>' + s.icon + ' ' + (idx + 1) + '. ' + esc(s.en) + '</strong><span data-ca-sub-stat="' + s.key + '">' + subLbl + '</span></div>'
        + '<span class="ca-sub-count" style="background:' + s.color + '">' + (s.isLiner && !cnt ? 'New' : cnt) + '</span>'
        + '</button>';
    }).join('') + '</div>';

    b.innerHTML = ''
      + '<div class="ca-banner-top">'
      + '  <h3>🗞️ CURRENT AFFAIRS <span class="ca-pill-tag">' + esc(meta.period || 'Jul–Dec 2026') + '</span> <span class="ca-pill-iso">Isolated Section</span></h3>'
      + '  <button type="button" class="ca-mini-link" data-open-ca="mp">Open Hub →</button>'
      + '</div>'
      + '<p>Separate bank (MP · India · International · Speedy MCQs · Month-wise Jun–Nov 2026) with bilingual explanations — never mixed into static GS/History banks so you can replace it anytime.</p>'
      + '<div class="ca-sub-row">' + subHtml + '</div>'
      + speedyHtml
      + '<div class="ca-banner-foot">'
      + '  <span id="caFootStats"></span>'
      + '  <div style="display:flex;gap:6px">'
      + '    <button type="button" class="ca-mini-link" data-open-ca="bm">🔖 Saved</button>'
      + '    <button type="button" class="ca-mini-link" data-open-ca="wrong">⚠️ Mistakes</button>'
      + '  </div>'
      + '</div>';

    var anchor = document.getElementById('mgBanner') || document.getElementById('lmStrip') || document.getElementById('modes');
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(b, anchor);
    else home.insertBefore(b, home.firstChild);

    b.querySelectorAll('[data-open-ca]').forEach(function(btn){
      btn.addEventListener('click', function(){ openCA(btn.getAttribute('data-open-ca')); });
    });
    updateHomeBanner();
  }

  function mountFab(){
    if(document.getElementById('caFab')) return;
    injectStyles();
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'caFab';
    fab.className = 'ca-fab';
    fab.title = 'Current Affairs (Jul–Dec 2026)';
    fab.textContent = '🗞️ CA';
    fab.addEventListener('click', function(){ openCA(store.lastSub || 'mp'); });
    document.body.appendChild(fab);
  }

  // Keyboard shortcuts when CA modal is open
  document.addEventListener('keydown', function(e){
    if(!state.open) return;
    if(e.key === 'Escape'){ closeCA(); return; }
    if(state.view !== 'quiz') return;
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if(tag === 'input' || tag === 'textarea' || tag === 'select') return;
    var q = state.deck[state.idx];
    if(!q) return;
    var k = e.key.toLowerCase();
    if(!state.sessionAns.hasOwnProperty(q.id)){
      if(k === 'a' || k === '1') pickAnswer(q, 0);
      else if(k === 'b' || k === '2') pickAnswer(q, 1);
      else if(k === 'c' || k === '3') pickAnswer(q, 2);
      else if(k === 'd' || k === '4') pickAnswer(q, 3);
    }else if(k === 'enter' || k === 'arrowright'){
      if(state.idx < state.deck.length - 1){ state.idx++; render(); }
      else { state.view = 'summary'; render(); }
    }
    if(k === 'arrowleft' && state.idx > 0){ state.idx--; render(); }
  });

  function init(){
    mountHomeBanner();
    mountFab();
  }

  function syncCaLang(){
    var hi = isHi();
    state.lang = hi ? 'hi' : 'en';
    var b = document.getElementById('caBanner');
    if(b){
      var h3 = b.querySelector('h3');
      if(h3) h3.innerHTML = '🗞️ ' + esc(hi ? 'समसामयिकी (CA)' : 'CURRENT AFFAIRS')
        + ' <span class="ca-pill-tag">' + esc((getData().meta||{}).period || 'Jul–Dec 2026') + '</span>'
        + ' <span class="ca-pill-iso">' + esc(hi ? 'अलग सेक्शन' : 'Isolated Section') + '</span>';
      var p = b.querySelector('p');
      if(p) p.textContent = hi
        ? 'अलग बैंक (MP · भारत · अंतरराष्ट्रीय · Speedy MCQs · माहवार जून–नवंबर 2026) द्विभाषी व्याख्या सहित — स्थायी GS/इतिहास बैंकों में कभी नहीं मिलाया गया।'
        : 'Separate bank (MP · India · International · Speedy MCQs · Month-wise Jun–Nov 2026) with bilingual explanations — never mixed into static GS/History banks so you can replace it anytime.';
      SUBS.forEach(function(s, i){
        var btn = b.querySelector('[data-open-ca="' + s.key + '"] strong');
        if(btn){
          btn.textContent = s.icon + ' ' + (i >= 3 ? (i - 2) + '. ' : '') + (hi ? s.hi : s.en);
        }
      });
      var openBtn = b.querySelector('[data-open-ca="mp"].ca-mini-link');
      if(openBtn) openBtn.textContent = hi ? 'हब खोलें →' : 'Open Hub →';
      var bmBtn = b.querySelector('[data-open-ca="bm"]');
      if(bmBtn) bmBtn.textContent = hi ? '🔖 सेव्ड' : '🔖 Saved';
      var wrBtn = b.querySelector('[data-open-ca="wrong"]');
      if(wrBtn) wrBtn.textContent = hi ? '⚠️ गलतियाँ' : '⚠️ Mistakes';
      updateHomeBanner();
    }
    if(state.open) render();
  }
  try{
    new MutationObserver(function(ms){
      for(var i = 0; i < ms.length; i++){
        if(ms[i].attributeName === 'lang'){ syncCaLang(); break; }
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }catch(_){}

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ init(); syncCaLang(); }, { once: true });
  else { init(); syncCaLang(); }

  // Optional debug/API handle (isolated)
  window.ParikshaCA = {
    open: openCA,
    close: closeCA,
    getCounts: function(){ var d = getData(); return { mp: (d.mp||[]).length, india: (d.india||[]).length, intl: (d.intl||[]).length, speedy_mcq: (d.speedy_mcq||[]).length, speedy_liner: (d.speedy_liner||[]).length }; }
  };
})();
