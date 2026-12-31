/* Pariksha Tools Suite (v81):
 * 1. Weak-Topic Heatmap & 14-Day Activity Tracker (from pk1.h, pk1.w, pk1.d)
 * 2. Mistake Notebook & One-Tap Printable Revision Sheet Export (HTML / Print PDF / Markdown)
 * 3. Full JSON Backup & Restore (pk1 + SM-2 Flashcards + Custom Mnemonics + Magic Mode) + SW Update Check
 * Self-contained, offline-first, EN+HI bilingual, dark/light theme synced.
 */
(function(){
  'use strict';

  var APP_VERSION = 'pariksha-phase8-v100';
  var BACKUP_KEYS = [
    'pk1',
    'pariksha_flash_srs_v1',
    'pariksha_custom_mnem_v1',
    'pariksha_lm_stats_v1',
    'pariksha_magic_v1',
    'pariksha_warmup_v1',
    'pariksha_blitz_v1',
    'pariksha_ca_v1'
  ];

  var HPROF_LABELS = {
    HPROF_UNIT1: 'HProf Unit 1 (Sources & Prehistory)',
    HPROF_UNIT2: 'HProf Unit 2 (Ancient India)',
    HPROF_UNIT3: 'HProf Unit 3 (Early Medieval)',
    HPROF_UNIT4: 'HProf Unit 4 (Delhi Sultanate)',
    HPROF_UNIT5: 'HProf Unit 5 (Mughal Empire)',
    HPROF_UNIT6: 'HProf Unit 6 (Culture & Bhakti)',
    HPROF_UNIT7: 'HProf Unit 7 (Modern India I)',
    HPROF_UNIT8: 'HProf Unit 8 (Modern India II)',
    HPROF_UNIT10: 'HProf Unit 10 (Historiography)',
    HPROF_WORLD1: 'World History I',
    HPROF_WORLD2: 'World History II'
  };

  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function loadJSON(k, fallback){
    try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; }catch(_){ return fallback; }
  }
  function saveJSON(k, v){
    try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(_){ return false; }
  }
  function readPk1(){ return loadJSON('pk1', {}); }
  function isHi(){
    var hl = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if(hl === 'hi') return true;
    var btn = document.getElementById('lgBtn');
    if(btn){
      var tx = (btn.textContent || '').trim();
      if(tx === 'EN' || tx === 'En') return true;
    }
    var pk = readPk1();
    return !!(pk && pk.lang === 'hi');
  }
  function t(en, hi){ return (isHi() && hi) ? hi : (en || hi || ''); }
  function arrText(v, idx){
    if(Array.isArray(v)) return String(v[idx] || v[0] || '').trim();
    return idx === 0 ? String(v || '').trim() : '';
  }
  function todayIso(){
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }
  function isoOffset(days){
    var d = new Date();
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }

  // ---------- Unified Question Index ----------
  function buildQuestionMap(){
    var map = {};
    function put(raw, idFallback, group){
      if(!raw) return;
      var id = String(raw.id || idFallback);
      if(map[id]) return;
      var qEn = arrText(raw.q, 0), qHi = arrText(raw.q, 1);
      if(!qEn && !qHi) return;
      var opts = Array.isArray(raw.o) ? raw.o : [];
      var aIdx = Array.isArray(raw.a) ? raw.a[0] : raw.a;
      var ansOpt = (typeof aIdx === 'number' && opts[aIdx]) ? opts[aIdx] : null;
      var ansEn = ansOpt ? arrText(ansOpt, 0) : (typeof aIdx === 'string' ? aIdx : '');
      var ansHi = ansOpt ? arrText(ansOpt, 1) : '';
      map[id] = {
        id: id,
        group: String(group || raw.s || 'General'),
        s: String(raw.s || group || 'General'),
        qEn: qEn, qHi: qHi,
        ansEn: ansEn, ansHi: ansHi,
        eEn: arrText(raw.e, 0),
        eHi: arrText(raw.e, 1)
      };
    }
    var pReg = window.__pReg;
    if(pReg && pReg.MODES && typeof pReg.MODES === 'object'){
      Object.keys(pReg.MODES).forEach(function(mk){
        var mo = pReg.MODES[mk];
        if(!mo || !Array.isArray(mo.q)) return;
        var mn = mo.name || mk;
        mo.q.forEach(function(r, i){
          put(r, (r && r.id) || (mk + i), r && r.s ? (mn + ' · ' + r.s) : mn);
        });
      });
    }
    var mpyq = window.MPSI_PYQ_2026;
    if(mpyq && typeof mpyq === 'object'){
      Object.keys(mpyq).forEach(function(sec){
        if(!Array.isArray(mpyq[sec])) return;
        mpyq[sec].forEach(function(r, i){
          put(r, (r && r.id) || ('mpsi_pyq_' + sec + '_' + i), 'MPSI 2026 PYQ (Paper ' + sec + ')');
        });
      });
    }
    var pk = readPk1();
    if(pk && Array.isArray(pk.customQ)){
      pk.customQ.forEach(function(r, i){
        put(r, (r && r.id) || ('custom_' + i), 'Custom Questions');
      });
    }
    Object.keys(HPROF_LABELS).forEach(function(k){
      var obj = window[k];
      if(!obj || typeof obj !== 'object' || obj.__stub) return;
      Object.keys(obj).forEach(function(sec){
        if(!Array.isArray(obj[sec])) return;
        obj[sec].forEach(function(r, i){
          put(r, (r && r.id) || (k + '_' + sec + '_' + i), HPROF_LABELS[k]);
        });
      });
    });
    return map;
  }

  function getMistakeRecords(){
    var pk = readPk1();
    var ids = Array.isArray(pk.w) ? pk.w.slice() : [];
    var seen = {};
    var unique = [];
    ids.forEach(function(id){
      var s = String(id);
      if(!seen[s]){ seen[s] = 1; unique.push(s); }
    });
    var qMap = buildQuestionMap();
    return unique.map(function(id){
      return qMap[id] || {
        id: id,
        group: 'Unloaded Bank',
        s: id.split('_')[0] || 'Saved ID',
        qEn: 'Question ID: ' + id + ' (open its subject bank on Home to load full text)',
        qHi: 'प्रश्न ID: ' + id + ' (पूरा पाठ लोड करने हेतु होम स्क्रीन से विषय बैंक खोलें)',
        ansEn: '', ansHi: '', eEn: '', eHi: '', unresolved: true
      };
    });
  }

  function removeMistake(id){
    var pk = readPk1();
    if(!Array.isArray(pk.w)) return;
    pk.w = pk.w.filter(function(x){ return String(x) !== String(id); });
    saveJSON('pk1', pk);
  }

  // ---------- Styles ----------
  function injectStyles(){
    if(document.getElementById('mtStyles')) return;
    var css = ''
      + '.mt-strip{margin:12px 0 18px;padding:14px;border-radius:16px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,rgba(255,255,255,.78));}'
      + '.mt-strip-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px}'
      + '.mt-strip-hd h3{margin:0;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#64748b);font-weight:700}'
      + '.mt-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'
      + '@media(max-width:600px){.mt-grid{grid-template-columns:1fr}}'
      + '.mt-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.25));background:var(--bg2,var(--card,#fff));color:var(--text,#0f172a);cursor:pointer;text-align:left;transition:transform .12s ease,border-color .12s ease;font:inherit}'
      + '.mt-tile:hover{transform:translateY(-1px);border-color:var(--accent,#3b6df0)}'
      + '.mt-tile-ico{font-size:18px;line-height:1}'
      + '.mt-tile-t{font-size:13.5px;font-weight:700}'
      + '.mt-tile-s{font-size:11.5px;color:var(--muted,#64748b);line-height:1.3}'
      + '.mt-badge{position:absolute;top:10px;right:10px;font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(59,109,240,.13);color:var(--accent,#3b6df0)}'
      + '.mt-badge.warn{background:rgba(239,68,68,.14);color:#dc2626}'
      + '.mt-ov{position:fixed;inset:0;z-index:9600;display:none;flex-direction:column;background:var(--bg,#f8fafc);color:var(--text,#0f172a)}'
      + '.mt-ov.open{display:flex}'
      + '.mt-top{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff);flex-wrap:wrap}'
      + '.mt-tabs{display:flex;gap:6px;flex:1;overflow-x:auto}'
      + '.mt-tab{border:1px solid transparent;background:transparent;color:var(--muted,#64748b);padding:7px 12px;border-radius:999px;font:600 13px system-ui,sans-serif;cursor:pointer;white-space:nowrap}'
      + '.mt-tab.on{background:var(--accent,#3b6df0);color:#fff}'
      + '.mt-btn{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:var(--text,#0f172a);padding:7px 12px;border-radius:10px;font:600 12.5px system-ui,sans-serif;cursor:pointer}'
      + '.mt-btn:hover{border-color:var(--accent,#3b6df0)}'
      + '.mt-btn.pri{background:var(--accent,#3b6df0);border-color:var(--accent,#3b6df0);color:#fff}'
      + '.mt-btn.ok{background:#16a34a;border-color:#16a34a;color:#fff}'
      + '.mt-btn.bad{background:#dc2626;border-color:#dc2626;color:#fff}'
      + '.mt-body{flex:1;overflow-y:auto;padding:16px;max-width:960px;width:100%;margin:0 auto;box-sizing:border-box}'
      + '.mt-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}'
      + '@media(max-width:600px){.mt-kpis{grid-template-columns:repeat(2,1fr)}}'
      + '.mt-kpi{padding:12px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff)}'
      + '.mt-kpi small{display:block;font-size:11px;color:var(--muted,#64748b);font-weight:600}'
      + '.mt-kpi strong{font-size:20px;display:block;margin-top:2px}'
      + '.mt-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}'
      + '.mt-pill{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:var(--text,#0f172a);padding:5px 11px;border-radius:999px;font:600 12px system-ui,sans-serif;cursor:pointer}'
      + '.mt-pill.on{background:var(--accent,#3b6df0);border-color:var(--accent,#3b6df0);color:#fff}'
      + '.mt-inp{flex:1;min-width:180px;padding:8px 12px;border-radius:10px;border:1px solid var(--line,rgba(125,135,160,.35));background:var(--card,#fff);color:var(--text,#0f172a);font:inherit}'
      + '.mt-card{padding:14px;border-radius:14px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff);margin-bottom:10px}'
      + '.mt-hm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}'
      + '.mt-hm-cell{padding:12px;border-radius:12px;border:1px solid rgba(0,0,0,.06);display:flex;flex-direction:column;gap:4px}'
      + '.mt-hm-low{background:rgba(239,68,68,.12);border-color:rgba(239,68,68,.35)}'
      + '.mt-hm-mid{background:rgba(245,158,11,.13);border-color:rgba(245,158,11,.38)}'
      + '.mt-hm-hi{background:rgba(34,197,94,.12);border-color:rgba(34,197,94,.35)}'
      + '.mt-bar{height:6px;border-radius:999px;background:rgba(125,135,160,.2);overflow:hidden;margin-top:4px}'
      + '.mt-bar>i{display:block;height:100%;border-radius:999px}'
      + '.mt-days{display:grid;grid-template-columns:repeat(14,1fr);gap:4px;margin-top:8px}'
      + '.mt-day{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px;color:var(--muted,#64748b)}'
      + '.mt-dot{width:100%;aspect-ratio:1/1;border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:10px;background:rgba(125,135,160,.14)}'
      + '.mt-status{padding:10px 12px;border-radius:10px;background:rgba(59,109,240,.1);color:var(--text,#0f172a);font-size:12.5px;margin-top:10px}'
      + '.mt-empty{text-align:center;padding:28px 16px;color:var(--muted,#64748b)}';
    var st = document.createElement('style');
    st.id = 'mtStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  // ---------- State & Overlay ----------
  var state = { tab: 'heatmap', hmFilter: 'all', mQuery: '', mGroup: '__ALL__', statusMsg: '', cacheCount: null, swState: 'Checking…' };
  var ov = null;

  function ensureOverlay(){
    if(ov) return;
    injectStyles();
    ov = document.createElement('div');
    ov.className = 'mt-ov';
    ov.id = 'mtOverlay';
    ov.innerHTML = ''
      + '<div class="mt-top">'
      +   '<div class="mt-tabs">'
      +     '<button type="button" class="mt-tab" data-mt="heatmap">Heatmap</button>'
      +     '<button type="button" class="mt-tab" data-mt="mistakes">Mistakes</button>'
      +     '<button type="button" class="mt-tab" data-mt="backup">Backup &amp; Update</button>'
      +   '</div>'
      +   '<button type="button" class="mt-btn" id="mtLang">हिं</button>'
      +   '<button type="button" class="mt-btn" id="mtClose">✕</button>'
      + '</div>'
      + '<div class="mt-body" id="mtBody"></div>';
    document.body.appendChild(ov);
    ov.querySelectorAll('.mt-tab').forEach(function(b){
      b.addEventListener('click', function(){ state.tab = b.getAttribute('data-mt'); state.statusMsg = ''; render(); });
    });
    ov.querySelector('#mtClose').addEventListener('click', close);
    ov.querySelector('#mtLang').addEventListener('click', function(){
      var lg = document.getElementById('lgBtn');
      if(lg) lg.click();
      setTimeout(render, 60);
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && ov && ov.classList.contains('open')) close();
    });
  }

  function open(tab){
    ensureOverlay();
    state.tab = tab || 'heatmap';
    state.statusMsg = '';
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    refreshCacheInfo();
    render();
  }
  function close(){
    if(ov) ov.classList.remove('open');
    document.body.style.overflow = '';
    updateHomeBadges();
  }

  function refreshCacheInfo(){
    if(!('caches' in window)){ state.cacheCount = -1; return; }
    caches.keys().then(function(keys){
      var target = keys.find(function(k){ return k.indexOf('pariksha') === 0; }) || keys[0];
      if(!target){ state.cacheCount = 0; if(state.tab === 'backup') render(); return; }
      return caches.open(target).then(function(c){ return c.keys(); }).then(function(list){
        state.cacheCount = list.length;
        state.swState = target;
        if(ov && ov.classList.contains('open') && state.tab === 'backup') render();
      });
    }).catch(function(){ state.cacheCount = 0; });
  }

  // ---------- Exporters ----------
  function downloadBlob(name, content, mime){
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){ a.remove(); URL.revokeObjectURL(url); }, 400);
  }

  function exportMistakesHTML(items){
    var hi = isHi();
    var title = hi ? 'परीक्षा — मेरी गलतियों की रिवीजन शीट' : 'Pariksha — Mistake Notebook Revision Sheet';
    var dateStr = todayIso();
    var rows = items.map(function(it, i){
      var q = esc(t(it.qEn, it.qHi));
      var qSub = (it.qEn && it.qHi && it.qEn !== it.qHi) ? '<div class="sub">'+esc(hi ? it.qEn : it.qHi)+'</div>' : '';
      var ans = it.ansEn || it.ansHi ? '<div class="ans">✓ '+esc(t(it.ansEn, it.ansHi))+'</div>' : '';
      var exp = it.eEn || it.eHi ? '<div class="exp">'+esc(t(it.eEn, it.eHi))+'</div>' : '';
      return '<div class="item"><div class="meta"><b>#'+(i+1)+'</b> · '+esc(it.group)+'</div><div class="q">'+q+'</div>'+qSub+ans+exp+'</div>';
    }).join('');
    var doc = '<!doctype html><html lang="'+(hi?'hi':'en')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
      + '<title>'+esc(title)+'</title>'
      + '<style>body{font-family:system-ui,-apple-system,sans-serif;max-width:860px;margin:0 auto;padding:24px;color:#0f172a;line-height:1.45}'
      + 'header{border-bottom:2px solid #0f172a;padding-bottom:10px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}'
      + 'h1{margin:0;font-size:20px}.meta-top{font-size:12px;color:#475569}'
      + '.item{break-inside:avoid;border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;margin-bottom:10px}'
      + '.meta{font-size:11px;color:#3b6df0;margin-bottom:4px;font-weight:600}'
      + '.q{font-weight:700;font-size:14px;margin-bottom:3px}.sub{font-size:12.5px;color:#475569;margin-bottom:4px}'
      + '.ans{font-weight:700;color:#15803d;font-size:13px;margin-top:4px}.exp{font-size:12.5px;color:#334155;margin-top:3px}'
      + '.print-btn{padding:8px 14px;border:0;border-radius:8px;background:#3b6df0;color:#fff;font-weight:700;cursor:pointer}'
      + '@media print{.print-btn{display:none}body{padding:0}}</style></head><body>'
      + '<header><div><h1>'+esc(title)+'</h1><div class="meta-top">'+esc(dateStr)+' · '+items.length+(hi?' प्रश्न':' mistakes')+'</div></div>'
      + '<button class="print-btn" onclick="window.print()">'+esc(hi?'प्रिंट / PDF सेव करें':'Print / Save as PDF')+'</button></header>'
      + rows + '</body></html>';
    downloadBlob('Pariksha-Mistake-Revision-' + dateStr + '.html', doc, 'text/html;charset=utf-8');
  }

  function exportMistakesMD(items){
    var dateStr = todayIso();
    var lines = ['# Pariksha — Mistake Notebook (' + dateStr + ')', '', 'Total mistakes: **' + items.length + '**', ''];
    items.forEach(function(it, i){
      lines.push('### ' + (i+1) + '. [' + it.group + ']');
      lines.push('**Q:** ' + (it.qEn || it.qHi));
      if(it.qHi && it.qEn && it.qHi !== it.qEn) lines.push('**प्र:** ' + it.qHi);
      if(it.ansEn || it.ansHi) lines.push('**Answer:** ' + t(it.ansEn, it.ansHi));
      if(it.eEn || it.eHi) lines.push('**Explanation:** ' + t(it.eEn, it.eHi));
      lines.push('');
    });
    downloadBlob('Pariksha-Mistake-Notebook-' + dateStr + '.md', lines.join('\n'), 'text/markdown;charset=utf-8');
  }

  function exportFullBackup(){
    var payload = {
      app: 'pariksha-full-backup-v81',
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      data: {}
    };
    BACKUP_KEYS.forEach(function(k){
      try{
        var raw = localStorage.getItem(k);
        if(raw !== null) payload.data[k] = JSON.parse(raw);
      }catch(_){}
    });
    downloadBlob('Pariksha-Backup-' + todayIso() + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    state.statusMsg = t('Full JSON backup downloaded! Store it safely to sync across phone & laptop.', 'पूरा JSON बैकअप डाउनलोड हो गया! इसे फोन और लैपटॉप के बीच सिंक करने के लिए सुरक्षित रखें।');
    render();
  }

  function importFullBackup(file){
    if(!file) return;
    var r = new FileReader();
    r.onload = function(){
      try{
        var parsed = JSON.parse(String(r.result || ''));
        var dataMap = null;
        if(parsed && parsed.app === 'pariksha-full-backup-v81' && parsed.data && typeof parsed.data === 'object'){
          dataMap = parsed.data;
        } else if(parsed && parsed.app === 'pariksha-phase5-backup' && parsed.data && typeof parsed.data === 'object'){
          // Backward compatible with older Pariksha backup files
          dataMap = { pk1: parsed.data };
        } else {
          throw new Error('Unrecognized backup format');
        }
        var restored = [];
        BACKUP_KEYS.forEach(function(k){
          if(dataMap[k] !== undefined){
            saveJSON(k, dataMap[k]);
            restored.push(k);
          }
        });
        if(!restored.length) throw new Error('No Pariksha data keys found');
        state.statusMsg = t('Restored ', 'पुनर्स्थापित: ') + restored.length + t(' sections. Reloading app…', ' अनुभाग। ऐप पुनः लोड हो रहा है…');
        render();
        setTimeout(function(){ location.reload(); }, 900);
      }catch(err){
        state.statusMsg = t('Import failed: ', 'इम्पोर्ट विफल: ') + (err && err.message ? err.message : 'Invalid JSON');
        render();
      }
    };
    r.readAsText(file);
  }

  // ---------- Renderers ----------
  function render(){
    if(!ov) return;
    ov.querySelector('#mtLang').textContent = isHi() ? 'EN' : 'हिं';
    ov.querySelectorAll('.mt-tab').forEach(function(b){
      var k = b.getAttribute('data-mt');
      b.classList.toggle('on', k === state.tab);
      if(k === 'heatmap') b.textContent = t('Weak-Topic Heatmap','कमज़ोर विषय हीटमैप');
      if(k === 'mistakes') b.textContent = t('Mistake Notebook','गलती नोटबुक');
      if(k === 'backup') b.textContent = t('Backup & Update','बैकअप व अपडेट');
    });
    var body = ov.querySelector('#mtBody');
    if(state.tab === 'heatmap') renderHeatmap(body);
    else if(state.tab === 'mistakes') renderMistakes(body);
    else renderBackup(body);
  }

  function renderHeatmap(body){
    var pk = readPk1();
    var hist = (pk && pk.h && typeof pk.h === 'object') ? pk.h : {};
    var daily = (pk && pk.d && typeof pk.d === 'object') ? pk.d : {};
    var mistakes = Array.isArray(pk.w) ? pk.w : [];
    var modes = (window.__pReg && window.__pReg.MODES) || {};

    var totalA = 0, totalC = 0;
    var rows = Object.keys(hist).map(function(k){
      var parts = k.split('|');
      var mk = parts[0] || '', sec = parts.slice(1).join(' | ') || 'General';
      var a = Number(hist[k] && hist[k].a) || 0;
      var c = Number(hist[k] && hist[k].c) || 0;
      totalA += a; totalC += c;
      var pct = a ? Math.round((c / a) * 100) : 0;
      var label = (modes[mk] && modes[mk].name ? modes[mk].name : mk.toUpperCase()) + ' · ' + sec;
      return { key: k, mk: mk, sec: sec, label: label, a: a, c: c, pct: pct };
    }).filter(function(r){ return r.a > 0; });

    // Filter
    var filtered = rows.filter(function(r){
      if(state.hmFilter === 'weak') return r.pct < 60;
      if(state.hmFilter === 'mpsi') return r.mk.toLowerCase().indexOf('mpsi') >= 0 || r.label.toLowerCase().indexOf('mpsi') >= 0 || r.mk === 'pol';
      if(state.hmFilter === 'hprof') return r.mk.toLowerCase().indexOf('hprof') >= 0;
      return true;
    }).sort(function(a, b){ return a.pct - b.pct || b.a - a.a; });

    var overall = totalA ? Math.round((totalC / totalA) * 100) : 0;
    var d14 = [];
    var sum14 = 0;
    for(var i = -13; i <= 0; i++){
      var iso = isoOffset(i);
      var cnt = Number(daily[iso]) || 0;
      sum14 += cnt;
      d14.push({ d: iso.slice(8), cnt: cnt });
    }

    var html = '<div class="mt-kpis">'
      + '<div class="mt-kpi"><small>'+esc(t('Total Attempted','कुल हल किए'))+'</small><strong>'+totalA+'</strong></div>'
      + '<div class="mt-kpi"><small>'+esc(t('Overall Accuracy','कुल सटीकता'))+'</small><strong>'+overall+'%</strong></div>'
      + '<div class="mt-kpi"><small>'+esc(t('Active Mistakes','सक्रिय गलतियाँ'))+'</small><strong>'+mistakes.length+'</strong></div>'
      + '<div class="mt-kpi"><small>'+esc(t('Last 14 Days','पिछले 14 दिन'))+'</small><strong>'+sum14+'</strong></div>'
      + '</div>';

    html += '<div class="mt-card">'
      + '<div style="font-size:12.5px;font-weight:700">'+esc(t('14-Day Study Activity','14-दिवसीय अध्ययन गतिविधि'))+'</div>'
      + '<div class="mt-days">'
      + d14.map(function(x){
          var bg = x.cnt === 0 ? 'rgba(125,135,160,.14)' : (x.cnt < 10 ? 'rgba(59,109,240,.25)' : (x.cnt < 30 ? 'rgba(59,109,240,.55)' : '#3b6df0'));
          var col = x.cnt >= 30 ? '#fff' : 'var(--text,#0f172a)';
          return '<div class="mt-day"><div class="mt-dot" style="background:'+bg+';color:'+col+'">'+(x.cnt||'')+'</div><span>'+x.d+'</span></div>';
        }).join('')
      + '</div></div>';

    html += '<div class="mt-row">'
      + [['all', t('All Units','सभी यूनिट')+' ('+rows.length+')'],
         ['weak', t('Weak <60%','कमज़ोर <60%')],
         ['mpsi', 'MPSI'],
         ['hprof', 'HProf']]
        .map(function(p){ return '<button type="button" class="mt-pill'+(state.hmFilter===p[0]?' on':'')+'" data-hmf="'+p[0]+'">'+esc(p[1])+'</button>'; }).join('')
      + '</div>';

    if(!filtered.length){
      html += '<div class="mt-card mt-empty">'+esc(t('No topic accuracy data in this filter yet. Attempt a few quiz questions on the home screen to light up your heatmap!','इस फ़िल्टर में अभी सटीकता डेटा नहीं है। हीटमैप देखने के लिए होम स्क्रीन से कुछ प्रश्न हल करें!'))+'</div>';
    } else {
      html += '<div class="mt-hm-grid">'
        + filtered.map(function(r){
            var cls = r.pct < 50 ? 'mt-hm-low' : (r.pct < 75 ? 'mt-hm-mid' : 'mt-hm-hi');
            var barCol = r.pct < 50 ? '#dc2626' : (r.pct < 75 ? '#d97706' : '#16a34a');
            return '<div class="mt-hm-cell '+cls+'">'
              + '<div style="font-size:12.5px;font-weight:700;line-height:1.3">'+esc(r.label)+'</div>'
              + '<div style="display:flex;justify-content:space-between;font-size:12px;margin-top:2px">'
              +   '<b>'+r.pct+'%</b>'
              +   '<span>'+r.c+'/'+r.a+'</span>'
              + '</div>'
              + '<div class="mt-bar"><i style="width:'+r.pct+'%;background:'+barCol+'"></i></div>'
              + '</div>';
          }).join('')
        + '</div>';
    }

    body.innerHTML = html;
    body.querySelectorAll('[data-hmf]').forEach(function(b){
      b.addEventListener('click', function(){ state.hmFilter = b.getAttribute('data-hmf'); render(); });
    });
  }

  function renderMistakes(body){
    var all = getMistakeRecords();
    var gMap = {};
    all.forEach(function(it){ gMap[it.group] = (gMap[it.group] || 0) + 1; });
    var groups = Object.keys(gMap).sort();
    var q = state.mQuery.trim().toLowerCase();
    var filtered = all.filter(function(it){
      if(state.mGroup !== '__ALL__' && it.group !== state.mGroup) return false;
      if(!q) return true;
      return (it.qEn + ' ' + it.qHi + ' ' + it.ansEn + ' ' + it.ansHi + ' ' + it.group).toLowerCase().indexOf(q) >= 0;
    });

    var html = '<div class="mt-row">'
      + '<button type="button" class="mt-btn pri" id="mtExpHtml"'+(filtered.length?'':' disabled')+'>🖨 '+esc(t('Export Printable Sheet (PDF/HTML)','प्रिंटेबल शीट निर्यात (PDF/HTML)'))+'</button>'
      + '<button type="button" class="mt-btn" id="mtExpMd"'+(filtered.length?'':' disabled')+'>⬇ '+esc(t('Export Markdown (.md)','मार्कडाउन (.md)'))+'</button>'
      + '<span style="margin-left:auto;font-size:12px;color:var(--muted,#64748b)">'+filtered.length+' / '+all.length+'</span>'
      + '</div>'
      + '<div class="mt-row">'
      + '<input type="search" class="mt-inp" id="mtMQ" placeholder="'+esc(t('Search mistakes (EN/HI)…','गलतियाँ खोजें…'))+'" value="'+esc(state.mQuery)+'">'
      + '<select class="mt-btn" id="mtMG"><option value="__ALL__">'+esc(t('All topics','सभी विषय'))+'</option>'
      + groups.map(function(g){ return '<option value="'+esc(g)+'"'+(state.mGroup===g?' selected':'')+'>'+esc(g)+' ('+gMap[g]+')</option>'; }).join('')
      + '</select></div>';

    if(!filtered.length){
      html += '<div class="mt-card mt-empty">'+esc(t('Zero matching mistakes — great job! Any wrong answers from quizzes will automatically appear here.','कोई मिलती हुई गलती नहीं — शानदार! क्विज़ के गलत उत्तर यहाँ अपने आप जुड़ जाएँगे।'))+'</div>';
    } else {
      html += filtered.slice(0, 120).map(function(it){
        return '<div class="mt-card">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">'
          +   '<span style="font-size:11px;font-weight:700;color:var(--accent,#3b6df0)">'+esc(it.group)+'</span>'
          +   '<button type="button" class="mt-btn" data-rm="'+esc(it.id)+'" style="padding:3px 8px;font-size:11px">✓ '+esc(t('Mastered','सीख लिया'))+'</button>'
          + '</div>'
          + '<div style="font-size:14px;font-weight:700;line-height:1.4">'+esc(t(it.qEn, it.qHi))+'</div>'
          + (it.ansEn || it.ansHi ? '<div style="font-size:13px;font-weight:700;color:#16a34a;margin-top:6px">✓ '+esc(t(it.ansEn, it.ansHi))+'</div>' : '')
          + (it.eEn || it.eHi ? '<div style="font-size:12.5px;color:var(--muted,#64748b);margin-top:4px;line-height:1.45">'+esc(t(it.eEn, it.eHi))+'</div>' : '')
          + '</div>';
      }).join('');
      if(filtered.length > 120){
        html += '<div class="mt-empty" style="padding:10px">'+esc(t('Showing first 120 in preview — export includes all ','प्रिव्यू में पहले 120 — एक्सपोर्ट में सभी ')) + filtered.length + '</div>';
      }
    }

    body.innerHTML = html;
    var qEl = body.querySelector('#mtMQ');
    if(qEl) qEl.addEventListener('input', function(){ state.mQuery = qEl.value; renderMistakes(body); var nx = body.querySelector('#mtMQ'); if(nx){ nx.focus(); nx.setSelectionRange(nx.value.length, nx.value.length); } });
    var gEl = body.querySelector('#mtMG');
    if(gEl) gEl.addEventListener('change', function(){ state.mGroup = gEl.value; renderMistakes(body); });
    var eh = body.querySelector('#mtExpHtml');
    if(eh) eh.addEventListener('click', function(){ exportMistakesHTML(filtered); });
    var em = body.querySelector('#mtExpMd');
    if(em) em.addEventListener('click', function(){ exportMistakesMD(filtered); });
    body.querySelectorAll('[data-rm]').forEach(function(b){
      b.addEventListener('click', function(){
        removeMistake(b.getAttribute('data-rm'));
        renderMistakes(body);
        updateHomeBadges();
      });
    });
  }

  function renderBackup(body){
    var pk = readPk1();
    var srs = loadJSON('pariksha_flash_srs_v1', {});
    var mnem = loadJSON('pariksha_custom_mnem_v1', []);
    var magic = loadJSON('pariksha_magic_v1', {});
    var cacheLabel = state.cacheCount === null ? '…' : (state.cacheCount < 0 ? 'N/A' : state.cacheCount + ' files');

    var html = '<div class="mt-card">'
      + '<h3 style="margin:0 0 6px;font-size:15px">'+esc(t('Sync & Backup (Phone ↔ Laptop)','सिंक व बैकअप (फोन ↔ लैपटॉप)'))+'</h3>'
      + '<p style="margin:0 0 10px;font-size:12.5px;color:var(--muted,#64748b)">'+esc(t('Includes quiz history, mistakes, bookmarks, SM-2 flashcard schedules, custom mnemonics, and Magic Mode progress.','इसमें क्विज़ इतिहास, गलतियाँ, बुकमार्क, SM-2 फ्लैशकार्ड शेड्यूल, कस्टम ट्रिक्स व मैजिक मोड प्रगति शामिल है।'))+'</p>'
      + '<div class="mt-kpis" style="margin-bottom:12px">'
      +   '<div class="mt-kpi"><small>'+esc(t('Mistakes','गलतियाँ'))+'</small><strong>'+((pk.w||[]).length)+'</strong></div>'
      +   '<div class="mt-kpi"><small>'+esc(t('Bookmarks','बुकमार्क'))+'</small><strong>'+((pk.bm||[]).length)+'</strong></div>'
      +   '<div class="mt-kpi"><small>'+esc(t('SM-2 Cards','SM-2 कार्ड'))+'</small><strong>'+Object.keys(srs||{}).length+'</strong></div>'
      +   '<div class="mt-kpi"><small>'+esc(t('Custom Hooks','कस्टम ट्रिक्स'))+'</small><strong>'+((Array.isArray(mnem)?mnem.length:0))+'</strong></div>'
      + '</div>'
      + '<div class="mt-row">'
      +   '<button type="button" class="mt-btn pri" id="mtBkDown">⬇ '+esc(t('Download Full Backup (.json)','पूरा बैकअप डाउनलोड (.json)'))+'</button>'
      +   '<label class="mt-btn" style="display:inline-flex;align-items:center;gap:6px">⬆ '+esc(t('Restore from JSON','JSON से रिस्टोर करें'))+'<input type="file" id="mtBkUp" accept=".json,application/json" style="display:none"></label>'
      + '</div>'
      + '</div>';

    html += '<div class="mt-card">'
      + '<h3 style="margin:0 0 6px;font-size:15px">'+esc(t('App Updates & Offline Cache','ऐप अपडेट व ऑफलाइन कैश'))+'</h3>'
      + '<div style="font-size:12.5px;color:var(--muted,#64748b);margin-bottom:10px">'
      +   esc(t('Active build: ','सक्रिय बिल्ड: ')) + '<b>' + esc(APP_VERSION) + '</b>'
      +   ' · ' + esc(t('Cached assets: ','कैश्ड फ़ाइलें: ')) + '<b>' + esc(cacheLabel) + '</b>'
      + '</div>'
      + '<div class="mt-row">'
      +   '<button type="button" class="mt-btn ok" id="mtCheckUpd">↻ '+esc(t('Check for Updates','अपडेट जाँचें'))+'</button>'
      +   '<button type="button" class="mt-btn" id="mtPrecache">☁ '+esc(t('Cache All Offline Banks','सभी बैंक ऑफलाइन सेव करें'))+'</button>'
      + '</div>'
      + (state.statusMsg ? '<div class="mt-status">'+esc(state.statusMsg)+'</div>' : '')
      + '</div>';

    body.innerHTML = html;
    body.querySelector('#mtBkDown').addEventListener('click', exportFullBackup);
    body.querySelector('#mtBkUp').addEventListener('change', function(e){
      if(e.target && e.target.files && e.target.files[0]) importFullBackup(e.target.files[0]);
    });
    body.querySelector('#mtCheckUpd').addEventListener('click', function(){
      if(!('serviceWorker' in navigator)){
        state.statusMsg = t('Service worker is not supported in this browser.', 'इस ब्राउज़र में सर्विस वर्कर समर्थित नहीं है।');
        render(); return;
      }
      state.statusMsg = t('Checking GitHub Pages for a newer version…', 'नए संस्करण की जाँच की जा रही है…');
      render();
      navigator.serviceWorker.getRegistration().then(function(reg){
        if(!reg) return navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
        return reg.update().then(function(){ return reg; });
      }).then(function(reg){
        if(reg && reg.waiting){
          state.statusMsg = t('New version ready! Use the update bar at bottom (or reload) to activate.', 'नया संस्करण तैयार है! सक्रिय करने के लिए नीचे अपडेट बटन दबाएँ।');
          if(typeof window.__showParikshaUpdate === 'function') window.__showParikshaUpdate(reg.waiting);
        } else {
          state.statusMsg = t('You are already on the latest build (', 'आप नवीनतम संस्करण पर हैं (') + APP_VERSION + ').';
        }
        render();
      }).catch(function(err){
        state.statusMsg = t('Update check failed: ', 'अपडेट जाँच विफल: ') + (err && err.message ? err.message : 'Offline');
        render();
      });
    });
    body.querySelector('#mtPrecache').addEventListener('click', function(){
      if(navigator.serviceWorker && navigator.serviceWorker.controller){
        navigator.serviceWorker.controller.postMessage({ type: 'PRECACHE_BANKS' });
        state.statusMsg = t('Background caching of all 19 question banks started!', 'सभी 19 प्रश्न बैंकों की ऑफलाइन कैशिंग शुरू हो गई!');
        setTimeout(refreshCacheInfo, 1800);
      } else {
        state.statusMsg = t('Service worker not active yet — refresh once while online.', 'सर्विस वर्कर सक्रिय नहीं है — ऑनलाइन रहते हुए एक बार रीफ़्रेश करें।');
      }
      render();
    });
  }

  // ---------- Home Screen Launcher ----------
  function updateHomeBadges(){
    var pk = readPk1();
    var mEl = document.getElementById('mtHomeMist');
    if(mEl){
      var wn = Array.isArray(pk.w) ? pk.w.length : 0;
      mEl.textContent = wn > 0 ? wn + ' items' : '0';
      mEl.classList.toggle('warn', wn > 0);
    }
    var hEl = document.getElementById('mtHomeWeak');
    if(hEl){
      var h = (pk && pk.h) || {};
      var weak = Object.keys(h).filter(function(k){
        var r = h[k]; return r && r.a > 0 && (r.c / r.a) < 0.6;
      }).length;
      hEl.textContent = weak > 0 ? weak + ' weak' : 'Heatmap';
      hEl.classList.toggle('warn', weak > 0);
    }
  }

  function injectLauncher(){
    if(document.getElementById('mtStrip')) return;
    injectStyles();
    var home = document.getElementById('home');
    if(!home) return;
    var strip = document.createElement('section');
    strip.id = 'mtStrip';
    strip.className = 'mt-strip';
    strip.innerHTML = ''
      + '<div class="mt-strip-hd"><h3>Analytics, Error Log &amp; App Sync</h3></div>'
      + '<div class="mt-grid">'
      +   '<button type="button" class="mt-tile" data-open-mt="heatmap">'
      +     '<span class="mt-badge" id="mtHomeWeak">Heatmap</span>'
      +     '<span class="mt-tile-ico">📊</span>'
      +     '<span class="mt-tile-t">Weak-Topic Heatmap</span>'
      +     '<span class="mt-tile-s">Accuracy by unit &amp; 14-day streak</span>'
      +   '</button>'
      +   '<button type="button" class="mt-tile" data-open-mt="mistakes">'
      +     '<span class="mt-badge" id="mtHomeMist">0</span>'
      +     '<span class="mt-tile-ico">📝</span>'
      +     '<span class="mt-tile-t">Mistake Notebook</span>'
      +     '<span class="mt-tile-s">Search &amp; export printable PDF sheet</span>'
      +   '</button>'
      +   '<button type="button" class="mt-tile" data-open-mt="backup">'
      +     '<span class="mt-badge">v100</span>'
      +     '<span class="mt-tile-ico">🔄</span>'
      +     '<span class="mt-tile-t">Backup &amp; Updates</span>'
      +     '<span class="mt-tile-s">JSON sync &amp; offline cache control</span>'
      +   '</button>'
      + '</div>';
    var lm = document.getElementById('lmStrip');
    var anchor = lm && lm.nextSibling ? lm.nextSibling : (document.getElementById('modes') || null);
    if(anchor && anchor.parentNode){
      anchor.parentNode.insertBefore(strip, anchor);
    } else {
      home.appendChild(strip);
    }
    strip.querySelectorAll('[data-open-mt]').forEach(function(btn){
      btn.addEventListener('click', function(){ open(btn.getAttribute('data-open-mt')); });
    });
    updateHomeBadges();
  }

  window.ParikshaMainsTools = { open: open, close: close };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(injectLauncher, 180); });
  } else {
    setTimeout(injectLauncher, 180);
  }
  window.addEventListener('load', function(){ setTimeout(function(){ injectLauncher(); updateHomeBadges(); }, 320); });
})();
