/* Pariksha Daily 10-Min Exam Warm-Up Capsule (v84)
 * Auto-mixes a zero-friction 10-item daily sprint:
 *   3 Mistakes (or bank backfill) + 3 MPSI PYQs + 2 One-Liners + 2 Mnemonics/Tricks
 * Built-in 10:00 timer, +3 / -1 MPSI Mains score preview, streak tracker.
 * Offline-first, EN+HI bilingual, dark/light theme synced.
 */
(function(){
  'use strict';

  var WU_KEY = 'pariksha_warmup_v1';

  function loadJSON(k, fb){
    try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }catch(_){ return fb; }
  }
  function saveJSON(k, v){
    try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){}
  }
  function isHi(){
    var hl = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if(hl === 'hi') return true;
    var btn = document.getElementById('lgBtn');
    if(btn){
      var tx = (btn.textContent || '').trim();
      if(tx === 'EN' || tx === 'En') return true;
    }
    var pk = loadJSON('pk1', {});
    return !!(pk && pk.lang === 'hi');
  }
  function t(en, hi){ return (isHi() && hi) ? hi : (en || hi || ''); }
  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function arrText(v, idx){
    if(Array.isArray(v)) return String(v[idx] || v[0] || '').trim();
    return idx === 0 ? String(v || '').trim() : '';
  }
  function todayIso(){
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }
  function shuffle(a){
    var r = a.slice();
    for(var i = r.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = r[i]; r[i] = r[j]; r[j] = tmp;
    }
    return r;
  }

  // Built-in bilingual quick cards (guaranteed available even if banks are still loading)
  var WU_ONELINERS = [
    { qEn: 'Which BNS section replaced IPC 420 (Cheating)?', qHi: 'IPC 420 (छल) की जगह BNS की कौन-सी धारा आई?', aEn: 'Section 318(4) BNS', aHi: 'धारा 318(4) BNS', eEn: 'Effective 1 July 2024. IPC 302 → BNS 103, IPC 124A → BNS 152.', eHi: '1 जुलाई 2024 से लागू। 302→103, 124A→152।' },
    { qEn: 'Which BNSS section covers Zero FIR & e-FIR?', qHi: 'Zero FIR और e-FIR किस BNSS धारा में हैं?', aEn: 'Section 173 BNSS (old CrPC 154)', aHi: 'धारा 173 BNSS (पुराना CrPC 154)', eEn: 'e-FIR must be signed within 3 days to be registered.', eHi: 'e-FIR पर 3 दिनों के भीतर हस्ताक्षर आवश्यक हैं।' },
    { qEn: 'Empirical formula linking Mean, Median & Mode?', qHi: 'माध्य, माध्यिका और बहुलक का अनुभवजन्य सूत्र?', aEn: 'Mode = 3·Median − 2·Mean', aHi: 'बहुलक = 3·माध्यिका − 2·माध्य', eEn: 'Remember alphabet order: 3 Med − 2 Mean.', eHi: 'याद रखें: 3 माध्यिका − 2 माध्य।' },
    { qEn: '1% on a Pie Chart equals how many degrees?', qHi: 'पाई चार्ट में 1% कितने डिग्री के बराबर होता है?', aEn: '3.6° (360° ÷ 100)', aHi: '3.6° (360° ÷ 100)', eEn: '10% = 36°, 25% = 90°, 50% = 180°.', eHi: '10% = 36°, 25% = 90°, 50% = 180°।' },
    { qEn: 'Difference between CI & SI for 2 years?', qHi: '2 वर्ष के CI और SI का अंतर सूत्र?', aEn: 'P × (R / 100)²', aHi: 'P × (R / 100)²', eEn: 'For 3 years multiply further by (300 + R) / 100.', eHi: '3 वर्ष के लिए (300 + R)/100 से और गुणा करें।' },
    { qEn: 'How many Municipal Corporations does MP have?', qHi: 'मध्य प्रदेश में कुल कितने नगर निगम हैं?', aEn: '16 Municipal Corporations', aHi: '16 नगर निगम', eEn: 'MP also has 10 divisions, 55 districts & 230 Assembly seats.', eHi: 'म.प्र. में 10 संभाग, 55 ज़िले व 230 विधानसभा सीटें हैं।' },
    { qEn: 'Which case upheld the 10% EWS quota (103rd Amend.)?', qHi: '10% EWS कोटा (103वाँ संशोधन) किस मामले में बरकरार रहा?', aEn: 'Janhit Abhiyan v. Union of India (2022)', aHi: 'जनहित अभियान बनाम भारत संघ (2022)', eEn: '5-judge bench, 3:2 majority; outside the 50% cap.', eHi: '5 न्यायाधीशों की पीठ, 3:2 बहुमत; 50% सीमा से बाहर।' },
    { qEn: 'Who chaired the 16th Finance Commission (2026–31)?', qHi: '16वें वित्त आयोग (2026–31) के अध्यक्ष कौन हैं?', aEn: 'Dr. Arvind Panagariya', aHi: 'डॉ. अरविंद पनगढ़िया', eEn: 'Constituted under Article 280 of the Constitution.', eHi: 'अनुच्छेद 280 के अंतर्गत गठित।' },
    { qEn: 'Which BSA section replaced the IEA 65B certificate?', qHi: 'IEA 65B प्रमाणपत्र की जगह BSA की कौन-सी धारा आई?', aEn: 'Section 63 BSA', aHi: 'धारा 63 BSA', eEn: 'Electronic records are recognised as primary evidence (BSA 57 & 61).', eHi: 'इलेक्ट्रॉनिक रिकॉर्ड को प्राथमिक साक्ष्य माना गया है।' },
    { qEn: 'Which Article allows Parliament to legislate on State List in national interest?', qHi: 'राष्ट्रहित में राज्य सूची पर संसद को कानून बनाने का अनुच्छेद?', aEn: 'Article 249 (RS 2/3 majority)', aHi: 'अनुच्छेद 249 (राज्यसभा का 2/3 बहुमत)', eEn: 'Valid for 1 year at a time, renewable.', eHi: 'एक बार में 1 वर्ष हेतु प्रभावी।' }
  ];

  var WU_TRICKS = [
    { tEn: '12 Schedules in 5 Seconds', tHi: '5 सेकंड में 12 अनुसूचियाँ', hEn: 'TEARS OF OLD PM · 1–52–73–74', hHi: 'TEARS OF OLD PM · 1–52–73–74', bEn: '9th=1st Amend (Land), 10th=52nd (Defection), 11th=73rd (29 sub.), 12th=74th (18 sub.).', bHi: '9वीं=1st, 10वीं=52nd (दलबदल), 11वीं=73rd (29 विषय), 12वीं=74th (18 विषय)।' },
    { tEn: '6th Schedule States (NOT Manipur!)', tHi: 'छठी अनुसूची के राज्य (मणिपुर नहीं!)', hEn: 'AMTM → Assam, Meghalaya, Tripura, Mizoram', hHi: 'AMTM → असम, मेघालय, त्रिपुरा, मिज़ोरम', bEn: 'Frequent exam trap: Manipur is NOT in the 6th Schedule.', bHi: 'मुख्य ट्रैप: मणिपुर छठी अनुसूची में शामिल नहीं है।' },
    { tEn: 'CrPC → BNSS Bail Trap', tHi: 'CrPC → BNSS जमानत ट्रैप', hEn: '438 → 482 (Bail) | 482 → 528 (Quash)', hHi: '438 → 482 (अग्रिम जमानत) | 482 → 528 (HC शक्ति)', bEn: 'Don’t confuse old 482 (quashing) with new 482 BNSS (anticipatory bail)!', bHi: 'पुरानी 482 (क्वैशिंग) और नई 482 BNSS (अग्रिम जमानत) में भ्रमित न हों।' },
    { tEn: 'Fat-Soluble Vitamins', tHi: 'वसा में घुलनशील विटामिन', hEn: '“KEEDA” → K, E, D, A', hHi: '“कीड़ा” → K, E, D, A', bEn: 'Water-soluble vitamins are B-complex and C.', bHi: 'जल में घुलनशील: B-complex और C।' },
    { tEn: 'Tropic of Cancer States (8)', tHi: 'कर्क रेखा के 8 राज्य', hEn: 'मित्र पर गमछा झार', hHi: 'मित्र पर गमछा झार', bEn: 'मिज़ोरम, त्रिपुरा, प. बंगाल, राजस्थान, गुजरात, मध्य प्रदेश, छत्तीसगढ़, झारखंड।', bHi: 'मिज़ोरम, त्रिपुरा, प. बंगाल, राजस्थान, गुजरात, म.प्र., छत्तीसगढ़, झारखंड।' },
    { tEn: '−1/3 Negative Marking Rule', tHi: '−1/3 नेगेटिव मार्किंग नियम', hEn: 'Break-even = 25% accuracy (1 right = 3 wrong)', hHi: 'ब्रेक-ईवन = 25% (1 सही = 3 गलत बराबर)', bEn: 'If you eliminate 2 options (50% chance), attempting ALWAYS beats skipping in expectation.', bHi: 'अगर 2 विकल्प हटा लिए (50% संभावना), तो हल करना सांख्यिकीय रूप से लाभदायक है।' },
    { tEn: 'SC / ST / OBC Commissions', tHi: 'SC / ST / OBC आयोग', hEn: '338 (SC) → 338A (89th, ST) → 338B (102nd, OBC)', hHi: '338 (SC) → 338A (89वाँ, ST) → 338B (102वाँ, OBC)', bEn: 'All three are constitutional bodies; NHRC & NCW are statutory.', bHi: 'तीनों संवैधानिक हैं; NHRC व NCW वैधानिक निकाय हैं।' },
    { tEn: 'PMLA 3 Money-Laundering Stages', tHi: 'मनी लॉन्ड्रिंग के 3 चरण (PMLA)', hEn: 'P–L–I: Placement → Layering → Integration', hHi: 'P–L–I: प्लेसमेंट → लेयरिंग → इंटीग्रेशन', bEn: 'PMLA enacted 2002 (in force 2005), enforced by ED.', bHi: 'PMLA 2002 (2005 से लागू), ED द्वारा प्रवर्तित।' }
  ];

  // ---------- Question Collectors ----------
  function normalizeMCQ(raw, idFallback, sourceLabel){
    if(!raw || !Array.isArray(raw.o) || raw.o.length < 2) return null;
    var qEn = arrText(raw.q, 0), qHi = arrText(raw.q, 1);
    if(!qEn && !qHi) return null;
    var aIdx = Array.isArray(raw.a) ? Number(raw.a[0]) : Number(raw.a);
    if(isNaN(aIdx) || aIdx < 0 || aIdx >= raw.o.length) return null;
    return {
      kind: 'mcq',
      id: String(raw.id || idFallback),
      badge: sourceLabel,
      qEn: qEn, qHi: qHi,
      opts: raw.o.map(function(o){ return [arrText(o, 0), arrText(o, 1)]; }),
      a: aIdx,
      eEn: arrText(raw.e, 0),
      eHi: arrText(raw.e, 1)
    };
  }

  function collectPools(){
    var byId = {}, pyqs = [], core = [];
    var mpyq = window.MPSI_PYQ_2026;
    if(mpyq && typeof mpyq === 'object'){
      Object.keys(mpyq).forEach(function(sec){
        if(!Array.isArray(mpyq[sec])) return;
        mpyq[sec].forEach(function(r, i){
          var it = normalizeMCQ(r, (r && r.id) || ('pyq_' + sec + '_' + i), 'PYQ · Paper ' + sec);
          if(it){ byId[it.id] = it; pyqs.push(it); }
        });
      });
    }
    var reg = window.__pReg;
    if(reg && reg.MODES){
      Object.keys(reg.MODES).forEach(function(mk){
        var mo = reg.MODES[mk];
        if(!mo || !Array.isArray(mo.q)) return;
        mo.q.forEach(function(r, i){
          var id = (r && r.id) || (mk + i);
          var it = normalizeMCQ(r, id, (mo.name || mk) + (r && r.s ? ' · ' + r.s : ''));
          if(it){
            byId[it.id] = it;
            if(mk === 'mpsi' || mk === 'v2ss' || mk === 'psc') core.push(it);
          }
        });
      });
    }
    var pk = loadJSON('pk1', {});
    var mistakes = [];
    (Array.isArray(pk.w) ? pk.w : []).forEach(function(id){
      if(byId[id]){
        var cp = Object.assign({}, byId[id], { badge: t('Mistake Review','गलती दोहराव'), isMistake: true });
        mistakes.push(cp);
      }
    });
    return { mistakes: mistakes, pyqs: pyqs, core: core };
  }

  function buildDeck(){
    var pools = collectPools();
    var deck = [];
    var used = {};
    function addMCQ(it, tag){
      if(!it || used[it.id]) return false;
      used[it.id] = 1;
      deck.push(Object.assign({}, it, { tag: tag }));
      return true;
    }

    // 3 Mistakes (backfill from core if user has fewer than 3 mistakes)
    shuffle(pools.mistakes).slice(0, 3).forEach(function(it){ addMCQ(it, 'mistake'); });
    var coreShuf = shuffle(pools.core);
    while(deck.length < 3 && coreShuf.length){ addMCQ(coreShuf.pop(), 'core'); }

    // 3 PYQs
    var pyqShuf = shuffle(pools.pyqs);
    var pyqAdded = 0;
    while(pyqAdded < 3 && pyqShuf.length){
      if(addMCQ(pyqShuf.pop(), 'pyq')) pyqAdded++;
    }
    while(deck.length < 6 && coreShuf.length){ addMCQ(coreShuf.pop(), 'core'); }

    // 2 One-Liners
    shuffle(WU_ONELINERS).slice(0, 2).forEach(function(ol, i){
      deck.push({ kind: 'one', tag: 'one', id: 'wu_ol_' + i, qEn: ol.qEn, qHi: ol.qHi, aEn: ol.aEn, aHi: ol.aHi, eEn: ol.eEn, eHi: ol.eHi });
    });

    // 2 Mnemonics / Magic Hooks
    shuffle(WU_TRICKS).slice(0, 2).forEach(function(tr, i){
      deck.push({ kind: 'trick', tag: 'trick', id: 'wu_tr_' + i, tEn: tr.tEn, tHi: tr.tHi, hEn: tr.hEn, hHi: tr.hHi, bEn: tr.bEn, bHi: tr.bHi });
    });

    return deck;
  }

  // ---------- Styles ----------
  function injectStyles(){
    if(document.getElementById('wuStyles')) return;
    var css = ''
      + '.wu-banner{margin:10px 0 12px;padding:14px 16px;border-radius:16px;display:flex;align-items:center;gap:12px;cursor:pointer;border:1px solid rgba(16,185,129,.35);background:linear-gradient(135deg,rgba(16,185,129,.14),rgba(59,109,240,.10));color:var(--text,#0f172a);transition:transform .12s ease}'
      + '.wu-banner:hover{transform:translateY(-1px)}'
      + '.wu-ico{font-size:24px;flex-shrink:0}'
      + '.wu-txt{flex:1;min-width:0}'
      + '.wu-txt h4{margin:0;font-size:14.5px;font-weight:800}'
      + '.wu-txt p{margin:2px 0 0;font-size:12px;color:var(--muted,#64748b)}'
      + '.wu-go{padding:7px 13px;border-radius:999px;background:#10b981;color:#fff;font:800 12px system-ui,sans-serif;white-space:nowrap}'
      + '.wu-ov{position:fixed;inset:0;z-index:9680;display:none;flex-direction:column;background:var(--bg,#f8fafc);color:var(--text,#0f172a)}'
      + '.wu-ov.open{display:flex}'
      + '.wu-top{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff)}'
      + '.wu-timer{font:800 14px ui-monospace,monospace;padding:4px 10px;border-radius:999px;background:rgba(16,185,129,.14);color:#059669}'
      + '.wu-prog{height:4px;background:rgba(125,135,160,.2);width:100%}'
      + '.wu-prog>i{display:block;height:100%;background:linear-gradient(90deg,#10b981,#3b6df0);transition:width .25s ease}'
      + '.wu-body{flex:1;overflow-y:auto;padding:16px;max-width:720px;width:100%;margin:0 auto;box-sizing:border-box}'
      + '.wu-card{padding:18px;border-radius:16px;border:1px solid var(--line,rgba(125,135,160,.25));background:var(--card,#fff);box-shadow:0 6px 20px rgba(15,23,42,.05)}'
      + '.wu-tag{display:inline-block;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;margin-bottom:10px;background:rgba(59,109,240,.13);color:#3b6df0}'
      + '.wu-tag.mistake{background:rgba(239,68,68,.13);color:#dc2626}'
      + '.wu-tag.pyq{background:rgba(245,158,11,.15);color:#b45309}'
      + '.wu-tag.one{background:rgba(16,185,129,.14);color:#059669}'
      + '.wu-tag.trick{background:rgba(139,92,246,.14);color:#7c3aed}'
      + '.wu-q{margin:0 0 14px;font-size:17px;font-weight:800;line-height:1.4}'
      + '.wu-opt{width:100%;text-align:left;padding:12px 14px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.3));background:var(--bg,#f8fafc);color:var(--text,#0f172a);font:600 14px/1.35 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;display:flex;gap:10px;align-items:flex-start}'
      + '.wu-opt.ok{background:rgba(22,163,74,.14);border-color:#16a34a;color:#15803d}'
      + '.wu-opt.bad{background:rgba(220,38,38,.14);border-color:#dc2626;color:#dc2626}'
      + '.wu-exp{margin-top:12px;padding:11px 13px;border-radius:12px;background:rgba(59,109,240,.08);font-size:13px;line-height:1.45}'
      + '.wu-hook{font-size:20px;font-weight:900;color:#7c3aed;margin:8px 0 10px;line-height:1.3}'
      + '.wu-btn{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:var(--text,#0f172a);padding:9px 14px;border-radius:11px;font:700 13px system-ui,sans-serif;cursor:pointer}'
      + '.wu-btn.pri{background:#10b981;border-color:#10b981;color:#fff}'
      + '.wu-foot{padding:12px 16px calc(12px + env(safe-area-inset-bottom,0));border-top:1px solid var(--line,rgba(125,135,160,.22));background:var(--card,#fff);display:flex;justify-content:space-between;align-items:center;gap:10px}'
      + '.wu-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}'
      + '.wu-kpi{padding:12px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--bg,#f8fafc);text-align:center}'
      + '.wu-kpi small{display:block;font-size:11px;color:var(--muted,#64748b);font-weight:700}'
      + '.wu-kpi strong{font-size:20px;display:block;margin-top:2px}';
    var st = document.createElement('style');
    st.id = 'wuStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  // ---------- State & Session ----------
  var st = { deck: [], idx: 0, picked: null, revealed: false, right: 0, wrong: 0, secs: 600, timer: null, paused: false, done: false };
  var ov = null;

  function ensureOverlay(){
    if(ov) return;
    injectStyles();
    ov = document.createElement('div');
    ov.id = 'wuOverlay';
    ov.className = 'wu-ov';
    ov.innerHTML = ''
      + '<div class="wu-top">'
      +   '<b style="font-size:14px;flex:1" id="wuTitle">Daily 10-Min Warm-Up</b>'
      +   '<span class="wu-timer" id="wuTimer">10:00</span>'
      +   '<button type="button" class="wu-btn" id="wuPause">⏸</button>'
      +   '<button type="button" class="wu-btn" id="wuClose">✕</button>'
      + '</div>'
      + '<div class="wu-prog"><i id="wuBar" style="width:0%"></i></div>'
      + '<div class="wu-body" id="wuBody"></div>'
      + '<div class="wu-foot" id="wuFoot"></div>';
    document.body.appendChild(ov);
    ov.querySelector('#wuClose').addEventListener('click', close);
    ov.querySelector('#wuPause').addEventListener('click', function(){
      st.paused = !st.paused;
      ov.querySelector('#wuPause').textContent = st.paused ? '▶' : '⏸';
    });
  }

  function startTimer(){
    clearInterval(st.timer);
    st.timer = setInterval(function(){
      if(st.paused || st.done || !ov || !ov.classList.contains('open')) return;
      if(st.secs > 0) st.secs -= 1;
      var el = ov.querySelector('#wuTimer');
      if(el){
        var m = Math.floor(st.secs / 60), s = st.secs % 60;
        el.textContent = String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
      }
    }, 1000);
  }

  function open(){
    ensureOverlay();
    st.deck = buildDeck();
    st.idx = 0; st.picked = null; st.revealed = false;
    st.right = 0; st.wrong = 0; st.secs = 600; st.paused = false; st.done = false;
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    startTimer();
    render();
  }
  function close(){
    clearInterval(st.timer);
    if(ov) ov.classList.remove('open');
    document.body.style.overflow = '';
    updateBanner();
  }

  function recordFinish(){
    var data = loadJSON(WU_KEY, { streak: 0, lastDate: '', totalRuns: 0 });
    var today = todayIso();
    if(data.lastDate !== today){
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yIso = y.getFullYear() + '-' + String(y.getMonth()+1).padStart(2,'0') + '-' + String(y.getDate()).padStart(2,'0');
      data.streak = (data.lastDate === yIso) ? (data.streak + 1) : 1;
      data.lastDate = today;
    }
    data.totalRuns = (data.totalRuns || 0) + 1;
    saveJSON(WU_KEY, data);
    return data;
  }

  function tagLabel(tag){
    if(tag === 'mistake') return t('🔥 Mistake Review','🔥 गलती दोहराव');
    if(tag === 'pyq') return t('📜 MPSI PYQ','📜 MPSI PYQ');
    if(tag === 'core') return t('🎯 Mains High-Yield','🎯 मुख्य प्रश्न');
    if(tag === 'one') return t('⚡ Rapid One-Liner','⚡ वन-लाइनर');
    return t('🧠 Quick Trick','🧠 त्वरित ट्रिक');
  }

  function render(){
    if(!ov) return;
    ov.querySelector('#wuTitle').textContent = t('Daily 10-Min Warm-Up','दैनिक 10-मिनट वॉर्म-अप');
    var bar = ov.querySelector('#wuBar');
    var body = ov.querySelector('#wuBody');
    var foot = ov.querySelector('#wuFoot');

    if(st.done || st.idx >= st.deck.length){
      if(!st.done){ st.done = true; recordFinish(); }
      clearInterval(st.timer);
      bar.style.width = '100%';
      var data = loadJSON(WU_KEY, { streak: 1, totalRuns: 1 });
      var net = st.right * 3 - st.wrong;
      var usedSec = 600 - st.secs;
      var usedTxt = Math.floor(usedSec/60) + 'm ' + (usedSec%60) + 's';
      body.innerHTML = '<div class="wu-card" style="text-align:center">'
        + '<div style="font-size:38px;margin-bottom:6px">🏆</div>'
        + '<h2 style="margin:0 0 6px">'+esc(t('Warm-Up Complete!','वॉर्म-अप पूरा हुआ!'))+'</h2>'
        + '<p style="margin:0;font-size:13px;color:var(--muted,#64748b)">'+esc(t('Streak: ','लगातार दिन: ')) + '<b>' + data.streak + '</b> · ' + esc(t('Time: ','समय: ')) + usedTxt + '</p>'
        + '<div class="wu-kpis">'
        +   '<div class="wu-kpi"><small>'+esc(t('MCQ Right','सही उत्तर'))+'</small><strong style="color:#16a34a">'+st.right+'</strong></div>'
        +   '<div class="wu-kpi"><small>'+esc(t('MCQ Wrong','गलत उत्तर'))+'</small><strong style="color:#dc2626">'+st.wrong+'</strong></div>'
        +   '<div class="wu-kpi"><small>'+esc(t('Net (+3/−1)','नेट स्कोर'))+'</small><strong>'+net+'</strong></div>'
        + '</div>'
        + '<button type="button" class="wu-btn pri" id="wuAgain" style="padding:11px 18px;font-size:14px">↻ '+esc(t('Start Another Round','एक और दौर शुरू करें'))+'</button>'
        + '</div>';
      foot.innerHTML = '<span></span><button type="button" class="wu-btn" id="wuDoneClose">'+esc(t('Back to Home','होम पर लौटें'))+'</button>';
      body.querySelector('#wuAgain').addEventListener('click', open);
      foot.querySelector('#wuDoneClose').addEventListener('click', close);
      return;
    }

    var it = st.deck[st.idx];
    bar.style.width = Math.round(((st.idx) / st.deck.length) * 100) + '%';

    var html = '<div class="wu-card">'
      + '<span class="wu-tag '+esc(it.tag)+'">'+esc(tagLabel(it.tag))+'</span>'
      + '<span style="float:right;font-size:12px;color:var(--muted,#64748b);font-weight:700">'+(st.idx+1)+' / '+st.deck.length+'</span>';

    if(it.kind === 'mcq'){
      html += '<p class="wu-q">'+esc(t(it.qEn, it.qHi))+'</p>';
      var letters = ['A','B','C','D','E'];
      html += it.opts.map(function(o, i){
        var cls = 'wu-opt';
        if(st.picked !== null){
          if(i === it.a) cls += ' ok';
          else if(i === st.picked) cls += ' bad';
        }
        return '<button type="button" class="'+cls+'" data-opt="'+i+'"'+(st.picked!==null?' disabled':'')+'>'
          + '<b>'+(letters[i]||i+1)+'.</b><span>'+esc(t(o[0], o[1]))+'</span></button>';
      }).join('');
      if(st.picked !== null && (it.eEn || it.eHi)){
        html += '<div class="wu-exp"><b>'+esc(t('Explanation: ','व्याख्या: '))+'</b>'+esc(t(it.eEn, it.eHi))+'</div>';
      }
    } else if(it.kind === 'one'){
      html += '<p class="wu-q">'+esc(t(it.qEn, it.qHi))+'</p>';
      if(st.revealed){
        html += '<div style="font-size:18px;font-weight:800;color:#059669;margin:8px 0">✓ '+esc(t(it.aEn, it.aHi))+'</div>'
          + '<div class="wu-exp">'+esc(t(it.eEn, it.eHi))+'</div>';
      } else {
        html += '<button type="button" class="wu-btn pri" id="wuReveal" style="width:100%;padding:12px">'+esc(t('Tap to Reveal Answer','उत्तर देखने के लिए टैप करें'))+'</button>';
      }
    } else {
      html += '<p class="wu-q">'+esc(t(it.tEn, it.tHi))+'</p>'
        + '<div class="wu-hook">'+esc(t(it.hEn, it.hHi))+'</div>'
        + '<div class="wu-exp">'+esc(t(it.bEn, it.bHi))+'</div>';
    }
    html += '</div>';
    body.innerHTML = html;

    var canNext = (it.kind === 'trick') || (it.kind === 'one' && st.revealed) || (it.kind === 'mcq' && st.picked !== null);
    foot.innerHTML = '<button type="button" class="wu-btn" id="wuSkip">'+esc(t('Skip →','छोड़ें →'))+'</button>'
      + '<button type="button" class="wu-btn pri" id="wuNext"'+(canNext?'':' disabled style="opacity:.45"')+'>'
      + esc(st.idx === st.deck.length - 1 ? t('Finish ✓','समाप्त ✓') : t('Next →','आगे →')) + '</button>';

    body.querySelectorAll('[data-opt]').forEach(function(b){
      b.addEventListener('click', function(){
        if(st.picked !== null) return;
        st.picked = Number(b.getAttribute('data-opt'));
        if(st.picked === it.a) st.right += 1; else st.wrong += 1;
        render();
      });
    });
    var rv = body.querySelector('#wuReveal');
    if(rv) rv.addEventListener('click', function(){ st.revealed = true; render(); });
    foot.querySelector('#wuSkip').addEventListener('click', advance);
    foot.querySelector('#wuNext').addEventListener('click', function(){ if(canNext) advance(); });
  }

  function advance(){
    st.idx += 1;
    st.picked = null;
    st.revealed = false;
    render();
  }

  // ---------- Home Banner ----------
  function updateBanner(){
    var el = document.getElementById('wuBanner');
    if(!el) return;
    var d = loadJSON(WU_KEY, { streak: 0, lastDate: '' });
    var doneToday = d.lastDate === todayIso();
    var p = el.querySelector('p');
    if(p){
      p.textContent = t(
        '3 Mistakes + 3 PYQ + 2 One-Liners + 2 Tricks' + (d.streak ? ' · 🔥 ' + d.streak + 'd streak' : ''),
        '3 गलतियाँ + 3 PYQ + 2 वन-लाइनर + 2 ट्रिक्स' + (d.streak ? ' · 🔥 ' + d.streak + ' दिन' : '')
      );
    }
    var g = el.querySelector('.wu-go');
    if(g) g.textContent = doneToday ? t('Again →','फिर से →') : t('Start →','शुरू करें →');
  }

  function injectBanner(){
    if(document.getElementById('wuBanner')) return;
    injectStyles();
    var home = document.getElementById('home');
    if(!home) return;
    var b = document.createElement('div');
    b.id = 'wuBanner';
    b.className = 'wu-banner';
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    b.innerHTML = '<span class="wu-ico">⚡</span>'
      + '<div class="wu-txt"><h4>'+esc(t('Daily 10-Min Exam Warm-Up','दैनिक 10-मिनट वॉर्म-अप'))+'</h4>'
      + '<p>3 Mistakes + 3 PYQ + 2 One-Liners + 2 Tricks</p></div>'
      + '<span class="wu-go">Start →</span>';
    b.addEventListener('click', open);
    b.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } });
    var anchor = document.getElementById('mgBanner') || document.getElementById('lmStrip') || document.getElementById('modes');
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(b, anchor);
    else home.insertBefore(b, home.firstChild);
    updateBanner();
  }

  window.ParikshaWarmUp = { open: open, close: close };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(injectBanner, 220); });
  } else {
    setTimeout(injectBanner, 220);
  }
  window.addEventListener('load', function(){ setTimeout(function(){ injectBanner(); updateBanner(); }, 350); });
})();
