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
  function isHi(){
    if(typeof lang !== 'undefined') return lang === 'hi';
    var btn = document.getElementById('lgBtn');
    if(btn){
      var t = (btn.textContent || '').trim();
      if(t === 'EN' || t === 'En') return true;
    }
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
    if(typeof ALLQ !== 'undefined' && ALLQ){
      Object.keys(ALLQ).forEach(function(id){
        var r = ALLQ[id];
        push(normalizeItem(r, id, r && (r.s || r.topic || r.chapter || 'Pariksha Bank')));
      });
    }
    if(typeof D !== 'undefined' && D && Array.isArray(D.customQ)){
      D.customQ.forEach(function(r, i){
        push(normalizeItem(r, 'custom_' + i, 'Custom Questions'));
      });
    }
    Object.keys(HPROF_LABELS).forEach(function(k){
      var obj = window[k];
      if(!obj || typeof obj !== 'object') return;
      Object.keys(obj).forEach(function(sec){
        if(!Array.isArray(obj[sec])) return;
        obj[sec].forEach(function(r, i){
          push(normalizeItem(r, k + '_' + sec + '_' + i, HPROF_LABELS[k]));
        });
      });
    });
    return list;
  }

  function getDueIds(all){
    var t0 = todayIso();
    var srs = getSRS();
    var set = {};
    Object.keys(srs).forEach(function(id){ if(srs[id] && srs[id].due <= t0) set[id] = 1; });
    if(typeof D !== 'undefined' && D && D.sr){
      Object.keys(D.sr).forEach(function(id){ if(D.sr[id] && D.sr[id].due <= t0) set[id] = 1; });
    }
    return all.filter(function(q){ return !!set[q.id]; });
  }
  function getBookmarked(all){
    var set = {};
    if(typeof D !== 'undefined' && D && Array.isArray(D.bm)) D.bm.forEach(function(id){ set[id] = 1; });
    return all.filter(function(q){ return !!set[q.id]; });
  }
  function getMistakes(all){
    var set = {};
    if(typeof D !== 'undefined' && D && Array.isArray(D.w)) D.w.forEach(function(id){ set[id] = 1; });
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
    { id:'m1', cat:'Polity', title:'12 Schedules of the Constitution', titleHi:'संविधान की 12 अनुसूचियाँ',
      hook:'TEARS OF OLD PM', hookHi:'TEARS OF OLD PM (12 अक्षर)',
      body:'T: Territories (1) · E: Emoluments (2) · A: Affirmations/Oaths (3) · R: Rajya Sabha seats (4) · S: Scheduled Areas (5) · O: Other Scheduled Areas / AMTM (6) · F: Federal Lists (7) · O: Official Languages (8) · L: Land Reforms (9) · D: Defection (10) · P: Panchayats (11) · M: Municipalities (12).',
      bodyHi:'T: राज्यक्षेत्र (1) · E: वेतन-भत्ते (2) · A: शपथ (3) · R: राज्यसभा सीटें (4) · S: अनुसूचित क्षेत्र (5) · O: अन्य अनु. क्षेत्र / AMTM (6) · F: संघीय सूचियाँ (7) · O: राजभाषाएँ (8) · L: भूमि सुधार (9) · D: दलबदल (10) · P: पंचायतें (11) · M: नगरपालिकाएँ (12)।' },
    { id:'m2', cat:'Polity', title:'Sixth Schedule States (Tribal Areas)', titleHi:'छठी अनुसूची के राज्य',
      hook:'A-M-T-M (Not Manipur!)', hookHi:'अ-मे-त्रि-मि (मणिपुर नहीं!)',
      body:'Assam, Meghalaya, Tripura, and Mizoram. Common exam trap: Manipur is NOT included in the Sixth Schedule.',
      bodyHi:'असम, मेघालय, त्रिपुरा और मिज़ोरम। परीक्षा जाल: मणिपुर छठी अनुसूची में शामिल नहीं है।' },
    { id:'m3', cat:'Polity', title:'5 Constitutional Writs (Art. 32 / 226)', titleHi:'5 संवैधानिक रिटें (अनु. 32 / 226)',
      hook:'H-M-P-C-Q ("Have My Pencil, Come Quick")', hookHi:'H-M-P-C-Q (बंदी-परमा-प्रति-उत्प्रे-अधि)',
      body:'Habeas Corpus (body), Mandamus (command), Prohibition (stop lower court), Certiorari (quash/transfer), Quo Warranto (by what authority).',
      bodyHi:'बंदी प्रत्यक्षीकरण, परमादेश, प्रतिषेध, उत्प्रेषण और अधिकार पृच्छा।' },
    { id:'m4', cat:'Polity', title:'Emergency Articles Sequence', titleHi:'आपातकाल अनुच्छेद क्रम',
      hook:'352 (+4) → 356 (+4) → 360', hookHi:'352 (+4) → 356 (+4) → 360',
      body:'352 = National Emergency · 356 = President’s Rule (State Emergency) · 360 = Financial Emergency (never imposed in India).',
      bodyHi:'352 = राष्ट्रीय आपातकाल · 356 = राष्ट्रपति शासन · 360 = वित्तीय आपातकाल (भारत में कभी नहीं लगा)।' },
    { id:'m5', cat:'Polity', title:'Fundamental Rights Groups (Art. 14–32)', titleHi:'मौलिक अधिकार समूह (अनु. 14–32)',
      hook:'EF-ERC-R ("Equal Freedom Exploits Religious Culture for Remedies")', hookHi:'स-स्व-शो-ध-सं-उ (6 अधिकार)',
      body:'Equality (14–18) · Freedom (19–22) · Against Exploitation (23–24) · Freedom of Religion (25–28) · Cultural & Educational (29–30) · Constitutional Remedies (32).',
      bodyHi:'समानता (14–18) · स्वतंत्रता (19–22) · शोषण के विरुद्ध (23–24) · धार्मिक स्वतंत्रता (25–28) · संस्कृति व शिक्षा (29–30) · संवैधानिक उपचार (32)।' },
    { id:'m6', cat:'Polity', title:'8th Schedule Later Amendments', titleHi:'8वीं अनुसूची के बाद के संशोधन',
      hook:'S-KMN-BDMS (21 → 71 → 92)', hookHi:'सिंधी (21) · को-म-ने (71) · बो-डो-मै-सं (92)',
      body:'21st (1967): Sindhi · 71st (1992): Konkani, Manipuri, Nepali · 92nd (2003): Bodo, Dogri, Maithili, Santhali. Notice 21 + 71 = 92!',
      bodyHi:'21वाँ (1967): सिंधी · 71वाँ (1992): कोंकणी, मणिपुरी, नेपाली · 92वाँ (2003): बोडो, डोगरी, मैथिली, संथाली। ट्रिक: 21 + 71 = 92!' },
    { id:'m7', cat:'Polity', title:'Sources: Directive Principles & Emergency', titleHi:'संविधान के प्रमुख स्रोत',
      hook:'I-DPSP · G-Emerg · US-FR · UK-Parl', hookHi:'आयर-नीति · जर्मनी-आपात · US-मौलिक · UK-संसद',
      body:'DPSP: Ireland · Fundamental Rights & Judicial Review: USA · Parliamentary System & Writs: UK · Emergency suspension of FR: Weimar Germany · Fundamental Duties: USSR.',
      bodyHi:'नीति निदेशक तत्व: आयरलैंड · मौलिक अधिकार व न्यायिक पुनरावलोकन: अमेरिका · संसदीय प्रणाली व रिट: ब्रिटेन · आपातकाल में अधिकार निलंबन: जर्मनी · मौलिक कर्तव्य: सोवियत संघ।' },
    { id:'m8', cat:'History', title:'Delhi Sultanate Dynasties (1206–1526)', titleHi:'दिल्ली सल्तनत के वंश (1206–1526)',
      hook:'"Gul Khile To Sais Lo" / S-K-T-S-L', hookHi:'"गुड़ खा तसले में" (गु-खि-तु-सै-लो)',
      body:'Slave/Mamluk (1206–90) → Khalji (1290–1320) → Tughlaq (1320–1414) → Sayyid (1414–51) → Lodi (1451–1526).',
      bodyHi:'गुलाम (1206–90) → खिलजी (1290–1320) → तुगलक (1320–1414) → सैय्यद (1414–51) → लोदी (1451–1526)।' },
    { id:'m9', cat:'History', title:'Great Mughal Emperors (1526–1707)', titleHi:'महान मुगल शासक क्रम (1526–1707)',
      hook:'B-H-A-J-S-A', hookHi:'भाजसा (B-H-A-J-S-A)',
      body:'Babur (1526) → Humayun (1530) → Akbar (1556) → Jahangir (1605) → Shah Jahan (1628) → Aurangzeb (1658–1707).',
      bodyHi:'बाबर (1526) → हुमायूँ (1530) → अकबर (1556) → जहाँगीर (1605) → शाहजहाँ (1628) → औरंगजेब (1658–1707)।' },
    { id:'m10', cat:'History', title:'4 Buddhist Councils — Places', titleHi:'चार बौद्ध संगीतियाँ — स्थान',
      hook:'R-V-P-K ("Rajgir Via Patna to Kashmir")', hookHi:'रा-वै-पा-कु',
      body:'1st: Rajgriha (Ajatashatru, 483 BCE) · 2nd: Vaishali (Kalasoka, 383 BCE) · 3rd: Pataliputra (Ashoka, 250 BCE) · 4th: Kundalvana, Kashmir (Kanishka, 1st c. CE).',
      bodyHi:'प्रथम: राजगृह (अजातशत्रु) · द्वितीय: वैशाली (कालाशोक) · तृतीय: पाटलिपुत्र (अशोक) · चतुर्थ: कुंडलवन, कश्मीर (कनिष्क)।' },
    { id:'m11', cat:'History', title:'Vijayanagara Dynasties', titleHi:'विजयनगर साम्राज्य के राजवंश',
      hook:'S-S-T-A', hookHi:'संगम-सलुव-तुलुव-अरविदु (S-S-T-A)',
      body:'Sangama (1336, Harihara-Bukka) → Saluva (1485) → Tuluva (1505, Krishnadevaraya) → Aravidu (1570).',
      bodyHi:'संगम (1336, हरिहर-बुक्का) → सलुव (1485) → तुलुव (1505, कृष्णदेवराय) → अरविदु (1570)।' },
    { id:'m12', cat:'History', title:'Gandhian Mass Movements (1917–1942)', titleHi:'गांधीवादी आंदोलन क्रम (1917–1942)',
      hook:'C-A-K · N-C-Q', hookHi:'चंपारण → अहमदाबाद → खेड़ा → असहयोग → सविनय → भारत छोड़ो',
      body:'Champaran (1917) → Ahmedabad Mill (1918) → Kheda (1918) → Non-Cooperation (1920) → Civil Disobedience (1930) → Quit India (1942).',
      bodyHi:'चंपारण (1917) → अहमदाबाद मिल (1918) → खेड़ा (1918) → असहयोग (1920) → सविनय अवज्ञा (1930) → भारत छोड़ो (1942)।' },
    { id:'m13', cat:'History', title:'Babur’s Four Battles (1526–1529)', titleHi:'बाबर के चार युद्ध (1526–1529)',
      hook:'"Pani Piya, Khana Khaya, Chanda Diya, Ghar Gaya"', hookHi:'पानी पिया, खाना खाया, चंदेरी गया, घर गया',
      body:'1526 Panipat (Ibrahim Lodi) · 1527 Khanwa (Rana Sanga) · 1528 Chanderi (Medini Rai) · 1529 Ghaghra (Afghans). Died 1530.',
      bodyHi:'1526 पानीपत (इब्राहिम लोदी) · 1527 खानवा (राणा साँगा) · 1528 चंदेरी (मेदिनी राय) · 1529 घाघरा (अफगान)। 1530 मृत्यु।' },
    { id:'m14', cat:'History', title:'Indus Valley Sites & Rivers', titleHi:'सिंधु घाटी स्थल व नदियाँ',
      hook:'H-R · M-I · L-B · K-G ("Harappa-Ravi, Mohenjo-Indus")', hookHi:'ह-रा · मो-सिं · लो-भो · का-घ',
      body:'Harappa–Ravi · Mohenjodaro–Indus · Lothal–Bhogava · Kalibangan–Ghaggar · Chanhudaro–Indus · Ropar–Sutlej.',
      bodyHi:'हड़प्पा–रावी · मोहनजोदड़ो–सिंधु · लोथल–भोगवा · कालीबंगा–घग्गर · चन्हूदड़ो–सिंधु · रोपड़–सतलुज।' },
    { id:'m15', cat:'History', title:'Mahajanapada Capitals (Exam Favorites)', titleHi:'प्रमुख महाजनपद राजधानियाँ',
      hook:'M-R/P · A-U/M · V-K · G-T', hookHi:'मगध-राजगृह · अवन्ति-उज्जैन · वत्स-कौशाम्बी · गांधार-तक्षशिला',
      body:'Magadha: Rajagriha/Pataliputra · Avanti: Ujjayini/Mahishmati · Vatsa: Kaushambi · Gandhara: Taxila · Kosala: Shravasti.',
      bodyHi:'मगध: राजगृह/पाटलिपुत्र · अवन्ति: उज्जयिनी/माहिष्मती · वत्स: कौशाम्बी · गांधार: तक्षशिला · कोशल: श्रावस्ती।' },
    { id:'m16', cat:'History', title:'World History: Causes of WWI', titleHi:'प्रथम विश्व युद्ध के कारण',
      hook:'M-A-I-N', hookHi:'M-A-I-N (सैन्य-गठबंधन-साम्राज्य-राष्ट्रवाद)',
      body:'Militarism · Alliances (Triple Entente vs Triple Alliance) · Imperialism · Nationalism. Spark: Sarajevo assassination (June 1914).',
      bodyHi:'सैन्यवाद · गठबंधन (ट्रिपल एंतांत बनाम ट्रिपल एलायंस) · साम्राज्यवाद · राष्ट्रवाद। तात्कालिक कारण: साराजेवो हत्याकांड (1914)।' },
    { id:'m17', cat:'Environment', title:'4 Biodiversity Hotspots of India', titleHi:'भारत के 4 जैव विविधता हॉटस्पॉट',
      hook:'H-I-W-S', hookHi:'हि-इं-प-सु',
      body:'Himalaya · Indo-Burma (NE + Andaman) · Western Ghats & Sri Lanka · Sundaland (includes Nicobar Islands).',
      bodyHi:'हिमालय · इंडो-बर्मा (पूर्वोत्तर + अंडमान) · पश्चिमी घाट व श्रीलंका · सुंडालैंड (निकोबार द्वीप सहित)।' },
    { id:'m18', cat:'Environment', title:'NAQI — 8 Air Pollutants', titleHi:'NAQI के 8 वायु प्रदूषक',
      hook:'P2-N2-SO-CL (PM10, PM2.5, NO2, NH3, SO2, O3, CO, Pb)', hookHi:'PM10, PM2.5, NO2, NH3, SO2, O3, CO, Pb',
      body:'Remember what is NOT in NAQI: CO2 and methane (CH4) are greenhouse gases, not NAQI criteria pollutants!',
      bodyHi:'ध्यान रखें: CO2 और मीथेन (CH4) ग्रीनहाउस गैसें हैं, NAQI के 8 प्रदूषकों में शामिल नहीं हैं।' },
    { id:'m19', cat:'Environment', title:'Sedimentary vs Gaseous Cycles', titleHi:'अवसादी बनाम गैसीय चक्र',
      hook:'P & S = Rocks (Sedimentary)', hookHi:'P और S = चट्टान/मृदा (अवसादी)',
      body:'Phosphorus and Sulphur are sedimentary (no major atmospheric reservoir). Carbon, Nitrogen, Oxygen, and Water are gaseous cycles.',
      bodyHi:'फॉस्फोरस और सल्फर अवसादी चक्र हैं (वायुमंडलीय भंडार नहीं)। कार्बन, नाइट्रोजन, ऑक्सीजन और जल गैसीय चक्र हैं।' },
    { id:'m20', cat:'Environment', title:'IUCN “Threatened” Categories', titleHi:'IUCN की "संकटग्रस्त" श्रेणियाँ',
      hook:'CR + EN + VU (Never NT!)', hookHi:'CR + EN + VU (NT शामिल नहीं!)',
      body:'Only Critically Endangered (CR), Endangered (EN), and Vulnerable (VU) count as “Threatened”. Near Threatened (NT) is excluded.',
      bodyHi:'केवल CR, EN और VU को ही "संकटग्रस्त" माना जाता है। NT (संकट के निकट) इसमें शामिल नहीं है।' },
    { id:'m21', cat:'Environment', title:'“Evil Quartet” of Biodiversity Loss', titleHi:'जैव विविधता ह्रास का "ईविल क्वार्टेट"',
      hook:'H-O-I-C', hookHi:'आ-अ-वि-स',
      body:'Habitat loss & fragmentation (biggest cause) · Over-exploitation · Invasive alien species · Co-extinctions.',
      bodyHi:'आवास हानि एवं विखंडन (सबसे बड़ा कारण) · अति-दोहन · आक्रामक विदेशी प्रजातियाँ · सह-विलोपन।' },
    { id:'m22', cat:'Environment', title:'3 Biosphere Reserves of Madhya Pradesh', titleHi:'मध्य प्रदेश के 3 बायोस्फीयर रिज़र्व',
      hook:'P-A-P (1999 → 2005 → 2011)', hookHi:'प-अ-प (पचमढ़ी, अचानकमार, पन्ना)',
      body:'Pachmarhi (1999) · Achanakmar-Amarkantak (2005) · Panna (2011; UNESCO MAB 2020).',
      bodyHi:'पचमढ़ी (1999) · अचानकमार-अमरकंटक (2005) · पन्ना (2011; यूनेस्को MAB 2020)।' },
    { id:'m23', cat:'Environment', title:'MP’s 5 Ramsar Wetlands', titleHi:'मध्य प्रदेश की 5 रामसर आर्द्रभूमियाँ',
      hook:'Bhoj (02) → S-S-Y (22) → Tawa (24)', hookHi:'भोज (02) → साख्य-सिरपुर-यशवंत (22) → तवा (24)',
      body:'Bhoj Wetland, Bhopal (2002) · Sakhya Sagar, Shivpuri (2022) · Sirpur & Yashwant Sagar, Indore (2022) · Tawa Reservoir, Narmadapuram (2024).',
      bodyHi:'भोज वेटलैंड (2002) · साख्य सागर, शिवपुरी (2022) · सिरपुर व यशवंत सागर, इंदौर (2022) · तवा जलाशय (2024)।' },
    { id:'m24', cat:'Economy', title:'First Three Five-Year Plans', titleHi:'प्रथम तीन पंचवर्षीय योजनाएँ',
      hook:'H-M-G ("Harrod → Mahalanobis → Gadgil")', hookHi:'हेरोड → महालनोबिस → गाडगिल',
      body:'1st (1951–56): Harrod-Domar (Agriculture) · 2nd (1956–61): Mahalanobis (Heavy Industry) · 3rd (1961–66): Gadgil Yojana (Self-reliance).',
      bodyHi:'प्रथम (1951–56): हेरोड-डोमर (कृषि) · द्वितीय (1956–61): महालनोबिस (भारी उद्योग) · तृतीय (1961–66): गाडगिल (आत्मनिर्भरता)।' },
    { id:'m25', cat:'Economy', title:'RBI Quantitative Credit Controls', titleHi:'RBI के मात्रात्मक साख नियंत्रण',
      hook:'CR-SL-BR-RR-OM', hookHi:'CRR · SLR · बैंक दर · रेपो · OMO',
      body:'CRR, SLR, Bank Rate, Repo / Reverse Repo, and Open Market Operations (OMO). Margin requirements & moral suasion are qualitative.',
      bodyHi:'CRR, SLR, बैंक दर, रेपो/रिवर्स रेपो और OMO मात्रात्मक हैं। मार्जिन आवश्यकताएँ व नैतिक दबाव गुणात्मक हैं।' }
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
    }
  ];

  // ---------- Curated Match-the-Pair Drills (EN + HI) ----------
  var MATCH_SETS = [
    {
      id:'mp1', title:'Historiography: Thinkers & Works', titleHi:'इतिहास-लेखन: विचारक एवं कृतियाँ',
      pairs:[
        { l:'Herodotus', lh:'हेरोडोटस', r:'The Histories', rh:'हिस्टोरीज़' },
        { l:'Ibn Khaldun', lh:'इब्न खल्दून', r:'Muqaddimah (Asabiyyah)', rh:'मुकद्दिमा (असबिया)' },
        { l:'Leopold von Ranke', lh:'लियोपोल्ड वॉन रांके', r:'How it actually was', rh:'जैसा वास्तव में हुआ था' },
        { l:'R.G. Collingwood', lh:'आर.जी. कॉलिंगवुड', r:'All history is history of thought', rh:'समस्त इतिहास विचारों का इतिहास है' },
        { l:'D.D. Kosambi', lh:'डी.डी. कोसांबी', r:'An Introduction to Indian History', rh:'भारतीय इतिहास का परिचय' }
      ]
    },
    {
      id:'mp2', title:'Ancient Books & Authors', titleHi:'प्राचीन ग्रंथ एवं लेखक',
      pairs:[
        { l:'Arthashastra', lh:'अर्थशास्त्र', r:'Kautilya', rh:'कौटिल्य' },
        { l:'Indica', lh:'इंडिका', r:'Megasthenes', rh:'मेगस्थनीज़' },
        { l:'Rajatarangini', lh:'राजतरंगिणी', r:'Kalhana', rh:'कल्हण' },
        { l:'Harshacharita', lh:'हर्षचरित', r:'Banabhatta', rh:'बाणभट्ट' },
        { l:'Mudrarakshasa', lh:'मुद्राराक्षस', r:'Vishakhadatta', rh:'विशाखदत्त' }
      ]
    },
    {
      id:'mp3', title:'Sultanate & Mughal Departments', titleHi:'सल्तनत एवं मुगल विभाग',
      pairs:[
        { l:'Diwan-i-Wizarat', lh:'दीवान-ए-विज़ारत', r:'Finance & Revenue', rh:'वित्त एवं राजस्व' },
        { l:'Diwan-i-Arz', lh:'दीवान-ए-अर्ज़', r:'Military Department', rh:'सैन्य विभाग' },
        { l:'Diwan-i-Insha', lh:'दीवान-ए-इंशा', r:'Royal Correspondence', rh:'शाही पत्राचार' },
        { l:'Diwan-i-Kohi', lh:'दीवान-ए-कोही', r:'Agriculture (MBT)', rh:'कृषि विभाग (तुगलक)' },
        { l:'Diwan-i-Mustakhraj', lh:'दीवान-ए-मुस्तखराज', r:'Revenue Arrears (Khalji)', rh:'बकाया राजस्व (खिलजी)' }
      ]
    },
    {
      id:'mp4', title:'Environmental Treaties & Focus', titleHi:'पर्यावरण संधियाँ एवं विषय',
      pairs:[
        { l:'Ramsar (1971)', lh:'रामसर (1971)', r:'Wetlands conservation', rh:'आर्द्रभूमि संरक्षण' },
        { l:'CITES (1973)', lh:'CITES (1973)', r:'Wildlife trade control', rh:'वन्यजीव व्यापार नियंत्रण' },
        { l:'Montreal (1987)', lh:'मॉन्ट्रियल (1987)', r:'Ozone-depleting CFCs', rh:'ओज़ोन क्षरणकारी CFC' },
        { l:'Cartagena (2000)', lh:'कार्टाजेना (2000)', r:'Biosafety (LMOs/GMOs)', rh:'जैव सुरक्षा (LMO/GMO)' },
        { l:'Nagoya (2010)', lh:'नागोया (2010)', r:'Access & Benefit Sharing', rh:'पहुँच एवं लाभ साझाकरण' }
      ]
    },
    {
      id:'mp5', title:'Ecology Terms & Scientists', titleHi:'पारिस्थितिकी अवधारणाएँ एवं वैज्ञानिक',
      pairs:[
        { l:'Ecosystem (1935)', lh:'इकोसिस्टम (1935)', r:'A.G. Tansley', rh:'ए.जी. टेन्सले' },
        { l:'Ecology (1866)', lh:'इकोलॉजी (1866)', r:'Ernst Haeckel', rh:'अर्न्स्ट हेकेल' },
        { l:'10% Energy Law', lh:'10% ऊर्जा नियम', r:'Raymond Lindeman', rh:'रेमंड लिंडमैन' },
        { l:'Competitive Exclusion', lh:'प्रतिस्पर्धी अपवर्जन', r:'G.F. Gause', rh:'जी.एफ. गॉस' },
        { l:'Father of Indian Ecology', lh:'भारतीय पारिस्थितिकी जनक', r:'Ramdeo Misra', rh:'रामदेव मिश्र' }
      ]
    },
    {
      id:'mp6', title:'Key Constitutional Articles', titleHi:'महत्वपूर्ण संविधान अनुच्छेद',
      pairs:[
        { l:'Article 17', lh:'अनुच्छेद 17', r:'Abolition of Untouchability', rh:'अस्पृश्यता का अंत' },
        { l:'Article 32', lh:'अनुच्छेद 32', r:'Constitutional Remedies', rh:'संवैधानिक उपचार' },
        { l:'Article 40', lh:'अनुच्छेद 40', r:'Village Panchayats', rh:'ग्राम पंचायत संगठन' },
        { l:'Article 110', lh:'अनुच्छेद 110', r:'Money Bill definition', rh:'धन विधेयक परिभाषा' },
        { l:'Article 368', lh:'अनुच्छेद 368', r:'Amendment Procedure', rh:'संविधान संशोधन प्रक्रिया' }
      ]
    },
    {
      id:'mp7', title:'Modern Movements & Founders', titleHi:'सामाजिक आंदोलन एवं संस्थापक',
      pairs:[
        { l:'Brahmo Samaj (1828)', lh:'ब्रह्म समाज', r:'Raja Ram Mohan Roy', rh:'राजा राममोहन राय' },
        { l:'Arya Samaj (1875)', lh:'आर्य समाज', r:'Dayanand Saraswati', rh:'दयानंद सरस्वती' },
        { l:'Satyashodhak Samaj (1873)', lh:'सत्यशोधक समाज', r:'Jyotirao Phule', rh:'ज्योतिराव फुले' },
        { l:'Ramakrishna Mission (1897)', lh:'रामकृष्ण मिशन', r:'Swami Vivekananda', rh:'स्वामी विवेकानंद' },
        { l:'Aligarh Movement', lh:'अलीगढ़ आंदोलन', r:'Sir Syed Ahmad Khan', rh:'सर सैयद अहमद खान' }
      ]
    },
    {
      id:'mp8', title:'MP National Parks & Highlights', titleHi:'म.प्र. के राष्ट्रीय उद्यान एवं विशेषता',
      pairs:[
        { l:'Kuno NP (Sheopur)', lh:'कुनो राष्ट्रीय उद्यान', r:'Project Cheetah (2022)', rh:'प्रोजेक्ट चीता (2022)' },
        { l:'Kanha NP (Mandla)', lh:'कान्हा राष्ट्रीय उद्यान', r:'Hard-ground Barasingha', rh:'कठोर भूमि का बारासिंघा' },
        { l:'Ratapani TR (Raisen)', lh:'रातापानी टाइगर रिज़र्व', r:'Bhimbetka Rock Shelters', rh:'भीमबेटका शैलाश्रय' },
        { l:'Bhoj Wetland (Bhopal)', lh:'भोज वेटलैंड', r:'Ramsar Site (2002)', rh:'रामसर स्थल (2002)' },
        { l:'Pachmarhi (Satpura)', lh:'पचमढ़ी (सतपुड़ा)', r:'Dhoopgarh Peak (1,350 m)', rh:'धूपगढ़ चोटी (1,350 मी.)' }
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
    state.oDeck = shuffle(pool).slice(0, 80);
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
    var cats = ['All', 'Custom', 'Polity', 'History', 'Environment', 'Economy'];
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
    var groups = getGroups(state.allQ);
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
      +     '<span class="lm-badge">16 sets</span>'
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
