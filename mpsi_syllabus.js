/* Pariksha — Interactive MPSI Mains 2026 Syllabus (v93)
 * Bilingual (EN + HI) official syllabus browser inside MPSI Mains:
 * - Paper I (300m): Part A (History & Indian Society 150m) + Part B (Polity, Governance, Social Justice & Laws 150m)
 * - Paper II (300m): Part A (CA, Sci-Tech, Economy, Environment & Security 150m) + Part B (Reasoning, Maths, Stats & DI 150m)
 * - Shows LIVE solved/total MCQ counts straight from window.__pReg.MODES.mpsi.q & pk1.seen
 * - Tap ANY topic to launch a bilingual +3/−1 MCQ session (or open isolated Current Affairs Hub / Speed Lab!)
 * - Zero backdrop-filter blur, zero body MutationObserver loops, 100% offline-ready.
 */
(function(){
  'use strict';

  function loadPK(){
    try{ return JSON.parse(localStorage.getItem('pk1') || '{}') || {}; }catch(_){ return {}; }
  }
  function savePK(pk){
    try{ localStorage.setItem('pk1', JSON.stringify(pk)); }catch(_){}
  }
  function isHi(){
    var hl = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if(hl === 'hi') return true;
    if(hl === 'en'){
      var b = document.getElementById('lgBtn');
      if(b && (b.textContent || '').trim().toUpperCase() === 'EN') return true;
      return false;
    }
    var b2 = document.getElementById('lgBtn');
    if(b2 && (b2.textContent || '').trim().toUpperCase() === 'EN') return true;
    return loadPK().lang === 'hi';
  }
  function t(en, hi){ return (isHi() && hi) ? hi : (en || hi || ''); }
  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function shuffle(a){
    var r = a.slice();
    for(var i = r.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = r[i]; r[i] = r[j]; r[j] = tmp;
    }
    return r;
  }

  // Official MPSI Mains 2026 Syllabus Structure (mapped by exact live `q.p` / `q.g` / `q.s` keywords)
  var SYLLABUS = [
    {
      paper: 'I', part: 'A', marks: 150,
      en: 'Paper I · Part A — History & Indian Society',
      hi: 'पेपर I · भाग A — इतिहास एवं भारतीय समाज',
      topics: [
        { id: 'p1a_harappa', en: 'Prehistory & Harappan Civilization', hi: 'प्रागैतिहास एवं हड़प्पा सभ्यता', p: 'I', match: ['Prehistory','Harappan'] },
        { id: 'p1a_maurya', en: 'Mauryan Empire & Post-Mauryan', hi: 'मौर्य साम्राज्य एवं मौर्योत्तर काल', p: 'I', match: ['Mauryan'] },
        { id: 'p1a_gupta', en: 'Gupta Empire & Harshavardhana', hi: 'गुप्त साम्राज्य एवं हर्षवर्धन', p: 'I', match: ['Gupta','Harshavardhana'] },
        { id: 'p1a_medieval', en: 'Medieval India: Vijayanagara, Mughal & Travellers', hi: 'मध्यकालीन भारत: विजयनगर, मुग़ल एवं यात्री', p: 'I', match: ['Vijayanagara','Mughal','Travellers','Sultanate'] },
        { id: 'p1a_bhakti', en: 'Bhakti & Sufi Traditions', hi: 'भक्ति एवं सूफ़ी परंपराएँ', p: 'I', match: ['Bhakti','Sufi'] },
        { id: 'p1a_europe', en: 'Arrival of Europeans & British Expansion', hi: 'यूरोपीय आगमन एवं ब्रिटिश विस्तार', p: 'I', match: ['European','British Expansion','Colonial Administration'] },
        { id: 'p1a_1857', en: 'Revolt of 1857 & Socio-Religious Reforms', hi: '1857 की क्रांति एवं सामाजिक-धार्मिक सुधार', p: 'I', match: ['1857','Socio-Religious'] },
        { id: 'p1a_national', en: 'Early Nationalism, Gandhian Era & Post-Independence', hi: 'प्रारंभिक राष्ट्रवाद, गांधी युग एवं स्वतंत्रता उपरांत', p: 'I', match: ['Early Indian Nationalism','Gandhi','Post-Independence','Freedom','National Movement'] },
        { id: 'p1a_society', en: 'Indian Society, Culture & Social Change', hi: 'भारतीय समाज, संस्कृति एवं सामाजिक परिवर्तन', p: 'I', match: ['Indian Society','Social Change','Society: Final'] },
        { id: 'p1a_demog', en: 'Demography & Population (India & MP)', hi: 'जनांकिकी एवं जनसंख्या (भारत एवं म.प्र.)', p: 'I', match: ['Demography','Population of India'] },
        { id: 'p1a_tribes', en: 'Tribes of Madhya Pradesh & Women’s Organisations', hi: 'मध्य प्रदेश की जनजातियाँ एवं महिला संगठन', p: 'I', match: ['Tribes of Madhya Pradesh','Women\'s Organisations'] }
      ]
    },
    {
      paper: 'I', part: 'B', marks: 150,
      en: 'Paper I · Part B — Polity, Governance, Social Justice & Laws',
      hi: 'पेपर I · भाग B — राजव्यवस्था, शासन, सामाजिक न्याय एवं कानून',
      topics: [
        { id: 'p1b_const', en: 'Constitution, Fundamental Rights, DPSP & Amendments', hi: 'संविधान, मौलिक अधिकार, नीति निदेशक तत्व एवं संशोधन', p: 'I', match: ['Constitution','Historical Background','Fundamental Rights','Constitutional Safeguards'] },
        { id: 'p1b_welfare', en: 'SC / ST (PESA, FRA) / OBC / EWS Welfare & Reservation', hi: 'SC / ST (PESA, FRA) / OBC / EWS कल्याण एवं आरक्षण', p: 'I', match: ['Scheduled Tribes','Scheduled Castes','OBC','EWS','Reservation'] },
        { id: 'p1b_women', en: 'Women & Children: Rights, Protection & Schemes', hi: 'महिला एवं बाल अधिकार, संरक्षण एवं योजनाएँ', p: 'I', match: ['Women: Rights','Children: Rights','Central Welfare Schemes'] },
        { id: 'p1b_poverty', en: 'Poverty, Hunger & Food Security', hi: 'गरीबी, भुखमरी एवं खाद्य सुरक्षा', p: 'I', match: ['Poverty','Hunger','Food Security'] },
        { id: 'p1b_laws', en: 'New Criminal Laws: BNS / BNSS / BSA Quick Converter', hi: 'नए आपराधिक कानून: BNS / BNSS / BSA कन्वर्टर', action: 'law', badgeEn: 'Open Converter →', badgeHi: 'कन्वर्टर खोलें →' }
      ]
    },
    {
      paper: 'II', part: 'A', marks: 150,
      en: 'Paper II · Part A — Current Affairs, Sci-Tech, Economy, Environment & Security',
      hi: 'पेपर II · भाग A — समसामयिकी, विज्ञान-प्रौद्योगिकी, अर्थव्यवस्था, पर्यावरण एवं सुरक्षा',
      topics: [
        { id: 'p2a_ca', en: 'Current Affairs (MP, India, Intl & Speedy — Isolated)', hi: 'समसामयिकी (MP, भारत, अंतरराष्ट्रीय एवं Speedy — अलग बैंक)', action: 'ca', badgeEn: '2,645 MCQs →', badgeHi: '2,645 प्रश्न →' },
        { id: 'p2a_eco_macro', en: 'National Income, Growth, Planning & NITI Aayog', hi: 'राष्ट्रीय आय, संवृद्धि, नियोजन एवं नीति आयोग', p: 'II', match: ['National Income','Growth and Development','Planning and NITI Aayog'] },
        { id: 'p2a_eco_fin', en: 'Public Finance, Budget, Tax, Banking & Monetary Policy', hi: 'लोक वित्त, बजट, कर, बैंकिंग एवं मौद्रिक नीति', p: 'II', match: ['Public Finance','Banking and Monetary'] },
        { id: 'p2a_eco_sec', en: 'Agriculture, Employment, Skilling & External Sector', hi: 'कृषि, रोजगार, कौशल विकास एवं बाह्य क्षेत्र', p: 'II', match: ['Agriculture','Employment','External Sector'] },
        { id: 'p2a_space_bio', en: 'Space Tech, ISRO, Biotech & IPR', hi: 'अंतरिक्ष प्रौद्योगिकी, ISRO, जैव-प्रौद्योगिकी एवं IPR', p: 'II', match: ['Space Technology','Biotechnology','Intellectual Property'] },
        { id: 'p2a_it_ai', en: 'Computers, Networks, Digital India, AI & Policing Tech', hi: 'कंप्यूटर, नेटवर्क, डिजिटल इंडिया, AI एवं पुलिसिंग तकनीक', p: 'II', match: ['Computer Fundamentals','Computer Networks','Information Technology','Artificial Intelligence','Technology in Policing'] },
        { id: 'p2a_env', en: 'Biodiversity, Climate Change, Pollution, Energy & EIA', hi: 'जैव-विविधता, जलवायु परिवर्तन, प्रदूषण, ऊर्जा एवं EIA', p: 'II', match: ['Biodiversity','Climate Change','Pollution','Energy Resources','Environmental Laws'] },
        { id: 'p2a_sec', en: 'Internal Security, Cyber Security & Police in Democracy', hi: 'आंतरिक सुरक्षा, साइबर सुरक्षा एवं लोकतंत्र में पुलिस', p: 'II', match: ['Internal Security','Cyber Security','Role of Police'] }
      ]
    },
    {
      paper: 'II', part: 'B', marks: 150,
      en: 'Paper II · Part B — Maths, Reasoning, Statistics & Data Interpretation',
      hi: 'पेपर II · भाग B — गणित, तर्कशक्ति, सांख्यिकी एवं डेटा व्याख्या (DI)',
      topics: [
        { id: 'p2b_formulas', en: 'Formula & Trap Vault (4 Volumes · 32 Master Cards)', hi: 'सूत्र एवं ट्रैप वॉल्ट (4 भाग · 32 मास्टर कार्ड)', action: 'formulas', badgeEn: 'Open Vault →', badgeHi: 'वॉल्ट खोलें →' },
        { id: 'p2b_flashcards', en: 'Formula Flashcards (64 Active Recall Flip Cards)', hi: 'सूत्र फ्लैशकार्ड्स (64 एक्टिव रिकॉल कार्ड्स)', action: 'flashcards', badgeEn: 'Flip Cards →', badgeHi: 'कार्ड्स खोलें →' },
        { id: 'p2b_sprint', en: '60-Sec Formula & Trap Sprint (40 Rapid-Fire Qs)', hi: '60-सेकंड सूत्र एवं ट्रैप स्प्रिंट (40 रैपिड प्रश्न)', action: 'sprint', badgeEn: 'Start Sprint →', badgeHi: 'स्प्रिंट शुरू →' },
        { id: 'p2b_trainers', en: 'Mini Speed Trainers (Frac↔%, Clocks, Origin–Scale, Calendar)', hi: 'मिनी स्पीड ट्रेनर्स (भिन्न↔%, घड़ी, मूल–पैमाना, कैलेंडर)', action: 'trainers', badgeEn: 'Train Now →', badgeHi: 'अभ्यास करें →' },
        { id: 'p2b_speed', en: 'No-Calculator Speed Lab (16 Live Randomized Types)', hi: 'बिना कैलकुलेटर स्पीड लैब (16 लाइव प्रकार)', action: 'speed', badgeEn: 'Open Lab →', badgeHi: 'लैब खोलें →' },
        { id: 'p2b_di', en: 'Data Interpretation: Pie, Bar, Line Charts & Tables', hi: 'डेटा व्याख्या: पाई, दंड, रेखा आरेख एवं तालिका', action: 'speed', badgeEn: 'Live SVG DI →', badgeHi: 'लाइव SVG DI →' },
        { id: 'p2b_stmt', en: 'Statement & Assertion–Reason Reasoning Drill', hi: 'कथन एवं अभिकथन–कारण अभ्यास', action: 'stmt', badgeEn: 'Open Drill →', badgeHi: 'ड्रिल खोलें →' },
        { id: 'p2b_timer', en: '2-Hour Exam Clock & Live −⅓ Score Calculator', hi: '2 घंटे की परीक्षा घड़ी एवं −⅓ स्कोर कैलकुलेटर', action: 'timer', badgeEn: 'Open Timer →', badgeHi: 'टाइमर खोलें →' }
      ]
    }
  ];

  function getMpsiQuestions(){
    var reg = window.__pReg;
    if(reg && reg.MODES && reg.MODES.mpsi && Array.isArray(reg.MODES.mpsi.q)) return reg.MODES.mpsi.q;
    return [];
  }

  function matchTopicQs(topic, allQ){
    if(!topic.match || !topic.match.length) return [];
    var kws = topic.match.map(function(x){ return x.toLowerCase(); });
    return allQ.filter(function(q){
      if(topic.p && q.p && q.p !== topic.p) return false;
      var s = (Array.isArray(q.s) ? q.s[0] : (q.s || '')).toLowerCase();
      for(var i = 0; i < kws.length; i++){
        if(s.indexOf(kws[i]) !== -1) return true;
      }
      return false;
    });
  }

  var PYQ_RULES = [
    { id: 'p1a_harappa', sec: 'A (Sec A)', re: /harapp|indus|mohenjo|lothal|kalibanga|prehist|paleolith|neolith|mesolith|chalcolith|vedic|rigved|बसावट|हड़प्पा|सिंधु|वैदिक|पाषाण/i },
    { id: 'p1a_maurya', sec: 'A (Sec A)', re: /maury|ashok|chandragupta|chanakya|kautilya|arthashastra|indica|satavahana|kushan|kanishka|sunga|मौर्य|अशोक|कौटिल्य|कुषाण|सातवाहन/i },
    { id: 'p1a_gupta', sec: 'A (Sec A)', re: /gupta|samudra|kalidas|aryabhat|harsha|banabhat|chalukya|pallava|nalanda|गुप्त|हर्षवर्धन|कालिदास|आर्यभट्ट|नालंदा/i },
    { id: 'p1a_medieval', sec: 'A (Sec A)', re: /mughal|akbar|babur|aurangzeb|shah jahan|jahangir|sultan|delhi|khilji|tughlaq|vijayanagar|maratha|shivaji|peshwa|ibn battuta|al-biruni|panipat|मुग़ल|मुगल|अकबर|बाबर|औरंगजेब|सल्तनत|विजयनगर|मराठा|शिवाजी|पानीपत/i },
    { id: 'p1a_bhakti', sec: 'A (Sec A)', re: /bhakti|sufi|kabir|nanak|mirabai|tulsidas|chaitanya|shankaracharya|chishti|भक्ति|सूफ़ी|सूफी|कबीर|नानक|मीराबाई|तुलसीदास/i },
    { id: 'p1a_europe', sec: 'A (Sec A)', re: /east india|plassey|buxar|clive|hastings|dalhousie|cornwallis|wellesley|permanent settlement|ryotwari|mahalwari|subsidiary alliance|drain of wealth|प्लासी|बक्सर|डलहौजी|कार्नवालिस|रैयतवाड़ी|महालवाड़ी|स्थायी बंदोबस्त/i },
    { id: 'p1a_1857', sec: 'A (Sec A)', re: /1857|revolt|mutiny|mangal pandey|rani lakshmibai|jhansi|brahmo|arya samaj|ram mohan|dayanand|vivekanand|phule|sati|vidyasagar|क्रांति|झांसी|लक्ष्मीबाई|ब्रह्म समाज|आर्य समाज|सती/i },
    { id: 'p1a_national', sec: 'A (Sec A)', re: /gandhi|nehru|tilak|gokhale|congress|1885|1905|bengal partition|swadeshi|non-cooperation|civil disobedience|dandi|quit india|1942|subhas|ina|azad hind|bhagat singh|cabinet mission|mountbatten|states reorganisation|गांधी|नेहरू|तिलक|कांग्रेस|दांडी|स्वदेशी|असहयोग|भारत छोड़ो|सुभाष/i },
    { id: 'p1a_tribes', sec: 'A (Sec A)', re: /tribe|tribal|bhil|gond|baiga|bharia|saharia|korku|kol\b|women|feminis|self-help|shg|जनजाति|भील|गोंड|बैगा|भारिया|सहरिया|कोरकू|महिला/i },
    { id: 'p1a_demog', sec: 'A (Sec A)', re: /census|population|sex ratio|literacy|fertility|mortality|density|migration|demograph|जनगणना|जनसंख्या|लिंगानुपात|साक्षरता|प्रवास|जनांकिकी/i },
    { id: 'p1a_society', sec: 'A (Sec A)', re: /caste|family|kinship|marriage|sanskritiz|secular|urbaniz|globaliz|diversity|culture|society|जाति|परिवार|विवाह|समाज|संस्कृति|धर्मनिरपेक्ष|नगरीकरण/i },
    { id: 'p1b_laws', sec: 'A (Sec B)', re: /\bbns\b|\bbnss\b|\bbsa\b|\bipc\b|\bcrpc\b|evidence act|section \d+|penal code|criminal|bail|fir|धारा \d+|बीएनएस|बीएनएसएस|बीएसए|आईपीसी|सीआरपीसी|जमानत|दंड संहिता/i },
    { id: 'p1b_women', sec: 'A (Sec B)', re: /pocso|dowry|domestic violence|child|juvenile|women|beti|matru|ladli|maternity|poshan|icds|दहेज|घरेलू हिंसा|पोक्सो|बाल|महिला|लाडली|पोषण/i },
    { id: 'p1b_welfare', sec: 'A (Sec B)', re: /pesa|forest rights|\bfra\b|sc\/st|atrocity|ncsc|ncst|ncbc|obc|ews|reservation|scheduled caste|scheduled tribe|आरक्षण|पेसा|अनुसूचित|पिछड़ा वर्ग/i },
    { id: 'p1b_poverty', sec: 'A (Sec B)', re: /poverty|hunger|food security|pds|nfsa|mgnrega|nrega|ration|malnutrition|गरीबी|भुखमरी|खाद्य सुरक्षा|मनरेगा|कुपोषण|राशन/i },
    { id: 'p1b_const', sec: 'A (Sec B)', re: /article|art\.|amendment|constitution|fundamental right|dpsp|writ|parliament|president|governor|supreme court|high court|panchayat|municipality|schedule|election commission|cag|attorney|federal|lok sabha|rajya sabha|अनुच्छेद|संशोधन|संविधान|मौलिक अधिकार|नीति निदेशक|रिट|संसद|राष्ट्रपति|राज्यपाल|सर्वोच्च न्यायालय|पंचायत/i },
    { id: 'p2a_ca', sec: 'B (Sec A)', re: /2024|2025|2026|award|nobel|padma|olympic|world cup|summit|g20|brics|cop2|exercise|operation|portal|scheme|campaign|appointed|chief minister|पुरस्कार|नोबेल|ओलंपिक|शिखर सम्मेलन|अभियान|ऑपरेशन/i },
    { id: 'p2a_space_bio', sec: 'B (Sec A)', re: /isro|satellite|rocket|pslv|gslv|chandrayaan|aditya|gaganyaan|dna|rna|crispr|vaccine|biotech|gene|patent|copyright|gi tag|trademark|\bipr\b|इसरो|उपग्रह|चंद्रयान|गगनयान|टीका|जैव|डीएनए|पेटेंट|जीआई टैग/i },
    { id: 'p2a_it_ai', sec: 'B (Sec A)', re: /computer|cpu|ram|rom|internet|network|protocol|http|tcp|ip address|blockchain|\bai\b|artificial intelligence|machine learning|5g|digital india|upi|aadhaar|कंप्यूटर|इंटरनेट|नेटवर्क|कृत्रिम बुद्धिमत्ता|डिजिटल इंडिया/i },
    { id: 'p2a_env', sec: 'B (Sec A)', re: /biodiversity|national park|tiger reserve|ramsar|wetland|iucn|climate|greenhouse|ozone|pollution|aqi|acid rain|renewable|solar|wind|eia|wildlife|environment|forest|जैव विविधता|राष्ट्रीय उद्यान|बाघ|रामसर|जलवायु|प्रदूषण|ओज़ोन|सौर|पर्यावरण|वन्यजीव/i },
    { id: 'p2a_sec', sec: 'B (Sec A)', re: /cyber|naxal|insurg|terror|border|internal security|intelligence|police|raw\b|nia\b|cbi\b|afspa|money laundering|phishing|malware|साइबर|नक्सल|आतंक|आंतरिक सुरक्षा|पुलिस|मनी लॉन्ड्रिंग/i },
    { id: 'p2a_eco_fin', sec: 'B (Sec A)', re: /rbi|repo|crr|slr|inflation|monetary|bank|fiscal|budget|tax|gst|deficit|subsidy|आरबीआई|रेपो|मुद्रास्फीति|बैंक|राजकोषीय|बजट|जीएसटी|घाटा/i },
    { id: 'p2a_eco_sec', sec: 'B (Sec A)', re: /agri|crop|msp|kharif|rabi|export|import|fdi|trade|wto|employment|unemployment|skill|कृषि|फसल|एमएसपी|निर्यात|आयात|रोजगार|बेरोजगारी/i },
    { id: 'p2a_eco_macro', sec: 'B (Sec A)', re: /gdp|gnp|nnp|national income|niti aayog|five year|hdi|gini|lorenz|per capita|जीडीपी|राष्ट्रीय आय|नीति आयोग|पंचवर्षीय|प्रति व्यक्ति/i }
  ];

  var _pyqCache = null;
  function getPyqMap(){
    if(_pyqCache) return _pyqCache;
    var map = {};
    var pyq = window.MPSI_PYQ_2026;
    if(!pyq) return map;
    var all = (pyq.A || []).concat(pyq.B || []);
    map._allB2 = [];
    all.forEach(function(q){
      var s = q.s || '';
      if(s.indexOf('B (Sec B)') !== -1){ map._allB2.push(q); return; }
      var txt = (Array.isArray(q.q) ? q.q.join(' ') : (q.q || '')) + ' ' + (Array.isArray(q.e) ? q.e.join(' ') : (q.e || ''));
      for(var i = 0; i < PYQ_RULES.length; i++){
        var r = PYQ_RULES[i];
        if(s.indexOf(r.sec) !== -1 && r.re.test(txt)){
          if(!map[r.id]) map[r.id] = [];
          map[r.id].push(q);
          break;
        }
      }
    });
    _pyqCache = map;
    return map;
  }
  function pyqBadgeHtml(topicId, list){
    var n = (list || []).length;
    if(!n) return '';
    var cls = n >= 5 ? 'hi' : (n >= 2 ? 'md' : 'lo');
    var ico = n >= 5 ? '🔥 ' : (n >= 2 ? '⭐ ' : '');
    return '<button type="button" class="sy-pyq '+cls+'" data-pyq-tid="'+esc(topicId)+'" title="'+esc(t('Tap to practice only PYQs from this topic','केवल इस विषय के PYQ हल करें'))+'">'+ico+n+' PYQ'+(n>1?'s':'')+'</button>';
  }

  function injectStyles(){
    if(document.getElementById('syStyles')) return;
    var css = ''
      + '.sy-btn-launch{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0 6px;padding:12px 14px;border-radius:14px;border:1.5px solid rgba(59,109,240,.35);background:linear-gradient(135deg,rgba(59,109,240,.11),rgba(139,92,246,.09));color:var(--text,#0f172a);font:inherit;cursor:pointer;text-align:left}'
      + '.sy-btn-launch strong{display:block;font-size:14px;font-weight:800}'
      + '.sy-btn-launch small{display:block;font-size:11.5px;opacity:.78;margin-top:2px}'
      + '.sy-ov{position:fixed;inset:0;z-index:9810;display:none;flex-direction:column;background:var(--bg,#f8fafc);color:var(--text,#0f172a);overscroll-behavior:contain;transform:translateZ(0)}'
      + '.sy-ov.open{display:flex}'
      + '.sy-top{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff)}'
      + '.sy-top b{font-size:14.5px;flex:1}'
      + '.sy-ib{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:inherit;padding:6px 10px;border-radius:10px;font:700 12px system-ui,sans-serif;cursor:pointer}'
      + '.sy-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px;max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}'
      + '.sy-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0));border-top:1px solid var(--line,rgba(125,135,160,.22));background:var(--card,#fff)}'
      + '.sy-pills{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}'
      + '.sy-pill{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:inherit;padding:5px 11px;border-radius:999px;font:700 12px system-ui,sans-serif;cursor:pointer}'
      + '.sy-pill.on{background:#3b6df0;border-color:#3b6df0;color:#fff}'
      + '.sy-search{width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid var(--line,rgba(125,135,160,.35));background:var(--card,#fff);color:inherit;font:600 13px system-ui,sans-serif;margin-bottom:12px}'
      + '.sy-sec{margin-bottom:14px;border:1px solid var(--line,rgba(125,135,160,.24));border-radius:14px;background:var(--card,#fff);overflow:hidden}'
      + '.sy-sec-hd{padding:11px 13px;background:rgba(59,109,240,.08);font-weight:800;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px}'
      + '.sy-row{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 13px;border:none;border-top:1px solid var(--line,rgba(125,135,160,.16));background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit}'
      + '.sy-row:hover{background:rgba(59,109,240,.06)}'
      + '.sy-row-title{font-size:13px;font-weight:700;line-height:1.35}'
      + '.sy-row-sub{font-size:11px;color:var(--muted,#64748b);margin-top:2px}'
      + '.sy-badge{font-size:11px;font-weight:800;padding:4px 9px;border-radius:999px;background:rgba(59,109,240,.13);color:#2563eb;white-space:nowrap}'
      + '.sy-badge.act{background:rgba(16,185,129,.14);color:#047857}'
      + '.sy-qcard{padding:15px;border-radius:14px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff)}'
      + '.sy-q{font-size:15.5px;font-weight:800;line-height:1.45;margin:8px 0 12px}'
      + '.sy-opt{width:100%;display:flex;gap:10px;align-items:flex-start;text-align:left;padding:11px 13px;border-radius:11px;border:1px solid var(--line,rgba(125,135,160,.3));background:var(--bg,#f8fafc);color:inherit;font:600 13.5px/1.35 system-ui,sans-serif;cursor:pointer;margin-bottom:8px}'
      + '.sy-opt.ok{background:rgba(22,163,74,.14);border-color:#16a34a;color:#15803d}'
      + '.sy-opt.bad{background:rgba(220,38,38,.14);border-color:#dc2626;color:#dc2626}'
      + '.sy-exp{margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(59,109,240,.08);font-size:12.5px;line-height:1.5}'
      + '.sy-pri{background:#3b6df0;color:#fff;border:none;border-radius:10px;padding:8px 14px;font:700 13px system-ui,sans-serif;cursor:pointer}'
      + '.sy-badges{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0}'
      + '.sy-pyq{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:none;cursor:pointer;white-space:nowrap}'
      + '.sy-pyq.hi{background:rgba(220,38,38,.14);color:#b91c1c}'
      + '.sy-pyq.md{background:rgba(217,119,6,.15);color:#b45309}'
      + '.sy-pyq.lo{background:rgba(100,116,139,.14);color:#475569}';
    var st = document.createElement('style');
    st.id = 'syStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  var st = { open: false, view: 'list', filter: 'ALL', sortPyq: false, search: '', deck: [], idx: 0, topicName: '', picked: null, right: 0, wrong: 0 };
  var ov = null;

  function ensureOverlay(){
    if(ov) return ov;
    injectStyles();
    ov = document.createElement('div');
    ov.id = 'syOverlay';
    ov.className = 'sy-ov';
    ov.innerHTML = ''
      + '<div class="sy-top">'
      +   '<b id="syTitle">MPSI Mains Syllabus</b>'
      +   '<button type="button" class="sy-ib" id="syLangBtn">हिं</button>'
      +   '<button type="button" class="sy-ib" id="syCloseBtn">✕</button>'
      + '</div>'
      + '<div class="sy-body" id="syBody"></div>'
      + '<div class="sy-foot" id="syFoot"></div>';
    document.body.appendChild(ov);
    ov.querySelector('#syCloseBtn').addEventListener('click', closeSyllabus);
    ov.querySelector('#syLangBtn').addEventListener('click', function(){
      var lg = document.getElementById('lgBtn');
      if(lg) lg.click();
      else { document.documentElement.lang = isHi() ? 'en' : 'hi'; }
      render();
    });
    return ov;
  }

  function openSyllabus(){
    ensureOverlay();
    st.open = true;
    st.view = 'list';
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }
  function closeSyllabus(){
    st.open = false;
    if(ov) ov.classList.remove('open');
    document.body.style.overflow = '';
  }

  function startTopicQuiz(topic, qs){
    st.deck = shuffle(qs).slice(0, 30);
    st.idx = 0;
    st.topicName = t(topic.en, topic.hi);
    st.picked = null;
    st.right = 0;
    st.wrong = 0;
    st.view = 'quiz';
    render();
  }

  function renderList(body, foot){
    var allQ = getMpsiQuestions();
    var pk = loadPK();
    var seen = pk.seen || {};
    var srch = (st.search || '').trim().toLowerCase();

    var html = '<div style="font-size:12px;color:var(--muted,#64748b);margin-bottom:8px;line-height:1.4">'
      + esc(t('Official MPSI Mains 2026 Syllabus · 600 Marks (Paper I: 300 + Paper II: 300 · 2 hrs each · −⅓ negative marking). Tap any topic to start MCQs immediately.',
              'आधिकारिक MPSI मेंस 2026 पाठ्यक्रम · 600 अंक (पेपर I: 300 + पेपर II: 300 · 2 घंटे · −⅓ नेगेटिव मार्किंग)। किसी भी विषय पर टैप कर तुरंत MCQ शुरू करें।'))
      + '</div>'
      + '<input type="text" class="sy-search" id="sySearch" value="'+esc(st.search)+'" placeholder="'+esc(t('Search topic (e.g. Gupta, Tribes, Budget, Space, BNS)...','विषय खोजें (जैसे: गुप्त, जनजाति, बजट, अंतरिक्ष, BNS)...'))+'">'
      + '<div class="sy-pills">'
      +   ['ALL','I','II'].map(function(k){
            var lbl = k==='ALL' ? t('All Papers','सभी पेपर') : (k==='I' ? t('Paper I (300m)','पेपर I (300)') : t('Paper II (300m)','पेपर II (300)'));
            return '<button type="button" class="sy-pill'+(st.filter===k?' on':'')+'" data-sf="'+k+'">'+esc(lbl)+'</button>';
          }).join('')
      +   '<button type="button" class="sy-pill'+(st.sortPyq?' on':'')+'" id="sySortPyq">'+esc(t('🔥 Most Asked (PYQ)','🔥 सर्वाधिक पूछे गए (PYQ)'))+'</button>'
      + '</div>';

    var pyqMap = getPyqMap();
    var totalMatchedTopics = 0;
    SYLLABUS.forEach(function(sec){
      if(st.filter !== 'ALL' && sec.paper !== st.filter) return;
      var rowsHtml = '';
      var secTotal = 0;
      var list = sec.topics.slice();
      if(st.sortPyq){
        list.sort(function(a, b){
          var na = (pyqMap[a.id] || []).length;
          var nb = (pyqMap[b.id] || []).length;
          return nb - na;
        });
      }
      list.forEach(function(tp){
        if(srch && (tp.en + ' ' + tp.hi).toLowerCase().indexOf(srch) === -1) return;
        totalMatchedTopics++;
        var pList = pyqMap[tp.id] || [];
        var pBadge = pyqBadgeHtml(tp.id, pList);
        if(tp.action){
          var b2Info = (tp.id === 'p2b_speed' && (pyqMap._allB2 || []).length)
            ? '<span class="sy-pyq hi">🔥 ' + pyqMap._allB2.length + ' Part B PYQs</span>'
            : pBadge;
          rowsHtml += '<div class="sy-row" style="cursor:pointer" data-act="'+tp.action+'">'
            + '<div><div class="sy-row-title">'+esc(t(tp.en, tp.hi))+'</div><div class="sy-row-sub">'+esc(t('Interactive tool / isolated module','इंटरैक्टिव टूल / अलग मॉड्यूल'))+'</div></div>'
            + '<div class="sy-badges"><span class="sy-badge act">'+esc(t(tp.badgeEn, tp.badgeHi))+'</span>'+b2Info+'</div>'
            + '</div>';
        } else {
          var qs = matchTopicQs(tp, allQ);
          secTotal += qs.length;
          var done = 0;
          qs.forEach(function(q){ if(seen[q.id]) done++; });
          var impLbl = pList.length >= 5 ? t(' · High Yield',' · अति महत्वपूर्ण') : (pList.length >= 2 ? t(' · Important',' · महत्वपूर्ण') : '');
          rowsHtml += '<div class="sy-row" data-tid="'+tp.id+'" style="'+(qs.length?'cursor:pointer':'opacity:.55')+'">'
            + '<div><div class="sy-row-title">'+esc(t(tp.en, tp.hi))+'</div>'
            + '<div class="sy-row-sub">'+(qs.length ? esc(t('Solved: '+done+'/'+qs.length+impLbl+' · Tap for MCQs','हल: '+done+'/'+qs.length+impLbl+' · MCQ हेतु टैप करें')) : esc(t('Coming soon','जल्द उपलब्ध')))+'</div></div>'
            + '<div class="sy-badges"><span class="sy-badge">'+qs.length+' '+esc(t('MCQs','प्रश्न'))+'</span>'+pBadge+'</div>'
            + '</div>';
        }
      });
      if(!rowsHtml) return;
      html += '<div class="sy-sec">'
        + '<div class="sy-sec-hd"><span>'+esc(t(sec.en, sec.hi))+'</span><span style="font-size:11px;opacity:.75">'+sec.marks+'m'+(secTotal?(' · '+secTotal+' Q'):'')+'</span></div>'
        + rowsHtml + '</div>';
    });

    body.innerHTML = html || '<div style="text-align:center;padding:24px;color:var(--muted,#64748b)">'+esc(t('No matching syllabus topic.','कोई विषय नहीं मिला।'))+'</div>';
    foot.innerHTML = '<span style="font-size:12px;color:var(--muted,#64748b)">'+esc(t('Live Bank: '+allQ.length+' MPSI MCQs','लाइव बैंक: '+allQ.length+' MPSI प्रश्न'))+'</span>'
      + '<button type="button" class="sy-ib" id="syDoneBtn">'+esc(t('Close','बंद करें'))+'</button>';

    body.querySelectorAll('[data-sf]').forEach(function(b){
      b.addEventListener('click', function(){ st.filter = b.getAttribute('data-sf'); render(); });
    });
    var spb = body.querySelector('#sySortPyq');
    if(spb) spb.addEventListener('click', function(){ st.sortPyq = !st.sortPyq; render(); });
    body.querySelectorAll('[data-pyq-tid]').forEach(function(b){
      b.addEventListener('click', function(e){
        e.stopPropagation();
        var tid = b.getAttribute('data-pyq-tid');
        var found = null;
        SYLLABUS.forEach(function(sec){ sec.topics.forEach(function(tp){ if(tp.id === tid) found = tp; }); });
        var pqs = getPyqMap()[tid] || [];
        if(found && pqs.length){
          startTopicQuiz({ en: found.en + ' (PYQs)', hi: found.hi + ' (PYQ)' }, pqs);
        }
      });
    });
    var sr = body.querySelector('#sySearch');
    var _tmr = null;
    if(sr){
      sr.addEventListener('input', function(e){
        st.search = e.target.value;
        clearTimeout(_tmr);
        _tmr = setTimeout(function(){
          var pos = sr.selectionStart;
          render();
          var nr = body.querySelector('#sySearch');
          if(nr){ nr.focus(); try{ nr.setSelectionRange(pos, pos); }catch(_){} }
        }, 160);
      });
    }
    body.querySelectorAll('[data-act]').forEach(function(b){
      b.addEventListener('click', function(){
        var act = b.getAttribute('data-act');
        closeSyllabus();
        if(act === 'ca' && window.ParikshaCA) window.ParikshaCA.open('mp');
        else if(act === 'formulas' && window.ParikshaFormulas) window.ParikshaFormulas.open();
        else if(act === 'flashcards' && window.ParikshaFormulas) window.ParikshaFormulas.openFlashcards();
        else if(act === 'sprint' && window.ParikshaFormulas) window.ParikshaFormulas.openSprint();
        else if(act === 'trainers' && window.ParikshaFormulas) window.ParikshaFormulas.openTrainers();
        else if(window.ParikshaArena) window.ParikshaArena.open(act);
      });
    });
    body.querySelectorAll('[data-tid]').forEach(function(b){
      b.addEventListener('click', function(){
        var tid = b.getAttribute('data-tid');
        var found = null;
        SYLLABUS.forEach(function(sec){ sec.topics.forEach(function(tp){ if(tp.id === tid) found = tp; }); });
        if(!found) return;
        var qs = matchTopicQs(found, getMpsiQuestions());
        if(qs.length) startTopicQuiz(found, qs);
      });
    });
    foot.querySelector('#syDoneBtn').addEventListener('click', closeSyllabus);
  }

  function renderQuiz(body, foot){
    var q = st.deck[st.idx];
    if(!q){ st.view = 'list'; render(); return; }
    var hi = isHi();
    var qText = Array.isArray(q.q) ? (hi ? (q.q[1]||q.q[0]) : q.q[0]) : q.q;
    var opts = (q.o || []).map(function(o){ return Array.isArray(o) ? (hi ? (o[1]||o[0]) : o[0]) : o; });
    var aIdx = Array.isArray(q.a) ? Number(q.a[0]) : Number(q.a);
    var exp = Array.isArray(q.e) ? (hi ? (q.e[1]||q.e[0]) : q.e[0]) : (q.e || '');
    var net = (st.right * 3) - st.wrong;

    body.innerHTML = '<div class="sy-qcard">'
      + '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted,#64748b);font-weight:700;gap:8px;flex-wrap:wrap">'
      +   '<span>'+esc(st.topicName)+'</span>'
      +   '<span>Q '+(st.idx+1)+'/'+st.deck.length+' · ✓'+st.right+' ✗'+st.wrong+' ('+(net>=0?'+':'')+net+')</span>'
      + '</div>'
      + '<p class="sy-q">'+esc(qText)+'</p>'
      + opts.map(function(o, i){
          var cls = 'sy-opt';
          if(st.picked !== null){
            if(i === aIdx) cls += ' ok';
            else if(i === st.picked) cls += ' bad';
          }
          return '<button type="button" class="'+cls+'" data-oi="'+i+'"'+(st.picked!==null?' disabled':'')+'><b>'+(['A','B','C','D'][i])+'.</b><span>'+esc(o)+'</span></button>';
        }).join('')
      + (st.picked !== null && exp ? '<div class="sy-exp">'+esc(exp)+'</div>' : '')
      + '</div>';

    var isLast = st.idx >= st.deck.length - 1;
    foot.innerHTML = '<button type="button" class="sy-ib" id="syBackList">← '+esc(t('Syllabus','पाठ्यक्रम'))+'</button>'
      + '<button type="button" class="sy-pri" id="syNextQ">'+(isLast ? esc(t('Done · Back','पूर्ण · लौटें')) : esc(t('Next →','अगला →')))+'</button>';

    body.querySelectorAll('[data-oi]').forEach(function(b){
      b.addEventListener('click', function(){
        if(st.picked !== null) return;
        st.picked = Number(b.getAttribute('data-oi'));
        if(st.picked === aIdx) st.right++; else st.wrong++;
        // Sync seen ID back to main app progress
        if(q.id){
          var pk = loadPK();
          pk.seen = pk.seen || {};
          pk.seen[q.id] = 1;
          savePK(pk);
        }
        render();
      });
    });
    foot.querySelector('#syBackList').addEventListener('click', function(){ st.view = 'list'; render(); });
    foot.querySelector('#syNextQ').addEventListener('click', function(){
      if(isLast){ st.view = 'list'; render(); }
      else { st.idx++; st.picked = null; render(); }
    });
  }

  function render(){
    if(!ov) return;
    ov.querySelector('#syTitle').textContent = t('📋 MPSI Mains 2026 Syllabus','📋 MPSI मेंस 2026 पाठ्यक्रम');
    ov.querySelector('#syLangBtn').textContent = isHi() ? 'EN' : 'हिं';
    var body = ov.querySelector('#syBody');
    var foot = ov.querySelector('#syFoot');
    if(st.view === 'quiz') renderQuiz(body, foot);
    else renderList(body, foot);
  }

  // Inject button directly inside MPSI Mains screen (#subj) whenever shown
  function maybeInjectInSubj(){
    var subj = document.getElementById('subj');
    if(!subj || !subj.classList.contains('on')) return;
    var hdr = subj.querySelector('#stitle') || subj.querySelector('h2') || subj.querySelector('.top');
    var txt = (subj.textContent || '');
    var isMpsi = /MPSI|Sub[\s-]?Inspector|SI\s+Mains/i.test(hdr ? hdr.textContent : txt);
    var old = document.getElementById('syLaunchBtn');
    if(!isMpsi){ if(old) old.remove(); return; }
    injectStyles();
    if(old){
      old.querySelector('strong').textContent = t('📋 Official MPSI Mains 2026 Syllabus','📋 आधिकारिक MPSI मेंस 2026 पाठ्यक्रम');
      old.querySelector('small').textContent = t('Paper I & II topics · Live MCQ counts · Tap to practice','पेपर I व II विषय · लाइव प्रश्न संख्या · सीधे अभ्यास करें');
      return;
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'syLaunchBtn';
    btn.className = 'sy-btn-launch';
    btn.innerHTML = '<div><strong>'+esc(t('📋 Official MPSI Mains 2026 Syllabus','📋 आधिकारिक MPSI मेंस 2026 पाठ्यक्रम'))+'</strong>'
      + '<small>'+esc(t('Paper I & II topics · Live MCQ counts · Tap to practice','पेपर I व II विषय · लाइव प्रश्न संख्या · सीधे अभ्यास करें'))+'</small></div>'
      + '<span class="sy-badge">'+esc(t('Open →','खोलें →'))+'</span>';
    btn.addEventListener('click', openSyllabus);
    var list = subj.querySelector('#scs') || subj.querySelector('.scs') || subj.children[1];
    if(list && list.parentNode) list.parentNode.insertBefore(btn, list);
    else subj.appendChild(btn);
  }

  // Watch ONLY #subj class attribute (never whole body subtree!)
  function init(){
    injectStyles();
    var subj = document.getElementById('subj');
    if(subj){
      new MutationObserver(maybeInjectInSubj).observe(subj, { attributes: true, attributeFilter: ['class'] });
      maybeInjectInSubj();
    }
    new MutationObserver(function(){ maybeInjectInSubj(); if(st.open) render(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  window.ParikshaSyllabus = { open: openSyllabus, close: closeSyllabus };

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(init, 260); });
  else setTimeout(init, 260);
})();
