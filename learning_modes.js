/* Pariksha High-Impact Learning Modes:
 * 1. Bilingual Flashcards (flip + SM-2 spaced repetition)
 * 2. Mnemonics Hub (curated EN+HI + custom user mnemonics)
 * 3. Match-the-Pair & Chronology Drills (EN+HI)
 * 4. One-Liner Rapid Fire (auto-derived from loaded banks)
 * Self-contained, offline-first, respects Pariksha light/dark theme & EN/HI toggle.
 */
(function(){
  'use strict';

  var SRS_KEY = 'pariksha_flash_srs_v1';
  var MNEM_KEY = 'pariksha_custom_mnem_v1';
  var TODAY_KEY = 'pariksha_lm_stats_v1';

  // ---------- Helpers ----------
  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function readPk1(){
    if(typeof D !== 'undefined' && D) return D;
    return loadJSON('pk1', {});
  }
  function isHi(){
    if(typeof lang !== 'undefined') return lang === 'hi';
    var btn = document.getElementById('lgBtn');
    if(btn){
      var t = (btn.textContent || '').trim();
      if(t === 'EN' || t === 'En') return true;
    }
    var pk = readPk1();
    if(pk && pk.lang === 'hi') return true;
    return false;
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
  function addDays(iso, n){
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1]-1, p[2]);
    d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }
  function loadJSON(k, fallback){
    try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; }catch(_){ return fallback; }
  }
  function saveJSON(k, v){
    try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){}
  }
  function shuffle(a){
    var r = a.slice();
    for(var i=r.length-1;i>0;i--){
      var j = Math.floor(Math.random()*(i+1));
      var tmp = r[i]; r[i] = r[j]; r[j] = tmp;
    }
    return r;
  }

  // ---------- SM-2 Spaced Repetition ----------
  function getSRS(){ return loadJSON(SRS_KEY, {}); }
  function setSRS(m){ saveJSON(SRS_KEY, m); }
  function rateSM2(id, q){
    // q: 1=Again, 2=Hard, 3=Good, 4=Easy
    var srs = getSRS();
    var rec = srs[id] || { ease: 2.5, interval: 0, reps: 0, due: todayIso() };
    var t0 = todayIso();
    if(q === 1){
      rec.reps = 0;
      rec.interval = 0;
      rec.due = t0;
      rec.ease = Math.max(1.3, rec.ease - 0.2);
    } else if(q === 2){
      rec.interval = rec.reps === 0 ? 1 : Math.max(1, Math.round(rec.interval * 1.2));
      rec.reps = Math.max(1, rec.reps);
      rec.ease = Math.max(1.3, rec.ease - 0.15);
      rec.due = addDays(t0, rec.interval);
    } else if(q === 3){
      if(rec.reps === 0) rec.interval = 1;
      else if(rec.reps === 1) rec.interval = 4;
      else rec.interval = Math.round(rec.interval * rec.ease);
      rec.reps += 1;
      rec.due = addDays(t0, rec.interval);
    } else {
      if(rec.reps === 0) rec.interval = 3;
      else rec.interval = Math.round(Math.max(4, rec.interval * rec.ease * 1.3));
      rec.reps += 1;
      rec.ease = Math.min(3.0, rec.ease + 0.15);
      rec.due = addDays(t0, rec.interval);
    }
    rec.last = t0;
    srs[id] = rec;
    setSRS(srs);
    bumpToday('flash');
    return rec;
  }
  function previewInterval(id, q){
    var rec = getSRS()[id] || { ease: 2.5, interval: 0, reps: 0 };
    if(q === 1) return isHi() ? 'अभी' : 'Now';
    var d = 1;
    if(q === 2) d = rec.reps === 0 ? 1 : Math.max(1, Math.round(rec.interval * 1.2));
    else if(q === 3) d = rec.reps === 0 ? 1 : (rec.reps === 1 ? 4 : Math.round(rec.interval * rec.ease));
    else d = rec.reps === 0 ? 3 : Math.round(Math.max(4, rec.interval * rec.ease * 1.3));
    return d + (isHi() ? ' दि' : 'd');
  }
  function getStats(){
    var s = loadJSON(TODAY_KEY, { date: todayIso(), flash: 0, drill: 0, one: 0 });
    if(s.date !== todayIso()) s = { date: todayIso(), flash: 0, drill: 0, one: 0 };
    return s;
  }
  function bumpToday(k){
    var s = getStats();
    s[k] = (s[k] || 0) + 1;
    saveJSON(TODAY_KEY, s);
  }

  // ---------- Unified Question Collector ----------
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

  function normalizeItem(raw, idFallback, subjectLabel){
    if(!raw) return null;
    var id = raw.id || idFallback;
    var qEn = arrText(raw.q, 0), qHi = arrText(raw.q, 1);
    if(!qEn) return null;
    var opts = Array.isArray(raw.o) ? raw.o : [];
    var aIdx = Array.isArray(raw.a) ? raw.a[0] : raw.a;
    var ansOpt = (typeof aIdx === 'number' && opts[aIdx]) ? opts[aIdx] : null;
    var ansEn = ansOpt ? arrText(ansOpt, 0) : '';
    var ansHi = ansOpt ? arrText(ansOpt, 1) : '';
    if(!ansEn && typeof aIdx === 'string') ansEn = aIdx;
    return {
      id: String(id),
      s: String(raw.s || subjectLabel || 'General'),
      group: String(subjectLabel || raw.s || 'General'),
      qEn: qEn, qHi: qHi,
      ansEn: ansEn, ansHi: ansHi,
      eEn: arrText(raw.e, 0),
      eHi: arrText(raw.e, 1)
    };
  }

  function collectAllQuestions(){
    var seen = {};
    var list = [];
    function push(item){
      if(!item || !item.id || seen[item.id]) return;
      seen[item.id] = 1;
      list.push(item);
    }
    // 1. Direct global ALLQ (if exposed)
    if(typeof ALLQ !== 'undefined' && ALLQ){
      Object.keys(ALLQ).forEach(function(id){
        var r = ALLQ[id];
        push(normalizeItem(r, id, r && (r.s || r.topic || r.chapter || 'Pariksha Bank')));
      });
    }
    // 2. Main Pariksha banks exposed via window.__pReg.MODES (app_core.js is wrapped in an IIFE)
    var pReg = window.__pReg;
    if(pReg && pReg.MODES && typeof pReg.MODES === 'object'){
      Object.keys(pReg.MODES).forEach(function(mk){
        var modeObj = pReg.MODES[mk];
        if(!modeObj || !Array.isArray(modeObj.q)) return;
        var mLabel = String(modeObj.name || mk);
        modeObj.q.forEach(function(r, i){
          if(!r) return;
          var qid = r.id || (mk + i);
          push(normalizeItem(r, qid, r.s ? (mLabel + ' · ' + r.s) : mLabel));
        });
      });
    }
    // 3. MPSI PYQ 2026 (loaded immediately on startup)
    var mpyq = window.MPSI_PYQ_2026;
    if(mpyq && typeof mpyq === 'object'){
      Object.keys(mpyq).forEach(function(sec){
        if(!Array.isArray(mpyq[sec])) return;
        mpyq[sec].forEach(function(r, i){
          push(normalizeItem(r, (r && r.id) || ('mpsi_pyq_' + sec + '_' + i), 'MPSI 2026 PYQ (Paper ' + sec + ')'));
        });
      });
    }
    // 4. Custom user questions from pk1 localStorage
    var pk = readPk1();
    if(pk && Array.isArray(pk.customQ)){
      pk.customQ.forEach(function(r, i){
        push(normalizeItem(r, (r && r.id) || ('custom_' + i), 'Custom Questions'));
      });
    }
    // 5. Any dynamically loaded HPROF_* units
    Object.keys(HPROF_LABELS).forEach(function(k){
      var obj = window[k];
      if(!obj || typeof obj !== 'object' || obj.__stub) return;
      Object.keys(obj).forEach(function(sec){
        if(!Array.isArray(obj[sec])) return;
        obj[sec].forEach(function(r, i){
          push(normalizeItem(r, (r && r.id) || (k + '_' + sec + '_' + i), HPROF_LABELS[k]));
        });
      });
    });
    // 6. Safety fallback: ensure Flashcards are never empty even if banks fail to load
    if(!list.length && typeof BUILTIN_ONELINERS !== 'undefined' && Array.isArray(BUILTIN_ONELINERS)){
      BUILTIN_ONELINERS.forEach(function(it, i){
        push({
          id: 'bo_fc_' + i,
          s: it.s || 'GK',
          group: 'Built-in Quick Deck',
          qEn: it.qEn, qHi: it.qHi,
          ansEn: it.ansEn, ansHi: it.ansHi,
          eEn: it.eEn || '', eHi: it.eHi || ''
        });
      });
    }
    return list;
  }

  function getDueIds(all){
    var t0 = todayIso();
    var srs = getSRS();
    var pk = readPk1();
    var set = {};
    Object.keys(srs).forEach(function(id){ if(srs[id] && srs[id].due <= t0) set[id] = 1; });
    if(pk && pk.sr){
      Object.keys(pk.sr).forEach(function(id){ if(pk.sr[id] && pk.sr[id].due <= t0) set[id] = 1; });
    }
    return all.filter(function(q){ return !!set[q.id]; });
  }
  function getBookmarked(all){
    var set = {};
    var pk = readPk1();
    if(pk && Array.isArray(pk.bm)) pk.bm.forEach(function(id){ set[id] = 1; });
    return all.filter(function(q){ return !!set[q.id]; });
  }
  function getMistakes(all){
    var set = {};
    var pk = readPk1();
    if(pk && Array.isArray(pk.w)) pk.w.forEach(function(id){ set[id] = 1; });
    return all.filter(function(q){ return !!set[q.id]; });
  }
  function extractKeyFact(exp, maxLen){
    if(!exp) return '';
    var m = exp.match(/Key fact:\s*([\s\S]+)/i);
    var s = m ? m[1].trim() : exp.trim();
    if(maxLen && s.length > maxLen) s = s.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
    return s;
  }

  // ---------- Curated Bilingual Mnemonics (EN + HI) ----------
  var BUILTIN_MNEMONICS = [
  {
    "id": "m1",
    "cat": "Polity",
    "title": "12 Schedules of the Constitution",
    "titleHi": "संविधान की 12 अनुसूचियाँ",
    "hook": "TEARS OF OLD PM · 1–52–73–74",
    "hookHi": "TEARS OF OLD PM · 1–52–73–74",
    "body": "T: Territories(1) · E: Emoluments(2) · A: Affirmations(3) · R: Rajya Sabha(4) · S: Scheduled Areas(5) · O: Other Tribal/AMTM(6) · F: Federal Lists(7) · O: Official Languages(8) · L: Land Reforms(9, 1st) · D: Defection(10, 52nd) · P: Panchayats(11, 73rd, 29 sub.) · M: Municipalities(12, 74th, 18 sub.).",
    "bodyHi": "1-राज्यक्षेत्र, 2-वेतन, 3-शपथ, 4-राज्यसभा, 5-अनु. क्षेत्र, 6-अन्य जनजातीय (AMTM), 7-सूचियाँ, 8-भाषाएँ, 9-भूमि सुधार (1st), 10-दलबदल (52nd), 11-पंचायत (73rd, 29 विषय), 12-नगरपालिका (74th, 18 विषय)।"
  },
  {
    "id": "m2",
    "cat": "Polity",
    "title": "6th Schedule States (NOT Manipur!)",
    "titleHi": "छठी अनुसूची के राज्य (मणिपुर नहीं!)",
    "hook": "AMTM / “MEGH AS-TRA RAM ka”",
    "hookHi": "अ-मे-त्रि-मि (मणिपुर नहीं!)",
    "body": "Assam, Meghalaya, Tripura, Mizoram. Common exam trap: Manipur is NOT in the Sixth Schedule.",
    "bodyHi": "असम, मेघालय, त्रिपुरा और मिज़ोरम। परीक्षा जाल: मणिपुर छठी अनुसूची में शामिल नहीं है।"
  },
  {
    "id": "m3",
    "cat": "Polity",
    "title": "5 Constitutional Writs (Art. 32 / 226)",
    "titleHi": "5 संवैधानिक रिटें (अनु. 32 / 226)",
    "hook": "CPM HQ (“Have My Pencil, Come Quick”)",
    "hookHi": "CPM HQ (उत्प्रेषण-प्रतिषेध-परमादेश-बंदी-अधिकार)",
    "body": "Habeas Corpus (body), Mandamus (command), Prohibition (stop before order), Certiorari (quash after order), Quo Warranto (by what authority).",
    "bodyHi": "बंदी प्रत्यक्षीकरण, परमादेश, प्रतिषेध (निर्णय से पहले रोक), उत्प्रेषण (निर्णय के बाद रद्द), अधिकार पृच्छा।"
  },
  {
    "id": "m4",
    "cat": "Polity",
    "title": "Emergency Articles (+4 Ladder)",
    "titleHi": "आपातकाल अनुच्छेद क्रम (+4 नियम)",
    "hook": "352 (+4) → 356 (+4) → 360",
    "hookHi": "352 (+4) → 356 (+4) → 360",
    "body": "352 = National Emergency · 356 = President’s Rule · 360 = Financial Emergency (never imposed in India).",
    "bodyHi": "352 = राष्ट्रीय आपातकाल · 356 = राष्ट्रपति शासन · 360 = वित्तीय आपातकाल (कभी नहीं लगा)।"
  },
  {
    "id": "m5",
    "cat": "Polity",
    "title": "Fundamental Rights Groups (Art. 14–32)",
    "titleHi": "मौलिक अधिकार समूह (अनु. 14–32)",
    "hook": "EF-ERC-R (6 Rights)",
    "hookHi": "स-स्व-शो-ध-सं-उ (6 अधिकार)",
    "body": "Equality (14–18) · Freedom (19–22) · Against Exploitation (23–24) · Freedom of Religion (25–28) · Cultural & Educational (29–30) · Constitutional Remedies (32).",
    "bodyHi": "समानता (14–18) · स्वतंत्रता (19–22) · शोषण विरुद्ध (23–24) · धार्मिक स्वतंत्रता (25–28) · संस्कृति-शिक्षा (29–30) · संवैधानिक उपचार (32)।"
  },
  {
    "id": "m6",
    "cat": "Polity",
    "title": "8th Schedule Language Amendments",
    "titleHi": "8वीं अनुसूची के भाषा संशोधन",
    "hook": "21 + 71 = 92 (S · KMN · BDMS)",
    "hookHi": "21 + 71 = 92 (सिंधी · को-म-ने · बो-डो-मै-सं)",
    "body": "21st (1967): Sindhi · 71st (1992): Konkani, Manipuri, Nepali · 92nd (2003): Bodo, Dogri, Maithili, Santhali. Total: 14 → 15 → 18 → 22.",
    "bodyHi": "21वाँ: सिंधी · 71वाँ: कोंकणी, मणिपुरी, नेपाली · 92वाँ: बोडो, डोगरी, मैथिली, संथाली। कुल 14 से 22 भाषाएँ।"
  },
  {
    "id": "m7",
    "cat": "Polity",
    "title": "Article 15 — 5 Discrimination Grounds",
    "titleHi": "अनुच्छेद 15 — भेदभाव के 5 आधार",
    "hook": "RRPSC (No “Residence”!)",
    "hookHi": "RRPSC (नस्ल-धर्म-जन्मस्थान-लिंग-जाति)",
    "body": "Race, Religion, Place of birth, Sex, Caste. Note: “Residence” is NOT in Art. 15 (it is in Art. 16).",
    "bodyHi": "नस्ल, धर्म, जन्मस्थान, लिंग और जाति। “निवास” अनुच्छेद 15 में नहीं, अनुच्छेद 16 में आता है।"
  },
  {
    "id": "m8",
    "cat": "Polity",
    "title": "Citizenship: Acquire vs Lose (1955 Act)",
    "titleHi": "नागरिकता: प्राप्ति व समाप्ति (1955)",
    "hook": "Acquire: BRAND · Lose: TDR",
    "hookHi": "प्राप्ति: BRAND · समाप्ति: TDR",
    "body": "Acquire (5): Birth, Registration, Area incorporated, Naturalisation, Descent. Lose (3): Termination, Deprivation, Renunciation.",
    "bodyHi": "प्राप्ति के 5: जन्म, पंजीकरण, क्षेत्र विलय, देशीयकरण, वंश। समाप्ति के 3: समाप्ति, वंचन, परित्याग।"
  },
  {
    "id": "m9",
    "cat": "Polity",
    "title": "Bicameral Legislature States (6)",
    "titleHi": "द्विसदनीय विधायिका वाले 6 राज्य",
    "hook": "KUMBAT (minus J&K)",
    "hookHi": "KUMBAT (J&K हटाकर 6 राज्य)",
    "body": "Karnataka, UP, Maharashtra, Bihar, Andhra Pradesh, Telangana.",
    "bodyHi": "कर्नाटक, उत्तर प्रदेश, महाराष्ट्र, बिहार, आंध्र प्रदेश और तेलंगाना।"
  },
  {
    "id": "m10",
    "cat": "Polity",
    "title": "Panchayati Raj Committees Order",
    "titleHi": "पंचायती राज समितियाँ क्रम",
    "hook": "B-A-G-L-T (“Balwant Ashoka Gave LM Thungon”)",
    "hookHi": "ब-अ-जी-एल-थु (1957 → 77 → 85 → 86 → 88)",
    "body": "Balwant Rai Mehta (1957, 3-tier) → Ashok Mehta (1977, 2-tier) → G.V.K. Rao (1985) → L.M. Singhvi (1986, constitutional status) → P.K. Thungon (1988).",
    "bodyHi": "बलवंत राय (1957) → अशोक मेहता (1977) → GVK राव (1985) → LM सिंघवी (1986) → पी.के. थुंगन (1988)।"
  },
  {
    "id": "m11",
    "cat": "Polity",
    "title": "Provisions Enforced on 26 Nov 1949",
    "titleHi": "26 नवंबर 1949 को लागू प्रावधान",
    "hook": "C-SEPT",
    "hookHi": "C-SEPT (नागरिकता, संक्षिप्त नाम, निर्वाचन, अस्थायी संसद)",
    "body": "Citizenship, Short Title, Elections, Provisional Parliament, Transitional provisions (listed under Art. 394).",
    "bodyHi": "नागरिकता, संक्षिप्त नाम, निर्वाचन, अस्थायी संसद और संक्रमणकालीन प्रावधान (अनुच्छेद 394)।"
  },
  {
    "id": "m12",
    "cat": "Polity",
    "title": "Key Sources of Indian Constitution",
    "titleHi": "संविधान के प्रमुख स्रोत",
    "hook": "UK-Parl · US-FR · Ire-DPSP · USSR-FD · Ger-Emerg",
    "hookHi": "ब्रिटेन-संसद · US-मौलिक · आयर-नीति · USSR-कर्तव्य",
    "body": "UK: Parliamentary/Writs · USA: FR/Judicial Review · Ireland: DPSP · USSR: Fundamental Duties · Weimar Germany: Suspension of FR in Emergency · Canada: Strong Centre · Australia: Concurrent List.",
    "bodyHi": "ब्रिटेन: संसदीय/रिट · अमेरिका: मौलिक अधिकार/न्यायिक पुनरावलोकन · आयरलैंड: नीति निदेशक · रूस: कर्तव्य · जर्मनी: आपातकाल · कनाडा: सशक्त केंद्र · ऑस्ट्रेलिया: समवर्ती सूची।"
  },
  {
    "id": "m13",
    "cat": "History",
    "title": "Early Magadha Dynasties",
    "titleHi": "मगध के प्राचीन राजवंश",
    "hook": "“Haseen Masook Shah”",
    "hookHi": "“हसीन मसूक शाह” (ह-शि-न-मौ-शु-क-सा)",
    "body": "Haryanka → Shishunaga → Nanda → Maurya → Shunga → Kanva → Satavahana.",
    "bodyHi": "हर्यक → शिशुनाग → नंद → मौर्य → शुंग → कण्व → सातवाहन।"
  },
  {
    "id": "m14",
    "cat": "History",
    "title": "Delhi Sultanate Dynasties (1206–1526)",
    "titleHi": "दिल्ली सल्तनत के वंश (1206–1526)",
    "hook": "“Gul Khile To Sais Lo” / S-K-T-S-L",
    "hookHi": "“गुड़ खा तसले में” (गु-खि-तु-सै-लो)",
    "body": "Slave (1206–90) → Khalji (1290–1320, shortest) → Tughlaq (1320–1414, longest) → Sayyid (1414–51) → Lodi (1451–1526).",
    "bodyHi": "गुलाम → खिलजी (सबसे छोटा) → तुगलक (सबसे लंबा) → सैय्यद → लोदी।"
  },
  {
    "id": "m15",
    "cat": "History",
    "title": "Great Mughal Emperors (1526–1707)",
    "titleHi": "महान मुगल शासक (1526–1707)",
    "hook": "B-H-A-J-S-A",
    "hookHi": "भाजसा (बा-हु-अ-ज-शा-औ)",
    "body": "Babur (1526) → Humayun (1530) → Akbar (1556) → Jahangir (1605) → Shah Jahan (1628) → Aurangzeb (1658–1707).",
    "bodyHi": "बाबर → हुमायूँ → अकबर → जहाँगीर → शाहजहाँ → औरंगजेब।"
  },
  {
    "id": "m16",
    "cat": "History",
    "title": "Babur’s 4 Consecutive Battles",
    "titleHi": "बाबर के 4 लगातार युद्ध",
    "hook": "Pani-Khana-Chanda-Ghar (26–27–28–29)",
    "hookHi": "पानी पिया, खाना खाया, चंदेरी गया, घर गया",
    "body": "1526 Panipat (Ibrahim Lodi) · 1527 Khanwa (Rana Sanga) · 1528 Chanderi (Medini Rai) · 1529 Ghaghra (Afghans). Died 1530.",
    "bodyHi": "1526 पानीपत · 1527 खानवा · 1528 चंदेरी · 1529 घाघरा · 1530 मृत्यु।"
  },
  {
    "id": "m17",
    "cat": "History",
    "title": "Humayun’s 4 Major Battles",
    "titleHi": "हुमायूँ के 4 प्रमुख युद्ध",
    "hook": "“Devara-Chausa-Bilgram-Sirhind”",
    "hookHi": "“देव-चोर-बा-सर” (देवरा→चौसा→बिलग्राम→सरहिंद)",
    "body": "1532 Deoraha/Dadrah (victory) · 1539 Chausa (lost to Sher Shah) · 1540 Bilgram/Kannauj (lost empire) · 1555 Sirhind (regained Delhi).",
    "bodyHi": "1532 देवरा · 1539 चौसा (हार) · 1540 बिलग्राम/कन्नौज (निर्वासन) · 1555 सरहिंद (पुनर्विजय)।"
  },
  {
    "id": "m18",
    "cat": "History",
    "title": "Akbar’s Nine Gems (Navratnas)",
    "titleHi": "अकबर के नवरत्न",
    "hook": "BAT BAT MDH",
    "hookHi": "BAT BAT MDH",
    "body": "Birbal, Abul Fazl, Tansen · Bhagwandas/Raja Man Singh, Abdur Rahim, Todar Mal · Mullah Do-Piyaza, Faizi, Hakim Humam.",
    "bodyHi": "बीरबल, अबुल फजल, तानसेन, मान सिंह, रहीम खानखाना, टोडरमल, मुल्ला दो प्याज़ा, फैज़ी, हकीम हुमाम।"
  },
  {
    "id": "m19",
    "cat": "History",
    "title": "4 Buddhist Councils — Place & Patron",
    "titleHi": "4 बौद्ध संगीतियाँ (स्थान व शासक)",
    "hook": "Place: R-V-P-K · King: A-K-A-K",
    "hookHi": "स्थान: रा-वै-पा-कु · शासक: अ-का-अ-क",
    "body": "1st: Rajgriha (Ajatashatru) · 2nd: Vaishali (Kalasoka) · 3rd: Pataliputra (Ashoka) · 4th: Kundalvana/Kashmir (Kanishka).",
    "bodyHi": "1: राजगृह (अजातशत्रु) · 2: वैशाली (कालाशोक) · 3: पाटलिपुत्र (अशोक) · 4: कुंडलवन (कनिष्क)।"
  },
  {
    "id": "m20",
    "cat": "History",
    "title": "Vijayanagara Dynasties",
    "titleHi": "विजयनगर के 4 वंश",
    "hook": "S-S-T-A",
    "hookHi": "संगम → सलुव → तुलुव → अरविदु",
    "body": "Sangama (1336, Harihara-Bukka) → Saluva (1485) → Tuluva (1505, Krishnadevaraya) → Aravidu (1570).",
    "bodyHi": "संगम (1336) → सलुव (1485) → तुलुव (1505, कृष्णदेवराय) → अरविदु (1570)।"
  },
  {
    "id": "m21",
    "cat": "History",
    "title": "Indus Valley Sites & Rivers",
    "titleHi": "सिंधु घाटी स्थल व नदियाँ",
    "hook": "H-R · M-I · L-B · K-G",
    "hookHi": "लोभी मौसी का हरा कंघा (लो-भो, मो-सिं, ह-रा, का-घ)",
    "body": "Harappa–Ravi · Mohenjodaro–Indus · Lothal–Bhogava · Kalibangan–Ghaggar · Ropar–Sutlej · Rangpur–Madar.",
    "bodyHi": "हड़प्पा–रावी · मोहनजोदड़ो–सिंधु · लोथल–भोगवा · कालीबंगा–घग्गर · रोपड़–सतलुज।"
  },
  {
    "id": "m22",
    "cat": "History",
    "title": "Gandhian Mass Movements (1917–42)",
    "titleHi": "गांधीवादी आंदोलन (1917–42)",
    "hook": "C-A-K · N-C-Q (“Cake”)",
    "hookHi": "चंपारण → अहमदाबाद → खेड़ा → असहयोग → सविनय → भारत छोड़ो",
    "body": "Champaran (1917) → Ahmedabad Mill (1918, before Kheda!) → Kheda (1918) → Non-Cooperation (1920) → Civil Disobedience (1930) → Quit India (1942).",
    "bodyHi": "चंपारण (17) → अहमदाबाद (18, खेड़ा से पहले!) → खेड़ा (18) → असहयोग (20) → सविनय (30) → भारत छोड़ो (42)।"
  },
  {
    "id": "m23",
    "cat": "History",
    "title": "1857 Revolt Key Centers & Leaders",
    "titleHi": "1857 क्रांति: केंद्र व नेता",
    "hook": "D-B · K-N · L-B · J-L · A-K",
    "hookHi": "दिल्ली-बहादुर · कानपुर-नाना · लखनऊ-हज़रत · झाँसी-लक्ष्मी · आरा-कुँवर",
    "body": "Delhi: Bahadur Shah II/Bakht Khan · Kanpur: Nana Saheb/Tantia Tope · Lucknow: Begum Hazrat Mahal · Jhansi: Rani Lakshmibai · Arrah/Bihar: Kunwar Singh.",
    "bodyHi": "दिल्ली: बहादुर शाह/बख्त खान · कानपुर: नाना साहेब · लखनऊ: बेगम हज़रत महल · झाँसी: लक्ष्मीबाई · बिहार/आरा: कुँवर सिंह।"
  },
  {
    "id": "m24",
    "cat": "History",
    "title": "First 4 INC Presidents (1885–88)",
    "titleHi": "कांग्रेस के प्रथम 4 अध्यक्ष (1885–88)",
    "hook": "“B-K-M-E” (W-D-B-G)",
    "hookHi": "बकनई (बंबई-कोलकाता-मद्रास-इलाहाबाद)",
    "body": "1885 Bombay (W.C. Bonnerjee) · 1886 Calcutta (Dadabhai Naoroji) · 1887 Madras (Badruddin Tyabji, 1st Muslim) · 1888 Allahabad (George Yule, 1st English).",
    "bodyHi": "1885 बंबई (व्योमेशचंद्र बनर्जी) · 1886 कोलकाता (दादाभाई नौरोजी) · 1887 मद्रास (बदरुद्दीन तैयबजी) · 1888 इलाहाबाद (जॉर्ज यूल)।"
  },
  {
    "id": "m25",
    "cat": "History",
    "title": "Mughal Emperors’ Tombs",
    "titleHi": "मुगल शासकों के मकबरे",
    "hook": "“K-D-S-L-A-A” (Kabul-Delhi-Sikandra-Lahore-Agra-Aurangabad)",
    "hookHi": "“का-दि-सि-ला-आ-औ” (भाजसा के क्रम में)",
    "body": "Babur: Kabul · Humayun: Delhi · Akbar: Sikandra · Jahangir: Lahore (Shahdara) · Shah Jahan: Agra (Taj) · Aurangzeb: Aurangabad/Khuldabad.",
    "bodyHi": "बाबर: काबुल · हुमायूँ: दिल्ली · अकबर: सिकंदरा · जहाँगीर: लाहौर · शाहजहाँ: आगरा · औरंगजेब: औरंगाबाद/खुल्दाबाद।"
  },
  {
    "id": "m26",
    "cat": "History",
    "title": "World History: Causes of WWI",
    "titleHi": "प्रथम विश्व युद्ध के कारण",
    "hook": "M-A-I-N (Spark: Sarajevo 1914)",
    "hookHi": "M-A-I-N (साराजेवो हत्याकांड 1914)",
    "body": "Militarism · Alliances · Imperialism · Nationalism.",
    "bodyHi": "सैन्यवाद · गठबंधन · साम्राज्यवाद · राष्ट्रवाद।"
  },
  {
    "id": "m27",
    "cat": "History",
    "title": "Treaty of Versailles (1919) Terms",
    "titleHi": "वर्साय की संधि (1919) की मुख्य शर्तें",
    "hook": "B-R-A-T",
    "hookHi": "B-R-A-T (दोष-हर्जाना-सेना-क्षेत्र)",
    "body": "Blame (War Guilt Clause 231) · Reparations · Army cut (100k limit, no air force/subs) · Territory lost (Alsace-Lorraine to France, colonies).",
    "bodyHi": "युद्ध अपराध दोष (अनु. 231) · भारी हर्जाना · सेना सीमित (1 लाख) · क्षेत्र छीने गए (अलसास-लोरेन आदि)।"
  },
  {
    "id": "m28",
    "cat": "Geography",
    "title": "Tropic of Cancer States in India (8)",
    "titleHi": "कर्क रेखा भारत के 8 राज्यों से",
    "hook": "“Mitra Par Gamchha Jhar”",
    "hookHi": "“मित्र पर गमछा झार”",
    "body": "Mizoram, Tripura, West Bengal, Rajasthan, Gujarat, Madhya Pradesh, Chhattisgarh, Jharkhand.",
    "bodyHi": "मिज़ोरम, त्रिपुरा, पश्चिम बंगाल, राजस्थान, गुजरात, मध्य प्रदेश, छत्तीसगढ़, झारखंड।"
  },
  {
    "id": "m29",
    "cat": "Geography",
    "title": "IST (82.5°E) Meridian States (5)",
    "titleHi": "मानक समय रेखा (82.5°E) के 5 राज्य",
    "hook": "U-M-C-O-A (“UP Me Chat Udi Andhra”)",
    "hookHi": "“UP में छत उड़ी आंध्र”",
    "body": "Uttar Pradesh, Madhya Pradesh, Chhattisgarh, Odisha, Andhra Pradesh.",
    "bodyHi": "उत्तर प्रदेश, मध्य प्रदेश, छत्तीसगढ़, ओडिशा, आंध्र प्रदेश।"
  },
  {
    "id": "m30",
    "cat": "Geography",
    "title": "India’s Land Borders (Longest → Shortest)",
    "titleHi": "भारत की स्थलीय सीमाएँ (लंबाई क्रम)",
    "hook": "“BACHPAN me MBA kiya”",
    "hookHi": "“बचपन में MBA किया”",
    "body": "Bangladesh (4,096 km) > China > Pakistan > Nepal > Myanmar > Bhutan > Afghanistan (106 km).",
    "bodyHi": "बांग्लादेश > चीन > पाकिस्तान > नेपाल > म्यांमार > भूटान > अफगानिस्तान।"
  },
  {
    "id": "m31",
    "cat": "Geography",
    "title": "Major West-Flowing Rivers (Arabian Sea)",
    "titleHi": "पश्चिम की ओर बहने वाली प्रमुख नदियाँ",
    "hook": "“SAMANTA”",
    "hookHi": "“समानता” (सा-मा-न-ता)",
    "body": "Sabarmati · Mahi (crosses Tropic of Cancer TWICE!) · Narmada · Tapi (plus Luni inland).",
    "bodyHi": "साबरमती · माही (कर्क रेखा को 2 बार काटती है!) · नर्मदा · ताप्ती।"
  },
  {
    "id": "m32",
    "cat": "Geography",
    "title": "Ganga Left-Bank Tributaries (W → E)",
    "titleHi": "गंगा की बाएँ तट की सहायक नदियाँ",
    "hook": "“Ram Gomti Ghaghra Gandak Kosi Mahananda”",
    "hookHi": "“राम ने गोमती में घाघरा पहनकर गंदा डांस किया, कोसों से महान लोग आए”",
    "body": "Ramganga, Gomti, Ghaghara, Gandak, Kosi, Mahananda. Right bank: YaSoDa Ka Putra Chandan (Yamuna, Son, Damodar, Karamnasa, Punpun).",
    "bodyHi": "बाएँ: रामगंगा, गोमती, घाघरा, गंडक, कोसी, महानंदा। दाएँ: यमुना, सोन, दामोदर, कर्मनाशा, पुनपुन।"
  },
  {
    "id": "m33",
    "cat": "Geography",
    "title": "Panch Prayag (North → South)",
    "titleHi": "पंच प्रयाग (उत्तर से दक्षिण)",
    "hook": "V-N-K-R-D (Alaknanda + 5 streams)",
    "hookHi": "विष्णु → नंद → कर्ण → रुद्र → देवप्रयाग",
    "body": "Vishnuprayag (Dhauliganga) · Nandaprayag (Nandakini) · Karnaprayag (Pindar) · Rudraprayag (Mandakini) · Devprayag (Bhagirathi → Ganga).",
    "bodyHi": "धौलीगंगा (विष्णु) · नंदाकिनी (नंद) · पिंडर (कर्ण) · मंदाकिनी (रुद्र) · भागीरथी (देवप्रयाग)।"
  },
  {
    "id": "m34",
    "cat": "Geography",
    "title": "Caspian Sea Countries (5)",
    "titleHi": "कैस्पियन सागर के तटीय देश (5)",
    "hook": "TARIK / ATRIK",
    "hookHi": "TARIK / ATRIK",
    "body": "Turkmenistan, Azerbaijan, Russia, Iran, Kazakhstan. (Uzbekistan borders Aral Sea, NOT Caspian!)",
    "bodyHi": "तुर्कमेनिस्तान, अज़रबैजान, रूस, ईरान, कजाखस्तान।"
  },
  {
    "id": "m35",
    "cat": "Geography",
    "title": "Red Sea (6) vs Horn of Africa (4)",
    "titleHi": "लाल सागर (6) बनाम हॉर्न (4)",
    "hook": "Red: DESSEY · Horn: SEED",
    "hookHi": "लाल सागर: DESSEY · हॉर्न: SEED",
    "body": "Red Sea: Djibouti, Eritrea, Saudi Arabia, Sudan, Egypt, Yemen. Horn: Somalia, Ethiopia, Eritrea, Djibouti.",
    "bodyHi": "लाल सागर में सूडान है (सोमालिया नहीं); हॉर्न में सोमालिया है।"
  },
  {
    "id": "m36",
    "cat": "Geography",
    "title": "Black Sea Countries (6)",
    "titleHi": "काला सागर के तटीय देश (6)",
    "hook": "“Tea & BURGeR”",
    "hookHi": "Tea & BURGeR",
    "body": "Turkey, Bulgaria, Ukraine, Russia, Georgia, Romania.",
    "bodyHi": "तुर्की, बुल्गारिया, यूक्रेन, रूस, जॉर्जिया, रोमानिया।"
  },
  {
    "id": "m37",
    "cat": "Geography",
    "title": "SAARC · BIMSTEC · Mekong-Ganga",
    "titleHi": "SAARC · BIMSTEC · मेकांग-गंगा",
    "hook": "MBBS PAIN · MBBS NIT · LIMCa TV",
    "hookHi": "MBBS PAIN · MBBS NIT · LIMCa TV",
    "body": "SAARC (8): Maldives, Bangladesh, Bhutan, SL, Pak, Afg, India, Nepal. BIMSTEC (7): drops Pak/Afg/Maldives, adds Myanmar & Thailand. MGC (6): Laos, India, Myanmar, Cambodia, Thailand, Vietnam (NO China!).",
    "bodyHi": "SAARC=8 · BIMSTEC=7 · MGC=6 (चीन सदस्य नहीं है!)।"
  },
  {
    "id": "m38",
    "cat": "Geography",
    "title": "ASEAN (10) · G7 (7) · G20 (+AU)",
    "titleHi": "ASEAN · G7 · G20 (+AU)",
    "hook": "MBBS CLIP TV · JUICE + GF",
    "hookHi": "MBBS CLIP TV · JUICE + GF · GURU JI SITA...",
    "body": "G7: Japan, USA, Italy, Canada, England/UK, Germany, France. G20 adds African Union (2023 New Delhi Summit).",
    "bodyHi": "G7: जापान, USA, इटली, कनाडा, UK, जर्मनी, फ्रांस। G20 में 2023 से अफ्रीकी संघ (AU) भी शामिल है।"
  },
  {
    "id": "m39",
    "cat": "Geography",
    "title": "5 Great Lakes & Lake Victoria",
    "titleHi": "5 ग्रेट लेक्स व विक्टोरिया झील",
    "hook": "HOMES · KUT",
    "hookHi": "HOMES · KUT",
    "body": "Great Lakes: Huron, Ontario, Michigan (only one wholly in USA), Erie, Superior. Lake Victoria: Kenya, Uganda, Tanzania.",
    "bodyHi": "ग्रेट लेक्स: ह्यूरन, ओंटारियो, मिशिगन, ईरी, सुपीरियर। विक्टोरिया: केन्या, युगांडा, तंजानिया।"
  },
  {
    "id": "m40",
    "cat": "Geography",
    "title": "Earth Layers & Seismic Discontinuities",
    "titleHi": "पृथ्वी की परतें व असंबद्धताएँ",
    "hook": "C-M-R-G-L (“CM Repaired Good Light”)",
    "hookHi": "को-मो-रे-गु-ले",
    "body": "Conrad (Upper/Lower Crust) · Moho (Crust/Mantle) · Repetti (Upper/Lower Mantle) · Gutenberg (Mantle/Core) · Lehmann (Outer/Inner Core).",
    "bodyHi": "कोनराड · मोहो · रेपेटी · गुटेनबर्ग · लेहमैन।"
  },
  {
    "id": "m41",
    "cat": "Environment",
    "title": "4 Biodiversity Hotspots of India",
    "titleHi": "भारत के 4 जैव विविधता हॉटस्पॉट",
    "hook": "H-I-W-S",
    "hookHi": "हि-इं-प-सु",
    "body": "Himalaya · Indo-Burma · Western Ghats & Sri Lanka · Sundaland (Nicobar Islands).",
    "bodyHi": "हिमालय · इंडो-बर्मा · पश्चिमी घाट व श्रीलंका · सुंडालैंड (निकोबार सहित)।"
  },
  {
    "id": "m42",
    "cat": "Environment",
    "title": "NAQI — 8 Criteria Air Pollutants",
    "titleHi": "NAQI के 8 वायु प्रदूषक",
    "hook": "PM10 · PM2.5 · NO2 · NH3 · SO2 · O3 · CO · Pb",
    "hookHi": "CO2 और मीथेन (CH4) इसमें नहीं हैं!",
    "body": "Remember greenhouse gases CO2 and CH4 are NOT part of NAQI.",
    "bodyHi": "ग्रीनहाउस गैसें CO2 और CH4 NAQI में शामिल नहीं हैं।"
  },
  {
    "id": "m43",
    "cat": "Environment",
    "title": "Sedimentary vs Gaseous Cycles",
    "titleHi": "अवसादी बनाम गैसीय चक्र",
    "hook": "P & S = Sedimentary (Rocks)",
    "hookHi": "P और S = अवसादी (चट्टान/मृदा)",
    "body": "Phosphorus & Sulphur = sedimentary. Carbon, Nitrogen, Oxygen & Water = gaseous.",
    "bodyHi": "फॉस्फोरस व सल्फर अवसादी; कार्बन, नाइट्रोजन, ऑक्सीजन व जल गैसीय चक्र हैं।"
  },
  {
    "id": "m44",
    "cat": "Environment",
    "title": "IUCN “Threatened” Categories",
    "titleHi": "IUCN की \"संकटग्रस्त\" श्रेणियाँ",
    "hook": "CR + EN + VU (Never NT!)",
    "hookHi": "CR + EN + VU (NT शामिल नहीं!)",
    "body": "Only Critically Endangered, Endangered, and Vulnerable count as “Threatened”.",
    "bodyHi": "केवल CR, EN और VU ही संकटग्रस्त माने जाते हैं।"
  },
  {
    "id": "m45",
    "cat": "Environment",
    "title": "“Evil Quartet” of Biodiversity Loss",
    "titleHi": "जैव विविधता ह्रास का ईविल क्वार्टेट",
    "hook": "H-O-I-C",
    "hookHi": "आ-अ-वि-स",
    "body": "Habitat loss & fragmentation (largest) · Over-exploitation · Invasive alien species · Co-extinctions.",
    "bodyHi": "आवास हानि (सबसे बड़ा) · अति-दोहन · आक्रामक विदेशी प्रजातियाँ · सह-विलोपन।"
  },
  {
    "id": "m46",
    "cat": "Environment",
    "title": "MP’s 3 Biosphere Reserves",
    "titleHi": "म.प्र. के 3 बायोस्फीयर रिज़र्व",
    "hook": "P-A-P (1999 · 2005 · 2011)",
    "hookHi": "प-अ-प (पचमढ़ी, अचानकमार, पन्ना)",
    "body": "Pachmarhi (1999) · Achanakmar-Amarkantak (2005) · Panna (2011; UNESCO MAB 2020).",
    "bodyHi": "पचमढ़ी (1999) · अचानकमार-अमरकंटक (2005) · पन्ना (2011; MAB 2020)।"
  },
  {
    "id": "m47",
    "cat": "Environment",
    "title": "MP’s 5 Ramsar Wetlands",
    "titleHi": "म.प्र. की 5 रामसर आर्द्रभूमियाँ",
    "hook": "Bhoj(02) → S-S-Y(22) → Tawa(24)",
    "hookHi": "भोज(02) → साख्य-सिरपुर-यशवंत(22) → तवा(24)",
    "body": "Bhoj Wetland (2002), Sakhya Sagar / Sirpur / Yashwant Sagar (2022), Tawa Reservoir (2024).",
    "bodyHi": "भोज (2002), साख्य सागर, सिरपुर, यशवंत सागर (2022), तवा जलाशय (2024)।"
  },
  {
    "id": "m48",
    "cat": "Economy",
    "title": "8 Core Industries of India (IIP)",
    "titleHi": "भारत के 8 कोर उद्योग",
    "hook": "CCC FRENS",
    "hookHi": "CCC FRENS",
    "body": "Coal, Crude Oil, Cement, Fertilizers (smallest weight), Refinery Products (largest weight), Electricity, Natural Gas, Steel.",
    "bodyHi": "कोयला, कच्चा तेल, सीमेंट, उर्वरक (न्यूनतम), रिफाइनरी (अधिकतम), विद्युत, प्राकृतिक गैस, इस्पात।"
  },
  {
    "id": "m49",
    "cat": "Economy",
    "title": "First Three Five-Year Plans",
    "titleHi": "प्रथम 3 पंचवर्षीय योजनाएँ",
    "hook": "H-M-G",
    "hookHi": "हेरोड → महालनोबिस → गाडगिल",
    "body": "1st (51–56): Harrod-Domar (Agri) · 2nd (56–61): Mahalanobis (Heavy Industry) · 3rd (61–66): Gadgil.",
    "bodyHi": "1ली: हेरोड-डोमर (कृषि) · 2री: महालनोबिस (भारी उद्योग) · 3री: गाडगिल।"
  },
  {
    "id": "m50",
    "cat": "Economy",
    "title": "RBI Quantitative Credit Tools",
    "titleHi": "RBI के मात्रात्मक साख उपकरण",
    "hook": "CRR · SLR · BR · RR · OMO",
    "hookHi": "CRR · SLR · बैंक दर · रेपो · OMO",
    "body": "Quantitative tools change overall liquidity. Margin rules & moral suasion are qualitative.",
    "bodyHi": "मात्रात्मक कुल तरलता बदलते हैं; मार्जिन नियम व नैतिक दबाव गुणात्मक हैं।"
  },
  {
    "id": "m51",
    "cat": "Science",
    "title": "Vitamins — Scientific Names (A–K)",
    "titleHi": "विटामिन के वैज्ञानिक नाम (A–K)",
    "hook": "“Rath Ek Toffee” (रथ एक टॉफ़ी)",
    "hookHi": "“रथ एक टॉफ़ी”",
    "body": "A: Retinol (र) · B1: Thiamine (थ) · C: Ascorbic Acid (ए) · D: Calciferol (क) · E: Tocopherol (टॉ) · K: Phylloquinone (फी).",
    "bodyHi": "A: रेटिनॉल · B1: थायमिन · C: एस्कॉर्बिक अम्ल · D: कैल्सीफेरॉल · E: टोकोफेरॉल · K: फिलोक्विनोन।"
  },
  {
    "id": "m52",
    "cat": "Science",
    "title": "Fat-Soluble vs Water-Soluble Vitamins",
    "titleHi": "वसा बनाम जल में घुलनशील विटामिन",
    "hook": "Fat: K-E-D-A (“कीड़ा”) · Water: B & C",
    "hookHi": "वसा: “कीड़ा” (K-E-D-A) · जल: B व C",
    "body": "Remember the Hindi word “Keeda” (insect): K, E, D, A dissolve in fat; B-complex & C dissolve in water.",
    "bodyHi": "“कीड़ा” (K, E, D, A) वसा में घुलते हैं; B और C पानी में घुलते हैं।"
  },
  {
    "id": "m53",
    "cat": "Science",
    "title": "Bacterial Diseases (Hindi Classic)",
    "titleHi": "जीवाणु (बैक्टीरिया) जनित रोग",
    "hook": "“Pandit Ka Tikka New Hai”",
    "hookHi": "“पंडित का टिक न्यू है”",
    "body": "Plague, Diphtheria, Tuberculosis/Typhoid, Whooping cough (Kali khansi), Tetanus, Leprosy (Kushth), Pneumonia, Cholera (Haiza).",
    "bodyHi": "प्लेग, डिप्थीरिया, टायफॉइड/टीबी, काली खाँसी, टिटनस, कुष्ठ, निमोनिया, हैजा।"
  },
  {
    "id": "m54",
    "cat": "Science",
    "title": "Protozoan Diseases",
    "titleHi": "प्रोटोज़ोआ जनित रोग",
    "hook": "“Papa Kaam Pe Sote Hain”",
    "hookHi": "“पापा काम पे सोते हैं”",
    "body": "Pyorrhoea (पा), Kala-azar (का), Malaria (म), Pechis/Amoebiasis (पे), Sleeping sickness (सोते).",
    "bodyHi": "पायरिया, कालाज़ार, मलेरिया, पेचिश, निद्रा रोग (स्लीपिंग सिकनेस)।"
  },
  {
    "id": "m55",
    "cat": "Science",
    "title": "Electromagnetic Spectrum (Long → Short λ)",
    "titleHi": "विद्युत-चुंबकीय स्पेक्ट्रम (तरंगदैर्ध्य क्रम)",
    "hook": "“Raging Martians Invaded Venus Using X-ray Guns”",
    "hookHi": "रेडियो → माइक्रो → अवरक्त → दृश्य → पराबैंगनी → X-रे → गामा",
    "body": "Radio → Microwave → Infrared → Visible → Ultraviolet → X-rays → Gamma rays. Wavelength decreases left→right; frequency & energy increase!",
    "bodyHi": "बाएँ से दाएँ तरंगदैर्ध्य घटती है, आवृत्ति और ऊर्जा बढ़ती है।"
  },
  {
    "id": "m56",
    "cat": "Science",
    "title": "Viral Diseases (Famous Hindi Trick)",
    "titleHi": "विषाणु (वायरस) जनित रोग",
    "hook": "“Rekha Humein Hit Karke Poeche Chhod Gayi”",
    "hookHi": "“रेखा हमें हिट करके पोएचे छोड़ गई”",
    "body": "Rabies (रे), Measles/Khasra (खा), Herpes (ह), Meningitis (मे), Hepatitis (हि), Trachoma (ट), Polio (पो), AIDS (ए), Chechak/Smallpox (चे), Chhoti Mata (छो), Dengue (ड), Galvanized/Gal-shoth Mumps (ग), Influenza (ई).",
    "bodyHi": "रेबीज़, खसरा, हर्पीस, मेनिनजाइटिस, हेपेटाइटिस, ट्रेकोमा, पोलियो, एड्स, चेचक, छोटी माता, डेंगू, गलसुआ (मम्प्स), इन्फ्लूएंज़ा।"
  },
  {
    "id": "m57",
    "cat": "Science",
    "title": "Fungal Diseases (Hindi Classic)",
    "titleHi": "कवक (फंगस) जनित रोग",
    "hook": "“Ganja Damad Khaye Fruit”",
    "hookHi": "“गंजा दामाद खाए फ्रूट”",
    "body": "Baldness/Ganjapan (गंजा), Asthma/Dama (दामा), Ringworm/Daad (द), Scabies/Khujli (खाए), Athlete’s Foot (फ्रूट).",
    "bodyHi": "गंजापन, दमा, दाद, खाज-खुजली, एथलीट फुट।"
  },
  {
    "id": "m58",
    "cat": "Science",
    "title": "Order of Planets from the Sun",
    "titleHi": "सूर्य से ग्रहों का क्रम",
    "hook": "“My Very Educated Mother Just Served Us Noodles”",
    "hookHi": "बुध-शुक्र-पृथ्वी-मंगल-बृहस्पति-शनि-अरुण-वरुण",
    "body": "Mercury, Venus, Earth, Mars (inner rocky planets) | Jupiter, Saturn, Uranus, Neptune (outer gas/ice giants).",
    "bodyHi": "आंतरिक चट्टानी: बुध, शुक्र, पृथ्वी, मंगल। बाह्य गैस/बर्फ़ीले: बृहस्पति, शनि, अरुण, वरुण।"
  },
  {
    "id": "m59",
    "cat": "Science",
    "title": "Rainbow Colours Order",
    "titleHi": "इंद्रधनुष के 7 रंगों का क्रम",
    "hook": "VIBGYOR / “बैन्याहपीनाला”",
    "hookHi": "बै-नी-आ-ह-पी-ना-ला (VIBGYOR)",
    "body": "Violet, Indigo, Blue, Green, Yellow, Orange, Red (Red has longest wavelength; Violet bends most).",
    "bodyHi": "बैंगनी, जामुनी/नीला, आसमानी, हरा, पीला, नारंगी, लाल (लाल की तरंगदैर्ध्य सर्वाधिक)।"
  },
  {
    "id": "m60",
    "cat": "Science",
    "title": "pH Values Memory Anchors",
    "titleHi": "प्रमुख pH मान ट्रिक",
    "hook": "Blood 7.4 · Water 7 · Milk 6.4 · Lemon 2.2",
    "hookHi": "रक्त 7.4 · जल 7 · दूध 6.4 · नींबू 2.2",
    "body": "Below 7 = Acidic, 7 = Neutral, Above 7 = Basic. Human blood stays tightly at 7.35–7.45; Acid rain < 5.6.",
    "bodyHi": "7 से कम अम्लीय, 7 उदासीन, 7 से अधिक क्षारीय। मानव रक्त ~7.4; अम्ल वर्षा < 5.6।"
  },
  {
    "id": "m61",
    "cat": "Geography",
    "title": "States Touching Pakistan (4+1)",
    "titleHi": "पाकिस्तान से लगने वाले राज्य/UT",
    "hook": "“PANGURAJ” (पंगुराज)",
    "hookHi": "“पंगुराज” (+ लद्दाख)",
    "body": "Punjab, Gujarat, Rajasthan, Jammu & Kashmir (UT), plus Ladakh (UT).",
    "bodyHi": "पंजाब, गुजरात, राजस्थान, जम्मू-कश्मीर (UT) व लद्दाख (UT)।"
  },
  {
    "id": "m62",
    "cat": "Geography",
    "title": "States Touching China",
    "titleHi": "चीन से लगने वाले राज्य/UT",
    "hook": "“Jammu ka Sipahi Arun Himalaya par Utra”",
    "hookHi": "लद्दाख + हिमाचल + उत्तराखंड + सिक्किम + अरुणाचल",
    "body": "Ladakh (UT), Himachal Pradesh, Uttarakhand, Sikkim, Arunachal Pradesh.",
    "bodyHi": "लद्दाख (UT), हिमाचल प्रदेश, उत्तराखंड, सिक्किम और अरुणाचल प्रदेश।"
  },
  {
    "id": "m63",
    "cat": "Geography",
    "title": "States Touching Myanmar (4)",
    "titleHi": "म्यांमार से लगने वाले 4 राज्य",
    "hook": "“Aruna Mami” (अरुणा मामी)",
    "hookHi": "“अरुणा मामी” (अरु-ना-म-मि)",
    "body": "Arunachal Pradesh, Nagaland, Manipur, Mizoram (exact North → South order!).",
    "bodyHi": "अरुणाचल प्रदेश, नागालैंड, मणिपुर, मिज़ोरम (सटीक उत्तर से दक्षिण क्रम!)।"
  },
  {
    "id": "m64",
    "cat": "Geography",
    "title": "States Touching Bhutan (4)",
    "titleHi": "भूटान से लगने वाले 4 राज्य",
    "hook": "SAAB",
    "hookHi": "SAAB (सिक्किम, असम, अरुणाचल, बंगाल)",
    "body": "Sikkim, Assam, Arunachal Pradesh, West Bengal.",
    "bodyHi": "सिक्किम, असम, अरुणाचल प्रदेश और पश्चिम बंगाल।"
  },
  {
    "id": "m65",
    "cat": "Geography",
    "title": "Mountain Passes: Sikkim & Uttarakhand",
    "titleHi": "प्रमुख दर्रे: सिक्किम व उत्तराखंड",
    "hook": "Sikkim: “Nathu-Jalebi” · UK: “MA-LI-NI”",
    "hookHi": "सिक्किम: नाथू-जेलेपला · उत्तराखंड: माना-लिपुलेख-नीति",
    "body": "Sikkim: Nathu La, Jelep La. Uttarakhand: Mana, Lipulekh, Niti. Arunachal: Bomdi La, Yangyap, Diphu (“Boya Diya”).",
    "bodyHi": "सिक्किम: नाथू ला, जेलेप ला। उत्तराखंड: माना, लिपुलेख, नीति। अरुणाचल: बोमडिला, यांग्याप, दिफू।"
  },
  {
    "id": "m66",
    "cat": "Geography",
    "title": "Mountain Passes: J&K & Himachal",
    "titleHi": "दर्रे: जम्मू-कश्मीर/लद्दाख व हिमाचल",
    "hook": "J&K: “Ka-Jo-Pi-Ba-Bu” · HP: “Ro-Bara-Shi”",
    "hookHi": "का-जो-पी-ब-बु · हिमाचल: रोहतांग-बड़ा लाचा-शिपकी ला",
    "body": "Karakoram, Zoji La, Pir Panjal, Banihal, Burzil. Himachal: Rohtang, Bara Lacha La, Shipki La.",
    "bodyHi": "काराकोरम, जोजिला, पीर पंजाल, बनिहाल, बुर्जिल। हिमाचल: रोहतांग, बड़ा लाचा ला, शिपकी ला।"
  },
  {
    "id": "m67",
    "cat": "Geography",
    "title": "Kharif vs Rabi Crops (India)",
    "titleHi": "खरीफ बनाम रबी फसलें",
    "hook": "Kharif = Monsoon (June–Oct) · Rabi = Winter (Nov–Apr)",
    "hookHi": "खरीफ: धान-मक्का-कपास · रबी: गेहूँ-जौ-चना-सरसों",
    "body": "Kharif: Rice, Maize, Cotton, Jute, Groundnut, Soybean. Rabi: Wheat, Barley, Gram, Mustard, Peas.",
    "bodyHi": "खरीफ (वर्षा): धान, मक्का, कपास, सोयाबीन। रबी (शीत): गेहूँ, जौ, चना, सरसों, मटर।"
  },
  {
    "id": "m68",
    "cat": "Geography",
    "title": "8 Classical Dances of India",
    "titleHi": "भारत के 8 शास्त्रीय नृत्य",
    "hook": "“Bharat Nattu Kathakali se Kuch Odisa me Mani Satta Manipuri”",
    "hookHi": "भरतनाट्यम(TN)·कथक(UP)·कथकली/मोहिनीअट्टम(KL)·कुचिपुड़ी(AP)·ओडिसी·मणिपुरी·सत्त्रिया(AS)",
    "body": "Bharatanatyam (TN), Kathak (North/UP), Kathakali & Mohiniyattam (Kerala), Kuchipudi (AP), Odissi (Odisha), Manipuri (Manipur), Sattriya (Assam — added 2000).",
    "bodyHi": "8 शास्त्रीय नृत्य (सत्त्रिया असम को वर्ष 2000 में जोड़ा गया)।"
  },
  {
    "id": "m69",
    "cat": "Geography",
    "title": "Greenhouse Gases (Kyoto 6)",
    "titleHi": "प्रमुख ग्रीनहाउस गैसें",
    "hook": "“O Meena Kal Kajal Lagana” (Hindi Classic)",
    "hookHi": "“ओ मीना कल काजल लगाना”",
    "body": "Ozone (O3), Methane (CH4), Nitrous Oxide (N2O), Carbon dioxide (CO2), CFCs/HFCs, Water vapour (major natural GHG).",
    "bodyHi": "ओज़ोन, मीथेन, नाइट्रस ऑक्साइड, कार्बन डाइऑक्साइड, CFC/HFC व जलवाष्प (सर्वाधिक प्राकृतिक योगदान)।"
  },
  {
    "id": "m70",
    "cat": "History",
    "title": "Shivaji’s Ashta Pradhan (Key Posts)",
    "titleHi": "शिवाजी के अष्ट प्रधान (प्रमुख पद)",
    "hook": "Peshwa(PM) · Amatya(Fin) · Mantri(Home) · Sumant(Foreign)",
    "hookHi": "पेशवा(PM)·अमात्य(वित्त)·मंत्री(गृह)·सुमंत(विदेश)·सेनापति",
    "body": "Peshwa (Prime Minister), Amatya/Mazumdar (Finance), Waqia-Navis/Mantri (Intelligence/Home), Sumant/Dabir (Foreign Affairs), Sachiv (Correspondence), Senapati (Army), Panditrao (Religion), Nyayadhish (Justice).",
    "bodyHi": "पेशवा, अमात्य (वित्त), वाकियानवीस (गृह/गुप्तचर), सुमंत (विदेश), सचिव (पत्राचार), सेनापति, पंडितराव (धर्म), न्यायाधीश (न्याय)।"
  },
  {
    "id": "m71",
    "cat": "History",
    "title": "Maratha Confederacy Houses",
    "titleHi": "मराठा संघ के 5 प्रमुख घराने",
    "hook": "P-G-H-S-B (“Peshwa Gave Horses to Scindia & Bhosle”)",
    "hookHi": "पेशवा(पुणे)·गायकवाड़(बड़ौदा)·होलकर(इंदौर)·सिंधिया(ग्वालियर)·भोसले(नागपुर)",
    "body": "Peshwa (Poona), Gaekwad (Baroda), Holkar (Indore), Scindia (Gwalior), Bhosle (Nagpur).",
    "bodyHi": "पुणे, बड़ौदा, इंदौर, ग्वालियर और नागपुर।"
  },
  {
    "id": "m72",
    "cat": "History",
    "title": "Key Ashokan Major Rock Edicts",
    "titleHi": "अशोक के प्रमुख शिलालेख",
    "hook": "I=No Sacrifice · VII/XII=Tolerance · XIII=Kalinga",
    "hookHi": "I=पशुबलि निषेध · VII/XII=सहिष्णुता · XIII=कलिंग युद्ध",
    "body": "Edict I bans animal slaughter; II lists medical care; VII & XII preach religious tolerance; XIII records the Kalinga War (261 BCE) and turn to Dhamma.",
    "bodyHi": "शिलालेख XIII में कलिंग युद्ध (261 ई.पू.) व धम्म परिवर्तन का वर्णन है।"
  },
  {
    "id": "m73",
    "cat": "History",
    "title": "Jain Tirthankaras: 1st, 23rd & 24th",
    "titleHi": "प्रमुख जैन तीर्थंकर व प्रतीक",
    "hook": "R-P-M (Bull · Snake · Lion)",
    "hookHi": "ऋषभदेव(बैल) · पार्श्वनाथ(सर्प) · महावीर(सिंह)",
    "body": "1st: Rishabhanatha/Adinatha (Bull) · 23rd: Parshvanatha (Hooded Serpent, 4 vows) · 24th: Mahavira (Lion, added Brahmacharya as 5th vow).",
    "bodyHi": "प्रथम: ऋषभदेव (वृषभ) · 23वें: पार्श्वनाथ (सर्प) · 24वें: महावीर स्वामी (सिंह, ब्रह्मचर्य जोड़ा)।"
  },
  {
    "id": "m74",
    "cat": "History",
    "title": "Medieval Foreign Travelers Order",
    "titleHi": "मध्यकालीन विदेशी यात्री क्रम",
    "hook": "Al → Ibn → Marco? Careful: Al → Marco → Ibn → Conti → Razzaq → Bernier",
    "hookHi": "अल-बरूनी → मार्को पोलो → इब्न बतूता → कोंटी → रज्ज़ाक → बर्नियर",
    "body": "Al-Beruni (11th c., Ghazni) → Marco Polo (late 13th c.) → Ibn Battuta (14th c., MBT) → Nicolo Conti (1420, Deva Raya I) → Abdur Razzaq (1443, Deva Raya II) → François Bernier (Aurangzeb era).",
    "bodyHi": "क्रम याद रखें: इब्न बतूता (तुगलक), कोंटी व रज्ज़ाक (विजयनगर), बर्नियर (मुगल)।"
  },
  {
    "id": "m75",
    "cat": "History",
    "title": "1857 Revolt: British Suppressors",
    "titleHi": "1857 क्रांति: ब्रिटिश दमनकर्ता",
    "hook": "Delhi-Nicholson · Kanpur-Campbell · Jhansi-Hugh Rose",
    "hookHi": "दिल्ली-निकलसन · कानपुर-कैंपबेल · झाँसी-ह्यूरोज़",
    "body": "Delhi: Nicholson & Hudson · Kanpur & Lucknow: Colin Campbell · Jhansi: Hugh Rose · Banaras/Allahabad: Col. Neill.",
    "bodyHi": "ह्यूरोज़ ने लक्ष्मीबाई को “क्रांतिकारियों में एकमात्र मर्द” कहा था।"
  },
  {
    "id": "m76",
    "cat": "Polity",
    "title": "Article 19 — 6 Freedoms",
    "titleHi": "अनुच्छेद 19 — 6 मौलिक स्वतंत्रताएँ",
    "hook": "“SAAM-RP” (Speech, Assemble, Assoc, Move, Reside, Profession)",
    "hookHi": "बोलना → सभा → संघ → घूमना → बसना → व्यवसाय",
    "body": "(a) Speech & expression · (b) Peaceful assembly · (c) Associations/unions/co-ops · (d) Free movement · (e) Reside & settle · (g) Profession/trade. (Property (f) removed by 44th Amdt 1978.)",
    "bodyHi": "(f) संपत्ति का अधिकार 44वें संशोधन (1978) द्वारा हटा दिया गया।"
  },
  {
    "id": "m77",
    "cat": "Polity",
    "title": "Important Constitutional Articles 371–371J",
    "titleHi": "अनुच्छेद 371 से 371J (विशेष राज्य)",
    "hook": "“NAM-A-S-M-A-G-K” (Mah/Guj → Nag → Ass → Man → AP/Tel → Sik → Miz → Aru → Goa → Kar)",
    "hookHi": "371: महा/गुज · 371A: नागालैंड · 371F: सिक्किम · 371J: कर्नाटक",
    "body": "371: Maharashtra/Gujarat · 371A: Nagaland · 371B: Assam · 371C: Manipur · 371D/E: AP & Telangana · 371F: Sikkim · 371G: Mizoram · 371H: Arunachal · 371I: Goa · 371J: Karnataka (98th Amdt).",
    "bodyHi": "371A नागालैंड, 371F सिक्किम, 371I गोवा व 371J कर्नाटक अक्सर पूछे जाते हैं।"
  },
  {
    "id": "m78",
    "cat": "Polity",
    "title": "President’s Election vs Removal",
    "titleHi": "राष्ट्रपति का निर्वाचन बनाम महाभियोग",
    "hook": "Elected by Elected Only · Impeached by ALL MPs!",
    "hookHi": "चुनाव: केवल निर्वाचित · महाभियोग: सभी सांसद (निर्वाचित + मनोनीत)",
    "body": "Electoral College = Elected MPs + Elected MLAs (+ Delhi/Puducherry). Impeachment (Art. 61) = ALL MPs (including nominated), NO MLAs!",
    "bodyHi": "चुनाव में मनोनीत सदस्य भाग नहीं लेते, पर महाभियोग में लेते हैं और विधायक भाग नहीं लेते!"
  },
  {
    "id": "m79",
    "cat": "Economy",
    "title": "Major Agricultural Revolutions",
    "titleHi": "प्रमुख कृषि क्रांतियाँ",
    "hook": "White=Milk · Blue=Fish · Yellow=Oilseeds · Golden=Horti/Honey",
    "hookHi": "श्वेत=दूध · नीली=मत्स्य · पीली=तिलहन · गुलाबी=प्याज/झींगा",
    "body": "Green (Foodgrains), White (Milk, Operation Flood), Blue (Fish), Yellow (Oilseeds), Pink (Onion/Prawns), Silver (Eggs), Round (Potato), Grey (Fertilizers).",
    "bodyHi": "हरित (अनाज), श्वेत (दूध), नीली (मछली), पीली (तिलहन), रजत (अंडा), गोल (आलू), धूसर (उर्वरक)।"
  },
  {
    "id": "m80",
    "cat": "Environment",
    "title": "Ramsar Sites / Biosphere Story Trick",
    "titleHi": "जैवमंडल आरक्षित क्षेत्र याद करने की ट्रिक",
    "hook": "MAB India: 12 UNESCO reserves of 18 total",
    "hookHi": "भारत में कुल 18 बायोस्फीयर रिज़र्व (12 यूनेस्को MAB में)",
    "body": "First Biosphere Reserve: Nilgiri (1986; UNESCO 2000). Smallest: Dibru-Saikhowa (Assam). Largest: Kachchh (Gujarat).",
    "bodyHi": "प्रथम: नीलगिरि (1986) · सबसे छोटा: डिब्रू-सैखोवा · सबसे बड़ा: कच्छ (गुजरात)।"
  }
];

  function getCustomMnemonics(){ return loadJSON(MNEM_KEY, []); }
  function saveCustomMnemonics(arr){ saveJSON(MNEM_KEY, arr); }

  // ---------- Curated Chronology Drills (EN + HI) ----------
  var CHRONOLOGY_SETS = [
    {
      id:'ch1', title:'Indus to Guptas — Ancient Milestones', titleHi:'प्राचीन भारत के प्रमुख पड़ाव',
      items:[
        { en:'Battle of the Ten Kings (Dasharajna)', hi:'दशराज्ञ युद्ध (ऋग्वैदिक काल)', yr:'c. 14th c. BCE' },
        { en:'First Buddhist Council at Rajgriha', hi:'प्रथम बौद्ध संगीति (राजगृह)', yr:'483 BCE' },
        { en:'Kalinga War & Ashoka’s Dhamma turn', hi:'कलिंग युद्ध व अशोक का धम्म परिवर्तन', yr:'261 BCE' },
        { en:'Saka Era founded (Kanishka)', hi:'शक संवत की शुरुआत (कनिष्क)', yr:'78 CE' },
        { en:'Gupta Era founded (Chandragupta I)', hi:'गुप्त संवत की शुरुआत (चंद्रगुप्त प्रथम)', yr:'319–320 CE' }
      ]
    },
    {
      id:'ch2', title:'Medieval India & Mughals', titleHi:'मध्यकालीन भारत एवं मुगल काल',
      items:[
        { en:'Second Battle of Tarain', hi:'तराइन का द्वितीय युद्ध', yr:'1192 CE' },
        { en:'First Battle of Panipat', hi:'पानीपत का प्रथम युद्ध', yr:'1526 CE' },
        { en:'Battle of Khanwa (Babur vs Rana Sanga)', hi:'खानवा का युद्ध', yr:'1527 CE' },
        { en:'Battle of Haldighati', hi:'हल्दीघाटी का युद्ध', yr:'1576 CE' },
        { en:'Nadir Shah’s invasion of Delhi', hi:'नादिर शाह का दिल्ली आक्रमण', yr:'1739 CE' }
      ]
    },
    {
      id:'ch3', title:'British Constitutional Acts', titleHi:'ब्रिटिश संवैधानिक अधिनियम',
      items:[
        { en:'Regulating Act (Gov-Gen of Bengal)', hi:'रेगुलेटिंग एक्ट', yr:'1773' },
        { en:'Charter Act (Gov-Gen of India)', hi:'चार्टर एक्ट (भारत के गवर्नर-जनरल)', yr:'1833' },
        { en:'Government of India Act (Crown Rule)', hi:'भारत शासन अधिनियम (ताज का शासन)', yr:'1858' },
        { en:'Morley-Minto Reforms (Separate Electorates)', hi:'मॉर्ले-मिंटो सुधार', yr:'1909' },
        { en:'Montagu-Chelmsford Reforms (Dyarchy)', hi:'मोंटेग्यू-चेम्सफोर्ड सुधार (द्वैध शासन)', yr:'1919' }
      ]
    },
    {
      id:'ch4', title:'Indian Freedom Struggle (1905–1946)', titleHi:'भारतीय स्वतंत्रता संग्राम (1905–1946)',
      items:[
        { en:'Partition of Bengal & Swadeshi', hi:'बंगाल विभाजन व स्वदेशी आंदोलन', yr:'1905' },
        { en:'Jallianwala Bagh Massacre', hi:'जलियाँवाला बाग हत्याकांड', yr:'1919' },
        { en:'Dandi March (Salt Satyagraha)', hi:'दांडी मार्च (नमक सत्याग्रह)', yr:'1930' },
        { en:'Quit India Movement', hi:'भारत छोड़ो आंदोलन', yr:'1942' },
        { en:'Cabinet Mission Plan', hi:'कैबिनेट मिशन योजना', yr:'1946' }
      ]
    },
    {
      id:'ch5', title:'Modern World History (1776–1945)', titleHi:'आधुनिक विश्व इतिहास (1776–1945)',
      items:[
        { en:'American Declaration of Independence', hi:'अमेरिकी स्वतंत्रता की घोषणा', yr:'1776' },
        { en:'French Revolution begins (Bastille)', hi:'फ्रांसीसी क्रांति का आरंभ', yr:'1789' },
        { en:'Congress of Vienna', hi:'वियना कांग्रेस', yr:'1815' },
        { en:'Bolshevik Revolution (Russia)', hi:'बोल्शेविक क्रांति (रूस)', yr:'1917' },
        { en:'Founding of the United Nations', hi:'संयुक्त राष्ट्र संघ की स्थापना', yr:'1945' }
      ]
    },
    {
      id:'ch6', title:'Indian Environmental Laws & Missions', titleHi:'भारत के पर्यावरण कानून व मिशन',
      items:[
        { en:'Wildlife (Protection) Act', hi:'वन्यजीव (संरक्षण) अधिनियम', yr:'1972' },
        { en:'Project Tiger launched (9 reserves)', hi:'प्रोजेक्ट टाइगर आरंभ (9 रिज़र्व)', yr:'1973' },
        { en:'Environment (Protection) Act', hi:'पर्यावरण (संरक्षण) अधिनियम', yr:'1986' },
        { en:'Biological Diversity Act', hi:'जैविक विविधता अधिनियम', yr:'2002' },
        { en:'Project Cheetah (Kuno NP, MP)', hi:'प्रोजेक्ट चीता (कुनो राष्ट्रीय उद्यान)', yr:'2022' }
      ]
    },
    {
      id:'ch7', title:'Economic Reforms & Institutions', titleHi:'आर्थिक सुधार एवं संस्थान',
      items:[
        { en:'Reserve Bank of India established', hi:'भारतीय रिज़र्व बैंक की स्थापना', yr:'1935' },
        { en:'First Five-Year Plan launched', hi:'प्रथम पंचवर्षीय योजना आरंभ', yr:'1951' },
        { en:'Nationalisation of 14 Major Banks', hi:'14 प्रमुख बैंकों का राष्ट्रीयकरण', yr:'1969' },
        { en:'LPG Liberalisation Reforms', hi:'LPG आर्थिक उदारीकरण सुधार', yr:'1991' },
        { en:'GST Constitutional Rollout', hi:'GST लागू होना', yr:'2017' }
      ]
    },
    {
      id:'ch8', title:'Key Constitutional Amendments', titleHi:'प्रमुख संविधान संशोधन',
      items:[
        { en:'1st Amendment (Ninth Schedule)', hi:'प्रथम संशोधन (9वीं अनुसूची)', yr:'1951' },
        { en:'42nd Amendment (Mini-Constitution)', hi:'42वाँ संशोधन (लघु संविधान)', yr:'1976' },
        { en:'52nd Amendment (Anti-Defection)', hi:'52वाँ संशोधन (दलबदल विरोध)', yr:'1985' },
        { en:'73rd Amendment (Panchayati Raj)', hi:'73वाँ संशोधन (पंचायती राज)', yr:'1992' },
        { en:'86th Amendment (Right to Education)', hi:'86वाँ संशोधन (शिक्षा का अधिकार)', yr:'2002' }
      ]
    },
    {
      id:'ch9', title:'Medieval Foreign Travelers to India', titleHi:'भारत आने वाले मध्यकालीन विदेशी यात्री',
      items:[
        { en:'Al-Beruni (Kitab-ul-Hind)', hi:'अल-बरूनी (किताब-उल-हिंद)', yr:'11th c.' },
        { en:'Ibn Battuta (Rihla)', hi:'इब्न बतूता (रिहला)', yr:'1333 CE' },
        { en:'Nicolo Conti (Vijayanagara)', hi:'निकोलो कोंटी', yr:'1420 CE' },
        { en:'Abdur Razzaq (Deva Raya II)', hi:'अब्दुर रज्ज़ाक', yr:'1443 CE' },
        { en:'François Bernier (Mughal India)', hi:'फ्रांस्वा बर्नियर', yr:'1658 CE' }
      ]
    },
    {
      id:'ch10', title:'Governor-Generals & Viceroys Timeline', titleHi:'गवर्नर-जनरल व वायसराय क्रम',
      items:[
        { en:'Warren Hastings (1st GG of Bengal)', hi:'वॉरेन हेस्टिंग्स', yr:'1773' },
        { en:'Lord William Bentinck (Sati Abolition)', hi:'विलियम बेंटिंक', yr:'1828–35' },
        { en:'Lord Dalhousie (Doctrine of Lapse)', hi:'लॉर्ड डलहौज़ी', yr:'1848–56' },
        { en:'Lord Canning (1st Viceroy)', hi:'लॉर्ड कैनिंग', yr:'1858' },
        { en:'Lord Curzon (Bengal Partition)', hi:'लॉर्ड कर्ज़न', yr:'1899–1905' }
      ]
    },
    {
      id:'ch11', title:'Social & Religious Reform Organisations', titleHi:'सामाजिक व धार्मिक सुधार संगठन',
      items:[
        { en:'Brahmo Samaj (Calcutta)', hi:'ब्रह्म समाज', yr:'1828' },
        { en:'Prarthana Samaj (Bombay)', hi:'प्रार्थना समाज', yr:'1867' },
        { en:'Satyashodhak Samaj (Pune)', hi:'सत्यशोधक समाज', yr:'1873' },
        { en:'Arya Samaj (Bombay)', hi:'आर्य समाज', yr:'1875' },
        { en:'Ramakrishna Mission (Belur)', hi:'रामकृष्ण मिशन', yr:'1897' }
      ]
    },
    {
      id:'ch12', title:'Post-Independence Milestones', titleHi:'स्वतंत्रता के बाद के प्रमुख पड़ाव',
      items:[
        { en:'States Reorganisation Act (incl. MP)', hi:'राज्य पुनर्गठन अधिनियम (म.प्र. सहित)', yr:'1956' },
        { en:'Right to Information (RTI) Act', hi:'सूचना का अधिकार अधिनियम', yr:'2005' },
        { en:'NITI Aayog replaces Planning Comm.', hi:'नीति आयोग की स्थापना', yr:'2015' },
        { en:'Abrogation of Art. 370 (J&K UT)', hi:'अनुच्छेद 370 निरस्तीकरण', yr:'2019' },
        { en:'Nari Shakti Vandan (106th Amdt)', hi:'नारी शक्ति वंदन अधिनियम (106वाँ)', yr:'2023' }
      ]
    },
    {
      id:'ch13', title:'Mauryan to Post-Gupta Sequence', titleHi:'मौर्य से गुप्तोत्तर काल क्रम',
      items:[
        { en:'Mauryan Empire founded (Chandragupta)', hi:'मौर्य साम्राज्य की स्थापना', yr:'c. 321 BCE' },
        { en:'Pushyamitra Shunga overthrows Mauryas', hi:'शुंग वंश की स्थापना', yr:'c. 185 BCE' },
        { en:'Kanishka ascends Kushan throne (Saka Era)', hi:'कनिष्क का राज्यारोहण (शक संवत)', yr:'78 CE' },
        { en:'Samudragupta’s conquests (Prayag Prashasti)', hi:'समुद्रगुप्त की दिग्विजय', yr:'c. 335–375 CE' },
        { en:'Harshavardhana rules Kannauj', hi:'हर्षवर्धन का शासन (कन्नौज)', yr:'606–647 CE' }
      ]
    },
    {
      id:'ch14', title:'Bhakti & Sufi Saints Timeline', titleHi:'भक्ति व सूफी संत कालक्रम',
      items:[
        { en:'Adi Shankaracharya (Advaita)', hi:'आदि शंकराचार्य', yr:'c. 8th–9th c.' },
        { en:'Ramanujacharya (Vishishtadvaita)', hi:'रामानुजाचार्य', yr:'11th–12th c.' },
        { en:'Moinuddin Chishti (Ajmer)', hi:'मोइनुद्दीन चिश्ती', yr:'12th–13th c.' },
        { en:'Kabir & Guru Nanak', hi:'कबीर एवं गुरु नानक', yr:'15th–16th c.' },
        { en:'Tulsidas (Ramcharitmanas)', hi:'तुलसीदास (रामचरितमानस)', yr:'16th c.' }
      ]
    },
    {
      id:'ch15', title:'Major Amendments (42nd to 106th)', titleHi:'प्रमुख संविधान संशोधन (42 से 106)',
      items:[
        { en:'44th Amendment (Right to Property removed)', hi:'44वाँ संशोधन (संपत्ति अधिकार)', yr:'1978' },
        { en:'61st Amendment (Voting age 21→18)', hi:'61वाँ संशोधन (मतदान आयु 18)', yr:'1988/89' },
        { en:'92nd Amendment (Bodo, Dogri, Maithili, Santhali)', hi:'92वाँ संशोधन (4 भाषाएँ)', yr:'2003' },
        { en:'101st Amendment (GST introduced)', hi:'101वाँ संशोधन (GST)', yr:'2016' },
        { en:'106th Amendment (Women’s Reservation)', hi:'106वाँ संशोधन (नारी शक्ति वंदन)', yr:'2023' }
      ]
    },
    {
      id:'ch16', title:'Indian Science & Space Milestones', titleHi:'भारत के विज्ञान व अंतरिक्ष पड़ाव',
      items:[
        { en:'ISRO founded (Vikram Sarabhai)', hi:'ISRO की स्थापना', yr:'1969' },
        { en:'Aryabhata (1st Indian satellite)', hi:'आर्यभट्ट (प्रथम उपग्रह)', yr:'1975' },
        { en:'Chandrayaan-1 (lunar water discovery)', hi:'चंद्रयान-1', yr:'2008' },
        { en:'Mangalyaan (Mars Orbiter Mission)', hi:'मंगलयान (MOM)', yr:'2013–14' },
        { en:'Chandrayaan-3 (South Pole landing)', hi:'चंद्रयान-3 (दक्षिणी ध्रुव)', yr:'2023' }
      ]
    }
  ];

  // ---------- Curated Match-the-Pair Drills (EN + HI) ----------
  var MATCH_SETS = [
  {
    "id": "mp1",
    "title": "Historiography: Thinkers & Works",
    "titleHi": "इतिहास-लेखन: विचारक व कृतियाँ",
    "pairs": [
      {
        "l": "Herodotus",
        "lh": "हेरोडोटस",
        "r": "The Histories",
        "rh": "हिस्टोरीज़"
      },
      {
        "l": "Ibn Khaldun",
        "lh": "इब्न खल्दून",
        "r": "Muqaddimah (Asabiyyah)",
        "rh": "मुकद्दिमा (असबिया)"
      },
      {
        "l": "Leopold von Ranke",
        "lh": "लियोपोल्ड वॉन रांके",
        "r": "How it actually was",
        "rh": "जैसा वास्तव में हुआ था"
      },
      {
        "l": "R.G. Collingwood",
        "lh": "आर.जी. कॉलिंगवुड",
        "r": "History of thought",
        "rh": "विचारों का इतिहास"
      },
      {
        "l": "D.D. Kosambi",
        "lh": "डी.डी. कोसांबी",
        "r": "Intro to Indian History",
        "rh": "भारतीय इतिहास का परिचय"
      }
    ]
  },
  {
    "id": "mp2",
    "title": "Ancient Books & Authors",
    "titleHi": "प्राचीन ग्रंथ व लेखक",
    "pairs": [
      {
        "l": "Arthashastra",
        "lh": "अर्थशास्त्र",
        "r": "Kautilya",
        "rh": "कौटिल्य"
      },
      {
        "l": "Indica",
        "lh": "इंडिका",
        "r": "Megasthenes",
        "rh": "मेगस्थनीज़"
      },
      {
        "l": "Rajatarangini",
        "lh": "राजतरंगिणी",
        "r": "Kalhana",
        "rh": "कल्हण"
      },
      {
        "l": "Harshacharita",
        "lh": "हर्षचरित",
        "r": "Banabhatta",
        "rh": "बाणभट्ट"
      },
      {
        "l": "Mudrarakshasa",
        "lh": "मुद्राराक्षस",
        "r": "Vishakhadatta",
        "rh": "विशाखदत्त"
      }
    ]
  },
  {
    "id": "mp3",
    "title": "Vedic Rivers: Old vs Modern",
    "titleHi": "वैदिक नदियाँ: प्राचीन बनाम आधुनिक",
    "pairs": [
      {
        "l": "Vitasta",
        "lh": "वितस्ता",
        "r": "Jhelum",
        "rh": "झेलम"
      },
      {
        "l": "Askini",
        "lh": "अस्किनी",
        "r": "Chenab",
        "rh": "चिनाब"
      },
      {
        "l": "Parushni",
        "lh": "परुष्णी",
        "r": "Ravi",
        "rh": "रावी"
      },
      {
        "l": "Vipasha",
        "lh": "विपाशा",
        "r": "Beas",
        "rh": "व्यास"
      },
      {
        "l": "Shutudri",
        "lh": "शुतुद्री",
        "r": "Sutlej",
        "rh": "सतलुज"
      }
    ]
  },
  {
    "id": "mp4",
    "title": "Indus Valley Sites & Key Finds",
    "titleHi": "सिंधु घाटी स्थल व प्रमुख खोज",
    "pairs": [
      {
        "l": "Lothal",
        "lh": "लोथल",
        "r": "Dockyard (tidal)",
        "rh": "गोदीवाड़ा (बंदरगाह)"
      },
      {
        "l": "Kalibangan",
        "lh": "कालीबंगा",
        "r": "Ploughed field",
        "rh": "जुते हुए खेत"
      },
      {
        "l": "Mohenjodaro",
        "lh": "मोहनजोदड़ो",
        "r": "Great Bath",
        "rh": "विशाल स्नानागार"
      },
      {
        "l": "Dholavira",
        "lh": "धोलावीरा",
        "r": "3-tier water reservoirs",
        "rh": "त्रिस्तरीय जल प्रबंधन"
      },
      {
        "l": "Chanhudaro",
        "lh": "चन्हूदड़ो",
        "r": "Bead factory (no citadel)",
        "rh": "मनका कारखाना (दुर्ग रहित)"
      }
    ]
  },
  {
    "id": "mp5",
    "title": "Ancient Dynasties & Founders",
    "titleHi": "प्राचीन राजवंश व संस्थापक",
    "pairs": [
      {
        "l": "Maurya Dynasty",
        "lh": "मौर्य वंश",
        "r": "Chandragupta Maurya",
        "rh": "चंद्रगुप्त मौर्य"
      },
      {
        "l": "Shunga Dynasty",
        "lh": "शुंग वंश",
        "r": "Pushyamitra Shunga",
        "rh": "पुष्यमित्र शुंग"
      },
      {
        "l": "Satavahana Dynasty",
        "lh": "सातवाहन वंश",
        "r": "Simuka",
        "rh": "सिमुक"
      },
      {
        "l": "Gupta Dynasty",
        "lh": "गुप्त वंश",
        "r": "Sri Gupta",
        "rh": "श्री गुप्त"
      },
      {
        "l": "Pallava Dynasty",
        "lh": "पल्लव वंश",
        "r": "Simhavishnu",
        "rh": "सिंहविष्णु"
      }
    ]
  },
  {
    "id": "mp6",
    "title": "Sultanate & Mughal Departments",
    "titleHi": "सल्तनत व मुगल विभाग",
    "pairs": [
      {
        "l": "Diwan-i-Wizarat",
        "lh": "दीवान-ए-विज़ारत",
        "r": "Finance & Revenue",
        "rh": "वित्त एवं राजस्व"
      },
      {
        "l": "Diwan-i-Arz",
        "lh": "दीवान-ए-अर्ज़",
        "r": "Military Department",
        "rh": "सैन्य विभाग"
      },
      {
        "l": "Diwan-i-Insha",
        "lh": "दीवान-ए-इंशा",
        "r": "Royal Correspondence",
        "rh": "शाही पत्राचार"
      },
      {
        "l": "Diwan-i-Kohi",
        "lh": "दीवान-ए-कोही",
        "r": "Agriculture (Tughlaq)",
        "rh": "कृषि विभाग (तुगलक)"
      },
      {
        "l": "Diwan-i-Mustakhraj",
        "lh": "दीवान-ए-मुस्तखराज",
        "r": "Revenue Arrears (Khalji)",
        "rh": "बकाया राजस्व (खिलजी)"
      }
    ]
  },
  {
    "id": "mp7",
    "title": "Bhakti Saints & Philosophies",
    "titleHi": "भक्ति संत व दर्शन",
    "pairs": [
      {
        "l": "Adi Shankaracharya",
        "lh": "शंकराचार्य",
        "r": "Advaita (Non-dualism)",
        "rh": "अद्वैतवाद"
      },
      {
        "l": "Ramanuja",
        "lh": "रामानुजाचार्य",
        "r": "Vishishtadvaita",
        "rh": "विशिष्टाद्वैत"
      },
      {
        "l": "Madhvacharya",
        "lh": "मध्वाचार्य",
        "r": "Dvaita (Dualism)",
        "rh": "द्वैतवाद"
      },
      {
        "l": "Nimbarka",
        "lh": "निम्बार्काचार्य",
        "r": "Dvaitadvaita",
        "rh": "द्वैताद्वैत"
      },
      {
        "l": "Vallabhacharya",
        "lh": "वल्लभाचार्य",
        "r": "Shuddhadvaita",
        "rh": "शुद्धाद्वैत"
      }
    ]
  },
  {
    "id": "mp8",
    "title": "Sufi Orders & Prominent Saints",
    "titleHi": "सूफी सिलसिले व प्रमुख संत",
    "pairs": [
      {
        "l": "Chishti Order",
        "lh": "चिश्ती सिलसिला",
        "r": "Moinuddin Chishti",
        "rh": "मोइनुद्दीन चिश्ती"
      },
      {
        "l": "Suhrawardi Order",
        "lh": "सुहरावर्दी",
        "r": "Bahauddin Zakariya",
        "rh": "बहाउद्दीन ज़कारिया"
      },
      {
        "l": "Naqshbandi Order",
        "lh": "नक्शबंदी",
        "r": "Baqi Billah / Sirhindi",
        "rh": "बाकी बिल्लाह / सरहिंदी"
      },
      {
        "l": "Qadiri Order",
        "lh": "कादिरी",
        "r": "Abdul Qadir Gilani",
        "rh": "अब्दुल कादिर गिलानी"
      },
      {
        "l": "Firdausi Order",
        "lh": "फिरदौसी",
        "r": "Sharafuddin Yahya Maneri",
        "rh": "शरफुद्दीन याह्या मनेरी"
      }
    ]
  },
  {
    "id": "mp9",
    "title": "Mughal Rulers & Tombs",
    "titleHi": "मुगल शासक व मकबरे",
    "pairs": [
      {
        "l": "Babur",
        "lh": "बाबर",
        "r": "Kabul",
        "rh": "काबुल"
      },
      {
        "l": "Humayun",
        "lh": "हुमायूँ",
        "r": "Delhi",
        "rh": "दिल्ली"
      },
      {
        "l": "Akbar",
        "lh": "अकबर",
        "r": "Sikandra (Agra)",
        "rh": "सिकंदरा"
      },
      {
        "l": "Jahangir",
        "lh": "जहाँगीर",
        "r": "Lahore (Shahdara)",
        "rh": "लाहौर"
      },
      {
        "l": "Aurangzeb",
        "lh": "औरंगजेब",
        "r": "Khuldabad (Aurangabad)",
        "rh": "खुल्दाबाद (औरंगाबाद)"
      }
    ]
  },
  {
    "id": "mp10",
    "title": "Modern Movements & Founders",
    "titleHi": "सामाजिक आंदोलन व संस्थापक",
    "pairs": [
      {
        "l": "Brahmo Samaj",
        "lh": "ब्रह्म समाज",
        "r": "Raja Ram Mohan Roy",
        "rh": "राजा राममोहन राय"
      },
      {
        "l": "Arya Samaj",
        "lh": "आर्य समाज",
        "r": "Dayanand Saraswati",
        "rh": "दयानंद सरस्वती"
      },
      {
        "l": "Satyashodhak Samaj",
        "lh": "सत्यशोधक समाज",
        "r": "Jyotirao Phule",
        "rh": "ज्योतिराव फुले"
      },
      {
        "l": "Ramakrishna Mission",
        "lh": "रामकृष्ण मिशन",
        "r": "Swami Vivekananda",
        "rh": "स्वामी विवेकानंद"
      },
      {
        "l": "Aligarh Movement",
        "lh": "अलीगढ़ आंदोलन",
        "r": "Sir Syed Ahmad Khan",
        "rh": "सर सैयद अहमद खान"
      }
    ]
  },
  {
    "id": "mp11",
    "title": "Newspapers & Editors (Modern India)",
    "titleHi": "समाचार पत्र व संपादक",
    "pairs": [
      {
        "l": "Kesari / Maratha",
        "lh": "केसरी / मराठा",
        "r": "Bal Gangadhar Tilak",
        "rh": "बाल गंगाधर तिलक"
      },
      {
        "l": "Young India / Harijan",
        "lh": "यंग इंडिया / हरिजन",
        "r": "Mahatma Gandhi",
        "rh": "महात्मा गांधी"
      },
      {
        "l": "Al-Hilal",
        "lh": "अल-हिलाल",
        "r": "Abul Kalam Azad",
        "rh": "अबुल कलाम आज़ाद"
      },
      {
        "l": "Mirat-ul-Akhbar",
        "lh": "मिरात-उल-अखबार",
        "r": "Raja Ram Mohan Roy",
        "rh": "राजा राममोहन राय"
      },
      {
        "l": "New India / Commonweal",
        "lh": "न्यू इंडिया / कॉमनवील",
        "r": "Annie Besant",
        "rh": "एनी बेसेंट"
      }
    ]
  },
  {
    "id": "mp12",
    "title": "Tribal / Peasant Revolts & Leaders",
    "titleHi": "जनजातीय व किसान विद्रोह",
    "pairs": [
      {
        "l": "Santhal (1855)",
        "lh": "संथाल विद्रोह",
        "r": "Sidhu & Kanhu",
        "rh": "सिद्धू और कान्हू"
      },
      {
        "l": "Munda (1899)",
        "lh": "मुंडा उलगुलान",
        "r": "Birsa Munda",
        "rh": "बिरसा मुंडा"
      },
      {
        "l": "Rampa (1922)",
        "lh": "रम्पा विद्रोह",
        "r": "Alluri Sitarama Raju",
        "rh": "अल्लूरी सीताराम राजू"
      },
      {
        "l": "Bardoli (1928)",
        "lh": "बारदोली सत्याग्रह",
        "r": "Vallabhbhai Patel",
        "rh": "वल्लभभाई पटेल"
      },
      {
        "l": "Kuka Movement",
        "lh": "कूका आंदोलन",
        "r": "Baba Ram Singh",
        "rh": "बाबा राम सिंह"
      }
    ]
  },
  {
    "id": "mp13",
    "title": "Governor-Generals / Viceroys & Acts",
    "titleHi": "गवर्नर-जनरल/वायसराय व कार्य",
    "pairs": [
      {
        "l": "Cornwallis",
        "lh": "कॉर्नवालिस",
        "r": "Permanent Settlement (1793)",
        "rh": "स्थायी बंदोबस्त"
      },
      {
        "l": "William Bentinck",
        "lh": "विलियम बेंटिंक",
        "r": "Abolition of Sati (1829)",
        "rh": "सती प्रथा उन्मूलन"
      },
      {
        "l": "Lord Dalhousie",
        "lh": "डलहौज़ी",
        "r": "Doctrine of Lapse",
        "rh": "व्यपगत का सिद्धांत"
      },
      {
        "l": "Lord Ripon",
        "lh": "लॉर्ड रिपन",
        "r": "Local Self-Govt (1882)",
        "rh": "स्थानीय स्वशासन"
      },
      {
        "l": "Lord Curzon",
        "lh": "लॉर्ड कर्ज़न",
        "r": "Partition of Bengal (1905)",
        "rh": "बंगाल विभाजन"
      }
    ]
  },
  {
    "id": "mp14",
    "title": "Environmental Treaties & Focus",
    "titleHi": "पर्यावरण संधियाँ व विषय",
    "pairs": [
      {
        "l": "Ramsar (1971)",
        "lh": "रामसर (1971)",
        "r": "Wetlands conservation",
        "rh": "आर्द्रभूमि संरक्षण"
      },
      {
        "l": "CITES (1973)",
        "lh": "CITES (1973)",
        "r": "Wildlife trade control",
        "rh": "वन्यजीव व्यापार नियंत्रण"
      },
      {
        "l": "Montreal (1987)",
        "lh": "मॉन्ट्रियल (1987)",
        "r": "Ozone-depleting CFCs",
        "rh": "ओज़ोन क्षरणकारी CFC"
      },
      {
        "l": "Cartagena (2000)",
        "lh": "कार्टाजेना (2000)",
        "r": "Biosafety (LMOs)",
        "rh": "जैव सुरक्षा (LMO)"
      },
      {
        "l": "Nagoya (2010)",
        "lh": "नागोया (2010)",
        "r": "Access & Benefit Sharing",
        "rh": "पहुँच व लाभ साझाकरण"
      }
    ]
  },
  {
    "id": "mp15",
    "title": "Ecology Terms & Scientists",
    "titleHi": "पारिस्थितिकी अवधारणाएँ व वैज्ञानिक",
    "pairs": [
      {
        "l": "Ecosystem (1935)",
        "lh": "इकोसिस्टम",
        "r": "A.G. Tansley",
        "rh": "ए.जी. टेन्सले"
      },
      {
        "l": "Ecology (1866)",
        "lh": "इकोलॉजी",
        "r": "Ernst Haeckel",
        "rh": "अर्न्स्ट हेकेल"
      },
      {
        "l": "10% Energy Law",
        "lh": "10% ऊर्जा नियम",
        "r": "Raymond Lindeman",
        "rh": "लिंडमैन"
      },
      {
        "l": "Competitive Exclusion",
        "lh": "प्रतिस्पर्धी अपवर्जन",
        "r": "G.F. Gause",
        "rh": "जी.एफ. गॉस"
      },
      {
        "l": "Indian Ecology Father",
        "lh": "भारतीय पारिस्थितिकी जनक",
        "r": "Ramdeo Misra",
        "rh": "रामदेव मिश्र"
      }
    ]
  },
  {
    "id": "mp16",
    "title": "Key Constitutional Articles",
    "titleHi": "प्रमुख संविधान अनुच्छेद",
    "pairs": [
      {
        "l": "Article 17",
        "lh": "अनुच्छेद 17",
        "r": "Abolition of Untouchability",
        "rh": "अस्पृश्यता का अंत"
      },
      {
        "l": "Article 32",
        "lh": "अनुच्छेद 32",
        "r": "Constitutional Remedies",
        "rh": "संवैधानिक उपचार"
      },
      {
        "l": "Article 40",
        "lh": "अनुच्छेद 40",
        "r": "Village Panchayats",
        "rh": "ग्राम पंचायत"
      },
      {
        "l": "Article 110",
        "lh": "अनुच्छेद 110",
        "r": "Money Bill definition",
        "rh": "धन विधेयक"
      },
      {
        "l": "Article 368",
        "lh": "अनुच्छेद 368",
        "r": "Amendment Procedure",
        "rh": "संविधान संशोधन"
      }
    ]
  },
  {
    "id": "mp17",
    "title": "Polity Committees & Purposes",
    "titleHi": "राजव्यवस्था समितियाँ व विषय",
    "pairs": [
      {
        "l": "Sarkaria (1983)",
        "lh": "सरकारिया आयोग",
        "r": "Centre-State Relations",
        "rh": "केंद्र-राज्य संबंध"
      },
      {
        "l": "Balwant Rai Mehta",
        "lh": "बलवंत राय मेहता",
        "r": "3-Tier Panchayati Raj",
        "rh": "त्रिस्तरीय पंचायती राज"
      },
      {
        "l": "Swaran Singh",
        "lh": "स्वर्ण सिंह समिति",
        "r": "Fundamental Duties",
        "rh": "मौलिक कर्तव्य"
      },
      {
        "l": "Dinesh Goswami",
        "lh": "दिनेश गोस्वामी",
        "r": "Electoral Reforms",
        "rh": "चुनाव सुधार"
      },
      {
        "l": "Kothari Commission",
        "lh": "कोठारी आयोग",
        "r": "Education Policy",
        "rh": "शिक्षा सुधार"
      }
    ]
  },
  {
    "id": "mp18",
    "title": "MP National Parks & Highlights",
    "titleHi": "म.प्र. के राष्ट्रीय उद्यान व विशेषता",
    "pairs": [
      {
        "l": "Kuno NP (Sheopur)",
        "lh": "कुनो राष्ट्रीय उद्यान",
        "r": "Project Cheetah (2022)",
        "rh": "प्रोजेक्ट चीता"
      },
      {
        "l": "Kanha NP (Mandla)",
        "lh": "कान्हा राष्ट्रीय उद्यान",
        "r": "Hard-ground Barasingha",
        "rh": "बारासिंघा"
      },
      {
        "l": "Ratapani TR (Raisen)",
        "lh": "रातापानी रिज़र्व",
        "r": "Bhimbetka Shelters",
        "rh": "भीमबेटका शैलाश्रय"
      },
      {
        "l": "Bhoj Wetland (Bhopal)",
        "lh": "भोज वेटलैंड",
        "r": "Ramsar Site (2002)",
        "rh": "रामसर स्थल (2002)"
      },
      {
        "l": "Pachmarhi (Satpura)",
        "lh": "पचमढ़ी (सतपुड़ा)",
        "r": "Dhoopgarh (1,350 m)",
        "rh": "धूपगढ़ चोटी"
      }
    ]
  },
  {
    "id": "mp19",
    "title": "Vitamins & Deficiency Diseases",
    "titleHi": "विटामिन व कमी से रोग",
    "pairs": [
      {
        "l": "Vitamin A (Retinol)",
        "lh": "विटामिन A",
        "r": "Night Blindness",
        "rh": "रतौंधी"
      },
      {
        "l": "Vitamin B1 (Thiamine)",
        "lh": "विटामिन B1",
        "r": "Beriberi",
        "rh": "बेरी-बेरी"
      },
      {
        "l": "Vitamin C (Ascorbic)",
        "lh": "विटामिन C",
        "r": "Scurvy",
        "rh": "स्कर्वी"
      },
      {
        "l": "Vitamin D (Calciferol)",
        "lh": "विटामिन D",
        "r": "Rickets",
        "rh": "रिकेट्स"
      },
      {
        "l": "Vitamin K",
        "lh": "विटामिन K",
        "r": "Impaired Clotting",
        "rh": "रक्त का थक्का न जमना"
      }
    ]
  },
  {
    "id": "mp20",
    "title": "Scientific Instruments & Uses",
    "titleHi": "वैज्ञानिक उपकरण व उपयोग",
    "pairs": [
      {
        "l": "Barometer",
        "lh": "बैरोमीटर",
        "r": "Atmospheric pressure",
        "rh": "वायुमंडलीय दाब"
      },
      {
        "l": "Hygrometer",
        "lh": "हाइग्रोमीटर",
        "r": "Humidity",
        "rh": "वायुमंडलीय आर्द्रता"
      },
      {
        "l": "Seismograph",
        "lh": "सीस्मोग्राफ",
        "r": "Earthquake waves",
        "rh": "भूकंपीय तरंगें"
      },
      {
        "l": "Anemometer",
        "lh": "एनीमोमीटर",
        "r": "Wind speed",
        "rh": "पवन वेग"
      },
      {
        "l": "Lactometer",
        "lh": "लैक्टोमीटर",
        "r": "Purity of milk",
        "rh": "दूध की शुद्धता"
      }
    ]
  },
  {
    "id": "mp21",
    "title": "World History: Thinkers & Ideas",
    "titleHi": "विश्व इतिहास: विचारक व कृतियाँ",
    "pairs": [
      {
        "l": "Rousseau",
        "lh": "रूसो",
        "r": "The Social Contract",
        "rh": "सोशल कॉन्ट्रैक्ट"
      },
      {
        "l": "Montesquieu",
        "lh": "मोंटेस्क्यू",
        "r": "Separation of Powers",
        "rh": "शक्ति पृथक्करण"
      },
      {
        "l": "Karl Marx",
        "lh": "कार्ल मार्क्स",
        "r": "Das Kapital",
        "rh": "दास कैपिटल"
      },
      {
        "l": "Adam Smith",
        "lh": "एडम स्मिथ",
        "r": "Wealth of Nations",
        "rh": "वेल्थ ऑफ नेशंस"
      },
      {
        "l": "Niccolò Machiavelli",
        "lh": "मैकियावेली",
        "r": "The Prince",
        "rh": "द प्रिंस"
      }
    ]
  },
  {
    "id": "mp22",
    "title": "International Orgs & Headquarters",
    "titleHi": "अंतर्राष्ट्रीय संगठन व मुख्यालय",
    "pairs": [
      {
        "l": "UNESCO",
        "lh": "यूनेस्को",
        "r": "Paris, France",
        "rh": "पेरिस"
      },
      {
        "l": "WHO / ILO / WTO",
        "lh": "WHO / ILO / WTO",
        "r": "Geneva, Switzerland",
        "rh": "जिनेवा"
      },
      {
        "l": "IMF / World Bank",
        "lh": "IMF / विश्व बैंक",
        "r": "Washington D.C.",
        "rh": "वाशिंगटन डी.सी."
      },
      {
        "l": "ICJ",
        "lh": "अंतर्राष्ट्रीय न्यायालय",
        "r": "The Hague, Netherlands",
        "rh": "द हेग"
      },
      {
        "l": "UNEP",
        "lh": "UNEP",
        "r": "Nairobi, Kenya",
        "rh": "नैरोबी"
      }
    ]
  },
  {
    "id": "mp23",
    "title": "Maratha Confederacy Houses",
    "titleHi": "मराठा संघ के घराने व राजधानी",
    "pairs": [
      {
        "l": "Peshwa",
        "lh": "पेशवा",
        "r": "Poona (Pune)",
        "rh": "पुणे"
      },
      {
        "l": "Gaekwad",
        "lh": "गायकवाड़",
        "r": "Baroda (Vadodara)",
        "rh": "बड़ौदा"
      },
      {
        "l": "Holkar",
        "lh": "होलकर",
        "r": "Indore",
        "rh": "इंदौर"
      },
      {
        "l": "Scindia",
        "lh": "सिंधिया",
        "r": "Gwalior",
        "rh": "ग्वालियर"
      },
      {
        "l": "Bhosle",
        "lh": "भोसले",
        "r": "Nagpur",
        "rh": "नागपुर"
      }
    ]
  },
  {
    "id": "mp24",
    "title": "1857 Revolt: Centers & Suppressors",
    "titleHi": "1857 क्रांति: केंद्र व दमनकर्ता",
    "pairs": [
      {
        "l": "Delhi",
        "lh": "दिल्ली",
        "r": "Nicholson & Hudson",
        "rh": "निकलसन व हडसन"
      },
      {
        "l": "Kanpur",
        "lh": "कानपुर",
        "r": "Colin Campbell",
        "rh": "कॉलिन कैंपबेल"
      },
      {
        "l": "Jhansi",
        "lh": "झाँसी",
        "r": "Hugh Rose",
        "rh": "ह्यूरोज़"
      },
      {
        "l": "Allahabad / Banaras",
        "lh": "इलाहाबाद / बनारस",
        "r": "Col. Neill",
        "rh": "कर्नल नील"
      },
      {
        "l": "Arrah / Bihar",
        "lh": "आरा / बिहार",
        "r": "William Taylor",
        "rh": "विलियम टेलर"
      }
    ]
  },
  {
    "id": "mp25",
    "title": "Medieval Travelers & Rulers",
    "titleHi": "विदेशी यात्री व शासक काल",
    "pairs": [
      {
        "l": "Al-Beruni",
        "lh": "अल-बरूनी",
        "r": "Mahmud of Ghazni",
        "rh": "महमूद ग़ज़नवी"
      },
      {
        "l": "Ibn Battuta",
        "lh": "इब्न बतूता",
        "r": "Muhammad bin Tughlaq",
        "rh": "मुहम्मद बिन तुगलक"
      },
      {
        "l": "Abdur Razzaq",
        "lh": "अब्दुर रज्ज़ाक",
        "r": "Deva Raya II",
        "rh": "देवराय द्वितीय"
      },
      {
        "l": "Thomas Roe",
        "lh": "थॉमस रो",
        "r": "Jahangir",
        "rh": "जहाँगीर"
      },
      {
        "l": "François Bernier",
        "lh": "बर्नियर",
        "r": "Shah Jahan / Aurangzeb",
        "rh": "शाहजहाँ / औरंगजेब"
      }
    ]
  },
  {
    "id": "mp26",
    "title": "Indian Mountain Passes & States",
    "titleHi": "भारत के प्रमुख दर्रे व राज्य",
    "pairs": [
      {
        "l": "Nathu La",
        "lh": "नाथू ला",
        "r": "Sikkim",
        "rh": "सिक्किम"
      },
      {
        "l": "Zoji La",
        "lh": "जोजिला",
        "r": "Ladakh (UT)",
        "rh": "लद्दाख"
      },
      {
        "l": "Shipki La",
        "lh": "शिपकी ला",
        "r": "Himachal Pradesh",
        "rh": "हिमाचल प्रदेश"
      },
      {
        "l": "Lipulekh",
        "lh": "लिपुलेख",
        "r": "Uttarakhand",
        "rh": "उत्तराखंड"
      },
      {
        "l": "Bomdi La",
        "lh": "बोमडिला",
        "r": "Arunachal Pradesh",
        "rh": "अरुणाचल प्रदेश"
      }
    ]
  },
  {
    "id": "mp27",
    "title": "Classical Dances & States",
    "titleHi": "शास्त्रीय नृत्य व राज्य",
    "pairs": [
      {
        "l": "Bharatanatyam",
        "lh": "भरतनाट्यम",
        "r": "Tamil Nadu",
        "rh": "तमिलनाडु"
      },
      {
        "l": "Kuchipudi",
        "lh": "कुचिपुड़ी",
        "r": "Andhra Pradesh",
        "rh": "आंध्र प्रदेश"
      },
      {
        "l": "Kathakali",
        "lh": "कथकली",
        "r": "Kerala",
        "rh": "केरल"
      },
      {
        "l": "Sattriya",
        "lh": "सत्त्रिया",
        "r": "Assam",
        "rh": "असम"
      },
      {
        "l": "Kathak",
        "lh": "कथक",
        "r": "Uttar Pradesh",
        "rh": "उत्तर प्रदेश"
      }
    ]
  },
  {
    "id": "mp28",
    "title": "Agricultural Revolutions & Products",
    "titleHi": "कृषि क्रांतियाँ व उत्पाद",
    "pairs": [
      {
        "l": "White Revolution",
        "lh": "श्वेत क्रांति",
        "r": "Milk (Operation Flood)",
        "rh": "दूध उत्पादन"
      },
      {
        "l": "Blue Revolution",
        "lh": "नीली क्रांति",
        "r": "Fisheries",
        "rh": "मत्स्य पालन"
      },
      {
        "l": "Yellow Revolution",
        "lh": "पीली क्रांति",
        "r": "Oilseeds",
        "rh": "तिलहन"
      },
      {
        "l": "Silver Revolution",
        "lh": "रजत क्रांति",
        "r": "Eggs / Poultry",
        "rh": "अंडा उत्पादन"
      },
      {
        "l": "Grey Revolution",
        "lh": "धूसर क्रांति",
        "r": "Fertilizers",
        "rh": "उर्वरक"
      }
    ]
  },
  {
    "id": "mp29",
    "title": "Diseases & Causative Pathogens",
    "titleHi": "रोग व रोगजनक",
    "pairs": [
      {
        "l": "Malaria / Kala-azar",
        "lh": "मलेरिया / कालाज़ार",
        "r": "Protozoa",
        "rh": "प्रोटोज़ोआ"
      },
      {
        "l": "Tuberculosis / Cholera",
        "lh": "टीबी / हैजा",
        "r": "Bacteria",
        "rh": "जीवाणु"
      },
      {
        "l": "Polio / Dengue / Rabies",
        "lh": "पोलियो / डेंगू / रेबीज़",
        "r": "Virus",
        "rh": "विषाणु"
      },
      {
        "l": "Ringworm / Athlete’s Foot",
        "lh": "दाद / एथलीट फुट",
        "r": "Fungus",
        "rh": "कवक"
      },
      {
        "l": "Goitre",
        "lh": "घेंघा (गॉयटर)",
        "r": "Iodine deficiency",
        "rh": "आयोडीन की कमी"
      }
    ]
  },
  {
    "id": "mp30",
    "title": "Natural Acids & Sources",
    "titleHi": "प्राकृतिक अम्ल व स्रोत",
    "pairs": [
      {
        "l": "Citric Acid",
        "lh": "सिट्रिक अम्ल",
        "r": "Lemon / Orange",
        "rh": "नींबू / संतरा"
      },
      {
        "l": "Acetic Acid",
        "lh": "एसिटिक अम्ल",
        "r": "Vinegar",
        "rh": "सिरका"
      },
      {
        "l": "Lactic Acid",
        "lh": "लैक्टिक अम्ल",
        "r": "Curd / Sour milk",
        "rh": "दही"
      },
      {
        "l": "Formic Acid",
        "lh": "फॉर्मिक अम्ल",
        "r": "Ant sting",
        "rh": "चींटी का डंक"
      },
      {
        "l": "Oxalic Acid",
        "lh": "ऑक्सैलिक अम्ल",
        "r": "Tomato / Spinach",
        "rh": "टमाटर / पालक"
      }
    ]
  },
  {
    "id": "mp31",
    "title": "SI Units & Physical Quantities",
    "titleHi": "SI मात्रक व भौतिक राशियाँ",
    "pairs": [
      {
        "l": "Pascal (Pa)",
        "lh": "पास्कल",
        "r": "Pressure",
        "rh": "दाब"
      },
      {
        "l": "Joule (J)",
        "lh": "जूल",
        "r": "Energy / Work",
        "rh": "ऊर्जा / कार्य"
      },
      {
        "l": "Hertz (Hz)",
        "lh": "हर्ट्ज़",
        "r": "Frequency",
        "rh": "आवृत्ति"
      },
      {
        "l": "Watt (W)",
        "lh": "वाट",
        "r": "Power",
        "rh": "शक्ति"
      },
      {
        "l": "Newton (N)",
        "lh": "न्यूटन",
        "r": "Force",
        "rh": "बल"
      }
    ]
  },
  {
    "id": "mp32",
    "title": "Major Indian Waterfalls & Rivers",
    "titleHi": "भारत के प्रमुख जलप्रपात व नदियाँ",
    "pairs": [
      {
        "l": "Dhuandhar (Bhedaghat)",
        "lh": "धुआँधार (भेड़ाघाट)",
        "r": "Narmada (MP)",
        "rh": "नर्मदा (म.प्र.)"
      },
      {
        "l": "Jog / Gersoppa",
        "lh": "जोग / गरसोप्पा",
        "r": "Sharavathi (Karnataka)",
        "rh": "शरावती (कर्नाटक)"
      },
      {
        "l": "Shivanasamudra",
        "lh": "शिवसमुद्रम",
        "r": "Kaveri",
        "rh": "कावेरी"
      },
      {
        "l": "Hundru Falls",
        "lh": "हुंडरू जलप्रपात",
        "r": "Subarnarekha",
        "rh": "स्वर्णरेखा"
      },
      {
        "l": "Chitrakote (Bastar)",
        "lh": "चित्रकूट जलप्रपात",
        "r": "Indravati",
        "rh": "इंद्रावती"
      }
    ]
  },
  {
    "id": "mp33",
    "title": "Famous Battles & Years",
    "titleHi": "प्रमुख ऐतिहासिक युद्ध व वर्ष",
    "pairs": [
      {
        "l": "Battle of Hydaspes",
        "lh": "हाइडेस्पीज़ (झेलम)",
        "r": "326 BCE",
        "rh": "326 ई.पू."
      },
      {
        "l": "Battle of Talikota",
        "lh": "तालीकोटा का युद्ध",
        "r": "1565 CE",
        "rh": "1565 ई."
      },
      {
        "l": "Battle of Plassey",
        "lh": "प्लासी का युद्ध",
        "r": "1757 CE",
        "rh": "1757 ई."
      },
      {
        "l": "Third Battle of Panipat",
        "lh": "पानीपत का तृतीय युद्ध",
        "r": "1761 CE",
        "rh": "1761 ई."
      },
      {
        "l": "Battle of Buxar",
        "lh": "बक्सर का युद्ध",
        "r": "1764 CE",
        "rh": "1764 ई."
      }
    ]
  },
  {
    "id": "mp34",
    "title": "Five-Year Plans & Models",
    "titleHi": "पंचवर्षीय योजनाएँ व मॉडल",
    "pairs": [
      {
        "l": "1st FYP (1951–56)",
        "lh": "प्रथम योजना",
        "r": "Harrod-Domar (Agri)",
        "rh": "हेरोड-डोमर"
      },
      {
        "l": "2nd FYP (1956–61)",
        "lh": "द्वितीय योजना",
        "r": "Mahalanobis (Industry)",
        "rh": "महालनोबिस"
      },
      {
        "l": "3rd FYP (1961–66)",
        "lh": "तृतीय योजना",
        "r": "Gadgil Yojana",
        "rh": "गाडगिल योजना"
      },
      {
        "l": "5th FYP (1974–78)",
        "lh": "पाँचवीं योजना",
        "r": "Garibi Hatao (D.P. Dhar)",
        "rh": "गरीबी हटाओ"
      },
      {
        "l": "8th FYP (1992–97)",
        "lh": "आठवीं योजना",
        "r": "Rao-Manmohan Reforms",
        "rh": "राव-मनमोहन सुधार"
      }
    ]
  },
  {
    "id": "mp35",
    "title": "Mahajanapadas & Capitals",
    "titleHi": "महाजनपद व राजधानियाँ",
    "pairs": [
      {
        "l": "Magadha",
        "lh": "मगध",
        "r": "Rajagriha / Pataliputra",
        "rh": "राजगृह / पाटलिपुत्र"
      },
      {
        "l": "Avanti",
        "lh": "अवन्ति",
        "r": "Ujjayini / Mahishmati",
        "rh": "उज्जैयिनी / माहिष्मती"
      },
      {
        "l": "Vatsa",
        "lh": "वत्स",
        "r": "Kaushambi",
        "rh": "कौशाम्बी"
      },
      {
        "l": "Gandhara",
        "lh": "गांधार",
        "r": "Taxila",
        "rh": "तक्षशिला"
      },
      {
        "l": "Kosala",
        "lh": "कोशल",
        "r": "Shravasti",
        "rh": "श्रावस्ती"
      }
    ]
  },
  {
    "id": "mp36",
    "title": "4 Buddhist Councils & Places",
    "titleHi": "4 बौद्ध संगीतियाँ व स्थान",
    "pairs": [
      {
        "l": "1st Council (483 BCE)",
        "lh": "प्रथम संगीति",
        "r": "Rajgriha (Ajatashatru)",
        "rh": "राजगृह (अजातशत्रु)"
      },
      {
        "l": "2nd Council (383 BCE)",
        "lh": "द्वितीय संगीति",
        "r": "Vaishali (Kalasoka)",
        "rh": "वैशाली (कालाशोक)"
      },
      {
        "l": "3rd Council (250 BCE)",
        "lh": "तृतीय संगीति",
        "r": "Pataliputra (Ashoka)",
        "rh": "पाटलिपुत्र (अशोक)"
      },
      {
        "l": "4th Council (1st c. CE)",
        "lh": "चतुर्थ संगीति",
        "r": "Kundalvana (Kanishka)",
        "rh": "कुंडलवन (कनिष्क)"
      },
      {
        "l": "Split: Hinayana/Mahayana",
        "lh": "हीनयान/महायान विभाजन",
        "r": "4th Buddhist Council",
        "rh": "चतुर्थ संगीति"
      }
    ]
  },
  {
    "id": "mp37",
    "title": "Gupta Period Scholars & Works",
    "titleHi": "गुप्तकालीन विद्वान व कृतियाँ",
    "pairs": [
      {
        "l": "Kalidasa",
        "lh": "कालिदास",
        "r": "Abhijnanashakuntalam",
        "rh": "अभिज्ञानशाकुंतलम"
      },
      {
        "l": "Aryabhata",
        "lh": "आर्यभट्ट",
        "r": "Aryabhatiya",
        "rh": "आर्यभटीयम"
      },
      {
        "l": "Varahamihira",
        "lh": "वराहमिहिर",
        "r": "Brihat Samhita",
        "rh": "बृहत् संहिता"
      },
      {
        "l": "Vishnusarma",
        "lh": "विष्णु शर्मा",
        "r": "Panchatantra",
        "rh": "पंचतंत्र"
      },
      {
        "l": "Amarasimha",
        "lh": "अमरसिंह",
        "r": "Amarakosha",
        "rh": "अमरकोश"
      }
    ]
  },
  {
    "id": "mp38",
    "title": "Important INC Sessions & Events",
    "titleHi": "प्रमुख कांग्रेस अधिवेशन व घटनाएँ",
    "pairs": [
      {
        "l": "Surat (1907)",
        "lh": "सूरत (1907)",
        "r": "Moderates/Extremists Split",
        "rh": "गरम-नरम दल विभाजन"
      },
      {
        "l": "Lucknow (1916)",
        "lh": "लखनऊ (1916)",
        "r": "INC–Muslim League Pact",
        "rh": "लखनऊ समझौता"
      },
      {
        "l": "Belgaum (1924)",
        "lh": "बेलगाम (1924)",
        "r": "Gandhi’s only Presidency",
        "rh": "गांधीजी की एकमात्र अध्यक्षता"
      },
      {
        "l": "Lahore (1929)",
        "lh": "लाहौर (1929)",
        "r": "Purna Swaraj Resolution",
        "rh": "पूर्ण स्वराज प्रस्ताव"
      },
      {
        "l": "Karachi (1931)",
        "lh": "कराची (1931)",
        "r": "Fundamental Rights Res.",
        "rh": "मौलिक अधिकार प्रस्ताव"
      }
    ]
  },
  {
    "id": "mp39",
    "title": "Modern Revolutionary Organisations",
    "titleHi": "प्रमुख क्रांतिकारी संगठन व संस्थापक",
    "pairs": [
      {
        "l": "Abhinav Bharat (1904)",
        "lh": "अभिनव भारत",
        "r": "V.D. Savarkar",
        "rh": "वी.डी. सावरकर"
      },
      {
        "l": "Ghadar Party (1913)",
        "lh": "गदर पार्टी",
        "r": "Lala Hardayal / Sohan Singh",
        "rh": "लाला हरदयाल"
      },
      {
        "l": "HSRA (1928)",
        "lh": "HSRA (1928)",
        "r": "Chandrashekhar Azad / Bhagat Singh",
        "rh": "आज़ाद / भगत सिंह"
      },
      {
        "l": "Anushilan Samiti",
        "lh": "अनुशीलन समिति",
        "r": "Pramathanath Mitra",
        "rh": "प्रमथनाथ मित्र"
      },
      {
        "l": "Forward Bloc (1939)",
        "lh": "फॉरवर्ड ब्लॉक",
        "r": "Subhas Chandra Bose",
        "rh": "सुभाष चंद्र बोस"
      }
    ]
  },
  {
    "id": "mp40",
    "title": "Modern Indian History Books & Authors",
    "titleHi": "आधुनिक भारत: पुस्तकें व लेखक",
    "pairs": [
      {
        "l": "Hind Swaraj",
        "lh": "हिंद स्वराज",
        "r": "Mahatma Gandhi",
        "rh": "महात्मा गांधी"
      },
      {
        "l": "Discovery of India",
        "lh": "डिस्कवरी ऑफ इंडिया",
        "r": "Jawaharlal Nehru",
        "rh": "जवाहरलाल नेहरू"
      },
      {
        "l": "Gulamgiri",
        "lh": "गुलामगिरी",
        "r": "Jyotirao Phule",
        "rh": "ज्योतिराव फुले"
      },
      {
        "l": "Annihilation of Caste",
        "lh": "एनीहिलेशन ऑफ कास्ट",
        "r": "Dr. B.R. Ambedkar",
        "rh": "डॉ. भीमराव अंबेडकर"
      },
      {
        "l": "India Wins Freedom",
        "lh": "इंडिया विंस फ्रीडम",
        "r": "Abul Kalam Azad",
        "rh": "अबुल कलाम आज़ाद"
      }
    ]
  },
  {
    "id": "mp41",
    "title": "Mughal Administration Officials",
    "titleHi": "मुगल प्रशासन के प्रमुख अधिकारी",
    "pairs": [
      {
        "l": "Mir Bakshi",
        "lh": "मीर बख्शी",
        "r": "Military Paymaster / Mansab",
        "rh": "सैन्य विभाग प्रमुख"
      },
      {
        "l": "Diwan-i-Kul",
        "lh": "दीवान-ए-कुल",
        "r": "Revenue & Finance",
        "rh": "राजस्व व वित्त"
      },
      {
        "l": "Mir Saman",
        "lh": "मीर समां",
        "r": "Imperial Household/Karkhanas",
        "rh": "शाही कारखाने"
      },
      {
        "l": "Sadr-us-Sudur",
        "lh": "सद्र-उस-सुदूर",
        "r": "Ecclesiastical & Charity",
        "rh": "धार्मिक व दान विभाग"
      },
      {
        "l": "Qazi-ul-Quzat",
        "lh": "काज़ी-उल-कुज़ात",
        "r": "Chief Justice",
        "rh": "मुख्य न्यायाधीश"
      }
    ]
  },
  {
    "id": "mp42",
    "title": "Delhi Sultanate Rulers & Reforms",
    "titleHi": "दिल्ली सल्तनत: शासक व सुधार",
    "pairs": [
      {
        "l": "Iltutmish",
        "lh": "इल्तुतमिश",
        "r": "Iqta System & Silver Tanka",
        "rh": "इक्ता प्रणाली व टंका"
      },
      {
        "l": "Balban",
        "lh": "बलबन",
        "r": "Sijda & Paibos / Blood & Iron",
        "rh": "सिजदा व पैबोस"
      },
      {
        "l": "Alauddin Khalji",
        "lh": "अलाउद्दीन खिलजी",
        "r": "Dagh, Chehra & Market Control",
        "rh": "दाग, चेहरा व बाज़ार नियंत्रण"
      },
      {
        "l": "Firoz Shah Tughlaq",
        "lh": "फ़िरोज़ शाह तुगलक",
        "r": "Canals & Diwan-i-Khairat",
        "rh": "नहरें व दीवान-ए-खैरात"
      },
      {
        "l": "Sikandar Lodi",
        "lh": "सिकंदर लोदी",
        "r": "Founded Agra (1504) & Gaz-i-Sikandari",
        "rh": "आगरा स्थापना (1504)"
      }
    ]
  },
  {
    "id": "mp43",
    "title": "World History: Revolutions & Dates",
    "titleHi": "विश्व इतिहास: प्रमुख क्रांतियाँ व वर्ष",
    "pairs": [
      {
        "l": "Glorious Revolution (UK)",
        "lh": "गौरवपूर्ण क्रांति (इंग्लैंड)",
        "r": "1688",
        "rh": "1688"
      },
      {
        "l": "American Revolution",
        "lh": "अमेरिकी क्रांति",
        "r": "1776",
        "rh": "1776"
      },
      {
        "l": "French Revolution",
        "lh": "फ्रांसीसी क्रांति",
        "r": "1789",
        "rh": "1789"
      },
      {
        "l": "Russian Bolshevik Rev.",
        "lh": "रूसी बोल्शेविक क्रांति",
        "r": "1917",
        "rh": "1917"
      },
      {
        "l": "Chinese Communist Rev.",
        "lh": "चीनी क्रांति",
        "r": "1949",
        "rh": "1949"
      }
    ]
  },
  {
    "id": "mp44",
    "title": "World History: Treaties & Wars",
    "titleHi": "विश्व इतिहास: संधियाँ व युद्ध",
    "pairs": [
      {
        "l": "Treaty of Westphalia",
        "lh": "वेस्टफेलिया की संधि",
        "r": "1648 (30 Years’ War)",
        "rh": "1648"
      },
      {
        "l": "Congress of Vienna",
        "lh": "वियना कांग्रेस",
        "r": "1815 (Post-Napoleon)",
        "rh": "1815"
      },
      {
        "l": "Treaty of Versailles",
        "lh": "वर्साय की संधि",
        "r": "1919 (End of WWI)",
        "rh": "1919"
      },
      {
        "l": "Yalta Conference",
        "lh": "याल्टा सम्मेलन",
        "r": "1945 (WWII Big Three)",
        "rh": "1945"
      },
      {
        "l": "Potsdam Conference",
        "lh": "पोट्सडैम सम्मेलन",
        "r": "1945 (Germany partition)",
        "rh": "1945"
      }
    ]
  },
  {
    "id": "mp45",
    "title": "Constitutional Sources of India",
    "titleHi": "भारतीय संविधान के स्रोत",
    "pairs": [
      {
        "l": "Fundamental Rights",
        "lh": "मौलिक अधिकार",
        "r": "USA",
        "rh": "अमेरिका"
      },
      {
        "l": "Directive Principles (DPSP)",
        "lh": "नीति निदेशक तत्व",
        "r": "Ireland",
        "rh": "आयरलैंड"
      },
      {
        "l": "Fundamental Duties",
        "lh": "मौलिक कर्तव्य",
        "r": "USSR (Soviet Union)",
        "rh": "सोवियत संघ"
      },
      {
        "l": "Concurrent List",
        "lh": "समवर्ती सूची",
        "r": "Australia",
        "rh": "ऑस्ट्रेलिया"
      },
      {
        "l": "Parliamentary System",
        "lh": "संसदीय प्रणाली",
        "r": "United Kingdom",
        "rh": "ब्रिटेन"
      }
    ]
  },
  {
    "id": "mp46",
    "title": "Indian Constitution Parts & Topics",
    "titleHi": "संविधान के भाग व विषय",
    "pairs": [
      {
        "l": "Part III",
        "lh": "भाग III",
        "r": "Fundamental Rights (12–35)",
        "rh": "मौलिक अधिकार"
      },
      {
        "l": "Part IV",
        "lh": "भाग IV",
        "r": "DPSP (36–51)",
        "rh": "नीति निदेशक तत्व"
      },
      {
        "l": "Part IVA",
        "lh": "भाग IVA",
        "r": "Fundamental Duties (51A)",
        "rh": "मौलिक कर्तव्य"
      },
      {
        "l": "Part IX",
        "lh": "भाग IX",
        "r": "Panchayats (243–243O)",
        "rh": "पंचायतें"
      },
      {
        "l": "Part XVIII",
        "lh": "भाग XVIII",
        "r": "Emergency Provisions (352–360)",
        "rh": "आपातकालीन प्रावधान"
      }
    ]
  },
  {
    "id": "mp47",
    "title": "Indian Rivers & Origin Points",
    "titleHi": "भारत की प्रमुख नदियाँ व उद्गम स्थल",
    "pairs": [
      {
        "l": "Narmada & Son",
        "lh": "नर्मदा व सोन",
        "r": "Amarkantak Plateau (MP)",
        "rh": "अमरकंटक (म.प्र.)"
      },
      {
        "l": "Chambal",
        "lh": "चंबल",
        "r": "Janapav Hills, Mhow (MP)",
        "rh": "जानापाव पहाड़ी (म.प्र.)"
      },
      {
        "l": "Godavari",
        "lh": "गोदावरी",
        "r": "Trimbakeshwar (Nashik)",
        "rh": "त्र्यंबकेश्वर"
      },
      {
        "l": "Krishna",
        "lh": "कृष्णा",
        "r": "Mahabaleshwar",
        "rh": "महाबलेश्वर"
      },
      {
        "l": "Kaveri",
        "lh": "कावेरी",
        "r": "Talakaveri (Brahmagiri)",
        "rh": "तालकावेरी (ब्रह्मगिरि)"
      }
    ]
  },
  {
    "id": "mp48",
    "title": "MP Tribes & Key Regions",
    "titleHi": "मध्य प्रदेश की प्रमुख जनजातियाँ व क्षेत्र",
    "pairs": [
      {
        "l": "Bhil",
        "lh": "भील",
        "r": "Jhabua / Alirajpur / Dhar",
        "rh": "झाबुआ / अलीराजपुर"
      },
      {
        "l": "Gond",
        "lh": "गोंड",
        "r": "Mandla / Dindori / Betul",
        "rh": "मंडला / डिंडोरी"
      },
      {
        "l": "Sahariya (PVTG)",
        "lh": "सहरिया (PVTG)",
        "r": "Gwalior–Chambal / Sheopur",
        "rh": "ग्वालियर-चंबल / श्योपुर"
      },
      {
        "l": "Baiga (PVTG)",
        "lh": "बैगा (PVTG)",
        "r": "Mandla / Balaghat / Dindori",
        "rh": "मंडला / बालाघाट"
      },
      {
        "l": "Bharia (PVTG)",
        "lh": "भारिया (PVTG)",
        "r": "Patalkot (Chhindwara)",
        "rh": "पातालकोट (छिंदवाड़ा)"
      }
    ]
  },
  {
    "id": "mp49",
    "title": "Grasslands of the World & Regions",
    "titleHi": "विश्व के प्रमुख घास के मैदान",
    "pairs": [
      {
        "l": "Prairies",
        "lh": "प्रेयरी",
        "r": "North America",
        "rh": "उत्तरी अमेरिका"
      },
      {
        "l": "Pampas",
        "lh": "पम्पास",
        "r": "Argentina (South America)",
        "rh": "अर्जेंटीना"
      },
      {
        "l": "Veld",
        "lh": "वेल्ड",
        "r": "South Africa",
        "rh": "दक्षिण अफ्रीका"
      },
      {
        "l": "Downs",
        "lh": "डाउंस",
        "r": "Australia",
        "rh": "ऑस्ट्रेलिया"
      },
      {
        "l": "Steppes",
        "lh": "स्टेपीज़",
        "r": "Eurasia",
        "rh": "यूरेशिया"
      }
    ]
  },
  {
    "id": "mp50",
    "title": "Important Global Straits & Locations",
    "titleHi": "विश्व के प्रमुख जलडमरूमध्य",
    "pairs": [
      {
        "l": "Strait of Malacca",
        "lh": "मलक्का जलसंधि",
        "r": "Andaman Sea – South China Sea",
        "rh": "अंडमान – दक्षिण चीन सागर"
      },
      {
        "l": "Strait of Hormuz",
        "lh": "होर्मुज़ जलसंधि",
        "r": "Persian Gulf – Gulf of Oman",
        "rh": "फारस की खाड़ी – ओमान की खाड़ी"
      },
      {
        "l": "Bab-el-Mandeb",
        "lh": "बाब-अल-मंदेब",
        "r": "Red Sea – Gulf of Aden",
        "rh": "लाल सागर – अदन की खाड़ी"
      },
      {
        "l": "Strait of Gibraltar",
        "lh": "जिब्राल्टर जलसंधि",
        "r": "Mediterranean – Atlantic",
        "rh": "भूमध्य सागर – अटलांटिक"
      },
      {
        "l": "Bering Strait",
        "lh": "बेरिंग जलसंधि",
        "r": "Arctic – Pacific (Russia/USA)",
        "rh": "आर्कटिक – प्रशांत महासागर"
      }
    ]
  },
  {
    "id": "mp51",
    "title": "Chola Administration Terms",
    "titleHi": "चोल प्रशासन के प्रमुख शब्द",
    "pairs": [
      {
        "l": "Ur",
        "lh": "उर",
        "r": "Ordinary village assembly",
        "rh": "साधारण ग्राम सभा"
      },
      {
        "l": "Sabha",
        "lh": "सभा",
        "r": "Brahmadeya village assembly",
        "rh": "ब्राह्मण ग्राम सभा"
      },
      {
        "l": "Nagaram",
        "lh": "नगरम",
        "r": "Traders’ assembly",
        "rh": "व्यापारियों की सभा"
      },
      {
        "l": "Mandalam",
        "lh": "मंडलम",
        "r": "Province",
        "rh": "प्रांत"
      },
      {
        "l": "Valanadu / Nadu",
        "lh": "वलनाडु / नाडु",
        "r": "District / Group of villages",
        "rh": "ज़िला / ग्राम समूह"
      }
    ]
  },
  {
    "id": "mp52",
    "title": "Sangam Literature & Authors",
    "titleHi": "संगम साहित्य व लेखक",
    "pairs": [
      {
        "l": "Tolkappiyam",
        "lh": "तोलकाप्पियम",
        "r": "Tolkappiyar (Grammar)",
        "rh": "तोलकाप्पियार"
      },
      {
        "l": "Silappadikaram",
        "lh": "शिलप्पदिकारम",
        "r": "Ilango Adigal",
        "rh": "इलंगो आदिगल"
      },
      {
        "l": "Manimekalai",
        "lh": "मणिमेकलै",
        "r": "Sittalai Sattanar",
        "rh": "शीतले सत्तनार"
      },
      {
        "l": "Tirukkural",
        "lh": "तिरुक्कुरल",
        "r": "Tiruvalluvar",
        "rh": "तिरुवल्लुवर"
      },
      {
        "l": "Ettutokai / Pattuppattu",
        "lh": "एट्टुतोकै / पत्तुप्पाट्टु",
        "r": "Anthologies & Ten Idylls",
        "rh": "संकलन काव्य"
      }
    ]
  },
  {
    "id": "mp53",
    "title": "Medieval Coins & Currencies",
    "titleHi": "मध्यकालीन सिक्के व मुद्राएँ",
    "pairs": [
      {
        "l": "Silver Tanka",
        "lh": "चाँदी का टंका",
        "r": "Iltutmish",
        "rh": "इल्तुतमिश"
      },
      {
        "l": "Copper Jital",
        "lh": "ताँबे का जीतल",
        "r": "Iltutmish",
        "rh": "इल्तुतमिश"
      },
      {
        "l": "Token Bronze Coin",
        "lh": "सांकेतिक काँस्य मुद्रा",
        "r": "Muhammad bin Tughlaq",
        "rh": "मुहम्मद बिन तुगलक"
      },
      {
        "l": "Rupiya (Silver)",
        "lh": "रुपया (चाँदी)",
        "r": "Sher Shah Suri",
        "rh": "शेर शाह सूरी"
      },
      {
        "l": "Dam (Copper)",
        "lh": "दाम (ताँबा)",
        "r": "Sher Shah / Mughals",
        "rh": "शेर शाह / मुगल"
      }
    ]
  },
  {
    "id": "mp54",
    "title": "Important Anglo-Indian Wars",
    "titleHi": "प्रमुख आंग्ल-भारतीय युद्ध",
    "pairs": [
      {
        "l": "Battle of Wandiwash (1760)",
        "lh": "वांडीवाश का युद्ध",
        "r": "British defeated French",
        "rh": "अंग्रेजों ने फ्रांसीसियों को हराया"
      },
      {
        "l": "Battle of Buxar (1764)",
        "lh": "बक्सर का युद्ध",
        "r": "Diwani of Bengal (1765)",
        "rh": "बंगाल की दीवानी"
      },
      {
        "l": "Treaty of Salbai (1782)",
        "lh": "सालबाई की संधि",
        "r": "1st Anglo-Maratha War",
        "rh": "प्रथम आंग्ल-मराठा युद्ध"
      },
      {
        "l": "Treaty of Seringapatam",
        "lh": "श्रीरंगपट्टनम की संधि",
        "r": "3rd Anglo-Mysore War (1792)",
        "rh": "तृतीय आंग्ल-मैसूर युद्ध"
      },
      {
        "l": "Treaty of Amritsar (1809)",
        "lh": "अमृतसर की संधि",
        "r": "Ranjit Singh & British",
        "rh": "रणजीत सिंह व अंग्रेज़"
      }
    ]
  },
  {
    "id": "mp55",
    "title": "Labour & Peasant Movements",
    "titleHi": "मज़दूर व किसान आंदोलन",
    "pairs": [
      {
        "l": "Indigo Revolt (1859)",
        "lh": "नील विद्रोह",
        "r": "Dinabandhu Mitra (Nil Darpan)",
        "rh": "दीनबंधु मित्र (नील दर्पण)"
      },
      {
        "l": "AITUC (1920)",
        "lh": "AITUC (1920)",
        "r": "Lala Lajpat Rai (1st Pres.)",
        "rh": "लाला लाजपत राय"
      },
      {
        "l": "All India Kisan Sabha (1936)",
        "lh": "अखिल भारतीय किसान सभा",
        "r": "Swami Sahajanand Saraswati",
        "rh": "स्वामी सहजानंद सरस्वती"
      },
      {
        "l": "Tebhaga Movement (1946)",
        "lh": "तेभागा आंदोलन",
        "r": "Bengal sharecroppers",
        "rh": "बंगाल के बटाईदार"
      },
      {
        "l": "Eka Movement (1921)",
        "lh": "एका आंदोलन",
        "r": "Madari Pasi (Awadh)",
        "rh": "मदारी पासी"
      }
    ]
  },
  {
    "id": "mp56",
    "title": "Industrial Revolution Inventions",
    "titleHi": "औद्योगिक क्रांति के आविष्कार",
    "pairs": [
      {
        "l": "Spinning Jenny (1764)",
        "lh": "स्पिनिंग जेनी",
        "r": "James Hargreaves",
        "rh": "जेम्स हारग्रीव्स"
      },
      {
        "l": "Improved Steam Engine",
        "lh": "भाप इंजन (सुधारित)",
        "r": "James Watt",
        "rh": "जेम्स वाट"
      },
      {
        "l": "Power Loom (1785)",
        "lh": "पावर लूम",
        "r": "Edmund Cartwright",
        "rh": "एडमंड कार्टराइट"
      },
      {
        "l": "Cotton Gin (1793)",
        "lh": "कॉटन जिन",
        "r": "Eli Whitney",
        "rh": "एली व्हिटनी"
      },
      {
        "l": "Steam Locomotive",
        "lh": "भाप लोकोमोटिव",
        "r": "George Stephenson",
        "rh": "जॉर्ज स्टीफेंसन"
      }
    ]
  },
  {
    "id": "mp57",
    "title": "World History Leaders & Roles",
    "titleHi": "विश्व इतिहास: नेता व भूमिका",
    "pairs": [
      {
        "l": "Otto von Bismarck",
        "lh": "ओटो वॉन बिस्मार्क",
        "r": "German Unification",
        "rh": "जर्मनी का एकीकरण"
      },
      {
        "l": "Giuseppe Garibaldi",
        "lh": "गैरीबाल्डी",
        "r": "Red Shirts (Italy)",
        "rh": "लाल कुर्ती दल (इटली)"
      },
      {
        "l": "Vladimir Lenin",
        "lh": "व्लादिमीर लेनिन",
        "r": "Bolshevik Revolution (1917)",
        "rh": "बोल्शेविक क्रांति"
      },
      {
        "l": "Franklin D. Roosevelt",
        "lh": "रूज़वेल्ट (FDR)",
        "r": "New Deal (Great Depression)",
        "rh": "न्यू डील नीति"
      },
      {
        "l": "Sun Yat-sen",
        "lh": "सन यात-सेन",
        "r": "1911 Chinese Revolution",
        "rh": "1911 चीनी क्रांति"
      }
    ]
  },
  {
    "id": "mp58",
    "title": "Landmark Supreme Court Cases",
    "titleHi": "सर्वोच्च न्यायालय के प्रमुख मामले",
    "pairs": [
      {
        "l": "Kesavananda Bharati (1973)",
        "lh": "केशवानंद भारती",
        "r": "Basic Structure Doctrine",
        "rh": "मूल ढाँचा सिद्धांत"
      },
      {
        "l": "Maneka Gandhi (1978)",
        "lh": "मेनका गांधी",
        "r": "Due Process / Art. 21 expanded",
        "rh": "अनुच्छेद 21 विस्तार"
      },
      {
        "l": "Minerva Mills (1980)",
        "lh": "मिनर्वा मिल्स",
        "r": "FR–DPSP balance",
        "rh": "FR व DPSP संतुलन"
      },
      {
        "l": "S.R. Bommai (1994)",
        "lh": "एस.आर. बोम्मई",
        "r": "Secularism & Art. 356 limits",
        "rh": "अनु. 356 पर नियंत्रण"
      },
      {
        "l": "K.S. Puttaswamy (2017)",
        "lh": "पुट्टास्वामी मामला",
        "r": "Right to Privacy (Art. 21)",
        "rh": "निजता का अधिकार"
      }
    ]
  },
  {
    "id": "mp59",
    "title": "Constitutional vs Statutory Bodies",
    "titleHi": "संवैधानिक बनाम वैधानिक निकाय",
    "pairs": [
      {
        "l": "Election Commission (Art. 324)",
        "lh": "निर्वाचन आयोग",
        "r": "Constitutional Body",
        "rh": "संवैधानिक निकाय"
      },
      {
        "l": "Finance Commission (Art. 280)",
        "lh": "वित्त आयोग",
        "r": "Constitutional Body",
        "rh": "संवैधानिक निकाय"
      },
      {
        "l": "NHRC (1993 Act)",
        "lh": "राष्ट्रीय मानवाधिकार आयोग",
        "r": "Statutory Body",
        "rh": "वैधानिक निकाय"
      },
      {
        "l": "SEBI (1992 Act)",
        "lh": "SEBI",
        "r": "Statutory Body",
        "rh": "वैधानिक निकाय"
      },
      {
        "l": "NITI Aayog (2015)",
        "lh": "नीति आयोग",
        "r": "Executive Think-Tank",
        "rh": "कार्यकारी संस्था"
      }
    ]
  },
  {
    "id": "mp60",
    "title": "Economic Committees & Reforms",
    "titleHi": "आर्थिक समितियाँ व सुधार",
    "pairs": [
      {
        "l": "Narasimham Committee",
        "lh": "नरसिंहम समिति",
        "r": "Banking Sector Reforms",
        "rh": "बैंकिंग सुधार"
      },
      {
        "l": "Raja Chelliah Committee",
        "lh": "राजा चेलैया समिति",
        "r": "Tax Reforms",
        "rh": "कर सुधार"
      },
      {
        "l": "Sivaraman Committee",
        "lh": "शिवरामन समिति",
        "r": "NABARD (1982)",
        "rh": "नाबार्ड की स्थापना"
      },
      {
        "l": "Tendulkar Committee",
        "lh": "तेंदुलकर समिति",
        "r": "Poverty Estimation",
        "rh": "गरीबी आकलन"
      },
      {
        "l": "Urjit Patel Committee",
        "lh": "उर्जित पटेल समिति",
        "r": "Inflation Targeting (CPI)",
        "rh": "मुद्रास्फीति लक्ष्य"
      }
    ]
  },
  {
    "id": "mp61",
    "title": "Biosphere Reserves & States",
    "titleHi": "बायोस्फीयर रिज़र्व व राज्य",
    "pairs": [
      {
        "l": "Nilgiri (1986, 1st)",
        "lh": "नीलगिरि",
        "r": "TN / Kerala / Karnataka",
        "rh": "तमिलनाडु/केरल/कर्नाटक"
      },
      {
        "l": "Nanda Devi",
        "lh": "नंदा देवी",
        "r": "Uttarakhand",
        "rh": "उत्तराखंड"
      },
      {
        "l": "Nokrek",
        "lh": "नोकरेक",
        "r": "Meghalaya",
        "rh": "मेघालय"
      },
      {
        "l": "Similipal",
        "lh": "सिमलीपाल",
        "r": "Odisha",
        "rh": "ओडिशा"
      },
      {
        "l": "Panna (2011)",
        "lh": "पन्ना",
        "r": "Madhya Pradesh",
        "rh": "मध्य प्रदेश"
      }
    ]
  },
  {
    "id": "mp62",
    "title": "Famous Ramsar Wetlands & States",
    "titleHi": "प्रमुख रामसर आर्द्रभूमि व राज्य",
    "pairs": [
      {
        "l": "Chilika Lake (1981)",
        "lh": "चिल्का झील",
        "r": "Odisha",
        "rh": "ओडिशा"
      },
      {
        "l": "Keoladeo NP (1981)",
        "lh": "केवलादेव राष्ट्रीय उद्यान",
        "r": "Rajasthan",
        "rh": "राजस्थान"
      },
      {
        "l": "Loktak Lake",
        "lh": "लोकतक झील",
        "r": "Manipur",
        "rh": "मणिपुर"
      },
      {
        "l": "Wular Lake",
        "lh": "वुलर झील",
        "r": "Jammu & Kashmir",
        "rh": "जम्मू-कश्मीर"
      },
      {
        "l": "Bhoj Wetland (2002)",
        "lh": "भोज वेटलैंड",
        "r": "Madhya Pradesh",
        "rh": "मध्य प्रदेश"
      }
    ]
  },
  {
    "id": "mp63",
    "title": "MP Heritage & Tourist Sites",
    "titleHi": "म.प्र. के प्रमुख स्थल व ज़िले",
    "pairs": [
      {
        "l": "Khajuraho Temples",
        "lh": "खजुराहो मंदिर",
        "r": "Chhatarpur",
        "rh": "छतरपुर"
      },
      {
        "l": "Sanchi Stupa",
        "lh": "साँची स्तूप",
        "r": "Raisen",
        "rh": "रायसेन"
      },
      {
        "l": "Mahakaleshwar Temple",
        "lh": "महाकालेश्वर मंदिर",
        "r": "Ujjain",
        "rh": "उज्जैन"
      },
      {
        "l": "Mandu (City of Joy)",
        "lh": "मांडू",
        "r": "Dhar",
        "rh": "धार"
      },
      {
        "l": "Gwalior Fort",
        "lh": "ग्वालियर किला",
        "r": "Gwalior",
        "rh": "ग्वालियर"
      }
    ]
  },
  {
    "id": "mp64",
    "title": "Chemical Compounds & Common Names",
    "titleHi": "रासायनिक नाम व सामान्य नाम",
    "pairs": [
      {
        "l": "NaHCO3",
        "lh": "NaHCO3",
        "r": "Baking Soda",
        "rh": "बेकिंग सोडा"
      },
      {
        "l": "Na2CO3·10H2O",
        "lh": "Na2CO3·10H2O",
        "r": "Washing Soda",
        "rh": "धोने का सोडा"
      },
      {
        "l": "CaOCl2",
        "lh": "CaOCl2",
        "r": "Bleaching Powder",
        "rh": "विरंजक चूर्ण"
      },
      {
        "l": "CaSO4·½H2O",
        "lh": "CaSO4·½H2O",
        "r": "Plaster of Paris",
        "rh": "प्लास्टर ऑफ पेरिस"
      },
      {
        "l": "NaCl",
        "lh": "NaCl",
        "r": "Common Salt",
        "rh": "साधारण नमक"
      }
    ]
  },
  {
    "id": "mp65",
    "title": "Physics Laws & Scientists",
    "titleHi": "भौतिकी के नियम व वैज्ञानिक",
    "pairs": [
      {
        "l": "Laws of Motion / Gravity",
        "lh": "गति व गुरुत्वाकर्षण नियम",
        "r": "Isaac Newton",
        "rh": "आइज़क न्यूटन"
      },
      {
        "l": "Relativity (E = mc²)",
        "lh": "सापेक्षता सिद्धांत",
        "r": "Albert Einstein",
        "rh": "अल्बर्ट आइंस्टीन"
      },
      {
        "l": "Buoyancy Principle",
        "lh": "उत्प्लावन सिद्धांत",
        "r": "Archimedes",
        "rh": "आर्किमिडीज़"
      },
      {
        "l": "Ohm’s Law (V = IR)",
        "lh": "ओम का नियम",
        "r": "Georg Ohm",
        "rh": "जॉर्ज ओम"
      },
      {
        "l": "Electromagnetic Induction",
        "lh": "विद्युत-चुंबकीय प्रेरण",
        "r": "Michael Faraday",
        "rh": "माइकल फैराडे"
      }
    ]
  },
  {
    "id": "mp66",
    "title": "MPSI Mains: Social Justice Acts & Years",
    "titleHi": "MPSI मेन्स: सामाजिक न्याय कानून व वर्ष",
    "pairs": [
      {
        "l": "Protection of Civil Rights Act",
        "lh": "सिविल अधिकार संरक्षण अधिनियम",
        "r": "1955",
        "rh": "1955"
      },
      {
        "l": "SC/ST (PoA) Act",
        "lh": "SC/ST अत्याचार निवारण",
        "r": "1989",
        "rh": "1989"
      },
      {
        "l": "Domestic Violence Act",
        "lh": "घरेलू हिंसा अधिनियम",
        "r": "2005",
        "rh": "2005"
      },
      {
        "l": "POCSO Act",
        "lh": "पॉक्सो अधिनियम",
        "r": "2012",
        "rh": "2012"
      },
      {
        "l": "RPwD Act (21 disabilities)",
        "lh": "दिव्यांगजन अधिकार अधिनियम",
        "r": "2016",
        "rh": "2016"
      }
    ]
  },
  {
    "id": "mp67",
    "title": "MPSI Mains: Cyber Threats & Meaning",
    "titleHi": "MPSI मेन्स: साइबर खतरे व अर्थ",
    "pairs": [
      {
        "l": "Phishing",
        "lh": "फ़िशिंग",
        "r": "Fake links/emails to steal data",
        "rh": "जाली लिंक से डेटा चोरी"
      },
      {
        "l": "Ransomware",
        "lh": "रैनसमवेयर",
        "r": "Encrypts files for ransom",
        "rh": "फ़ाइल लॉक कर फिरौती"
      },
      {
        "l": "DDoS Attack",
        "lh": "DDoS हमला",
        "r": "Overloads server traffic",
        "rh": "सर्वर ट्रैफिक जाम"
      },
      {
        "l": "Zero-Day Exploit",
        "lh": "ज़ीरो-डे खतरा",
        "r": "Unpatched software flaw",
        "rh": "अज्ञात सॉफ़्टवेयर कमी"
      },
      {
        "l": "Spoofing",
        "lh": "स्पूफिंग",
        "r": "Impersonating trusted ID/IP",
        "rh": "विश्वसनीय पहचान की नकल"
      }
    ]
  },
  {
    "id": "mp68",
    "title": "MPSI Mains: Security & Intel Agencies",
    "titleHi": "MPSI मेन्स: सुरक्षा व जांच एजेंसियाँ",
    "pairs": [
      {
        "l": "CERT-In",
        "lh": "CERT-In",
        "r": "Cyber incident response",
        "rh": "साइबर सुरक्षा एजेंसी"
      },
      {
        "l": "NIA (2008 Act)",
        "lh": "NIA",
        "r": "Counter-terrorism investigation",
        "rh": "आतंकवाद जाँच"
      },
      {
        "l": "ED (Enforcement Dir.)",
        "lh": "प्रवर्तन निदेशालय (ED)",
        "r": "PMLA / FEMA enforcement",
        "rh": "मनी लॉन्ड्रिंग जाँच"
      },
      {
        "l": "FIU-IND",
        "lh": "FIU-IND",
        "r": "Suspicious transaction analysis",
        "rh": "संदिग्ध लेनदेन विश्लेषण"
      },
      {
        "l": "FATF (Paris)",
        "lh": "FATF (पेरिस)",
        "r": "Global AML/CFT watchdog",
        "rh": "वैश्विक मनी लॉन्ड्रिंग निगरानी"
      }
    ]
  },
  {
    "id": "mp69",
    "title": "MPSI Mains: Constitutional Commissions",
    "titleHi": "MPSI मेन्स: संवैधानिक आयोग व अनुच्छेद",
    "pairs": [
      {
        "l": "NCSC",
        "lh": "राष्ट्रीय अनु. जाति आयोग",
        "r": "Article 338",
        "rh": "अनुच्छेद 338"
      },
      {
        "l": "NCST",
        "lh": "राष्ट्रीय अनु. जनजाति आयोग",
        "r": "Article 338A",
        "rh": "अनुच्छेद 338A"
      },
      {
        "l": "NCBC",
        "lh": "राष्ट्रीय पिछड़ा वर्ग आयोग",
        "r": "Article 338B",
        "rh": "अनुच्छेद 338B"
      },
      {
        "l": "UPSC / SPSC",
        "lh": "संघ / राज्य लोक सेवा आयोग",
        "r": "Article 315",
        "rh": "अनुच्छेद 315"
      },
      {
        "l": "GST Council",
        "lh": "GST परिषद",
        "r": "Article 279A",
        "rh": "अनुच्छेद 279A"
      }
    ]
  },
  {
    "id": "mp70",
    "title": "MPSI Mains: Mensuration Formulas",
    "titleHi": "MPSI मेन्स: क्षेत्रमिति सूत्र",
    "pairs": [
      {
        "l": "Volume of Cylinder",
        "lh": "बेलन का आयतन",
        "r": "πr²h",
        "rh": "πr²h"
      },
      {
        "l": "Volume of Cone",
        "lh": "शंकु का आयतन",
        "r": "⅓πr²h",
        "rh": "⅓πr²h"
      },
      {
        "l": "Volume of Sphere",
        "lh": "गोले का आयतन",
        "r": "4/3 πr³",
        "rh": "4/3 πr³"
      },
      {
        "l": "Area of Trapezium",
        "lh": "समलंब का क्षेत्रफल",
        "r": "½(a + b)h",
        "rh": "½(a + b)h"
      },
      {
        "l": "Diagonal of Cube",
        "lh": "घन का विकर्ण",
        "r": "a√3",
        "rh": "a√3"
      }
    ]
  },
  {
    "id": "mp71",
    "title": "MPSI Mains: Arithmetic & Stats Rules",
    "titleHi": "MPSI मेन्स: अंकगणित व सांख्यिकी सूत्र",
    "pairs": [
      {
        "l": "Mode (Empirical)",
        "lh": "बहुलक (संबंध)",
        "r": "3·Median − 2·Mean",
        "rh": "3·माध्यिका − 2·माध्य"
      },
      {
        "l": "2-Yr CI − SI",
        "lh": "2 वर्ष CI − SI अंतर",
        "r": "P(R/100)²",
        "rh": "P(R/100)²"
      },
      {
        "l": "CP / MP Ratio",
        "lh": "क्रय / अंकित मूल्य",
        "r": "(100−D%) / (100+P%)",
        "rh": "(100−D%) / (100+P%)"
      },
      {
        "l": "Pie Chart 1%",
        "lh": "पाई चार्ट 1%",
        "r": "3.6°",
        "rh": "3.6°"
      },
      {
        "l": "Clock Hand Angle",
        "lh": "घड़ी की सुइयों का कोण",
        "r": "|30H − 5.5M|",
        "rh": "|30H − 5.5M|"
      }
    ]
  },
  {
    "id": "mp72",
    "title": "MPSI Mains: Emerging Tech & Uses",
    "titleHi": "MPSI मेन्स: उभरती तकनीक व उपयोग",
    "pairs": [
      {
        "l": "Blockchain",
        "lh": "ब्लॉकचेन",
        "r": "Decentralised immutable ledger",
        "rh": "विकेंद्रीकृत सुरक्षित खाता"
      },
      {
        "l": "CRISPR-Cas9",
        "lh": "CRISPR-Cas9",
        "r": "Gene editing tool",
        "rh": "जीन संपादन तकनीक"
      },
      {
        "l": "LiDAR",
        "lh": "LiDAR",
        "r": "Laser distance / 3D mapping",
        "rh": "लेज़र 3D मानचित्रण"
      },
      {
        "l": "IoT",
        "lh": "इंटरनेट ऑफ थिंग्स",
        "r": "Connected smart sensors/devices",
        "rh": "जुड़े हुए स्मार्ट उपकरण"
      },
      {
        "l": "GIS / Remote Sensing",
        "lh": "GIS / रिमोट सेंसिंग",
        "r": "Satellite spatial mapping",
        "rh": "उपग्रह मानचित्रण"
      }
    ]
  },
  {
    "id": "mp73",
    "title": "MPSI Mains: Key Indian Space Missions",
    "titleHi": "MPSI मेन्स: प्रमुख अंतरिक्ष मिशन",
    "pairs": [
      {
        "l": "Aryabhata (1975)",
        "lh": "आर्यभट्ट",
        "r": "1st Indian satellite",
        "rh": "प्रथम भारतीय उपग्रह"
      },
      {
        "l": "Aditya-L1 (2023)",
        "lh": "आदित्य-L1",
        "r": "Solar observation (Sun)",
        "rh": "सूर्य अध्ययन मिशन"
      },
      {
        "l": "Chandrayaan-3 (2023)",
        "lh": "चंद्रयान-3",
        "r": "Lunar South Pole landing",
        "rh": "चंद्रमा दक्षिणी ध्रुव"
      },
      {
        "l": "NavIC (IRNSS)",
        "lh": "नाविक (NavIC)",
        "r": "Regional navigation system",
        "rh": "क्षेत्रीय नेविगेशन"
      },
      {
        "l": "Gaganyaan",
        "lh": "गगनयान",
        "r": "Human spaceflight mission",
        "rh": "मानव अंतरिक्ष मिशन"
      }
    ]
  },
  {
    "id": "mp74",
    "title": "MPSI Mains: Environmental Acts & Years",
    "titleHi": "MPSI मेन्स: पर्यावरण अधिनियम व वर्ष",
    "pairs": [
      {
        "l": "Wildlife (Protection) Act",
        "lh": "वन्यजीव संरक्षण अधिनियम",
        "r": "1972",
        "rh": "1972"
      },
      {
        "l": "Water Pollution Act",
        "lh": "जल प्रदूषण निवारण अधिनियम",
        "r": "1974",
        "rh": "1974"
      },
      {
        "l": "Forest (Conservation) Act",
        "lh": "वन संरक्षण अधिनियम",
        "r": "1980",
        "rh": "1980"
      },
      {
        "l": "Air Pollution Act",
        "lh": "वायु प्रदूषण निवारण अधिनियम",
        "r": "1981",
        "rh": "1981"
      },
      {
        "l": "Environment (Protection) Act",
        "lh": "पर्यावरण संरक्षण अधिनियम",
        "r": "1986",
        "rh": "1986"
      }
    ]
  },
  {
    "id": "mp75",
    "title": "MPSI Mains: Indian Society & Urban Concepts",
    "titleHi": "MPSI मेन्स: भारतीय समाज अवधारणाएँ",
    "pairs": [
      {
        "l": "Sanskritisation",
        "lh": "संस्कृतिकरण",
        "r": "M.N. Srinivas",
        "rh": "एम.एन. श्रीनिवास"
      },
      {
        "l": "Dominant Caste",
        "lh": "प्रबल जाति",
        "r": "M.N. Srinivas",
        "rh": "एम.एन. श्रीनिवास"
      },
      {
        "l": "Demographic Dividend",
        "lh": "जनसांख्यिकीय लाभांश",
        "r": "Large working-age share",
        "rh": "कार्यशील आयु वर्ग लाभ"
      },
      {
        "l": "Sex Ratio (2011)",
        "lh": "लिंगानुपात (2011)",
        "r": "943 females / 1000 males",
        "rh": "943 / 1000"
      },
      {
        "l": "Urbanisation % (2011)",
        "lh": "नगरीकरण % (2011)",
        "r": "~31.16% in India",
        "rh": "~31.16% (भारत)"
      }
    ]
  }
];

  // ---------- Styles ----------
  function injectStyles(){
    if(document.getElementById('lmStyles')) return;
    var css = [
      '.lm-strip{margin:16px 0 18px;padding:14px;border-radius:18px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow-sm)}',
      '.lm-strip-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px}',
      '.lm-strip-hd h3{margin:0;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);font-weight:700}',
      '.lm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
      '@media(min-width:680px){.lm-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}',
      '.lm-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:5px;padding:12px;border-radius:14px;border:1px solid var(--line);background:var(--card-2);color:var(--text);text-align:left;cursor:pointer;transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease;font:inherit}',
      '.lm-tile:hover{transform:translateY(-2px);border-color:var(--accent);box-shadow:var(--shadow-sm)}',
      '.lm-tile-ico{font-size:20px;line-height:1}',
      '.lm-tile-t{font-weight:700;font-size:14px;line-height:1.25}',
      '.lm-tile-s{font-size:11.5px;color:var(--muted);line-height:1.3}',
      '.lm-badge{position:absolute;top:10px;right:10px;background:var(--accent);color:#fff;font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px}',
      '.lm-overlay{position:fixed;inset:0;z-index:9999;background:var(--bg);display:none;flex-direction:column;overflow:hidden}',
      '.lm-overlay.open{display:flex}',
      '.lm-top{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line);background:var(--card);flex-shrink:0}',
      '.lm-tabs{display:flex;gap:6px;overflow-x:auto;flex:1;scrollbar-width:none}',
      '.lm-tabs::-webkit-scrollbar{display:none}',
      '.lm-tab{white-space:nowrap;border:1px solid var(--line);background:var(--card-2);color:var(--text);border-radius:999px;padding:6px 12px;font-size:12.5px;font-weight:600;cursor:pointer;font-family:inherit}',
      '.lm-tab.on{background:var(--accent);border-color:var(--accent);color:#fff}',
      '.lm-btn{border:1px solid var(--line);background:var(--card-2);color:var(--text);border-radius:10px;padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;transition:background .15s,border-color .15s}',
      '.lm-btn:hover{border-color:var(--accent)}',
      '.lm-btn.pri{background:var(--accent);border-color:var(--accent);color:#fff}',
      '.lm-btn.ok{background:var(--okbg);border-color:var(--ok);color:var(--ok)}',
      '.lm-btn.bad{background:var(--badbg);border-color:var(--bad);color:var(--bad)}',
      '.lm-btn.warn{background:var(--warnbg);border-color:var(--warn);color:var(--warn)}',
      '.lm-body{flex:1;overflow-y:auto;padding:14px 16px 28px;max-width:860px;width:100%;margin:0 auto;box-sizing:border-box}',
      '.lm-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}',
      '.lm-select,.lm-input,.lm-ta{border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:10px;padding:8px 10px;font-size:13px;font-family:inherit;box-sizing:border-box}',
      '.lm-select{max-width:260px}',
      '.lm-input{flex:1;min-width:160px}',
      '.lm-ta{width:100%;min-height:66px;resize:vertical}',
      '.lm-pill{font-size:11.5px;padding:4px 10px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--muted);cursor:pointer;font-weight:600}',
      '.lm-pill.on{background:var(--accent);border-color:var(--accent);color:#fff}',
      '.lm-card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px;box-shadow:var(--shadow-md)}',
      '.lm-flash{min-height:240px;display:flex;flex-direction:column;justify-content:center;cursor:pointer;user-select:none;transition:transform .16s ease}',
      '.lm-flash:active{transform:scale(.99)}',
      '.lm-meta{font-size:11.5px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.03em;margin-bottom:8px}',
      '.lm-q{font-size:17px;font-weight:650;line-height:1.45;color:var(--text);margin:0}',
      '.lm-q-sub{font-size:14px;color:var(--muted);margin:8px 0 0;line-height:1.45}',
      '.lm-ans{font-size:16px;font-weight:700;color:var(--ok);background:var(--okbg);border:1px solid rgba(22,163,74,.25);padding:10px 12px;border-radius:12px;margin:0 0 10px}',
      '.lm-exp{font-size:13.5px;line-height:1.55;color:var(--text);margin:0}',
      '.lm-rate{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px}',
      '.lm-rate button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px}',
      '.lm-rate small{font-size:10.5px;opacity:.85}',
      '.lm-hint{font-size:12px;color:var(--muted);text-align:center;margin-top:10px}',
      '.lm-mnem-grid{display:grid;grid-template-columns:1fr;gap:10px}',
      '@media(min-width:640px){.lm-mnem-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '.lm-mcard{background:var(--card);border:1px solid var(--line);border-radius:15px;padding:14px;cursor:pointer;transition:border-color .15s}',
      '.lm-mcard:hover{border-color:var(--accent)}',
      '.lm-hook{display:inline-block;margin:6px 0;padding:5px 10px;border-radius:10px;background:var(--warnbg);color:var(--warn);font-weight:800;font-size:13.5px}',
      '.lm-chrono-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);margin-bottom:8px;cursor:pointer;transition:border-color .14s,background .14s}',
      '.lm-chrono-item:hover{border-color:var(--accent)}',
      '.lm-chrono-item.sel{border-color:var(--accent);background:rgba(59,109,240,.08)}',
      '.lm-chrono-item.ok{border-color:var(--ok);background:var(--okbg)}',
      '.lm-chrono-item.bad{border-color:var(--bad);background:var(--badbg)}',
      '.lm-order-num{width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;background:var(--accent);color:#fff;flex-shrink:0}',
      '.lm-match-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.lm-mopt{padding:11px 10px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text);font-size:13px;font-weight:600;text-align:left;cursor:pointer;width:100%;margin-bottom:8px;font-family:inherit;line-height:1.35}',
      '.lm-mopt.sel{border-color:var(--accent);background:rgba(59,109,240,.1);color:var(--accent)}',
      '.lm-mopt.ok{border-color:var(--ok);background:var(--okbg);color:var(--ok);cursor:default}',
      '.lm-mopt.bad{border-color:var(--bad);background:var(--badbg);color:var(--bad)}',
      '.lm-empty{text-align:center;padding:34px 16px;color:var(--muted);font-size:14px}'
    ].join('\n');
    var st = document.createElement('style');
    st.id = 'lmStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  var BUILTIN_ONELINERS = [{"s": "Polity", "qEn": "Who was the first Governor-General of Bengal (Regulating Act 1773)?", "qHi": "रेगुलेटिंग एक्ट 1773 के तहत बंगाल के पहले गवर्नर-जनरल कौन थे?", "ansEn": "Warren Hastings", "ansHi": "वॉरेन हेस्टिंग्स", "eEn": "Charter Act 1833 made William Bentinck the first Gov-Gen of India; GOI Act 1858 made Canning the first Viceroy.", "eHi": "1833 में बेंटिंक भारत के पहले गवर्नर-जनरल और 1858 में कैनिंग पहले वायसराय बने।"}, {"s": "Polity", "qEn": "Which Schedule contains the Anti-Defection Law?", "qHi": "दलबदल विरोधी कानून किस अनुसूची में है?", "ansEn": "10th Schedule (52nd Amendment, 1985)", "ansHi": "10वीं अनुसूची (52वाँ संशोधन, 1985)", "eEn": "Schedule amendments code: 9th=1st, 10th=52nd, 11th=73rd, 12th=74th.", "eHi": "अनुसूची कोड: 9वीं=1st, 10वीं=52nd, 11वीं=73rd, 12वीं=74th।"}, {"s": "Polity", "qEn": "Which four states are covered by the 6th Schedule?", "qHi": "छठी अनुसूची में कौन से चार राज्य शामिल हैं?", "ansEn": "Assam, Meghalaya, Tripura, Mizoram (AMTM)", "ansHi": "असम, मेघालय, त्रिपुरा, मिज़ोरम", "eEn": "Manipur is NOT in the 6th Schedule — frequent exam trap.", "eHi": "मणिपुर छठी अनुसूची में शामिल नहीं है।"}, {"s": "Polity", "qEn": "Which Article did Dr. Ambedkar call the “Heart and Soul” of the Constitution?", "qHi": "डॉ. अंबेडकर ने किस अनुच्छेद को संविधान की “हृदय व आत्मा” कहा?", "ansEn": "Article 32 (Constitutional Remedies)", "ansHi": "अनुच्छेद 32 (संवैधानिक उपचार)", "eEn": "Grants 5 writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto.", "eHi": "इसके तहत सर्वोच्च न्यायालय 5 रिटें जारी कर सकता है।"}, {"s": "Polity", "qEn": "Which amendment is called the “Mini-Constitution”?", "qHi": "किस संशोधन को “लघु संविधान” कहा जाता है?", "ansEn": "42nd Amendment (1976)", "ansHi": "42वाँ संशोधन (1976)", "eEn": "Added Socialist, Secular, Integrity to Preamble and Fundamental Duties (Part IVA, Art. 51A).", "eHi": "प्रस्तावना में समाजवादी, पंथनिरपेक्ष, अखंडता व मौलिक कर्तव्य जोड़े गए।"}, {"s": "Polity", "qEn": "How many subjects are in the 11th and 12th Schedules?", "qHi": "11वीं और 12वीं अनुसूची में कितने विषय हैं?", "ansEn": "29 (Panchayats) & 18 (Municipalities)", "ansHi": "29 (पंचायत) व 18 (नगरपालिका)", "eEn": "Memory hook: “Village is bigger in number” → 29 > 18.", "eHi": "ट्रिक: गाँव (29) > शहर (18)।"}, {"s": "Polity", "qEn": "Which Article defines Money Bill in Parliament?", "qHi": "संसद में धन विधेयक की परिभाषा किस अनुच्छेद में है?", "ansEn": "Article 110", "ansHi": "अनुच्छेद 110", "eEn": "Speaker’s decision is final; Rajya Sabha can delay it for at most 14 days.", "eHi": "लोकसभा अध्यक्ष का निर्णय अंतिम होता है; राज्यसभा अधिकतम 14 दिन रोक सकती है।"}, {"s": "Polity", "qEn": "Which Emergency has never been imposed in India?", "qHi": "भारत में कौन-सा आपातकाल कभी नहीं लगा?", "ansEn": "Financial Emergency (Article 360)", "ansHi": "वित्तीय आपातकाल (अनुच्छेद 360)", "eEn": "352 = National, 356 = President’s Rule, 360 = Financial.", "eHi": "352 राष्ट्रीय, 356 राष्ट्रपति शासन, 360 वित्तीय।"}, {"s": "History", "qEn": "Who coined the concept of “Asabiyyah” (social solidarity)?", "qHi": "“असबिया” (सामाजिक एकजुटता) की अवधारणा किसने दी?", "ansEn": "Ibn Khaldun (Muqaddimah)", "ansHi": "इब्न खल्दून (मुकद्दिमा)", "eEn": "Considered a pioneer of sociology and scientific historiography.", "eHi": "इन्हें समाजशास्त्र व वैज्ञानिक इतिहास-लेखन का अग्रदूत माना जाता है।"}, {"s": "History", "qEn": "Who famously defined history’s task as showing “how it actually was”?", "qHi": "“जैसा वास्तव में हुआ था” यह सिद्धांत किसका है?", "ansEn": "Leopold von Ranke", "ansHi": "लियोपोल्ड वॉन रांके", "eEn": "Ranke founded modern source-based empirical historiography.", "eHi": "रांके को आधुनिक वैज्ञानिक इतिहास-लेखन का जनक माना जाता है।"}, {"s": "History", "qEn": "Who wrote Rajatarangini (History of Kashmir)?", "qHi": "राजतरंगिणी (कश्मीर का इतिहास) किसने लिखी?", "ansEn": "Kalhana (12th century CE)", "ansHi": "कल्हण (12वीं शताब्दी)", "eEn": "Widely regarded as India’s earliest systematic historical chronicle.", "eHi": "इसे भारत का प्रथम व्यवस्थित ऐतिहासिक ग्रंथ माना जाता है।"}, {"s": "History", "qEn": "Which Indus Valley site had a famous tidal dockyard?", "qHi": "किस सिंधु घाटी स्थल में बंदरगाह (गोदीवाड़ा) मिला?", "ansEn": "Lothal (Bhogava river, Gujarat)", "ansHi": "लोथल (भोगवा नदी, गुजरात)", "eEn": "Discovered by S.R. Rao; also yielded rice husk and fire altars.", "eHi": "खोजकर्ता: एस.आर. राव।"}, {"s": "History", "qEn": "Where was the 4th Buddhist Council held and under whom?", "qHi": "चौथी बौद्ध संगीति कहाँ और किसके शासन में हुई?", "ansEn": "Kundalvana (Kashmir), under Kanishka", "ansHi": "कुंडलवन (कश्मीर), कनिष्क के काल में", "eEn": "Split Buddhism into Hinayana and Mahayana; presided by Vasumitra.", "eHi": "बौद्ध धर्म हीनयान व महायान में विभाजित हुआ।"}, {"s": "History", "qEn": "Which Sultan created Diwan-i-Kohi (Department of Agriculture)?", "qHi": "दीवान-ए-कोही (कृषि विभाग) किस सुल्तान ने बनाया?", "ansEn": "Muhammad bin Tughlaq", "ansHi": "मुहम्मद बिन तुगलक", "eEn": "Part of his agrarian revival policy in the Doab region.", "eHi": "दोआब क्षेत्र में कृषि सुधार के लिए स्थापित।"}, {"s": "History", "qEn": "When was the Battle of Khanwa fought and between whom?", "qHi": "खानवा का युद्ध कब और किसके बीच हुआ?", "ansEn": "1527 CE — Babur vs Rana Sanga", "ansHi": "1527 ई. — बाबर व राणा साँगा", "eEn": "Babur’s consecutive battles: 1526 Panipat, 1527 Khanwa, 1528 Chanderi, 1529 Ghaghra.", "eHi": "बाबर के लगातार युद्ध: 1526–27–28–29।"}, {"s": "History", "qEn": "Who was the founder of the Vijayanagara Empire (1336)?", "qHi": "विजयनगर साम्राज्य (1336) की स्थापना किसने की?", "ansEn": "Harihara I and Bukka Raya I (Sangama)", "ansHi": "हरिहर प्रथम व बुक्का प्रथम (संगम वंश)", "eEn": "Dynasties order: S-S-T-A (Sangama, Saluva, Tuluva, Aravidu).", "eHi": "वंश क्रम: संगम → सलुव → तुलुव → अरविदु।"}, {"s": "History", "qEn": "Who introduced the Permanent Settlement (1793)?", "qHi": "स्थायी बंदोबस्त (1793) किसने लागू किया?", "ansEn": "Lord Cornwallis", "ansHi": "लॉर्ड कॉर्नवालिस", "eEn": "Covered Bengal, Bihar, Odisha; zamindars recognised as land proprietors.", "eHi": "बंगाल, बिहार और ओडिशा में लागू हुआ।"}, {"s": "History", "qEn": "Who led the 1857 revolt in Bihar (Arrah/Jagdishpur)?", "qHi": "बिहार (आरा/जगदीशपुर) में 1857 क्रांति का नेतृत्व किसने किया?", "ansEn": "Kunwar Singh", "ansHi": "कुँवर सिंह", "eEn": "Celebrated for leading resistance at nearly 80 years of age.", "eHi": "लगभग 80 वर्ष की आयु में अदम्य साहस से नेतृत्व किया।"}, {"s": "History", "qEn": "Which was Mahatma Gandhi’s first hunger strike in India?", "qHi": "भारत में गांधीजी की पहली भूख हड़ताल कौन-सी थी?", "ansEn": "Ahmedabad Mill Strike (1918)", "ansHi": "अहमदाबाद मिल हड़ताल (1918)", "eEn": "Champaran (1917) = 1st Civil Disobedience; Kheda (1918) = 1st Non-Cooperation.", "eHi": "चंपारण (1917) प्रथम सविनय अवज्ञा था।"}, {"s": "History", "qEn": "Who founded the Satyashodhak Samaj (1873)?", "qHi": "सत्यशोधक समाज (1873) की स्थापना किसने की?", "ansEn": "Jyotirao Phule", "ansHi": "ज्योतिराव फुले", "eEn": "Also authored Gulamgiri; campaigned for caste equality & girls’ education.", "eHi": "इन्होंने गुलामगिरी पुस्तक भी लिखी।"}, {"s": "Environment", "qEn": "Who coined the term “Ecosystem” (1935)?", "qHi": "“इकोसिस्टम” शब्द (1935) किसने गढ़ा?", "ansEn": "A.G. Tansley", "ansHi": "ए.जी. टेन्सले", "eEn": "Haeckel coined “ecology” (1866); Ramdeo Misra = Father of Indian Ecology.", "eHi": "हेकेल ने “इकोलॉजी” (1866) शब्द दिया।"}, {"s": "Environment", "qEn": "Which ecological pyramid is always upright?", "qHi": "कौन-सा पारिस्थितिक पिरामिड हमेशा सीधा होता है?", "ansEn": "Pyramid of Energy", "ansHi": "ऊर्जा का पिरामिड", "eEn": "Energy is lost as heat at every transfer (Lindeman’s 10% law).", "eHi": "हर स्तर पर ऊर्जा ऊष्मा के रूप में घटती है।"}, {"s": "Environment", "qEn": "Which biogeochemical cycle is sedimentary (not gaseous)?", "qHi": "कौन-सा जैव-भू-रासायनिक चक्र अवसादी है?", "ansEn": "Phosphorus (and Sulphur)", "ansHi": "फॉस्फोरस (व सल्फर)", "eEn": "No major atmospheric reservoir; cycles through rocks, soil & water.", "eHi": "इनका मुख्य भंडार चट्टानों व मृदा में होता है।"}, {"s": "Environment", "qEn": "Where was Project Cheetah launched on 17 Sep 2022?", "qHi": "प्रोजेक्ट चीता (17 सितंबर 2022) कहाँ शुरू हुआ?", "ansEn": "Kuno National Park, Sheopur (MP)", "ansHi": "कुनो राष्ट्रीय उद्यान, श्योपुर (म.प्र.)", "eEn": "Gandhi Sagar WLS (Mandsaur-Neemuch) is the second MP site.", "eHi": "गांधी सागर दूसरा स्थल है।"}, {"s": "Environment", "qEn": "How many tiger reserves does Madhya Pradesh have (2025–26)?", "qHi": "म.प्र. में कुल कितने टाइगर रिज़र्व हैं?", "ansEn": "9 in MP (58 in India)", "ansHi": "म.प्र. में 9 (भारत में 58)", "eEn": "Includes Ratapani (Dec 2024) and Madhav (Mar 2025). MP has 785 tigers (AITE 2022).", "eHi": "रातापानी (2024) व माधव (2025) सहित सर्वाधिक 9।"}, {"s": "Environment", "qEn": "Which two gases are NOT in India’s 8-pollutant NAQI?", "qHi": "कौन-सी दो गैसें भारत के NAQI (8 प्रदूषक) में नहीं हैं?", "ansEn": "CO2 and CH4 (Methane)", "ansHi": "CO2 और CH4 (मीथेन)", "eEn": "NAQI = PM10, PM2.5, NO2, SO2, CO, O3, NH3, Pb.", "eHi": "CO2 व मीथेन ग्रीनहाउस गैसें हैं।"}, {"s": "Environment", "qEn": "Below what pH is rainwater classified as acid rain?", "qHi": "किस pH से नीचे की वर्षा अम्ल वर्षा कहलाती है?", "ansEn": "Below pH 5.6", "ansHi": "pH 5.6 से कम", "eEn": "Natural rain is ~5.6 due to dissolved CO2.", "eHi": "प्राकृतिक वर्षा जल CO2 के कारण ~5.6 होता है।"}, {"s": "Environment", "qEn": "Which Ramsar record lists wetlands under ecological threat?", "qHi": "संकटग्रस्त आर्द्रभूमियों की रामसर सूची क्या कहलाती है?", "ansEn": "Montreux Record", "ansHi": "मॉन्ट्रो रिकॉर्ड", "eEn": "Keoladeo NP & Loktak Lake in India are listed.", "eHi": "केवलादेव व लोकतक झील इसमें शामिल हैं।"}, {"s": "Geography", "qEn": "Where do Alaknanda and Bhagirathi meet to form the Ganga?", "qHi": "अलकनंदा व भागीरथी मिलकर गंगा कहाँ बनाती हैं?", "ansEn": "Devprayag (Uttarakhand)", "ansHi": "देवप्रयाग (उत्तराखंड)", "eEn": "Panch Prayag order: Vishnu → Nanda → Karna → Rudra → Dev.", "eHi": "क्रम: विष्णु → नंद → कर्ण → रुद्र → देवप्रयाग।"}, {"s": "Geography", "qEn": "Which river crosses the Tropic of Cancer twice?", "qHi": "कौन-सी नदी कर्क रेखा को दो बार काटती है?", "ansEn": "Mahi River", "ansHi": "माही नदी", "eEn": "Originates in Dhar (MP), flows through Rajasthan & Gujarat to Arabian Sea.", "eHi": "धार (म.प्र.) से निकलकर अरब सागर में गिरती है।"}, {"s": "Geography", "qEn": "Which is the highest peak of Madhya Pradesh?", "qHi": "मध्य प्रदेश की सबसे ऊँची चोटी कौन-सी है?", "ansEn": "Dhoopgarh (1,350 m, Pachmarhi)", "ansHi": "धूपगढ़ (1,350 मी., पचमढ़ी)", "eEn": "Located in the Satpura range (Narmadapuram district).", "eHi": "सतपुड़ा श्रेणी में स्थित।"}, {"s": "Geography", "qEn": "Which state has India’s largest forest cover by area (ISFR 2023)?", "qHi": "ISFR 2023 के अनुसार सर्वाधिक वन क्षेत्रफल किस राज्य में है?", "ansEn": "Madhya Pradesh (~77,073 sq km)", "ansHi": "मध्य प्रदेश (~77,073 वर्ग किमी)", "eEn": "About 25% of MP’s geographical area is under forest cover.", "eHi": "म.प्र. क्षेत्रफल के आधार पर प्रथम है।"}, {"s": "Geography", "qEn": "Which country borders Black, Baltic AND Caspian seas?", "qHi": "कौन-सा देश ब्लैक, बाल्टिक और कैस्पियन तीनों सागरों से लगता है?", "ansEn": "Russia (BBC)", "ansHi": "रूस (BBC)", "eEn": "Only country touching all three inland/semi-enclosed seas.", "eHi": "तीनों सागरों को छूने वाला एकमात्र देश।"}, {"s": "Economy", "qEn": "Which core industry carries the highest weight in India’s IIP?", "qHi": "8 कोर उद्योगों में किसका भार सर्वाधिक है?", "ansEn": "Refinery Products", "ansHi": "रिफाइनरी उत्पाद", "eEn": "8 core industries = CCC FRENS (~40% of IIP). Fertilizers has lowest weight.", "eHi": "उर्वरक का भार सबसे कम है।"}, {"s": "Economy", "qEn": "Which model shaped India’s 2nd Five-Year Plan (1956–61)?", "qHi": "द्वितीय पंचवर्षीय योजना (1956–61) किस मॉडल पर आधारित थी?", "ansEn": "P.C. Mahalanobis Model (Heavy Industry)", "ansHi": "महालनोबिस मॉडल (भारी उद्योग)", "eEn": "1st=Harrod-Domar, 2nd=Mahalanobis, 3rd=Gadgil.", "eHi": "क्रम: H-M-G।"}, {"s": "Economy", "qEn": "When was the Reserve Bank of India established?", "qHi": "भारतीय रिज़र्व बैंक (RBI) की स्थापना कब हुई?", "ansEn": "1 April 1935 (RBI Act 1934)", "ansHi": "1 अप्रैल 1935", "eEn": "Recommended by Hilton Young Commission; nationalised on 1 Jan 1949.", "eHi": "राष्ट्रीयकरण: 1 जनवरी 1949।"}, {"s": "Science", "qEn": "Which vitamins are fat-soluble?", "qHi": "वसा में घुलनशील विटामिन कौन-से हैं?", "ansEn": "K, E, D, A (“Keeda”)", "ansHi": "K, E, D, A (“कीड़ा”)", "eEn": "B-complex and C are water-soluble.", "eHi": "B और C जल में घुलनशील हैं।"}, {"s": "Science", "qEn": "Why is carbon monoxide (CO) deadly to humans?", "qHi": "कार्बन मोनोऑक्साइड (CO) घातक क्यों है?", "ansEn": "Binds haemoglobin (~200x faster than O2)", "ansHi": "हीमोग्लोबिन से जुड़कर ऑक्सीजन रोकती है", "eEn": "Forms stable carboxyhaemoglobin, starving tissues of oxygen.", "eHi": "कार्बोक्सीहीमोग्लोबिन बनाकर ऑक्सीजन परिवहन रोकती है।"}, {"s": "Science", "qEn": "What instrument measures atmospheric humidity?", "qHi": "वायुमंडलीय आर्द्रता किस यंत्र से मापी जाती है?", "ansEn": "Hygrometer", "ansHi": "हाइग्रोमीटर", "eEn": "Hydrometer measures liquid density; Barometer measures pressure.", "eHi": "बैरोमीटर दाब मापता है।"}, {"s": "MP GK", "qEn": "What is the state animal of Madhya Pradesh?", "qHi": "मध्य प्रदेश का राज्य पशु कौन-सा है?", "ansEn": "Hard-ground Barasingha (Kanha NP)", "ansHi": "कठोर भूमि का बारासिंघा (कान्हा)", "eEn": "Scientific name: Rucervus duvaucelii branderi.", "eHi": "कान्हा राष्ट्रीय उद्यान में संरक्षित।"}, {"s": "History", "qEn": "Who was the founder of the Slave (Mamluk) Dynasty?", "qHi": "गुलाम (ममलूक) वंश का संस्थापक कौन था?", "ansEn": "Qutb-ud-din Aibak (1206)", "ansHi": "कुतुबुद्दीन ऐबक (1206)", "eEn": "Known as Lakh Baksh; Iltutmish consolidated the Sultanate as real founder.", "eHi": "लाखबख्श कहलाए; इल्तुतमिश वास्तविक संस्थापक माने जाते हैं।"}, {"s": "History", "qEn": "Who introduced the market control system in the Delhi Sultanate?", "qHi": "दिल्ली सल्तनत में बाज़ार नियंत्रण प्रणाली किसने लागू की?", "ansEn": "Alauddin Khalji", "ansHi": "अलाउद्दीन खिलजी", "eEn": "Managed via Shahna-i-Mandi & Diwan-i-Riyasat to sustain a large standing army.", "eHi": "बड़ी सेना बनाए रखने हेतु शाहना-ए-मंडी के माध्यम से संचालित।"}, {"s": "History", "qEn": "Who wrote Kitab-ul-Hind (Tahqiq-i-Hind)?", "qHi": "किताब-उल-हिंद की रचना किसने की?", "ansEn": "Al-Beruni (11th century)", "ansHi": "अल-बरूनी (11वीं शताब्दी)", "eEn": "Detailed account of Indian science, religion, and caste system.", "eHi": "भारतीय विज्ञान, धर्म व समाज का विस्तृत विवरण।"}, {"s": "History", "qEn": "Who founded the Chola naval empire’s golden peak?", "qHi": "चोल साम्राज्य का स्वर्णिम नौसैनिक विस्तार किसने किया?", "ansEn": "Rajaraja I & Rajendra I", "ansHi": "राजराज प्रथम व राजेंद्र प्रथम", "eEn": "Rajendra I sent expeditions to Bengal & Srivijaya (SE Asia).", "eHi": "राजेंद्र प्रथम ने गंगा व दक्षिण-पूर्व एशिया अभियान भेजे।"}, {"s": "History", "qEn": "Which battle ended the Vijayanagara Empire’s golden age?", "qHi": "किस युद्ध से विजयनगर साम्राज्य के स्वर्ण युग का अंत हुआ?", "ansEn": "Battle of Talikota (1565)", "ansHi": "तालीकोटा का युद्ध (1565)", "eEn": "Also known as Rakshasi-Tangadi; Deccan Sultanates defeated Rama Raya.", "eHi": "इसे राक्षसी-तांगड़ी का युद्ध भी कहते हैं।"}, {"s": "History", "qEn": "Who was the first Muslim President of the Indian National Congress?", "qHi": "भारतीय राष्ट्रीय कांग्रेस के पहले मुस्लिम अध्यक्ष कौन थे?", "ansEn": "Badruddin Tyabji (Madras, 1887)", "ansHi": "बदरुद्दीन तैयबजी (मद्रास, 1887)", "eEn": "1885: W.C. Bonnerjee; 1886: Dadabhai Naoroji; 1888: George Yule (1st English).", "eHi": "1888 में जॉर्ज यूल पहले अंग्रेज़ अध्यक्ष थे।"}, {"s": "History", "qEn": "Who authored “Poverty and Un-British Rule in India”?", "qHi": "“पॉवर्टी एंड अन-ब्रिटिश रूल इन इंडिया” किसने लिखी?", "ansEn": "Dadabhai Naoroji", "ansHi": "दादाभाई नौरोजी", "eEn": "Presented the famous Drain of Wealth theory.", "eHi": "धन-निष्कासन (Drain of Wealth) सिद्धांत प्रस्तुत किया।"}, {"s": "History", "qEn": "Who founded the Indian National Army (Azad Hind Fauj)?", "qHi": "आज़ाद हिंद फौज का गठन सर्वप्रथम किसने किया?", "ansEn": "Mohan Singh (1942); reorganised by Subhas Chandra Bose (1943)", "ansHi": "मोहन सिंह (1942); पुनर्गठन सुभाष चंद्र बोस (1943)", "eEn": "Provisional Govt of Free India formed in Singapore (Oct 1943).", "eHi": "अक्टूबर 1943 में सिंगापुर में अस्थायी सरकार बनी।"}, {"s": "History", "qEn": "Who started the Bhoodan Movement (1951)?", "qHi": "भूदान आंदोलन (1951) किसने शुरू किया?", "ansEn": "Acharya Vinoba Bhave (Pochampally, Telangana)", "ansHi": "आचार्य विनोबा भावे (पोचमपल्ली)", "eEn": "Voluntary land reform campaign; later expanded into Gramdan.", "eHi": "स्वैच्छिक भूमिदान आंदोलन; बाद में ग्रामदान बना।"}, {"s": "History", "qEn": "When was the Treaty of Versailles signed?", "qHi": "वर्साय की संधि पर हस्ताक्षर कब हुए?", "ansEn": "28 June 1919", "ansHi": "28 जून 1919", "eEn": "Remember BRAT: Blame, Reparations, Army limits, Territory loss.", "eHi": "शर्तें ट्रिक: B-R-A-T।"}, {"s": "Polity", "qEn": "Which Amendment lowered voting age from 21 to 18 years?", "qHi": "मतदान की आयु 21 से 18 वर्ष किस संशोधन ने की?", "ansEn": "61st Amendment Act (1988/89)", "ansHi": "61वाँ संविधान संशोधन (1988/89)", "eEn": "Amended Article 326 governing adult suffrage.", "eHi": "अनुच्छेद 326 में संशोधन किया गया।"}, {"s": "Polity", "qEn": "Which Amendment added Fundamental Duties (Part IVA, Art. 51A)?", "qHi": "मौलिक कर्तव्य किस संशोधन द्वारा जोड़े गए?", "ansEn": "42nd Amendment (1976) — Swaran Singh Committee", "ansHi": "42वाँ संशोधन (1976) — स्वर्ण सिंह समिति", "eEn": "11th duty (education 6–14 yrs) added later by 86th Amendment (2002).", "eHi": "11वाँ कर्तव्य 86वें संशोधन (2002) से जुड़ा।"}, {"s": "Polity", "qEn": "Who is the ex-officio Chairman of the Rajya Sabha?", "qHi": "राज्यसभा के पदेन सभापति कौन होते हैं?", "ansEn": "Vice-President of India (Art. 64)", "ansHi": "भारत के उपराष्ट्रपति (अनुच्छेद 64)", "eEn": "Not a member of the Rajya Sabha; votes only in case of a tie.", "eHi": "केवल मत बराबर होने पर निर्णायक मत देते हैं।"}, {"s": "Polity", "qEn": "What is the maximum gap allowed between two sessions of Parliament?", "qHi": "संसद के दो सत्रों के बीच अधिकतम अंतराल कितना हो सकता है?", "ansEn": "6 months (Art. 85)", "ansHi": "6 माह (अनुच्छेद 85)", "eEn": "Thus Parliament must meet at least twice a year.", "eHi": "वर्ष में कम से कम दो सत्र अनिवार्य हैं।"}, {"s": "Polity", "qEn": "Who presides over a Joint Sitting of Parliament (Art. 108)?", "qHi": "संसद की संयुक्त बैठक (अनुच्छेद 108) की अध्यक्षता कौन करता है?", "ansEn": "Speaker of the Lok Sabha", "ansHi": "लोकसभा अध्यक्ष", "eEn": "Called by the President; NOT allowed for Money Bills or Amendment Bills.", "eHi": "राष्ट्रपति बुलाते हैं; धन/संविधान संशोधन विधेयक पर नहीं होती।"}, {"s": "Polity", "qEn": "Which Article deals with the Election Commission of India?", "qHi": "भारत निर्वाचन आयोग किस अनुच्छेद में है?", "ansEn": "Article 324", "ansHi": "अनुच्छेद 324", "eEn": "Constitutional, independent body established on 25 Jan 1950 (National Voters’ Day).", "eHi": "25 जनवरी को राष्ट्रीय मतदाता दिवस मनाया जाता है।"}, {"s": "Polity", "qEn": "Which Article establishes the Finance Commission?", "qHi": "वित्त आयोग किस अनुच्छेद के अंतर्गत बनता है?", "ansEn": "Article 280", "ansHi": "अनुच्छेद 280", "eEn": "Constituted every 5 years by the President for tax devolution.", "eHi": "राष्ट्रपति द्वारा प्रति 5 वर्ष में गठित।"}, {"s": "Polity", "qEn": "Which Article governs GST Council?", "qHi": "GST परिषद का प्रावधान किस अनुच्छेद में है?", "ansEn": "Article 279A (101st Amendment, 2016)", "ansHi": "अनुच्छेद 279A (101वाँ संशोधन)", "eEn": "Chaired by the Union Finance Minister.", "eHi": "अध्यक्षता केंद्रीय वित्त मंत्री करते हैं।"}, {"s": "Polity", "qEn": "Which body resolves inter-state water disputes (Art. 262)?", "qHi": "अंतर्राज्यीय जल विवाद किस अनुच्छेद के तहत निपटाए जाते हैं?", "ansEn": "Article 262 (Parliamentary tribunals)", "ansHi": "अनुच्छेद 262 (संसद द्वारा गठित अधिकरण)", "eEn": "Inter-State Council is under Article 263.", "eHi": "अंतर्राज्यीय परिषद अनुच्छेद 263 में है।"}, {"s": "Polity", "qEn": "Who can remove a High Court or Supreme Court judge?", "qHi": "सुप्रीम कोर्ट/हाईकोर्ट के न्यायाधीश को कौन हटा सकता है?", "ansEn": "President, after Parliamentary address (special majority)", "ansHi": "राष्ट्रपति, संसद के विशेष बहुमत के बाद", "eEn": "Grounds: proved misbehaviour or incapacity (Art. 124(4)).", "eHi": "सिद्ध कदाचार या असमर्थता के आधार पर।"}, {"s": "Geography", "qEn": "Which is the longest border India shares with a neighbouring country?", "qHi": "भारत की सबसे लंबी स्थलीय सीमा किस देश के साथ है?", "ansEn": "Bangladesh (~4,096 km)", "ansHi": "बांग्लादेश (~4,096 किमी)", "eEn": "Trick: “BACHPAN me MBA kiya” (BD > CN > PK > NP > MM > BT > AF).", "eHi": "ट्रिक: “बचपन में MBA किया”।"}, {"s": "Geography", "qEn": "Which latitude divides India almost equally into two halves?", "qHi": "कौन-सी अक्षांश रेखा भारत को लगभग दो बराबर भागों में बाँटती है?", "ansEn": "Tropic of Cancer (23.5°N) — 8 states", "ansHi": "कर्क रेखा (23.5°N) — 8 राज्य", "eEn": "Trick: “मित्र पर गमछा झार”.", "eHi": "ट्रिक: मित्र पर गमछा झार।"}, {"s": "Geography", "qEn": "Which is the only Great Lake entirely inside the United States?", "qHi": "कौन-सी ग्रेट लेक पूरी तरह से USA के अंदर स्थित है?", "ansEn": "Lake Michigan", "ansHi": "मिशिगन झील", "eEn": "5 Great Lakes = HOMES (Huron, Ontario, Michigan, Erie, Superior).", "eHi": "5 ग्रेट लेक्स: HOMES।"}, {"s": "Geography", "qEn": "What is the narrow strait separating India and Sri Lanka?", "qHi": "भारत और श्रीलंका को कौन-सा जलडमरूमध्य अलग करता है?", "ansEn": "Palk Strait & Gulf of Mannar", "ansHi": "पाक जलडमरूमध्य व मन्नार की खाड़ी", "eEn": "Adam’s Bridge (Rama Setu) lies between them.", "eHi": "पंबन द्वीप इसी क्षेत्र में स्थित है।"}, {"s": "Geography", "qEn": "Which is the largest river island in the world (Assam)?", "qHi": "विश्व का सबसे बड़ा नदी द्वीप कौन-सा है?", "ansEn": "Majuli Island (Brahmaputra River, Assam)", "ansHi": "माजुली द्वीप (ब्रह्मपुत्र, असम)", "eEn": "India’s first island district (declared 2016).", "eHi": "भारत का पहला नदी द्वीप ज़िला।"}, {"s": "Geography", "qEn": "Which Indian state is the sole source of diamonds at Panna?", "qHi": "भारत में पन्ना हीरा खदानें किस राज्य में हैं?", "ansEn": "Madhya Pradesh (Panna)", "ansHi": "मध्य प्रदेश (पन्ना)", "eEn": "Majhgawan is India’s main active diamond mine.", "eHi": "मझगवाँ देश की प्रमुख सक्रिय हीरा खदान है।"}, {"s": "Geography", "qEn": "Which famous waterfall lies near Jabalpur on the Narmada?", "qHi": "जबलपुर के पास नर्मदा नदी पर कौन-सा जलप्रपात है?", "ansEn": "Dhuandhar Falls (Bhedaghat)", "ansHi": "धुआँधार जलप्रपात (भेड़ाघाट)", "eEn": "Famous for marble rocks gorge along the Narmada.", "eHi": "सफ़ेद संगमरमर की चट्टानों के लिए प्रसिद्ध।"}, {"s": "Environment", "qEn": "When is World Environment Day celebrated?", "qHi": "विश्व पर्यावरण दिवस कब मनाया जाता है?", "ansEn": "5 June (since Stockholm 1972)", "ansHi": "5 जून (स्टॉकहोम 1972 से)", "eEn": "World Wetlands Day = 2 Feb; Earth Day = 22 April; Biodiversity Day = 22 May.", "eHi": "आर्द्रभूमि=2 फर., पृथ्वी=22 अप्र., जैव विविधता=22 मई।"}, {"s": "Environment", "qEn": "Which gas is primarily responsible for the Bhopal Gas Tragedy (1984)?", "qHi": "भोपाल गैस त्रासदी (1984) में कौन-सी गैस रिस गई थी?", "ansEn": "Methyl Isocyanate (MIC)", "ansHi": "मिथाइल आइसोसाइनेट (MIC)", "eEn": "Night of 2–3 December 1984 at Union Carbide plant; led to EPA 1986.", "eHi": "इसके बाद पर्यावरण संरक्षण अधिनियम 1986 बना।"}, {"s": "Environment", "qEn": "Which protocol banned ozone-depleting CFCs (1987)?", "qHi": "ओज़ोन क्षरणकारी CFC रोकने वाला प्रोटोकॉल कौन-सा है?", "ansEn": "Montreal Protocol (1987)", "ansHi": "मॉन्ट्रियल प्रोटोकॉल (1987)", "eEn": "Kigali Amendment (2016) later phased down HFCs.", "eHi": "किगाली संशोधन (2016) HFC से संबंधित है।"}, {"s": "Environment", "qEn": "Who is known as the “Birdman of India”?", "qHi": "“बर्डमैन ऑफ इंडिया” किसे कहा जाता है?", "ansEn": "Dr. Salim Ali", "ansHi": "डॉ. सालिम अली", "eEn": "Ramdeo Misra = Father of Indian Ecology; Sundarlal Bahuguna = Chipko.", "eHi": "रामदेव मिश्र = भारतीय पारिस्थितिकी के जनक।"}, {"s": "Economy", "qEn": "What does SLR stand for in Indian banking?", "qHi": "भारतीय बैंकिंग में SLR का पूर्ण रूप क्या है?", "ansEn": "Statutory Liquidity Ratio", "ansHi": "सांविधिक तरलता अनुपात", "eEn": "Fraction of NDTL banks hold as cash, gold, or approved govt securities.", "eHi": "CRR नकद रूप में RBI के पास रखा जाता है।"}, {"s": "Economy", "qEn": "Which committee recommended establishing NABARD (1982)?", "qHi": "NABARD (1982) की स्थापना किस समिति की सिफारिश पर हुई?", "ansEn": "Sivaraman Committee (CRAFICARD)", "ansHi": "शिवरामन समिति", "eEn": "Apex rural & agricultural development bank in India.", "eHi": "ग्रामीण व कृषि विकास का शीर्ष बैंक।"}, {"s": "Economy", "qEn": "What is measured by the Gini Coefficient?", "qHi": "गिनी गुणांक क्या मापता है?", "ansEn": "Income / Wealth Inequality (0 = perfect equality)", "ansHi": "आय / संपत्ति की असमानता (0 = पूर्ण समानता)", "eEn": "Derived from the Lorenz Curve; 1 = maximum inequality.", "eHi": "लॉरेंज वक्र से निकाला जाता है।"}, {"s": "Science", "qEn": "What is the chemical name of Baking Soda?", "qHi": "बेकिंग सोडा का रासायनिक नाम क्या है?", "ansEn": "Sodium Bicarbonate (NaHCO3)", "ansHi": "सोडियम बाइकार्बोनेट (NaHCO3)", "eEn": "Washing Soda = Sodium Carbonate (Na2CO3·10H2O).", "eHi": "धोने का सोडा = सोडियम कार्बोनेट।"}, {"s": "Science", "qEn": "Which organelle is called the “Powerhouse of the Cell”?", "qHi": "कोशिका का “पावरहाउस” किसे कहा जाता है?", "ansEn": "Mitochondria (produces ATP)", "ansHi": "माइटोकॉन्ड्रिया (ATP निर्माण)", "eEn": "Lysosomes = “Suicidal bags”; Ribosomes = protein factories.", "eHi": "लाइसोसोम = आत्मघाती थैली; राइबोसोम = प्रोटीन फैक्ट्री।"}, {"s": "Science", "qEn": "Which blood group is the Universal Donor?", "qHi": "कौन-सा रक्त समूह सर्वदाता (Universal Donor) है?", "ansEn": "O Negative (O−)", "ansHi": "O नेगेटिव (O−)", "eEn": "AB Positive (AB+) is the Universal Recipient.", "eHi": "AB पॉजिटिव (AB+) सर्वग्राही है।"}, {"s": "Science", "qEn": "What is the SI unit of electric resistance?", "qHi": "विद्युत प्रतिरोध का SI मात्रक क्या है?", "ansEn": "Ohm (Ω)", "ansHi": "ओम (Ω)", "eEn": "Current = Ampere; Potential = Volt; Power = Watt.", "eHi": "धारा=एम्पियर, विभवांतर=वोल्ट, शक्ति=वाट।"}, {"s": "Science", "qEn": "Which gas is known as “Laughing Gas”?", "qHi": "“लाफिंग गैस” (हँसाने वाली गैस) कौन-सी है?", "ansEn": "Nitrous Oxide (N2O)", "ansHi": "नाइट्रस ऑक्साइड (N2O)", "eEn": "Also acts as a potent greenhouse gas.", "eHi": "यह एक ग्रीनहाउस गैस भी है।"}, {"s": "MP GK", "qEn": "Where is the Bhimbetka Rock Shelters UNESCO site located?", "qHi": "भीमबेटका शैलाश्रय (यूनेस्को स्थल) कहाँ स्थित है?", "ansEn": "Raisen district, Madhya Pradesh (Ratapani TR)", "ansHi": "रायसेन ज़िला, मध्य प्रदेश (रातापानी क्षेत्र)", "eEn": "UNESCO World Heritage Site since 2003; prehistoric cave paintings.", "eHi": "2003 में यूनेस्को विश्व धरोहर घोषित।"}, {"s": "History", "qEn": "Who deciphered the Brahmi script (Ashokan edicts) in 1837?", "qHi": "1837 में ब्राह्मी लिपि (अशोक के शिलालेख) किसने पढ़ी?", "ansEn": "James Prinsep", "ansHi": "जेम्स प्रिंसेप", "eEn": "Deciphered inscriptions referring to “Devanampiya Piyadasi”.", "eHi": "“देवानांप्रिय पियदस्सी” के लेखों की पहचान की।"}, {"s": "History", "qEn": "Which Vedic river is known today as the Ravi?", "qHi": "कौन-सी वैदिक नदी आज रावी के नाम से जानी जाती है?", "ansEn": "Parushni", "ansHi": "परुष्णी", "eEn": "Site of the Battle of the Ten Kings (Dasharajna) in the Rigveda.", "eHi": "दशराज्ञ युद्ध इसी नदी के तट पर हुआ।"}, {"s": "History", "qEn": "Who founded the Nalanda Mahavihara (university)?", "qHi": "नालंदा विश्वविद्यालय की स्थापना किसने की?", "ansEn": "Kumaragupta I (Gupta Dynasty, 5th c. CE)", "ansHi": "कुमारगुप्त प्रथम (गुप्त वंश)", "eEn": "Destroyed by Bakhtiyar Khalji in the late 12th century.", "eHi": "12वीं शताब्दी के अंत में बख्तियार खिलजी द्वारा नष्ट।"}, {"s": "History", "qEn": "Who wrote the Sanskrit play “Mrichchhakatika” (Little Clay Cart)?", "qHi": "संस्कृत नाटक “मृच्छकटिकम” के लेखक कौन हैं?", "ansEn": "Shudraka", "ansHi": "शूद्रक", "eEn": "Depicts urban life, trade, and justice in ancient India.", "eHi": "प्राचीन भारतीय नगरीय जीवन व न्याय व्यवस्था का चित्रण।"}, {"s": "History", "qEn": "Who was the Chinese Buddhist pilgrim during Harshavardhana’s reign?", "qHi": "हर्षवर्धन के काल में कौन-सा चीनी यात्री भारत आया?", "ansEn": "Xuanzang (Hiuen Tsang)", "ansHi": "ह्वेनसांग (श्यूआन त्सांग)", "eEn": "Faxian (Fa-Hien) visited earlier under Chandragupta II.", "eHi": "फाह्यान चंद्रगुप्त द्वितीय के काल में आया था।"}, {"s": "History", "qEn": "Who defeated Muhammad Ghori in the First Battle of Tarain (1191)?", "qHi": "तराइन के प्रथम युद्ध (1191) में मुहम्मद गोरी को किसने हराया?", "ansEn": "Prithviraj Chauhan (Prithviraj III)", "ansHi": "पृथ्वीराज चौहान तृतीय", "eEn": "Ghori won the Second Battle of Tarain in 1192 CE.", "eHi": "1192 के द्वितीय युद्ध में गोरी विजयी हुआ।"}, {"s": "History", "qEn": "Which Sultan built the Qutb Minar’s upper storeys after Aibak started it?", "qHi": "ऐबक द्वारा शुरू कुतुब मीनार को किसने पूरा करवाया?", "ansEn": "Iltutmish", "ansHi": "इल्तुतमिश", "eEn": "Later repaired by Firoz Shah Tughlaq after lightning damage.", "eHi": "बाद में फ़िरोज़ शाह तुगलक ने मरम्मत करवाई।"}, {"s": "History", "qEn": "Who introduced the Iqta system systematically in the Delhi Sultanate?", "qHi": "दिल्ली सल्तनत में इक्ता प्रणाली किसने व्यवस्थित रूप से लागू की?", "ansEn": "Iltutmish", "ansHi": "इल्तुतमिश", "eEn": "Land revenue assignments granted to officers/nobles in lieu of cash.", "eHi": "वेतन के बदले भूमि राजस्व का आवंटन।"}, {"s": "History", "qEn": "Who shifted his capital from Delhi to Daulatabad (Devagiri)?", "qHi": "दिल्ली से दौलताबाद (देवगिरि) राजधानी किसने बदली?", "ansEn": "Muhammad bin Tughlaq", "ansHi": "मुहम्मद बिन तुगलक", "eEn": "Also introduced token bronze currency (1329–30).", "eHi": "सांकेतिक मुद्रा भी इसी सुल्तान ने चलाई।"}, {"s": "History", "qEn": "Who established the city of Agra in 1504 CE?", "qHi": "1504 ई. में आगरा शहर की स्थापना किसने की?", "ansEn": "Sikandar Lodi", "ansHi": "सिकंदर लोदी", "eEn": "Also introduced the measuring yard Gaz-i-Sikandari.", "eHi": "गज़-ए-सिकंदरी माप भी शुरू की।"}, {"s": "History", "qEn": "Who wrote the biography “Humayun-nama”?", "qHi": "“हुमायूँनामा” किसने लिखा था?", "ansEn": "Gulbadan Begum (Humayun’s sister)", "ansHi": "गुलबदन बेगम (हुमायूँ की बहन)", "eEn": "Written in Persian at Emperor Akbar’s request.", "eHi": "अकबर के अनुरोध पर फारसी में रचित।"}, {"s": "History", "qEn": "Who built the Grand Trunk Road (Sadak-e-Azam) and issued the Rupiya?", "qHi": "ग्रांड ट्रंक रोड व चाँदी का रुपया किसने चलाया?", "ansEn": "Sher Shah Suri", "ansHi": "शेर शाह सूरी", "eEn": "Defeated Humayun at Chausa (1539) and Bilgram (1540).", "eHi": "चौसा (1539) व बिलग्राम (1540) में हुमायूँ को हराया।"}, {"s": "History", "qEn": "Which Mughal emperor abolished Jizya in 1564?", "qHi": "1564 में जज़िया कर किस मुगल सम्राट ने समाप्त किया?", "ansEn": "Akbar", "ansHi": "अकबर", "eEn": "Later re-imposed by Aurangzeb in 1679.", "eHi": "बाद में औरंगजेब ने 1679 में पुनः लगाया।"}, {"s": "History", "qEn": "Who authored “Akbarnama” and “Ain-i-Akbari”?", "qHi": "“अकबरनामा” और “आइन-ए-अकबरी” किसने लिखी?", "ansEn": "Abul Fazl", "ansHi": "अबुल फजल", "eEn": "Primary court chronicle of Akbar’s administration.", "eHi": "अकबर के प्रशासन का मुख्य स्रोत।"}, {"s": "History", "qEn": "Which Mughal emperor’s reign is called the Golden Age of Painting?", "qHi": "किस मुगल सम्राट का काल चित्रकला का स्वर्ण युग कहलाता है?", "ansEn": "Jahangir", "ansHi": "जहाँगीर", "eEn": "Shah Jahan’s reign is the Golden Age of Architecture.", "eHi": "शाहजहाँ का काल स्थापत्य कला का स्वर्ण युग था।"}, {"s": "History", "qEn": "Which Bhakti saint composed “Ramcharitmanas” in Awadhi?", "qHi": "अवधी में “रामचरितमानस” की रचना किसने की?", "ansEn": "Goswami Tulsidas (16th century)", "ansHi": "गोस्वामी तुलसीदास", "eEn": "Contemporary of Emperor Akbar.", "eHi": "अकबर के समकालीन कवि।"}, {"s": "History", "qEn": "Where did Guru Nanak Dev spend his last years and establish Kartarpur?", "qHi": "गुरु नानक देव ने अपने अंतिम वर्ष कहाँ बिताए?", "ansEn": "Kartarpur (on the Ravi river)", "ansHi": "करतारपुर (रावी नदी के तट पर)", "eEn": "Founded Sikhism; introduced Langar and Sangat.", "eHi": "लंगर व संगत की परंपरा शुरू की।"}, {"s": "History", "qEn": "Who wrote the classic historical text “What is History?” (1961)?", "qHi": "“व्हाट इज़ हिस्ट्री?” (1961) पुस्तक किसने लिखी?", "ansEn": "E.H. Carr", "ansHi": "ई.एच. कार", "eEn": "Defined history as an “unending dialogue between present and past”.", "eHi": "इतिहास को वर्तमान व अतीत के बीच अनवरत संवाद कहा।"}, {"s": "History", "qEn": "Which treaty ended the Third Anglo-Mysore War (1792)?", "qHi": "तीसरा आंग्ल-मैसूर युद्ध (1792) किस संधि से समाप्त हुआ?", "ansEn": "Treaty of Seringapatam", "ansHi": "श्रीरंगपट्टनम की संधि", "eEn": "Tipu Sultan ceded half his territory to the British & allies.", "eHi": "टीपू सुल्तान को अपना आधा राज्य देना पड़ा।"}, {"s": "History", "qEn": "Who introduced the Subsidiary Alliance system in India?", "qHi": "भारत में सहायक संधि प्रणाली किसने शुरू की?", "ansEn": "Lord Wellesley (1798)", "ansHi": "लॉर्ड वेलेजली (1798)", "eEn": "Nizam of Hyderabad was the first Indian ruler to sign it.", "eHi": "हैदराबाद के निज़ाम पहले हस्ताक्षरकर्ता थे।"}, {"s": "History", "qEn": "Which British act established a Supreme Court at Calcutta (1774)?", "qHi": "कलकत्ता में सुप्रीम कोर्ट (1774) किस अधिनियम से बना?", "ansEn": "Regulating Act of 1773", "ansHi": "रेगुलेटिंग एक्ट, 1773", "eEn": "Sir Elijah Impey was the first Chief Justice.", "eHi": "सर एलिजा इम्पे प्रथम मुख्य न्यायाधीश थे।"}, {"s": "History", "qEn": "Who led the Revolt of 1857 in Lucknow (Awadh)?", "qHi": "लखनऊ में 1857 क्रांति का नेतृत्व किसने किया?", "ansEn": "Begum Hazrat Mahal", "ansHi": "बेगम हज़रत महल", "eEn": "Supported her minor son Birjis Qadir against British annexation.", "eHi": "बिरजिस कादिर के लिए अंग्रेजों से संघर्ष किया।"}, {"s": "History", "qEn": "Who gave the slogan “Swaraj is my birthright and I shall have it”?", "qHi": "“स्वराज मेरा जन्मसिद्ध अधिकार है” नारा किसने दिया?", "ansEn": "Bal Gangadhar Tilak", "ansHi": "बाल गंगाधर तिलक", "eEn": "Also founded the Home Rule League (April 1916) in Poona.", "eHi": "1916 में होम रूल लीग शुरू की।"}, {"s": "History", "qEn": "When did the Jallianwala Bagh Massacre happen?", "qHi": "जलियाँवाला बाग हत्याकांड कब हुआ था?", "ansEn": "13 April 1919 (Amritsar)", "ansHi": "13 अप्रैल 1919 (अमृतसर)", "eEn": "Tagore renounced his Knighthood in protest.", "eHi": "रवींद्रनाथ टैगोर ने नाइटहुड की उपाधि त्याग दी।"}, {"s": "History", "qEn": "Which event led Gandhi to suspend the Non-Cooperation Movement (1922)?", "qHi": "किस घटना के बाद गांधीजी ने असहयोग आंदोलन स्थगित किया?", "ansEn": "Chauri Chaura incident (Feb 1922)", "ansHi": "चौरी-चौरा कांड (फरवरी 1922)", "eEn": "Occurred in Gorakhpur district, Uttar Pradesh.", "eHi": "गोरखपुर ज़िले (उ.प्र.) में घटित।"}, {"s": "History", "qEn": "Who signed the Poona Pact (September 1932)?", "qHi": "पूना पैक्ट (सितंबर 1932) पर किनके बीच हस्ताक्षर हुए?", "ansEn": "Mahatma Gandhi & Dr. B.R. Ambedkar", "ansHi": "महात्मा गांधी व डॉ. भीमराव अंबेडकर", "eEn": "Replaced separate electorates for Depressed Classes with reserved seats.", "eHi": "पृथक निर्वाचन के बजाय आरक्षित सीटें दी गईं।"}, {"s": "History", "qEn": "Who wrote “The Social Contract” (1762), inspiring the French Revolution?", "qHi": "फ्रांसीसी क्रांति को प्रेरित करने वाली “द सोशल कॉन्ट्रैक्ट” किसने लिखी?", "ansEn": "Jean-Jacques Rousseau", "ansHi": "जीन-जैक्स रूसो", "eEn": "Opened with: “Man is born free, and everywhere he is in chains.”", "eHi": "लोकप्रिय संप्रभुता का सिद्धांत दिया।"}, {"s": "History", "qEn": "Who led the Unification of Germany (Blood & Iron policy)?", "qHi": "जर्मनी के एकीकरण का नेतृत्व किसने किया?", "ansEn": "Otto von Bismarck", "ansHi": "ओटो वॉन बिस्मार्क", "eEn": "Achieved in 1871 after wars against Denmark, Austria & France.", "eHi": "1871 में जर्मन साम्राज्य की घोषणा हुई।"}, {"s": "History", "qEn": "Who founded “Young Italy” (1831) during Italian Unification?", "qHi": "इटली के एकीकरण हेतु “यंग इटली” (1831) किसने बनाया?", "ansEn": "Giuseppe Mazzini", "ansHi": "ज्यूसेपे मेज़िनी", "eEn": "Cavour led diplomacy; Garibaldi led the Red Shirts.", "eHi": "गैरीबाल्डी ने लाल कुर्ती दल का नेतृत्व किया।"}, {"s": "History", "qEn": "Who was the leader of the Bolshevik Revolution (Oct 1917)?", "qHi": "बोल्शेविक क्रांति (1917) के नेता कौन थे?", "ansEn": "Vladimir Lenin", "ansHi": "व्लादिमीर लेनिन", "eEn": "Slogan: “Peace, Land, and Bread.”", "eHi": "नारा: “शांति, भूमि और रोटी”।"}, {"s": "History", "qEn": "Who authored “The Communist Manifesto” (1848) with Engels?", "qHi": "“कम्युनिस्ट मेनिफेस्टो” (1848) किसने लिखा?", "ansEn": "Karl Marx & Friedrich Engels", "ansHi": "कार्ल मार्क्स व फ्रेडरिक एंगेल्स", "eEn": "Proposed historical materialism and class struggle.", "eHi": "वर्ग संघर्ष का सिद्धांत दिया।"}, {"s": "History", "qEn": "When was the United Nations (UN) officially established?", "qHi": "संयुक्त राष्ट्र संघ (UN) की आधिकारिक स्थापना कब हुई?", "ansEn": "24 October 1945", "ansHi": "24 अक्टूबर 1945", "eEn": "HQ: New York City; 51 founding members (including India).", "eHi": "मुख्यालय: न्यूयॉर्क; भारत संस्थापक सदस्य था।"}, {"s": "Polity", "qEn": "Who was the Chairman of the Constituent Assembly’s Drafting Committee?", "qHi": "संविधान सभा की प्रारूप समिति के अध्यक्ष कौन थे?", "ansEn": "Dr. B.R. Ambedkar", "ansHi": "डॉ. भीमराव अंबेडकर", "eEn": "7-member committee appointed on 29 August 1947.", "eHi": "29 अगस्त 1947 को गठित 7-सदस्यीय समिति।"}, {"s": "Polity", "qEn": "Who was the permanent President of the Constituent Assembly?", "qHi": "संविधान सभा के स्थायी अध्यक्ष कौन थे?", "ansEn": "Dr. Rajendra Prasad", "ansHi": "डॉ. राजेंद्र प्रसाद", "eEn": "Dr. Sachchidananda Sinha was temporary President on 9 Dec 1946.", "eHi": "सच्चिदानंद सिन्हा अस्थायी अध्यक्ष थे।"}, {"s": "Polity", "qEn": "Which Article grants the President the power to issue Ordinances?", "qHi": "राष्ट्रपति को अध्यादेश जारी करने की शक्ति किस अनुच्छेद में है?", "ansEn": "Article 123 (Governor: Art. 213)", "ansHi": "अनुच्छेद 123 (राज्यपाल: अनु. 213)", "eEn": "Easy swap: just flip the first two digits (123 ↔ 213)!", "eHi": "याद रखने की ट्रिक: 123 ↔ 213!"}, {"s": "Polity", "qEn": "Which Article provides for the Abolition of Titles?", "qHi": "उपाधियों के अंत का प्रावधान किस अनुच्छेद में है?", "ansEn": "Article 18", "ansHi": "अनुच्छेद 18", "eEn": "Allows military and academic distinctions.", "eHi": "सैन्य व शैक्षणिक उपाधियाँ अपवाद हैं।"}, {"s": "Polity", "qEn": "Which Article protects equality of opportunity in public employment?", "qHi": "लोक नियोजन में अवसर की समानता किस अनुच्छेद में है?", "ansEn": "Article 16", "ansHi": "अनुच्छेद 16", "eEn": "Article 15 covers general discrimination (no “residence” ground).", "eHi": "अनुच्छेद 16 में “निवास” आधार भी शामिल है।"}, {"s": "Polity", "qEn": "Who appoints the Comptroller and Auditor General (CAG, Art. 148)?", "qHi": "भारत के CAG (अनुच्छेद 148) की नियुक्ति कौन करता है?", "ansEn": "President of India", "ansHi": "भारत के राष्ट्रपति", "eEn": "Term: 6 years or 65 years of age, whichever is earlier.", "eHi": "कार्यकाल: 6 वर्ष या 65 वर्ष की आयु।"}, {"s": "Polity", "qEn": "What is the minimum age to become a member of the Rajya Sabha?", "qHi": "राज्यसभा सदस्य बनने की न्यूनतम आयु क्या है?", "ansEn": "30 years (Lok Sabha: 25, President: 35)", "ansHi": "30 वर्ष (लोकसभा: 25, राष्ट्रपति: 35)", "eEn": "Panchayat/Municipality: 21 years.", "eHi": "पंचायत/नगरपालिका के लिए न्यूनतम आयु: 21 वर्ष।"}, {"s": "Polity", "qEn": "Which Amendment gave Constitutional status to Panchayati Raj (1992)?", "qHi": "पंचायती राज को संवैधानिक दर्जा किस संशोधन ने दिया?", "ansEn": "73rd Amendment Act (1992, Part IX, 11th Schedule)", "ansHi": "73वाँ संशोधन (1992)", "eEn": "74th Amendment gave status to Municipalities (Part IXA, 12th Schedule).", "eHi": "74वाँ संशोधन नगरपालिकाओं से संबंधित है।"}, {"s": "Polity", "qEn": "Which case established the “Basic Structure Doctrine” (1973)?", "qHi": "“मूल ढाँचा सिद्धांत” किस मुकदमे में प्रतिपादित हुआ?", "ansEn": "Kesavananda Bharati v. State of Kerala (1973)", "ansHi": "केशवानंद भारती मामला (1973)", "eEn": "Decided by a 13-judge bench (7–6 majority).", "eHi": "13 न्यायाधीशों की पीठ का ऐतिहासिक निर्णय।"}, {"s": "Polity", "qEn": "Who is the Chief Legal Advisor to the Government of India (Art. 76)?", "qHi": "भारत सरकार के सर्वोच्च विधि अधिकारी कौन होते हैं?", "ansEn": "Attorney General of India (Art. 76)", "ansHi": "भारत के महान्यायवादी (अनुच्छेद 76)", "eEn": "Can participate in Parliament proceedings without voting right.", "eHi": "संसद में बोल सकते हैं, मतदान नहीं।"}, {"s": "Geography", "qEn": "Which Indian state has the longest coastline?", "qHi": "भारत में सबसे लंबी तटरेखा किस राज्य की है?", "ansEn": "Gujarat (~1,215 km / >1,600 km revised)", "ansHi": "गुजरात", "eEn": "Followed by Andhra Pradesh and Tamil Nadu.", "eHi": "द्वितीय स्थान: आंध्र प्रदेश।"}, {"s": "Geography", "qEn": "What is the southern-most point of mainland India vs all India?", "qHi": "भारत की मुख्यभूमि व संपूर्ण भारत का दक्षिणतम बिंदु क्या है?", "ansEn": "Kanyakumari (mainland) · Indira Point (Nicobar)", "ansHi": "कन्याकुमारी · इंदिरा पॉइंट (निकोबार)", "eEn": "Indira Point lies at 6°45′N in Great Nicobar.", "eHi": "इंदिरा पॉइंट ग्रेट निकोबार में स्थित है।"}, {"s": "Geography", "qEn": "Which pass connects Srinagar to Leh?", "qHi": "श्रीनगर और लेह को कौन-सा दर्रा जोड़ता है?", "ansEn": "Zoji La (Ladakh)", "ansHi": "जोजिला दर्रा", "eEn": "Located in the Great Himalayan range.", "eHi": "बृहत् हिमालय श्रेणी में स्थित।"}, {"s": "Geography", "qEn": "Which river is called the “Dakshin Ganga” (Ganga of the South)?", "qHi": "“दक्षिण गंगा” किस नदी को कहा जाता है?", "ansEn": "Godavari (longest peninsular river)", "ansHi": "गोदावरी", "eEn": "Originates at Trimbakeshwar, Maharashtra (~1,465 km).", "eHi": "प्रायद्वीपीय भारत की सबसे लंबी नदी।"}, {"s": "Geography", "qEn": "Which river is called the “Sorrow of Bihar”?", "qHi": "“बिहार का शोक” किस नदी को कहा जाता है?", "ansEn": "Kosi River", "ansHi": "कोसी नदी", "eEn": "Damodar was historically called the “Sorrow of Bengal”.", "eHi": "दामोदर को बंगाल का शोक कहा जाता था।"}, {"s": "Geography", "qEn": "Which desert is located in Mongolia and northern China?", "qHi": "मंगोलिया व उत्तरी चीन में कौन-सा मरुस्थल है?", "ansEn": "Gobi Desert (cold desert)", "ansHi": "गोबी मरुस्थल (शीत मरुस्थल)", "eEn": "Atacama (Chile) is the driest non-polar desert.", "eHi": "अटाकामा विश्व का सबसे शुष्क मरुस्थल है।"}, {"s": "Geography", "qEn": "What is the boundary line between India and China called?", "qHi": "भारत और चीन के बीच की सीमा रेखा क्या कहलाती है?", "ansEn": "McMahon Line (eastern sector)", "ansHi": "मैकमोहन रेखा", "eEn": "India–Pakistan = Radcliffe Line; Pakistan–Afghanistan = Durand Line.", "eHi": "भारत-पाकिस्तान = रेडक्लिफ रेखा।"}, {"s": "MP GK", "qEn": "Which river originates from Janapav Hills (Mhow, MP)?", "qHi": "म.प्र. में जानापाव पहाड़ी (महू) से कौन-सी नदी निकलती है?", "ansEn": "Chambal River", "ansHi": "चंबल नदी", "eEn": "Tributary of Yamuna; famous for ravines and Gharial sanctuary.", "eHi": "घड़ियाल अभयारण्य के लिए प्रसिद्ध।"}, {"s": "MP GK", "qEn": "Where is the famous Khajuraho Group of Monuments located?", "qHi": "प्रसिद्ध खजुराहो मंदिर समूह किस ज़िले में है?", "ansEn": "Chhatarpur district, MP (Chandela dynasty)", "ansHi": "छतरपुर ज़िला, म.प्र. (चंदेल वंश)", "eEn": "UNESCO World Heritage Site since 1986.", "eHi": "1986 में यूनेस्को विश्व धरोहर घोषित।"}, {"s": "MP GK", "qEn": "Who built the Sanchi Stupa (Raisen, MP)?", "qHi": "साँची स्तूप (रायसेन, म.प्र.) का निर्माण किसने करवाया?", "ansEn": "Emperor Ashoka (3rd c. BCE)", "ansHi": "सम्राट अशोक", "eEn": "UNESCO site since 1989; expanded by Shungas & Satavahanas.", "eHi": "1989 में यूनेस्को धरोहर बना।"}, {"s": "MP GK", "qEn": "Which MP city is known as the “Cleanest City of India” repeatedly?", "qHi": "भारत का सबसे स्वच्छ शहर लगातार कौन बनता रहा है?", "ansEn": "Indore (Madhya Pradesh)", "ansHi": "इंदौर (मध्य प्रदेश)", "eEn": "Commercial capital of MP on the Khan/Saraswati rivers.", "eHi": "म.प्र. की वाणिज्यिक राजधानी।"}, {"s": "Environment", "qEn": "Where is India’s only floating national park located?", "qHi": "भारत का एकमात्र तैरता हुआ राष्ट्रीय उद्यान कहाँ है?", "ansEn": "Keibul Lamjao NP (Loktak Lake, Manipur)", "ansHi": "केबुल लामजाओ (लोकतक झील, मणिपुर)", "eEn": "Natural home of the endangered Sangai (brow-antlered) deer.", "eHi": "संगाई हिरण का प्राकृतिक आवास।"}, {"s": "Environment", "qEn": "Which national park is the last refuge of the Asiatic Lion?", "qHi": "एशियाई शेरों का एकमात्र प्राकृतिक आवास कहाँ है?", "ansEn": "Gir National Park (Gujarat)", "ansHi": "गिर राष्ट्रीय उद्यान (गुजरात)", "eEn": "Listed as Endangered/Vulnerable on conservation assessments.", "eHi": "गुजरात के सौराष्ट्र क्षेत्र में स्थित।"}, {"s": "Environment", "qEn": "What does BOD stand for in water pollution?", "qHi": "जल प्रदूषण में BOD का पूर्ण रूप क्या है?", "ansEn": "Biochemical Oxygen Demand", "ansHi": "बायोकेमिकल ऑक्सीजन डिमांड", "eEn": "Higher BOD = more organic pollution and lower dissolved oxygen.", "eHi": "अधिक BOD का अर्थ है अधिक जल प्रदूषण।"}, {"s": "Science", "qEn": "Which metal is liquid at room temperature?", "qHi": "कमरे के तापमान पर कौन-सी धातु द्रव होती है?", "ansEn": "Mercury (Hg)", "ansHi": "पारा (Hg)", "eEn": "Bromine (Br) is the only non-metal that is liquid at room temperature.", "eHi": "ब्रोमीन एकमात्र द्रव अधातु है।"}, {"s": "Science", "qEn": "Which gas is filled inside electric bulbs to prevent oxidation?", "qHi": "विद्युत बल्बों में कौन-सी गैस भरी जाती है?", "ansEn": "Argon (inert gas) / Nitrogen", "ansHi": "आर्गन (अक्रिय गैस) / नाइट्रोजन", "eEn": "Protects the tungsten filament from burning out.", "eHi": "टंगस्टन फिलामेंट को सुरक्षित रखती है।"}, {"s": "Science", "qEn": "What is the speed of light in vacuum?", "qHi": "निर्वात में प्रकाश की चाल कितनी होती है?", "ansEn": "~3 × 10⁸ m/s (299,792 km/s)", "ansHi": "~3 × 10⁸ मीटर/सेकंड", "eEn": "Sunlight takes about 8 minutes 20 seconds to reach Earth.", "eHi": "सूर्य का प्रकाश पृथ्वी तक 8 मि. 20 से. में पहुँचता है।"}, {"s": "Science", "qEn": "Which part of the human brain controls balance and posture?", "qHi": "मानव मस्तिष्क का कौन-सा भाग संतुलन नियंत्रित करता है?", "ansEn": "Cerebellum", "ansHi": "सेरिबैलम (अनुमस्तिष्क)", "eEn": "Medulla oblongata controls involuntary actions like breathing & heartbeat.", "eHi": "मेडुला श्वसन व हृदय गति नियंत्रित करता है।"}, {"s": "History", "qEn": "Who is called the “Father of History”?", "qHi": "“इतिहास का जनक” किसे कहा जाता है?", "ansEn": "Herodotus (The Histories)", "ansHi": "हेरोडोटस", "eEn": "Thucydides pioneered critical political history (Peloponnesian War).", "eHi": "थ्यूसीडाइडिस ने वैज्ञानिक इतिहास की नींव रखी।"}, {"s": "History", "qEn": "Who coined “All history is the history of thought”?", "qHi": "“समस्त इतिहास विचारों का इतिहास है” किसने कहा?", "ansEn": "R.G. Collingwood", "ansHi": "आर.जी. कॉलिंगवुड", "eEn": "From his work “The Idea of History” (1946).", "eHi": "पुस्तक: द आइडिया ऑफ हिस्ट्री।"}, {"s": "History", "qEn": "Which Harappan site had a unique 3-part layout and signboard?", "qHi": "तीन भागों में विभाजित व सूचना पट्ट वाला हड़प्पा स्थल कौन-सा है?", "ansEn": "Dholavira (Rann of Kutch, Gujarat)", "ansHi": "धोलावीरा (गुजरात)", "eEn": "UNESCO World Heritage Site since 2021.", "eHi": "2021 में यूनेस्को विश्व धरोहर घोषित।"}, {"s": "History", "qEn": "Which Harappan site shows ploughed fields and fire altars?", "qHi": "जुते हुए खेत और अग्निकुंड किस हड़प्पा स्थल में मिले?", "ansEn": "Kalibangan (Ghaggar, Rajasthan)", "ansHi": "कालीबंगा (राजस्थान)", "eEn": "Literally means “black bangles”.", "eHi": "अर्थ: काली चूड़ियाँ।"}, {"s": "History", "qEn": "Who wrote the famous Tamil epic “Silappadikaram”?", "qHi": "तमिल महाकाव्य “शिलप्पदिकारम” किसने लिखा?", "ansEn": "Ilango Adigal", "ansHi": "इलंगो आदिगल", "eEn": "Story of Kovalan, Kannagi, and Madhavi.", "eHi": "संगम युग की अमर रचना।"}, {"s": "History", "qEn": "Which inscription describes Samudragupta’s military conquests?", "qHi": "समुद्रगुप्त की विजयों का वर्णन किस अभिलेख में है?", "ansEn": "Prayag Prashasti (Allahabad Pillar)", "ansHi": "प्रयाग प्रशस्ति (हरिषेण रचित)", "eEn": "Composed in Sanskrit by court poet Harisena.", "eHi": "कवि हरिषेण द्वारा संस्कृत में रचित।"}, {"s": "History", "qEn": "Who was called the “Napoleon of India” by V.A. Smith?", "qHi": "वी.ए. स्मिथ ने किसे “भारत का नेपोलियन” कहा?", "ansEn": "Samudragupta", "ansHi": "समुद्रगुप्त", "eEn": "Undefeated Gupta ruler known for Ashvamedha sacrifice & veena coins.", "eHi": "वीणा बजाते हुए सिक्के चलाए।"}, {"s": "History", "qEn": "Who built the Kailasa Temple (rock-cut) at Ellora?", "qHi": "एलोरा का कैलाश मंदिर किसने बनवाया?", "ansEn": "Krishna I (Rashtrakuta dynasty)", "ansHi": "कृष्ण प्रथम (राष्ट्रकूट वंश)", "eEn": "Carved top-down from a single basalt rock.", "eHi": "एक ही चट्टान को ऊपर से काटकर निर्मित।"}, {"s": "History", "qEn": "Who built the Brihadeeswarar Temple at Thanjavur?", "qHi": "तंजौर का बृहदेश्वर मंदिर किसने बनवाया?", "ansEn": "Rajaraja Chola I (1010 CE)", "ansHi": "राजराज चोल प्रथम", "eEn": "UNESCO Great Living Chola Temples site.", "eHi": "यूनेस्को विश्व धरोहर स्थल।"}, {"s": "History", "qEn": "Who started the token currency (bronze/copper coins) in 1329–30?", "qHi": "1329–30 में सांकेतिक मुद्रा किसने चलाई?", "ansEn": "Muhammad bin Tughlaq", "ansHi": "मुहम्मद बिन तुगलक", "eEn": "Failed due to widespread counterfeiting.", "eHi": "जाली सिक्कों के कारण योजना विफल रही।"}, {"s": "History", "qEn": "Which ruler founded the city of Fatehpur Sikri?", "qHi": "फतेहपुर सीकरी शहर किसने बसाया?", "ansEn": "Akbar (1571)", "ansHi": "अकबर (1571)", "eEn": "Houses Buland Darwaza commemorating Gujarat victory.", "eHi": "गुजरात विजय पर बुलंद दरवाज़ा बनवाया।"}, {"s": "History", "qEn": "Who defeated the Marathas in the Third Battle of Panipat (1761)?", "qHi": "पानीपत के तृतीय युद्ध (1761) में मराठों को किसने हराया?", "ansEn": "Ahmad Shah Abdali (Durrani)", "ansHi": "अहमद शाह अब्दाली", "eEn": "Marathas were led by Sadashivrao Bhau.", "eHi": "मराठा सेनापति: सदाशिवराव भाऊ।"}, {"s": "History", "qEn": "Which treaty ended the First Anglo-Maratha War (1782)?", "qHi": "प्रथम आंग्ल-मराठा युद्ध किस संधि से समाप्त हुआ?", "ansEn": "Treaty of Salbai (1782)", "ansHi": "सालबाई की संधि (1782)", "eEn": "Ensured 20 years of peace between British and Marathas.", "eHi": "20 वर्षों तक शांति बनी रही।"}, {"s": "History", "qEn": "Who passed the Vernacular Press Act (1878)?", "qHi": "वर्नाक्युलर प्रेस एक्ट (1878) किसने पारित किया?", "ansEn": "Lord Lytton (repealed by Lord Ripon, 1882)", "ansHi": "लॉर्ड लिटन (रिपन ने 1882 में रद्द किया)", "eEn": "Known as the “Gagging Act” aimed at Indian-language papers.", "eHi": "भारतीय भाषा के अखबारों पर प्रतिबंध।"}, {"s": "History", "qEn": "Who is remembered as the “Father of Local Self-Government in India”?", "qHi": "“भारत में स्थानीय स्वशासन का जनक” किसे कहा जाता है?", "ansEn": "Lord Ripon (1882 Resolution)", "ansHi": "लॉर्ड रिपन", "eEn": "Also oversaw the Ilbert Bill controversy (1883).", "eHi": "इल्बर्ट बिल विवाद इन्हीं के काल में हुआ।"}, {"s": "History", "qEn": "When was the Muslim League founded and where?", "qHi": "मुस्लिम लीग की स्थापना कब और कहाँ हुई?", "ansEn": "1906, Dhaka (Aga Khan / Salimullah)", "ansHi": "1906, ढाका", "eEn": "Followed the 1905 Partition of Bengal.", "eHi": "बंगाल विभाजन (1905) के बाद स्थापित।"}, {"s": "History", "qEn": "Who chaired the Cabinet Mission Plan (1946)?", "qHi": "कैबिनेट मिशन योजना (1946) के अध्यक्ष कौन थे?", "ansEn": "Lord Pethick-Lawrence (with Cripps & Alexander)", "ansHi": "लॉर्ड पेथिक लॉरेंस", "eEn": "Led to formation of the Constituent Assembly of India.", "eHi": "इसके आधार पर संविधान सभा बनी।"}, {"s": "History", "qEn": "Who founded the Indian Independence League and led the Ghadar movement?", "qHi": "गदर आंदोलन (1913, सैन फ्रांसिस्को) के प्रमुख संस्थापक कौन थे?", "ansEn": "Lala Hardayal & Sohan Singh Bhakna", "ansHi": "लाला हरदयाल व सोहन सिंह भकना", "eEn": "Published the weekly newspaper “Ghadar”.", "eHi": "“गदर” साप्ताहिक समाचार पत्र प्रकाशित किया।"}, {"s": "History", "qEn": "Which slogan did Subhas Chandra Bose give in Singapore (1943)?", "qHi": "सुभाष चंद्र बोस ने कौन-सा प्रसिद्ध नारा दिया?", "ansEn": "“Give me blood, and I will give you freedom” / Delhi Chalo", "ansHi": "“तुम मुझे खून दो, मैं तुम्हें आज़ादी दूँगा” / दिल्ली चलो", "eEn": "Also called Gandhi “Father of the Nation” (1944).", "eHi": "1944 में गांधीजी को “राष्ट्रपिता” कहा।"}, {"s": "History", "qEn": "Who wrote the famous history work “An Introduction to the Study of Indian History”?", "qHi": "“एन इंट्रोडक्शन टू द स्टडी ऑफ इंडियन हिस्ट्री” किसने लिखी?", "ansEn": "D.D. Kosambi (1956)", "ansHi": "डी.डी. कोसांबी", "eEn": "Pioneered Marxist interdisciplinary approach in Indian history.", "eHi": "भारतीय इतिहास में मार्क्सवादी दृष्टिकोण के अग्रदूत।"}, {"s": "Polity", "qEn": "Which Article of the Constitution covers the Uniform Civil Code?", "qHi": "समान नागरिक संहिता (UCC) किस अनुच्छेद में है?", "ansEn": "Article 44 (DPSP)", "ansHi": "अनुच्छेद 44 (नीति निदेशक तत्व)", "eEn": "Goa has long had a uniform civil code; Uttarakhand enacted one in 2024.", "eHi": "राज्य नीति के निदेशक तत्वों का हिस्सा।"}, {"s": "Polity", "qEn": "Which Article provides for Right to Free & Compulsory Education (6–14 yrs)?", "qHi": "6–14 वर्ष के बच्चों की निःशुल्क शिक्षा किस अनुच्छेद में है?", "ansEn": "Article 21A (86th Amendment, 2002)", "ansHi": "अनुच्छेद 21A (86वाँ संशोधन)", "eEn": "Implemented via the RTE Act, 2009.", "eHi": "RTE अधिनियम 2009 से लागू।"}, {"s": "Polity", "qEn": "Which Article covers Supreme Court’s power of Judicial Review / Writs?", "qHi": "मौलिक अधिकारों हेतु सुप्रीम कोर्ट की रिट शक्ति किस अनुच्छेद में है?", "ansEn": "Article 32 (High Courts: Art. 226)", "ansHi": "अनुच्छेद 32 (हाईकोर्ट: अनु. 226)", "eEn": "High Court writ jurisdiction is wider (includes legal rights too).", "eHi": "हाईकोर्ट की रिट शक्ति अधिक व्यापक है।"}, {"s": "Polity", "qEn": "Who appoints the Governor of a state?", "qHi": "राज्यपाल की नियुक्ति कौन करता है?", "ansEn": "President of India (Art. 155)", "ansHi": "भारत के राष्ट्रपति (अनुच्छेद 155)", "eEn": "Holds office during the pleasure of the President.", "eHi": "राष्ट्रपति के प्रसादपर्यन्त पद धारण करते हैं।"}, {"s": "Polity", "qEn": "Which Article covers the Impeachment of the President?", "qHi": "राष्ट्रपति पर महाभियोग किस अनुच्छेद में है?", "ansEn": "Article 61", "ansHi": "अनुच्छेद 61", "eEn": "Requires 14 days’ notice & 2/3 majority of total membership of both Houses.", "eHi": "दोनों सदनों के 2/3 कुल बहुमत से पारित।"}, {"s": "Polity", "qEn": "Which Article deals with the Comptroller & Auditor General’s duties?", "qHi": "CAG के कर्तव्य व शक्तियाँ किस अनुच्छेद में वर्णित हैं?", "ansEn": "Article 149 (Appointment: Art. 148)", "ansHi": "अनुच्छेद 149 (नियुक्ति: अनु. 148)", "eEn": "Guardian of the public purse.", "eHi": "सार्वजनिक धन का संरक्षक।"}, {"s": "Polity", "qEn": "What is the quorum required for a House of Parliament to function?", "qHi": "संसद की कार्यवाही के लिए आवश्यक गणपूर्ति (कोरम) क्या है?", "ansEn": "1/10th of total membership (Art. 100(3))", "ansHi": "कुल सदस्य संख्या का 1/10 भाग", "eEn": "Includes the presiding officer.", "eHi": "पीठासीन अधिकारी सहित।"}, {"s": "Polity", "qEn": "Which Amendment inserted “Socialist”, “Secular” & “Integrity” in Preamble?", "qHi": "प्रस्तावना में समाजवादी, पंथनिरपेक्ष व अखंडता किस संशोधन से जुड़े?", "ansEn": "42nd Amendment Act, 1976", "ansHi": "42वाँ संविधान संशोधन, 1976", "eEn": "The ONLY time the Preamble has been amended.", "eHi": "प्रस्तावना में अब तक केवल एक बार संशोधन हुआ है।"}, {"s": "Polity", "qEn": "Which committee recommended 3-tier Panchayati Raj (1957)?", "qHi": "त्रिस्तरीय पंचायती राज की सिफारिश किस समिति ने की?", "ansEn": "Balwant Rai Mehta Committee (1957)", "ansHi": "बलवंत राय मेहता समिति", "eEn": "First adopted by Nagaur, Rajasthan (2 Oct 1959).", "eHi": "पहला राज्य: राजस्थान (नागौर, 1959)।"}, {"s": "Polity", "qEn": "Who was the first Chief Election Commissioner of India?", "qHi": "भारत के पहले मुख्य निर्वाचन आयुक्त कौन थे?", "ansEn": "Sukumar Sen", "ansHi": "सुकुमार सेन", "eEn": "Conducted India’s first general elections (1951–52).", "eHi": "1951–52 के प्रथम आम चुनाव संपन्न कराए।"}, {"s": "Polity", "qEn": "Which Article grants special powers to Parliament for All-India Services?", "qHi": "नई अखिल भारतीय सेवाओं के सृजन का अधिकार किसे है?", "ansEn": "Rajya Sabha (2/3 majority, Art. 312)", "ansHi": "राज्यसभा (2/3 बहुमत, अनुच्छेद 312)", "eEn": "IAS, IPS, and IFoS are India’s three All-India Services.", "eHi": "IAS, IPS व IFoS तीन अखिल भारतीय सेवाएँ हैं।"}, {"s": "Polity", "qEn": "Which Amendment introduced the 10% EWS reservation (Arts. 15(6)/16(6))?", "qHi": "10% EWS आरक्षण किस संविधान संशोधन से लागू हुआ?", "ansEn": "103rd Amendment Act (2019)", "ansHi": "103वाँ संविधान संशोधन (2019)", "eEn": "Upheld by Supreme Court (3–2) in Janhit Abhiyan case (2022).", "eHi": "सुप्रीम कोर्ट ने 2022 में इसे वैध ठहराया।"}, {"s": "Geography", "qEn": "Which is the largest freshwater lake in India?", "qHi": "भारत की सबसे बड़ी मीठे पानी की झील कौन-सी है?", "ansEn": "Wular Lake (Jammu & Kashmir)", "ansHi": "वुलर झील (जम्मू-कश्मीर)", "eEn": "Chilika (Odisha) is the largest brackish/coastal lagoon.", "eHi": "चिल्का सबसे बड़ी खारे पानी की झील है।"}, {"s": "Geography", "qEn": "Which mountain range forms the water divide between Narmada and Tapi?", "qHi": "नर्मदा और ताप्ती के बीच जल-विभाजक कौन-सी पर्वत श्रेणी है?", "ansEn": "Satpura Range", "ansHi": "सतपुड़ा श्रेणी", "eEn": "Both flow westwards in rift valleys into the Arabian Sea.", "eHi": "दोनों भ्रंश घाटियों में पश्चिम की ओर बहती हैं।"}, {"s": "Geography", "qEn": "Where is the Indira Gandhi Canal fed from?", "qHi": "इंदिरा गांधी नहर को जल कहाँ से मिलता है?", "ansEn": "Harike Barrage (Sutlej–Beas confluence)", "ansHi": "हरिके बैराज (सतलुज-व्यास संगम)", "eEn": "World’s longest irrigation canal serving Rajasthan.", "eHi": "राजस्थान की जीवनरेखा कहलाती है।"}, {"s": "Geography", "qEn": "Which line separates North Korea and South Korea?", "qHi": "उत्तरी कोरिया और दक्षिण कोरिया के बीच की रेखा क्या है?", "ansEn": "38th Parallel North", "ansHi": "38वीं समानांतर रेखा", "eEn": "USA & Canada = 49th Parallel.", "eHi": "USA व कनाडा के बीच 49वीं समानांतर रेखा।"}, {"s": "Geography", "qEn": "Which is the deepest oceanic trench on Earth?", "qHi": "पृथ्वी की सबसे गहरी महासागरीय गर्त कौन-सी है?", "ansEn": "Mariana Trench (~11 km, Pacific)", "ansHi": "मारियाना गर्त (प्रशांत महासागर)", "eEn": "Challenger Deep is its deepest known point.", "eHi": "चैलेंजर डीप सबसे गहरा बिंदु है।"}, {"s": "Geography", "qEn": "Which plateau is known as the “Roof of the World”?", "qHi": "“विश्व की छत” किस पठार को कहा जाता है?", "ansEn": "Pamir Knot / Tibetan Plateau", "ansHi": "पामीर का पठार (तिब्बत)", "eEn": "Highest and largest plateau system globally.", "eHi": "विश्व का सबसे ऊँचा पठार क्षेत्र।"}, {"s": "MP GK", "qEn": "What is the state tree and state bird of Madhya Pradesh?", "qHi": "मध्य प्रदेश का राजकीय वृक्ष व राजकीय पक्षी क्या हैं?", "ansEn": "Banyan (Tree) · Dudhraj / Paradise Flycatcher (Bird)", "ansHi": "बरगद (वृक्ष) · दूधराज (पक्षी)", "eEn": "State animal: Hard-ground Barasingha; State flower: White Lily.", "eHi": "राजकीय पशु: बारासिंघा; पुष्प: सफेद लिली।"}, {"s": "MP GK", "qEn": "Which MP river is called the “Lifeline of Madhya Pradesh”?", "qHi": "“मध्य प्रदेश की जीवनरेखा” किस नदी को कहते हैं?", "ansEn": "Narmada River (1,077 km in MP; 1,312 km total)", "ansHi": "नर्मदा नदी (म.प्र. में 1,077 किमी)", "eEn": "Originates at Amarkantak (Anuppur); drains into Gulf of Khambhat.", "eHi": "अमरकंटक से निकलकर खंभात की खाड़ी में गिरती है।"}, {"s": "MP GK", "qEn": "Which tribe is the largest by population in Madhya Pradesh?", "qHi": "जनसंख्या की दृष्टि से म.प्र. की सबसे बड़ी जनजाति कौन-सी है?", "ansEn": "Bhil (followed by Gond)", "ansHi": "भील (उसके बाद गोंड)", "eEn": "MP has India’s largest ST population.", "eHi": "देश में सर्वाधिक अनुसूचित जनजाति आबादी म.प्र. में है।"}, {"s": "MP GK", "qEn": "Where is the Omkareshwar Jyotirlinga located?", "qHi": "ओंकारेश्वर ज्योतिर्लिंग कहाँ स्थित है?", "ansEn": "Khandwa district, MP (Mandhata island, Narmada)", "ansHi": "खंडवा ज़िला, म.प्र. (नर्मदा नदी)", "eEn": "MP has 2 of 12 Jyotirlingas: Mahakaleshwar (Ujjain) & Omkareshwar.", "eHi": "म.प्र. में 2 ज्योतिर्लिंग हैं।"}, {"s": "Environment", "qEn": "Which convention regulates hazardous waste movement across borders?", "qHi": "खतरनाक अपशिष्ट के अंतर्राष्ट्रीय परिवहन से कौन-सा कन्वेंशन जुड़ा है?", "ansEn": "Basel Convention (1989)", "ansHi": "बेसल कन्वेंशन (1989)", "eEn": "Rotterdam = prior informed consent; Stockholm = POPs.", "eHi": "स्टॉकहोम = स्थायी कार्बनिक प्रदूषक (POPs)।"}, {"s": "Environment", "qEn": "What does IPCC stand for?", "qHi": "IPCC का पूर्ण रूप क्या है?", "ansEn": "Intergovernmental Panel on Climate Change (1988)", "ansHi": "जलवायु परिवर्तन पर अंतर-सरकारी पैनल", "eEn": "Set up by WMO and UNEP; Nobel Peace Prize 2007.", "eHi": "WMO व UNEP द्वारा स्थापित।"}, {"s": "Environment", "qEn": "Which city hosted the first Earth Summit (1992)?", "qHi": "प्रथम पृथ्वी शिखर सम्मेलन (1992) कहाँ हुआ था?", "ansEn": "Rio de Janeiro, Brazil (UNCED)", "ansHi": "रियो डी जनेरियो, ब्राज़ील", "eEn": "Produced UNFCCC, CBD, UNCCD & Agenda 21.", "eHi": "UNFCCC, CBD व एजेंडा 21 यहीं से निकले।"}, {"s": "Environment", "qEn": "Which greenhouse gas is emitted heavily from paddy fields & cattle?", "qHi": "धान के खेतों व मवेशियों से मुख्यतः कौन-सी गैस निकलती है?", "ansEn": "Methane (CH4)", "ansHi": "मीथेन (CH4)", "eEn": "Higher short-term warming potential than CO2.", "eHi": "CO2 से अधिक तात्कालिक तापन क्षमता।"}, {"s": "Economy", "qEn": "What is Repo Rate?", "qHi": "रेपो दर (Repo Rate) क्या है?", "ansEn": "Rate at which RBI lends short-term funds to banks", "ansHi": "वह दर जिस पर RBI बैंकों को अल्पकालिक ऋण देता है", "eEn": "Rising repo rate cools inflation; cutting it stimulates borrowing.", "eHi": "बढ़ाने से मुद्रास्फीति नियंत्रित होती है।"}, {"s": "Economy", "qEn": "Who is the ex-officio Chairperson of NITI Aayog?", "qHi": "नीति आयोग के पदेन अध्यक्ष कौन होते हैं?", "ansEn": "Prime Minister of India", "ansHi": "भारत के प्रधानमंत्री", "eEn": "Replaced the Planning Commission on 1 January 2015.", "eHi": "1 जनवरी 2015 को योजना आयोग की जगह बना।"}, {"s": "Economy", "qEn": "What does HDI (UNDP) measure using 3 dimensions?", "qHi": "मानव विकास सूचकांक (HDI) किन 3 आयामों को मापता है?", "ansEn": "Health (life expectancy), Education, Income (GNI/capita)", "ansHi": "स्वास्थ्य, शिक्षा और आय (प्रति व्यक्ति GNI)", "eEn": "Created by Mahbub ul Haq & Amartya Sen.", "eHi": "महबूब उल हक व अमर्त्य सेन द्वारा विकसित।"}, {"s": "Economy", "qEn": "Which index is used by RBI as its primary inflation target?", "qHi": "RBI मुद्रास्फीति लक्ष्य हेतु किस सूचकांक का उपयोग करता है?", "ansEn": "CPI Combined (4% ± 2%)", "ansHi": "उपभोक्ता मूल्य सूचकांक CPI (4% ± 2%)", "eEn": "Recommended by the Urjit Patel Committee.", "eHi": "उर्जित पटेल समिति की सिफारिश पर।"}, {"s": "Economy", "qEn": "Where is the headquarters of the World Trade Organization (WTO)?", "qHi": "विश्व व्यापार संगठन (WTO) का मुख्यालय कहाँ है?", "ansEn": "Geneva, Switzerland (founded 1995)", "ansHi": "जिनेवा, स्विट्ज़रलैंड", "eEn": "Replaced GATT following the Uruguay Round.", "eHi": "GATT के स्थान पर 1995 में स्थापित।"}, {"s": "Science", "qEn": "What is the chemical formula of Ozone?", "qHi": "ओज़ोन का रासायनिक सूत्र क्या है?", "ansEn": "O3 (triatomic oxygen)", "ansHi": "O3", "eEn": "Good in stratosphere (UV shield); harmful pollutant at ground level.", "eHi": "समतापमंडल में रक्षक, सतह पर प्रदूषक।"}, {"s": "Science", "qEn": "Which vitamin helps in blood clotting?", "qHi": "रक्त का थक्का जमने में कौन-सा विटामिन सहायक है?", "ansEn": "Vitamin K (Phylloquinone)", "ansHi": "विटामिन K", "eEn": "Deficiency causes excessive bleeding.", "eHi": "कमी से अधिक रक्तस्राव होता है।"}, {"s": "Science", "qEn": "Which hormone regulates blood sugar levels?", "qHi": "रक्त शर्करा को कौन-सा हार्मोन नियंत्रित करता है?", "ansEn": "Insulin (secreted by pancreas)", "ansHi": "इंसुलिन (अग्न्याशय से)", "eEn": "Deficiency/resistance causes Diabetes mellitus.", "eHi": "कमी से मधुमेह (डायबिटीज़) होता है।"}, {"s": "Science", "qEn": "What is the largest gland in the human body?", "qHi": "मानव शरीर की सबसे बड़ी ग्रंथि कौन-सी है?", "ansEn": "Liver", "ansHi": "यकृत (लिवर)", "eEn": "Produces bile; synthesizes clotting factors.", "eHi": "पित्त रस का निर्माण करता है।"}, {"s": "Science", "qEn": "Which mirror is used in vehicle rear-view mirrors?", "qHi": "वाहनों के रियर-व्यू दर्पण में कौन-सा दर्पण लगता है?", "ansEn": "Convex Mirror (wide field of view)", "ansHi": "उत्तल दर्पण", "eEn": "Produces diminished, erect, virtual images.", "eHi": "सीधा, छोटा व विस्तृत दृश्य बनाता है।"}, {"s": "Science", "qEn": "Which phenomenon makes the sky appear blue?", "qHi": "आकाश नीला क्यों दिखाई देता है?", "ansEn": "Rayleigh Scattering of light", "ansHi": "प्रकाश का प्रकीर्णन (Scattering)", "eEn": "Shorter blue wavelengths scatter more than red.", "eHi": "नीले प्रकाश का प्रकीर्णन अधिक होता है।"}, {"s": "Science", "qEn": "Which element has the highest electrical conductivity?", "qHi": "सर्वाधिक विद्युत चालक धातु कौन-सी है?", "ansEn": "Silver (Ag), followed by Copper (Cu)", "ansHi": "चाँदी (Ag), फिर ताँबा (Cu)", "eEn": "Copper is used in wiring due to lower cost.", "eHi": "लागत के कारण तारों में ताँबा प्रयुक्त होता है।"}, {"s": "Science", "qEn": "What is the normal human body temperature?", "qHi": "सामान्य मानव शरीर का तापमान कितना होता है?", "ansEn": "37°C (98.6°F / 310 K)", "ansHi": "37°C (98.6°F / 310 K)", "eEn": "Hypothermia occurs below 35°C.", "eHi": "35°C से कम को हाइपोथर्मिया कहते हैं।"}, {"s": "Science", "qEn": "Which acid is found in the human stomach for digestion?", "qHi": "पाचन हेतु मानव आमाशय में कौन-सा अम्ल पाया जाता है?", "ansEn": "Hydrochloric Acid (HCl)", "ansHi": "हाइड्रोक्लोरिक अम्ल (HCl)", "eEn": "Activates pepsin and kills ingested microbes.", "eHi": "पेप्सिन को सक्रिय कर रोगाणु नष्ट करता है।"}, {"s": "Internal Security", "qEn": "What are the three stages of Money Laundering?", "qHi": "मनी लॉन्ड्रिंग के तीन चरण कौन-से हैं?", "ansEn": "Placement → Layering → Integration", "ansHi": "प्लेसमेंट → लेयरिंग → इंटीग्रेशन", "eEn": "Investigated in India under PMLA 2002 by the Enforcement Directorate (ED).", "eHi": "भारत में PMLA 2002 के तहत ED जाँच करती है।"}, {"s": "Internal Security", "qEn": "Which IT Act section specifically defines Cyber Terrorism?", "qHi": "IT अधिनियम की कौन-सी धारा साइबर आतंकवाद से संबंधित है?", "ansEn": "Section 66F (IT Act 2000, amended 2008)", "ansHi": "धारा 66F (IT अधिनियम 2000)", "eEn": "Sec 66D covers cheating by personation using computer resources.", "eHi": "धारा 66D प्रतिरूपण द्वारा धोखाधड़ी से जुड़ी है।"}, {"s": "Internal Security", "qEn": "Which agency is India’s national nodal body for cyber incidents?", "qHi": "साइबर सुरक्षा घटनाओं हेतु भारत की राष्ट्रीय नोडल एजेंसी कौन-सी है?", "ansEn": "CERT-In (Indian Computer Emergency Response Team)", "ansHi": "CERT-In", "eEn": "Functions under MeitY; organisations must report major incidents promptly.", "eHi": "MeitY के अंतर्गत कार्यरत।"}, {"s": "Internal Security", "qEn": "When was the National Investigation Agency (NIA) established?", "qHi": "राष्ट्रीय जाँच एजेंसी (NIA) की स्थापना कब हुई?", "ansEn": "2008 (post 26/11 Mumbai attacks)", "ansHi": "2008 (26/11 के बाद)", "eEn": "Central counter-terrorism law enforcement agency.", "eHi": "आतंकवाद विरोधी केंद्रीय एजेंसी।"}, {"s": "Internal Security", "qEn": "Which Supreme Court case issued 7 landmark Police Reforms directives?", "qHi": "किस मामले में सुप्रीम कोर्ट ने 7 पुलिस सुधार निर्देश दिए?", "ansEn": "Prakash Singh v. Union of India (2006)", "ansHi": "प्रकाश सिंह वाद (2006)", "eEn": "Recommended fixed 2-yr DGP tenure & separating investigation from law & order.", "eHi": "DGP का न्यूनतम 2 वर्ष कार्यकाल व जाँच पृथक्करण।"}, {"s": "Internal Security", "qEn": "Where in Madhya Pradesh is the Police Commissionerate system active?", "qHi": "मध्य प्रदेश में पुलिस कमिश्नरेट प्रणाली कहाँ लागू है?", "ansEn": "Bhopal and Indore (since Dec 2021)", "ansHi": "भोपाल और इंदौर (दिसंबर 2021 से)", "eEn": "Grants executive magisterial powers to police commissioners.", "eHi": "दोनों महानगरों में लागू।"}, {"s": "Internal Security", "qEn": "What is the headquarters of FATF (Financial Action Task Force)?", "qHi": "FATF का मुख्यालय कहाँ है?", "ansEn": "Paris, France (founded 1989)", "ansHi": "पेरिस, फ्रांस", "eEn": "Maintains Grey List & Black List for money laundering / terror financing.", "eHi": "ग्रे व ब्लैक लिस्ट जारी करता है।"}, {"s": "Internal Security", "qEn": "In which year was the Digital Personal Data Protection (DPDP) Act enacted?", "qHi": "डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम कब पारित हुआ?", "ansEn": "2023", "ansHi": "2023", "eEn": "Governs consent-based processing of digital personal data in India.", "eHi": "डेटा गोपनीयता से संबंधित कानून।"}, {"s": "Social Justice", "qEn": "In which year was the SC/ST (Prevention of Atrocities) Act enacted?", "qHi": "SC/ST अत्याचार निवारण अधिनियम कब बना?", "ansEn": "1989", "ansHi": "1989", "eEn": "Special courts set up for speedy trial of atrocities.", "eHi": "त्वरित सुनवाई हेतु विशेष न्यायालयों का प्रावधान।"}, {"s": "Social Justice", "qEn": "Which Amendment gave Constitutional status to NCBC (Art. 338B)?", "qHi": "राष्ट्रीय पिछड़ा वर्ग आयोग (NCBC) को संवैधानिक दर्जा किस संशोधन ने दिया?", "ansEn": "102nd Amendment Act (2018)", "ansHi": "102वाँ संशोधन (2018)", "eEn": "NCSC = Art. 338; NCST = Art. 338A (89th Amendment).", "eHi": "SC=338, ST=338A, OBC=338B।"}, {"s": "Social Justice", "qEn": "In which year was the POCSO Act enacted?", "qHi": "POCSO अधिनियम कब लागू हुआ?", "ansEn": "2012", "ansHi": "2012", "eEn": "Protects children (<18 yrs) from sexual offences.", "eHi": "18 वर्ष से कम बच्चों की सुरक्षा हेतु।"}, {"s": "Social Justice", "qEn": "In which year was the POSH Act (Workplace Sexual Harassment) enacted?", "qHi": "कार्यस्थल पर महिलाओं का यौन उत्पीड़न निवारण (POSH) अधिनियम कब बना?", "ansEn": "2013", "ansHi": "2013", "eEn": "Codified the Vishaka Guidelines (1997) into law.", "eHi": "विशाखा दिशानिर्देशों (1997) को कानून बनाया।"}, {"s": "Social Justice", "qEn": "How many disabilities are recognised under the RPwD Act 2016?", "qHi": "RPwD अधिनियम 2016 में कितनी दिव्यांगताएँ मान्यता प्राप्त हैं?", "ansEn": "21 (increased from 7 in 1995 Act)", "ansHi": "21 (पहले 7 थीं)", "eEn": "Includes acid-attack victims, Parkinson’s & blood disorders.", "eHi": "4% सरकारी नौकरी आरक्षण का प्रावधान।"}, {"s": "Social Justice", "qEn": "In which year was the National Food Security Act (NFSA) enacted?", "qHi": "राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) कब पारित हुआ?", "ansEn": "2013", "ansHi": "2013", "eEn": "Covers up to 75% rural & 50% urban population for subsidised foodgrains.", "eHi": "लक्षित PDS के तहत सस्ता अनाज।"}, {"s": "Indian Society", "qEn": "Who coined the terms “Sanskritisation” and “Dominant Caste”?", "qHi": "“संस्कृतिकरण” और “प्रबल जाति” शब्द किसने दिए?", "ansEn": "M.N. Srinivas", "ansHi": "एम.एन. श्रीनिवास", "eEn": "Key sociological concepts in studying caste mobility in India.", "eHi": "जातिगत गतिशीलता के अध्ययन की प्रमुख अवधारणाएँ।"}, {"s": "Indian Society", "qEn": "What was India’s Sex Ratio & Literacy Rate in Census 2011?", "qHi": "जनगणना 2011 में भारत का लिंगानुपात व साक्षरता दर क्या थी?", "ansEn": "Sex Ratio: 943 · Literacy: 74.04%", "ansHi": "लिंगानुपात: 943 · साक्षरता: 74.04%", "eEn": "MP 2011: Sex Ratio 931, Literacy 69.32%.", "eHi": "म.प्र. (2011): लिंगानुपात 931, साक्षरता 69.32%।"}, {"s": "Paper II B", "qEn": "What is the empirical formula connecting Mean, Median & Mode?", "qHi": "माध्य, माध्यिका व बहुलक का संबंध सूत्र क्या है?", "ansEn": "Mode = 3·Median − 2·Mean", "ansHi": "बहुलक = 3·माध्यिका − 2·माध्य", "eEn": "High-frequency MPSI Mains Paper II Part B shortcut.", "eHi": "पेपर II भाग B का महत्वपूर्ण सूत्र।"}, {"s": "Paper II B", "qEn": "What is the 2-year difference between CI and SI on principal P at R%?", "qHi": "मूलधन P व दर R% पर 2 वर्ष के CI व SI का अंतर क्या होगा?", "ansEn": "P × (R / 100)²", "ansHi": "P × (R / 100)²", "eEn": "3-year difference = P(R/100)² × (3 + R/100).", "eHi": "3 वर्ष का अंतर = P(R/100)²(3 + R/100)।"}, {"s": "Paper II B", "qEn": "If an item sells at +x% profit and another at −x% loss at the same SP, net result?", "qHi": "समान विक्रय मूल्य पर x% लाभ व x% हानि हो तो कुल परिणाम?", "ansEn": "Always a LOSS of (x² / 100)%", "ansHi": "हमेशा (x² / 100)% की हानि", "eEn": "Example: +20% and −20% = 4% net loss.", "eHi": "उदाहरण: +20% और −20% = 4% हानि।"}, {"s": "Paper II B", "qEn": "What is the probability of getting a sum of 7 when rolling two dice?", "qHi": "दो पासे फेंकने पर योग 7 आने की प्रायिकता क्या है?", "ansEn": "6 / 36 = 1 / 6", "ansHi": "6 / 36 = 1 / 6", "eEn": "Sum 7 is the most frequent outcome (1+6, 2+5, 3+4, 4+3, 5+2, 6+1).", "eHi": "कुल 36 परिणामों में से 6 अनुकूल।"}, {"s": "Paper II B", "qEn": "What angle corresponds to 1% in a Pie Chart?", "qHi": "पाई चार्ट में 1% कितने डिग्री के बराबर होता है?", "ansEn": "3.6° (100% = 360°)", "ansHi": "3.6° (100% = 360°)", "eEn": "Convert degrees→%: × 5/18. Convert %→degrees: × 18/5.", "eHi": "डिग्री से %: × 5/18।"}, {"s": "Paper II B", "qEn": "What is the volume of a cone compared to a cylinder of equal base & height?", "qHi": "समान आधार व ऊँचाई वाले शंकु का आयतन बेलन से कितना होता है?", "ansEn": "Exactly 1/3 (⅓ πr²h)", "ansHi": "ठीक एक-तिहाई (⅓ πr²h)", "eEn": "Slant height l = √(r² + h²); curved surface area = πrl.", "eHi": "वक्रपृष्ठ क्षेत्रफल = πrl।"}, {"s": "Paper II B", "qEn": "What is the formula for the angle between clock hands at H:M?", "qHi": "H:M समय पर घड़ी की सुइयों के बीच का कोण सूत्र क्या है?", "ansEn": "|30H − 5.5M| degrees", "ansHi": "|30H − 5.5M| डिग्री", "eEn": "If result >180°, subtract from 360° for the smaller angle.", "eHi": "यदि मान 180° से अधिक हो तो 360° से घटाएँ।"}, {"s": "Paper II B", "qEn": "How many odd days are there in 100, 200, 300 and 400 years?", "qHi": "100, 200, 300 व 400 वर्षों में कितने विषम दिन होते हैं?", "ansEn": "5, 3, 1, and 0 odd days respectively", "ansHi": "क्रमशः 5, 3, 1 और 0 विषम दिन", "eEn": "Every 400-year cycle repeats the exact calendar.", "eHi": "हर 400 वर्ष में कैलेंडर दोहराया जाता है।"}, {"s": "Paper II B", "qEn": "What is the sum of positions of opposite alphabet letters (A↔Z)?", "qHi": "विपरीत वर्णमाला अक्षरों (A↔Z) के स्थानों का योग कितना होता है?", "ansEn": "27 (e.g., A=1, Z=26 → 1+26=27)", "ansHi": "27 (जैसे A=1, Z=26 → 27)", "eEn": "Paired with EJOTY (5,10,15,20,25) for instant coding-decoding.", "eHi": "कोडिंग-डिकोडिंग के लिए EJOTY याद रखें।"}, {"s": "Paper II B", "qEn": "What is the net discount of two successive discounts of 20% and 10%?", "qHi": "20% और 10% की दो क्रमिक छूटों की समतुल्य छूट?", "ansEn": "28% (20 + 10 − 2)", "ansHi": "28% (20 + 10 − 2)", "eEn": "Formula: d1 + d2 − (d1×d2)/100.", "eHi": "सूत्र: d1 + d2 − (d1×d2)/100।"}, {"s": "Paper II B", "qEn": "What is the diagonal length of a cube with side a?", "qHi": "भुजा a वाले घन के विकर्ण की लंबाई क्या होती है?", "ansEn": "a√3 (face diagonal = a√2)", "ansHi": "a√3 (फलक विकर्ण = a√2)", "eEn": "Total surface area of cube = 6a²; Volume = a³.", "eHi": "कुल पृष्ठीय क्षेत्रफल = 6a²; आयतन = a³।"}, {"s": "Paper II B", "qEn": "What is the median of 12, 4, 8, 15, 6?", "qHi": "12, 4, 8, 15, 6 की माध्यिका क्या है?", "ansEn": "8 (sorted: 4, 6, 8, 12, 15)", "ansHi": "8 (बढ़ता क्रम: 4, 6, 8, 12, 15)", "eEn": "Always sort ascending before selecting the middle term.", "eHi": "पहले बढ़ते क्रम में व्यवस्थित करें।"}, {"s": "Paper II B", "qEn": "How many face cards are in a standard 52-card deck?", "qHi": "ताश की 52 पत्तों की गड्डी में कितने फेस कार्ड होते हैं?", "ansEn": "12 (4 Jacks, 4 Queens, 4 Kings)", "ansHi": "12 (4 गुलाम, 4 बेगम, 4 बादशाह)", "eEn": "P(face card) = 12/52 = 3/13.", "eHi": "फेस कार्ड की प्रायिकता = 12/52 = 3/13।"}, {"s": "Paper II B", "qEn": "How do you convert km/h to m/s quickly?", "qHi": "किमी/घंटा को मीटर/सेकंड में कैसे बदलते हैं?", "ansEn": "Multiply by 5/18 (reverse: × 18/5)", "ansHi": "5/18 से गुणा करें (उल्टा: × 18/5)", "eEn": "Example: 72 km/h = 72 × 5/18 = 20 m/s.", "eHi": "उदाहरण: 72 किमी/घंटा = 20 मी./से.।"}, {"s": "Sci & Tech", "qEn": "What is the aim of ISRO’s Aditya-L1 mission?", "qHi": "ISRO के आदित्य-L1 मिशन का उद्देश्य क्या है?", "ansEn": "Study the Sun from Lagrange Point L1 (~1.5M km)", "ansHi": "सूर्य का अध्ययन (L1 बिंदु से)", "eEn": "India’s first space-based solar observatory (launched Sep 2023).", "eHi": "भारत की पहली अंतरिक्ष-आधारित सौर वेधशाला।"}, {"s": "Sci & Tech", "qEn": "What does CRISPR-Cas9 enable in biotechnology?", "qHi": "जैव प्रौद्योगिकी में CRISPR-Cas9 क्या करता है?", "ansEn": "Precision gene editing (“molecular scissors”)", "ansHi": "सटीक जीन संपादन (आणविक कैंची)", "eEn": "Nobel Prize in Chemistry 2020 (Charpentier & Doudna).", "eHi": "2020 में रसायन का नोबेल मिला।"}, {"s": "Sci & Tech", "qEn": "What is India’s regional satellite navigation system called?", "qHi": "भारत की क्षेत्रीय नेविगेशन प्रणाली का नाम क्या है?", "ansEn": "NavIC (IRNSS — 7 satellites)", "ansHi": "नाविक (NavIC / IRNSS)", "eEn": "Covers India and ~1,500 km around its borders.", "eHi": "भारत व सीमाओं के 1,500 किमी आसपास सेवा।"}, {"s": "Environment", "qEn": "What is India’s Panchamrit target for non-fossil electricity by 2030?", "qHi": "2030 तक गैर-जीवाश्म ऊर्जा हेतु भारत का पंचामृत लक्ष्य?", "ansEn": "500 GW capacity & 50% energy from renewables", "ansHi": "500 GW क्षमता व 50% नवीकरणीय ऊर्जा", "eEn": "Net-zero emissions target year: 2070 (COP26 Glasgow).", "eHi": "नेट-ज़ीरो लक्ष्य वर्ष: 2070।"}, {"s": "Environment", "qEn": "What does EIA stand for in environmental governance?", "qHi": "पर्यावरण में EIA का पूर्ण रूप क्या है?", "ansEn": "Environmental Impact Assessment", "ansHi": "पर्यावरणीय प्रभाव आकलन", "eEn": "Mandatory for specified industrial/infrastructure projects under EPA 1986.", "eHi": "EPA 1986 के अंतर्गत प्रमुख परियोजनाओं हेतु अनिवार्य।"}, {"s": "Environment", "qEn": "Which Indian city houses the National Biodiversity Authority (NBA)?", "qHi": "राष्ट्रीय जैव विविधता प्राधिकरण (NBA) का मुख्यालय कहाँ है?", "ansEn": "Chennai (under Biological Diversity Act, 2002)", "ansHi": "चेन्नई (जैव विविधता अधिनियम 2002)", "eEn": "Statutory body under MoEFCC.", "eHi": "MoEFCC के अंतर्गत वैधानिक निकाय।"}, {"s": "Environment", "qEn": "What is the target of India’s revised NCAP (2022)?", "qHi": "संशोधित NCAP (2022) का मुख्य लक्ष्य क्या है?", "ansEn": "40% reduction in PM10 by 2025–26 (vs 2017 base)", "ansHi": "2025–26 तक PM10 में 40% कमी", "eEn": "Originally launched Jan 2019 targeting 20–30% by 2024.", "eHi": "मूल लक्ष्य 20–30% था।"}, {"s": "Polity", "qEn": "Which Schedule deals with allocation of Rajya Sabha seats?", "qHi": "राज्यसभा सीटों का आवंटन किस अनुसूची में है?", "ansEn": "4th Schedule", "ansHi": "चौथी अनुसूची", "eEn": "UP has the highest share (31 seats).", "eHi": "उत्तर प्रदेश की सर्वाधिक 31 सीटें हैं।"}, {"s": "Polity", "qEn": "Which Article ensures free legal aid to the poor (DPSP)?", "qHi": "गरीबों को निःशुल्क कानूनी सहायता किस अनुच्छेद में है?", "ansEn": "Article 39A (added by 42nd Amdt, 1976)", "ansHi": "अनुच्छेद 39A (42वाँ संशोधन)", "eEn": "Implemented via NALSA (Legal Services Authorities Act, 1987).", "eHi": "NALSA द्वारा लागू किया जाता है।"}, {"s": "Economy", "qEn": "What is Fiscal Deficit?", "qHi": "राजकोषीय घाटा क्या होता है?", "ansEn": "Total Expenditure − Total Receipts (excl. borrowings)", "ansHi": "कुल व्यय − कुल प्राप्तियाँ (उधार छोड़कर)", "eEn": "Indicates the government’s total borrowing requirement for the year.", "eHi": "सरकार की कुल उधार आवश्यकता दर्शाता है।"}].map(function(x,i){return {id:'ol_'+i,s:x.s,group:'Rapid One-Liners (Built-in)',qEn:x.qEn,qHi:x.qHi,ansEn:x.ansEn,ansHi:x.ansHi,eEn:x.eEn,eHi:x.eHi};});

  // ---------- App State ----------
  var state = {
    mode: 'flash',
    allQ: [],
    // Flashcards
    fSrc: 'all',
    fGroup: '__ALL__',
    fDeck: [],
    fIdx: 0,
    fFlip: false,
    // Mnemonics
    mCat: 'All',
    mQuery: '',
    mOpen: {},
    mShowForm: false,
    // Drills
    dKind: 'chrono', // 'chrono' | 'match'
    cSetIdx: 0,
    cPool: [],
    cPicked: [],
    cChecked: false,
    mSetIdx: 0,
    mLeft: [],
    mRight: [],
    mSelL: null,
    mSelR: null,
    mDone: {},
    mBadPair: null,
    mScore: 0,
    mTries: 0,
    // One-Liners
    oSrc: 'all',
    oGroup: '__ALL__',
    oDeck: [],
    oIdx: 0,
    oRev: false,
    oGot: 0
  };

  var overlayEl = null;

  function ensureOverlay(){
    if(overlayEl) return overlayEl;
    injectStyles();
    var div = document.createElement('div');
    div.id = 'lmOverlay';
    div.className = 'lm-overlay';
    div.innerHTML =
      '<div class="lm-top">'
      + '<button type="button" class="lm-btn" id="lmClose">←</button>'
      + '<div class="lm-tabs">'
      +   '<button type="button" class="lm-tab" data-lm="flash">Flashcards</button>'
      +   '<button type="button" class="lm-tab" data-lm="mnem">Mnemonics</button>'
      +   '<button type="button" class="lm-tab" data-lm="drill">Match &amp; Timeline</button>'
      +   '<button type="button" class="lm-tab" data-lm="one">One-Liners</button>'
      + '</div>'
      + '<button type="button" class="lm-btn" id="lmLang">EN/हिं</button>'
      + '</div>'
      + '<div class="lm-body" id="lmBody"></div>';
    document.body.appendChild(div);
    overlayEl = div;

    div.querySelector('#lmClose').addEventListener('click', closeMode);
    div.querySelector('#lmLang').addEventListener('click', function(){
      var mainLg = document.getElementById('lgBtn');
      if(mainLg) mainLg.click();
      setTimeout(render, 40);
    });
    div.querySelectorAll('.lm-tab').forEach(function(b){
      b.addEventListener('click', function(){
        state.mode = b.getAttribute('data-lm');
        render();
      });
    });
    document.addEventListener('keydown', onKey);
    return div;
  }

  function onKey(e){
    if(!overlayEl || !overlayEl.classList.contains('open')) return;
    if(e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
    if(e.key === 'Escape'){ closeMode(); return; }
    if(state.mode === 'flash' && state.fDeck.length){
      if(e.code === 'Space'){ e.preventDefault(); state.fFlip = !state.fFlip; render(); }
      else if(state.fFlip && ['1','2','3','4'].indexOf(e.key) >= 0){ handleFlashRate(Number(e.key)); }
      else if(e.key === 'ArrowRight'){ state.fIdx = (state.fIdx + 1) % state.fDeck.length; state.fFlip = false; render(); }
      else if(e.key === 'ArrowLeft'){ state.fIdx = (state.fIdx - 1 + state.fDeck.length) % state.fDeck.length; state.fFlip = false; render(); }
    } else if(state.mode === 'one' && state.oDeck.length){
      if(e.code === 'Space'){ e.preventDefault(); state.oRev = !state.oRev; render(); }
      else if(e.key === 'ArrowRight'){ state.oIdx = (state.oIdx + 1) % state.oDeck.length; state.oRev = false; render(); }
    }
  }

  function openMode(mode){
    ensureOverlay();
    state.allQ = collectAllQuestions();
    state.mode = mode || 'flash';
    if(!state.fDeck.length) rebuildFlashDeck();
    if(!state.oDeck.length) rebuildOneDeck();
    if(!state.cPool.length) initChrono(state.cSetIdx);
    if(!state.mLeft.length) initMatch(state.mSetIdx);
    overlayEl.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }

  function closeMode(){
    if(overlayEl) overlayEl.classList.remove('open');
    document.body.style.overflow = '';
    updateHomeBadges();
  }

  function getGroups(all){
    var m = {};
    all.forEach(function(q){ m[q.group] = (m[q.group] || 0) + 1; });
    return Object.keys(m).sort().map(function(k){ return { name: k, count: m[k] }; });
  }

  function filterSource(src, group){
    var all = state.allQ;
    var base = all;
    if(src === 'due') base = getDueIds(all);
    else if(src === 'bm') base = getBookmarked(all);
    else if(src === 'wrong') base = getMistakes(all);
    if(group && group !== '__ALL__') base = base.filter(function(q){ return q.group === group; });
    return base;
  }

  function rebuildFlashDeck(){
    var pool = filterSource(state.fSrc, state.fGroup);
    state.fDeck = shuffle(pool).slice(0, 60);
    state.fIdx = 0;
    state.fFlip = false;
  }
  function handleFlashRate(q){
    var card = state.fDeck[state.fIdx];
    if(!card) return;
    rateSM2(card.id, q);
    if(q === 1){
      // Re-insert shortly in current session
      var ins = Math.min(state.fDeck.length, state.fIdx + 3);
      state.fDeck.splice(ins, 0, card);
    }
    state.fIdx += 1;
    if(state.fIdx >= state.fDeck.length) state.fIdx = state.fDeck.length;
    state.fFlip = false;
    render();
  }

  function rebuildOneDeck(){
    var pool = filterSource(state.oSrc, state.oGroup);
    if(state.oSrc === 'all' && state.oGroup === '__ALL__'){
      pool = BUILTIN_ONELINERS.concat(pool);
    } else if(state.oGroup === 'Rapid One-Liners (Built-in)'){
      pool = BUILTIN_ONELINERS.slice();
    }
    state.oDeck = shuffle(pool).slice(0, 120);
    state.oIdx = 0;
    state.oRev = false;
    state.oGot = 0;
  }

  function initChrono(idx){
    state.cSetIdx = (idx + CHRONOLOGY_SETS.length) % CHRONOLOGY_SETS.length;
    var set = CHRONOLOGY_SETS[state.cSetIdx];
    state.cPool = shuffle(set.items.map(function(it, i){ return { orig: i, en: it.en, hi: it.hi, yr: it.yr }; }));
    state.cPicked = [];
    state.cChecked = false;
  }

  function initMatch(idx){
    state.mSetIdx = (idx + MATCH_SETS.length) % MATCH_SETS.length;
    var set = MATCH_SETS[state.mSetIdx];
    state.mLeft = shuffle(set.pairs.map(function(p, i){ return { id: i, en: p.l, hi: p.lh }; }));
    state.mRight = shuffle(set.pairs.map(function(p, i){ return { id: i, en: p.r, hi: p.rh }; }));
    state.mSelL = null; state.mSelR = null;
    state.mDone = {}; state.mBadPair = null;
    state.mScore = 0; state.mTries = 0;
  }

  // ---------- Renderers ----------
  function render(){
    if(!overlayEl) return;
    overlayEl.querySelector('#lmLang').textContent = isHi() ? 'EN' : 'हिं';
    overlayEl.querySelectorAll('.lm-tab').forEach(function(b){
      b.classList.toggle('on', b.getAttribute('data-lm') === state.mode);
      var k = b.getAttribute('data-lm');
      if(k === 'flash') b.textContent = t('Flashcards','फ्लैशकार्ड');
      if(k === 'mnem') b.textContent = t('Mnemonics','स्मृति ट्रिक्स');
      if(k === 'drill') b.textContent = t('Match & Timeline','मिलान व कालक्रम');
      if(k === 'one') b.textContent = t('One-Liners','वन-लाइनर');
    });
    var body = overlayEl.querySelector('#lmBody');
    if(state.mode === 'flash') renderFlash(body);
    else if(state.mode === 'mnem') renderMnem(body);
    else if(state.mode === 'drill') renderDrill(body);
    else renderOne(body);
  }

  function renderFlash(body){
    var groups = getGroups(state.allQ);
    var dueN = getDueIds(state.allQ).length;
    var bmN = getBookmarked(state.allQ).length;
    var wN = getMistakes(state.allQ).length;
    var stats = getStats();

    var html = '<div class="lm-row">'
      + [['due', t('Due','देय') + ' ('+dueN+')'], ['bm', t('Bookmarks','बुकमार्क') + ' ('+bmN+')'], ['wrong', t('Mistakes','गलतियाँ') + ' ('+wN+')'], ['all', t('All','सभी') + ' ('+state.allQ.length+')']]
        .map(function(p){ return '<button type="button" class="lm-pill'+(state.fSrc===p[0]?' on':'')+'" data-fsrc="'+p[0]+'">'+esc(p[1])+'</button>'; }).join('')
      + '</div>'
      + '<div class="lm-row">'
      + '<select class="lm-select" id="lmFGroup"><option value="__ALL__">'+esc(t('All loaded subjects/units','सभी लोड विषय/यूनिट'))+'</option>'
      + groups.map(function(g){ return '<option value="'+esc(g.name)+'"'+(state.fGroup===g.name?' selected':'')+'>'+esc(g.name)+' ('+g.count+')</option>'; }).join('')
      + '</select>'
      + '<button type="button" class="lm-btn" id="lmFShuffle">↻ '+esc(t('Shuffle','शफ़ल'))+'</button>'
      + '<span style="margin-left:auto;font-size:12px;color:var(--muted)">'+esc(t('Today: ','आज: '))+stats.flash+'</span>'
      + '</div>';

    if(!state.fDeck.length){
      html += '<div class="lm-card lm-empty">'+esc(t('No cards in this pool yet. Try switching to “All” or open a subject bank on the home screen first.','इस पूल में अभी कोई कार्ड नहीं है। “सभी” चुनें या पहले होम स्क्रीन से कोई विषय बैंक खोलें।'))+'</div>';
      body.innerHTML = html;
      bindFlashTop(body);
      return;
    }
    if(state.fIdx >= state.fDeck.length){
      html += '<div class="lm-card lm-empty">'
        + '<h3 style="margin:0 0 6px;color:var(--text)">'+esc(t('Session complete!','सत्र पूरा हुआ!'))+'</h3>'
        + '<p style="margin:0 0 14px">'+esc(t('All cards in this deck were reviewed and scheduled with SM-2.','इस डेक के सभी कार्ड दोहराए गए और SM-2 से शेड्यूल किए गए।'))+'</p>'
        + '<button type="button" class="lm-btn pri" id="lmFRestart">'+esc(t('Start another round','नया दौर शुरू करें'))+'</button></div>';
      body.innerHTML = html;
      bindFlashTop(body);
      var rs = body.querySelector('#lmFRestart');
      if(rs) rs.addEventListener('click', function(){ rebuildFlashDeck(); render(); });
      return;
    }

    var c = state.fDeck[state.fIdx];
    html += '<div style="font-size:12px;color:var(--muted);margin-bottom:8px;display:flex;justify-content:space-between">'
      + '<span>'+esc(t('Card ','कार्ड '))+(state.fIdx+1)+' / '+state.fDeck.length+'</span>'
      + '<span>'+esc(c.s)+'</span></div>'
      + '<div class="lm-card lm-flash" id="lmFCard">';
    if(!state.fFlip){
      html += '<div class="lm-meta">'+esc(t('Tap or press Space to reveal answer','उत्तर देखने के लिए टैप करें या Space दबाएँ'))+'</div>'
        + '<p class="lm-q">'+esc(t(c.qEn, c.qHi))+'</p>';
      if(c.qHi && c.qEn && c.qHi !== c.qEn){
        html += '<p class="lm-q-sub">'+esc(isHi() ? c.qEn : c.qHi)+'</p>';
      }
    } else {
      html += '<div class="lm-meta">'+esc(t('Answer & Key Explanation','उत्तर एवं मुख्य व्याख्या'))+'</div>'
        + '<p class="lm-ans">✓ '+esc(t(c.ansEn, c.ansHi))+'</p>';
      var expTxt = t(c.eEn, c.eHi);
      if(expTxt) html += '<p class="lm-exp">'+esc(expTxt)+'</p>';
      else html += '<p class="lm-exp" style="color:var(--muted)">'+esc(t('No explanation stored for this item yet.','इस प्रश्न की व्याख्या उपलब्ध नहीं है।'))+'</p>';
    }
    html += '</div>';

    if(state.fFlip){
      html += '<div class="lm-rate">'
        + '<button type="button" class="lm-btn bad" data-q="1"><b>'+esc(t('Again','फिर से'))+'</b><small>'+previewInterval(c.id,1)+'</small></button>'
        + '<button type="button" class="lm-btn warn" data-q="2"><b>'+esc(t('Hard','कठिन'))+'</b><small>'+previewInterval(c.id,2)+'</small></button>'
        + '<button type="button" class="lm-btn ok" data-q="3"><b>'+esc(t('Good','अच्छा'))+'</b><small>'+previewInterval(c.id,3)+'</small></button>'
        + '<button type="button" class="lm-btn pri" data-q="4"><b>'+esc(t('Easy','आसान'))+'</b><small>'+previewInterval(c.id,4)+'</small></button>'
        + '</div>'
        + '<div class="lm-hint">'+esc(t('Shortcuts: Space = flip · 1–4 = rate · ←/→ = skip','शॉर्टकट: Space = पलटें · 1–4 = रेट करें · ←/→ = आगे/पीछे'))+'</div>';
    } else {
      html += '<div class="lm-row" style="justify-content:space-between;margin-top:12px">'
        + '<button type="button" class="lm-btn" id="lmFPrev">← '+esc(t('Prev','पिछला'))+'</button>'
        + '<button type="button" class="lm-btn pri" id="lmFFlipBtn">'+esc(t('Show Answer','उत्तर देखें'))+'</button>'
        + '<button type="button" class="lm-btn" id="lmFNext">'+esc(t('Skip','आगे'))+' →</button>'
        + '</div>';
    }

    body.innerHTML = html;
    bindFlashTop(body);
    body.querySelector('#lmFCard').addEventListener('click', function(){ state.fFlip = !state.fFlip; render(); });
    var fb = body.querySelector('#lmFFlipBtn');
    if(fb) fb.addEventListener('click', function(){ state.fFlip = true; render(); });
    var pv = body.querySelector('#lmFPrev');
    if(pv) pv.addEventListener('click', function(){ state.fIdx = (state.fIdx - 1 + state.fDeck.length) % state.fDeck.length; state.fFlip = false; render(); });
    var nx = body.querySelector('#lmFNext');
    if(nx) nx.addEventListener('click', function(){ state.fIdx = (state.fIdx + 1) % state.fDeck.length; state.fFlip = false; render(); });
    body.querySelectorAll('[data-q]').forEach(function(b){
      b.addEventListener('click', function(){ handleFlashRate(Number(b.getAttribute('data-q'))); });
    });
  }

  function bindFlashTop(body){
    body.querySelectorAll('[data-fsrc]').forEach(function(b){
      b.addEventListener('click', function(){ state.fSrc = b.getAttribute('data-fsrc'); rebuildFlashDeck(); render(); });
    });
    var sel = body.querySelector('#lmFGroup');
    if(sel) sel.addEventListener('change', function(){ state.fGroup = sel.value; rebuildFlashDeck(); render(); });
    var sh = body.querySelector('#lmFShuffle');
    if(sh) sh.addEventListener('click', function(){ rebuildFlashDeck(); render(); });
  }

  function renderMnem(body){
    var custom = getCustomMnemonics();
    var all = custom.concat(BUILTIN_MNEMONICS);
    var cats = ['All', 'Custom', 'Polity', 'History', 'Geography', 'Environment', 'Economy', 'Science'];
    var q = state.mQuery.trim().toLowerCase();
    var filtered = all.filter(function(m){
      if(state.mCat === 'Custom' && !m.custom) return false;
      if(state.mCat !== 'All' && state.mCat !== 'Custom' && m.cat !== state.mCat) return false;
      if(!q) return true;
      return (m.title+' '+(m.titleHi||'')+' '+m.hook+' '+(m.hookHi||'')+' '+m.body+' '+(m.bodyHi||'')).toLowerCase().indexOf(q) >= 0;
    });

    var html = '<div class="lm-row">'
      + cats.map(function(c){ return '<button type="button" class="lm-pill'+(state.mCat===c?' on':'')+'" data-mcat="'+c+'">'+esc(c)+'</button>'; }).join('')
      + '</div>'
      + '<div class="lm-row">'
      + '<input class="lm-input" id="lmMSearch" placeholder="'+esc(t('Search mnemonics (EN/HI)...','ट्रिक्स खोजें (EN/HI)...'))+'" value="'+esc(state.mQuery)+'">'
      + '<button type="button" class="lm-btn pri" id="lmMAddBtn">'+(state.mShowForm ? '× '+esc(t('Close','बंद करें')) : '+ '+esc(t('Add Custom','अपनी ट्रिक जोड़ें')))+'</button>'
      + '</div>';

    if(state.mShowForm){
      html += '<div class="lm-card" style="margin-bottom:12px">'
        + '<div class="lm-row"><input class="lm-input" id="cmTitle" placeholder="'+esc(t('Title (e.g., Mughal Emperors)','शीर्षक'))+'">'
        + '<select class="lm-select" id="cmCat"><option>History</option><option>Polity</option><option>Environment</option><option>Economy</option><option>Other</option></select></div>'
        + '<div class="lm-row"><input class="lm-input" id="cmHook" placeholder="'+esc(t('Memory Hook / Acronym (e.g., BHAJSA)','ट्रिक / संक्षिप्त रूप'))+'"></div>'
        + '<textarea class="lm-ta" id="cmBody" placeholder="'+esc(t('Breakdown & key notes...','विवरण व मुख्य बिंदु...'))+'"></textarea>'
        + '<div class="lm-row" style="margin-top:8px;margin-bottom:0">'
        + '<button type="button" class="lm-btn pri" id="cmSave">'+esc(t('Save Mnemonic','सेव करें'))+'</button>'
        + '</div></div>';
    }

    if(!filtered.length){
      html += '<div class="lm-card lm-empty">'+esc(t('No matching mnemonics found. Try adding your own!','कोई ट्रिक नहीं मिली। अपनी नई ट्रिक जोड़ें!'))+'</div>';
    } else {
      html += '<div class="lm-mnem-grid">' + filtered.map(function(m){
        var open = !!state.mOpen[m.id];
        return '<div class="lm-mcard" data-mid="'+esc(m.id)+'">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px">'
          + '<span class="lm-meta" style="margin:0">'+esc(m.custom ? 'Custom · ' + m.cat : m.cat)+'</span>'
          + (m.custom ? '<button type="button" class="lm-btn bad" style="padding:2px 7px;font-size:11px" data-mdel="'+esc(m.id)+'">×</button>' : '')
          + '</div>'
          + '<div style="font-weight:700;font-size:14.5px;margin-top:4px">'+esc(t(m.title, m.titleHi))+'</div>'
          + '<div class="lm-hook">'+esc(t(m.hook, m.hookHi))+'</div>'
          + (open ? '<p class="lm-exp" style="margin-top:6px">'+esc(t(m.body, m.bodyHi))+'</p>'
                  : '<div style="font-size:12px;color:var(--muted)">'+esc(t('Tap to reveal breakdown','विवरण देखने के लिए टैप करें'))+'</div>')
          + '</div>';
      }).join('') + '</div>';
    }

    body.innerHTML = html;
    body.querySelectorAll('[data-mcat]').forEach(function(b){
      b.addEventListener('click', function(){ state.mCat = b.getAttribute('data-mcat'); render(); });
    });
    var sr = body.querySelector('#lmMSearch');
    if(sr) sr.addEventListener('input', function(){ state.mQuery = sr.value; render(); var el = body.querySelector('#lmMSearch'); if(el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
    var ab = body.querySelector('#lmMAddBtn');
    if(ab) ab.addEventListener('click', function(){ state.mShowForm = !state.mShowForm; render(); });
    var sv = body.querySelector('#cmSave');
    if(sv) sv.addEventListener('click', function(){
      var ti = (body.querySelector('#cmTitle').value || '').trim();
      var hk = (body.querySelector('#cmHook').value || '').trim();
      var bd = (body.querySelector('#cmBody').value || '').trim();
      var ct = body.querySelector('#cmCat').value || 'Other';
      if(!ti || !hk) return;
      var list = getCustomMnemonics();
      list.unshift({ id: 'cm_' + Date.now(), custom: true, cat: ct, title: ti, hook: hk, body: bd || hk });
      saveCustomMnemonics(list);
      state.mShowForm = false;
      state.mCat = 'All';
      render();
    });
    body.querySelectorAll('[data-mdel]').forEach(function(b){
      b.addEventListener('click', function(e){
        e.stopPropagation();
        var id = b.getAttribute('data-mdel');
        saveCustomMnemonics(getCustomMnemonics().filter(function(x){ return x.id !== id; }));
        render();
      });
    });
    body.querySelectorAll('[data-mid]').forEach(function(card){
      card.addEventListener('click', function(){
        var id = card.getAttribute('data-mid');
        state.mOpen[id] = !state.mOpen[id];
        render();
      });
    });
  }

  function renderDrill(body){
    var html = '<div class="lm-row">'
      + '<button type="button" class="lm-pill'+(state.dKind==='chrono'?' on':'')+'" data-dk="chrono">'+esc(t('Chronology Drill','कालक्रम अभ्यास'))+'</button>'
      + '<button type="button" class="lm-pill'+(state.dKind==='match'?' on':'')+'" data-dk="match">'+esc(t('Match-the-Pair','जोड़ी मिलान'))+'</button>'
      + '</div>';
    if(state.dKind === 'chrono'){
      var set = CHRONOLOGY_SETS[state.cSetIdx];
      html += '<div class="lm-row">'
        + '<select class="lm-select" id="lmCSet">'
        + CHRONOLOGY_SETS.map(function(s, i){ return '<option value="'+i+'"'+(i===state.cSetIdx?' selected':'')+'>'+esc(t(s.title, s.titleHi))+'</option>'; }).join('')
        + '</select>'
        + '<button type="button" class="lm-btn" id="lmCReset">↻ '+esc(t('Reset','रीसेट'))+'</button>'
        + '<button type="button" class="lm-btn" id="lmCNext">'+esc(t('Next Set','अगला सेट'))+' →</button>'
        + '</div>'
        + '<div class="lm-card">'
        + '<div class="lm-meta">'+esc(t('Tap items from EARLIEST to LATEST','सबसे पहले से सबसे बाद के क्रम में टैप करें'))+'</div>';

      if(state.cPicked.length){
        html += '<div style="margin-bottom:12px"><div style="font-size:11.5px;color:var(--muted);margin-bottom:6px">'+esc(t('Your order:','आपका क्रम:'))+'</div>'
          + state.cPicked.map(function(it, pos){
            var cls = 'lm-chrono-item sel';
            if(state.cChecked) cls = 'lm-chrono-item ' + (it.orig === pos ? 'ok' : 'bad');
            return '<div class="'+cls+'" data-cunpick="'+pos+'">'
              + '<div style="display:flex;align-items:center;gap:10px"><span class="lm-order-num">'+(pos+1)+'</span>'
              + '<span>'+esc(t(it.en, it.hi))+'</span></div>'
              + (state.cChecked ? '<b style="font-size:12px">'+esc(it.yr)+'</b>' : '<span style="font-size:12px;color:var(--muted)">×</span>')
              + '</div>';
          }).join('') + '</div>';
      }
      var remaining = state.cPool.filter(function(it){
        return !state.cPicked.some(function(p){ return p.orig === it.orig; });
      });
      if(remaining.length){
        html += remaining.map(function(it){
          return '<div class="lm-chrono-item" data-cpick="'+it.orig+'">'
            + '<span>'+esc(t(it.en, it.hi))+'</span><span style="color:var(--muted)">+</span></div>';
        }).join('');
      }
      if(!state.cChecked && state.cPicked.length === set.items.length){
        html += '<button type="button" class="lm-btn pri" style="width:100%;margin-top:8px" id="lmCCheck">'+esc(t('Check Order','क्रम जाँचें'))+'</button>';
      } else if(state.cChecked){
        var correctCount = state.cPicked.filter(function(it, pos){ return it.orig === pos; }).length;
        html += '<div style="margin-top:10px;padding:10px;border-radius:12px;background:var(--card-2);border:1px solid var(--line);font-size:13px">'
          + '<b>'+esc(t('Score: ','स्कोर: '))+correctCount+' / '+set.items.length+'</b>'
          + (correctCount < set.items.length ? '<div style="margin-top:6px;color:var(--muted)">'+esc(t('Correct order: ','सही क्रम: '))+set.items.map(function(x){ return t(x.en,x.hi)+' ('+x.yr+')'; }).join(' → ')+'</div>' : ' 🎉')
          + '</div>';
      }
      html += '</div>';
      body.innerHTML = html;
      bindDrillCommon(body);
      body.querySelector('#lmCSet').addEventListener('change', function(e){ initChrono(Number(e.target.value)); render(); });
      body.querySelector('#lmCReset').addEventListener('click', function(){ initChrono(state.cSetIdx); render(); });
      body.querySelector('#lmCNext').addEventListener('click', function(){ initChrono(state.cSetIdx + 1); render(); });
      body.querySelectorAll('[data-cpick]').forEach(function(el){
        el.addEventListener('click', function(){
          if(state.cChecked) return;
          var orig = Number(el.getAttribute('data-cpick'));
          var found = state.cPool.find(function(x){ return x.orig === orig; });
          if(found){ state.cPicked.push(found); render(); }
        });
      });
      body.querySelectorAll('[data-cunpick]').forEach(function(el){
        el.addEventListener('click', function(){
          if(state.cChecked) return;
          state.cPicked.splice(Number(el.getAttribute('data-cunpick')), 1);
          render();
        });
      });
      var ck = body.querySelector('#lmCCheck');
      if(ck) ck.addEventListener('click', function(){ state.cChecked = true; bumpToday('drill'); render(); });
    } else {
      var mset = MATCH_SETS[state.mSetIdx];
      var doneCount = Object.keys(state.mDone).length;
      html += '<div class="lm-row">'
        + '<select class="lm-select" id="lmMSet">'
        + MATCH_SETS.map(function(s, i){ return '<option value="'+i+'"'+(i===state.mSetIdx?' selected':'')+'>'+esc(t(s.title, s.titleHi))+'</option>'; }).join('')
        + '</select>'
        + '<button type="button" class="lm-btn" id="lmMReset">↻ '+esc(t('Reset','रीसेट'))+'</button>'
        + '<button type="button" class="lm-btn" id="lmMNext">'+esc(t('Next Set','अगला सेट'))+' →</button>'
        + '</div>'
        + '<div class="lm-card">'
        + '<div class="lm-meta" style="display:flex;justify-content:space-between"><span>'+esc(t('Tap one item on each side to match','मिलान करने के लिए दोनों ओर एक-एक विकल्प चुनें'))+'</span><span>'+doneCount+'/'+mset.pairs.length+'</span></div>'
        + '<div class="lm-match-cols">'
        + '<div>'+state.mLeft.map(function(l){
            var cls = 'lm-mopt';
            if(state.mDone[l.id]) cls += ' ok';
            else if(state.mBadPair && state.mBadPair.l === l.id) cls += ' bad';
            else if(state.mSelL === l.id) cls += ' sel';
            return '<button type="button" class="'+cls+'" data-ml="'+l.id+'">'+esc(t(l.en, l.hi))+'</button>';
          }).join('')+'</div>'
        + '<div>'+state.mRight.map(function(r){
            var cls = 'lm-mopt';
            if(state.mDone[r.id]) cls += ' ok';
            else if(state.mBadPair && state.mBadPair.r === r.id) cls += ' bad';
            else if(state.mSelR === r.id) cls += ' sel';
            return '<button type="button" class="'+cls+'" data-mr="'+r.id+'">'+esc(t(r.en, r.hi))+'</button>';
          }).join('')+'</div>'
        + '</div>'
        + (doneCount === mset.pairs.length ? '<div style="margin-top:8px;text-align:center;font-weight:700;color:var(--ok)">'+esc(t('All matched! Accuracy: ','सभी मिलान सही! सटीकता: '))+Math.round((state.mScore/Math.max(1,state.mTries))*100)+'% 🎉</div>' : '')
        + '</div>';
      body.innerHTML = html;
      bindDrillCommon(body);
      body.querySelector('#lmMSet').addEventListener('change', function(e){ initMatch(Number(e.target.value)); render(); });
      body.querySelector('#lmMReset').addEventListener('click', function(){ initMatch(state.mSetIdx); render(); });
      body.querySelector('#lmMNext').addEventListener('click', function(){ initMatch(state.mSetIdx + 1); render(); });
      body.querySelectorAll('[data-ml]').forEach(function(b){
        b.addEventListener('click', function(){
          var id = Number(b.getAttribute('data-ml'));
          if(state.mDone[id]) return;
          state.mSelL = id; state.mBadPair = null;
          checkMatchPair();
        });
      });
      body.querySelectorAll('[data-mr]').forEach(function(b){
        b.addEventListener('click', function(){
          var id = Number(b.getAttribute('data-mr'));
          if(state.mDone[id]) return;
          state.mSelR = id; state.mBadPair = null;
          checkMatchPair();
        });
      });
    }
  }
  function bindDrillCommon(body){
    body.querySelectorAll('[data-dk]').forEach(function(b){
      b.addEventListener('click', function(){ state.dKind = b.getAttribute('data-dk'); render(); });
    });
  }
  function checkMatchPair(){
    if(state.mSelL === null || state.mSelR === null){ render(); return; }
    state.mTries += 1;
    if(state.mSelL === state.mSelR){
      state.mDone[state.mSelL] = 1;
      state.mScore += 1;
      state.mSelL = null; state.mSelR = null;
      if(Object.keys(state.mDone).length === MATCH_SETS[state.mSetIdx].pairs.length) bumpToday('drill');
      render();
    } else {
      state.mBadPair = { l: state.mSelL, r: state.mSelR };
      state.mSelL = null; state.mSelR = null;
      render();
      setTimeout(function(){ state.mBadPair = null; if(state.mode==='drill' && state.dKind==='match') render(); }, 650);
    }
  }

  function renderOne(body){
    var groups = [{name:'Rapid One-Liners (Built-in)', count:BUILTIN_ONELINERS.length}].concat(getGroups(state.allQ));
    var html = '<div class="lm-row">'
      + [['all', t('All','सभी')], ['bm', t('Bookmarks','बुकमार्क')], ['wrong', t('Mistakes','गलतियाँ')]]
        .map(function(p){ return '<button type="button" class="lm-pill'+(state.oSrc===p[0]?' on':'')+'" data-osrc="'+p[0]+'">'+esc(p[1])+'</button>'; }).join('')
      + '<select class="lm-select" id="lmOGroup"><option value="__ALL__">'+esc(t('All loaded subjects','सभी लोड विषय'))+'</option>'
      + groups.map(function(g){ return '<option value="'+esc(g.name)+'"'+(state.oGroup===g.name?' selected':'')+'>'+esc(g.name)+'</option>'; }).join('')
      + '</select>'
      + '<button type="button" class="lm-btn" id="lmOShuffle">↻ '+esc(t('Shuffle','शफ़ल'))+'</button>'
      + '</div>';

    if(!state.oDeck.length){
      html += '<div class="lm-card lm-empty">'+esc(t('No questions available in this pool yet.','इस पूल में अभी प्रश्न नहीं हैं।'))+'</div>';
      body.innerHTML = html;
      bindOneTop(body);
      return;
    }
    var c = state.oDeck[state.oIdx % state.oDeck.length];
    var kf = extractKeyFact(t(c.eEn, c.eHi), 220);
    html += '<div style="font-size:12px;color:var(--muted);margin-bottom:8px;display:flex;justify-content:space-between">'
      + '<span>'+esc(t('One-Liner ','वन-लाइनर '))+(state.oIdx+1)+' / '+state.oDeck.length+'</span>'
      + '<span>'+esc(t('Got it: ','याद हुए: '))+state.oGot+'</span></div>'
      + '<div class="lm-card lm-flash" id="lmOCard">'
      + '<div class="lm-meta">'+esc(c.s)+'</div>'
      + '<p class="lm-q">'+esc(t(c.qEn, c.qHi))+'</p>';
    if(state.oRev){
      html += '<p class="lm-ans" style="margin-top:14px">→ '+esc(t(c.ansEn, c.ansHi))+'</p>'
        + (kf ? '<p class="lm-exp">'+esc(kf)+'</p>' : '');
    } else {
      html += '<p class="lm-q-sub">'+esc(t('Tap card or press Space for rapid answer','तुरंत उत्तर के लिए कार्ड टैप करें या Space दबाएँ'))+'</p>';
    }
    html += '</div>'
      + '<div class="lm-row" style="justify-content:space-between;margin-top:12px">'
      + '<button type="button" class="lm-btn warn" id="lmORequeue">↻ '+esc(t('Re-queue','फिर पूछें'))+'</button>'
      + '<button type="button" class="lm-btn ok" id="lmOGot">✓ '+esc(t('Got It →','याद हो गया →'))+'</button>'
      + '</div>';
    body.innerHTML = html;
    bindOneTop(body);
    body.querySelector('#lmOCard').addEventListener('click', function(){ state.oRev = !state.oRev; render(); });
    body.querySelector('#lmORequeue').addEventListener('click', function(){
      state.oDeck.push(c);
      state.oIdx = (state.oIdx + 1) % state.oDeck.length;
      state.oRev = false;
      render();
    });
    body.querySelector('#lmOGot').addEventListener('click', function(){
      state.oGot += 1;
      bumpToday('one');
      state.oIdx = (state.oIdx + 1) % state.oDeck.length;
      state.oRev = false;
      render();
    });
  }
  function bindOneTop(body){
    body.querySelectorAll('[data-osrc]').forEach(function(b){
      b.addEventListener('click', function(){ state.oSrc = b.getAttribute('data-osrc'); rebuildOneDeck(); render(); });
    });
    var sel = body.querySelector('#lmOGroup');
    if(sel) sel.addEventListener('change', function(){ state.oGroup = sel.value; rebuildOneDeck(); render(); });
    var sh = body.querySelector('#lmOShuffle');
    if(sh) sh.addEventListener('click', function(){ rebuildOneDeck(); render(); });
  }

  // ---------- Home Screen Launcher ----------
  function updateHomeBadges(){
    var dueEl = document.getElementById('lmHomeDue');
    if(dueEl){
      var all = collectAllQuestions();
      var due = getDueIds(all).length;
      dueEl.textContent = due > 0 ? due + ' due' : all.length + ' Q';
    }
    var mnEl = document.getElementById('lmHomeMnem');
    if(mnEl){
      mnEl.textContent = (BUILTIN_MNEMONICS.length + getCustomMnemonics().length) + ' hooks';
    }
  }

  function injectLauncher(){
    if(document.getElementById('lmStrip')) return;
    injectStyles();
    var home = document.getElementById('home');
    if(!home) return;
    var strip = document.createElement('section');
    strip.id = 'lmStrip';
    strip.className = 'lm-strip';
    strip.innerHTML =
      '<div class="lm-strip-hd"><h3>Active Recall &amp; Learning Modes</h3></div>'
      + '<div class="lm-grid">'
      +   '<button type="button" class="lm-tile" data-open-lm="flash">'
      +     '<span class="lm-badge" id="lmHomeDue">SRS</span>'
      +     '<span class="lm-tile-ico">🗂️</span>'
      +     '<span class="lm-tile-t">Flashcards</span>'
      +     '<span class="lm-tile-s">Flip &amp; SM-2 spaced review</span>'
      +   '</button>'
      +   '<button type="button" class="lm-tile" data-open-lm="mnem">'
      +     '<span class="lm-badge" id="lmHomeMnem">25</span>'
      +     '<span class="lm-tile-ico">🧠</span>'
      +     '<span class="lm-tile-t">Mnemonics</span>'
      +     '<span class="lm-tile-s">EN/HI hooks + add custom</span>'
      +   '</button>'
      +   '<button type="button" class="lm-tile" data-open-lm="drill">'
      +     '<span class="lm-badge">91 sets</span>'
      +     '<span class="lm-tile-ico">⏳</span>'
      +     '<span class="lm-tile-t">Match &amp; Timeline</span>'
      +     '<span class="lm-tile-s">Chronology &amp; pair drills</span>'
      +   '</button>'
      +   '<button type="button" class="lm-tile" data-open-lm="one">'
      +     '<span class="lm-tile-ico">⚡</span>'
      +     '<span class="lm-tile-t">One-Liners</span>'
      +     '<span class="lm-tile-s">Rapid-fire key facts</span>'
      +   '</button>'
      + '</div>';
    var anchor = document.getElementById('modes') || document.getElementById('resume') || document.getElementById('quickStartBtn');
    if(anchor && anchor.parentNode){
      anchor.parentNode.insertBefore(strip, anchor);
    } else {
      home.appendChild(strip);
    }
    strip.querySelectorAll('[data-open-lm]').forEach(function(btn){
      btn.addEventListener('click', function(){ openMode(btn.getAttribute('data-open-lm')); });
    });
    updateHomeBadges();
  }

  window.ParikshaLearningModes = { open: openMode, close: closeMode };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(injectLauncher, 120); });
  } else {
    setTimeout(injectLauncher, 120);
  }
  window.addEventListener('load', function(){ setTimeout(function(){ injectLauncher(); updateHomeBadges(); }, 250); });
})();
