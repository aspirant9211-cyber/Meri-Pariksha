/* Pariksha Magic Learning Mode
 * Curated exam-prep tricks, elimination rules, topper mnemonics, Hindi+English hooks,
 * map/IR shortcuts, and interactive "Surprise Trick" + Star/Mastered tracker.
 * Offline-first, self-contained, synced with Pariksha EN/HI toggle & dark/light theme.
 */
(function(){
  'use strict';

  var STORE_KEY = 'pariksha_magic_v1';

  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function isHi(){
    if(typeof lang !== 'undefined') return lang === 'hi';
    var btn = document.getElementById('lgBtn');
    if(btn){
      var txt = (btn.textContent || '').trim();
      if(txt === 'EN' || txt === 'En') return true;
    }
    return false;
  }
  function t(en, hi){ return (isHi() && hi) ? hi : (en || hi || ''); }
  function getStore(){
    try{ var v = localStorage.getItem(STORE_KEY); return v ? JSON.parse(v) : { star:{}, done:{} }; }
    catch(_){ return { star:{}, done:{} }; }
  }
  function saveStore(s){
    try{ localStorage.setItem(STORE_KEY, JSON.stringify(s)); }catch(_){}
  }

  var CATS = [
    { id:'all', en:'All', hi:'सभी' },
    { id:'mains', en:'🎯 MPSI Mains', hi:'🎯 MPSI मेन्स' },
    { id:'elim', en:'MCQ Hacks', hi:'MCQ हैक्स' },
    { id:'polity', en:'Polity', hi:'राजव्यवस्था' },
    { id:'history', en:'History', hi:'इतिहास' },
    { id:'map', en:'Map & IR', hi:'मानचित्र व IR' },
    { id:'geo', en:'Geo & Env', hi:'भूगोल व पर्यावरण' },
    { id:'econ', en:'Econ & Sci', hi:'अर्थव्यवस्था व विज्ञान' },
    { id:'star', en:'★ Starred', hi:'★ स्टार' }
  ];

  // Research-backed exam tricks & topper/coaching mnemonics (EN + HI)
  var TRICKS = [
    // ===== MPSI MAINS 2026 (PAPER I & PAPER II) =====
    { id:'mm1', cat:'mains', badge:'Paper II · B', title:'Percentage ↔ Fraction Speed Table', titleHi:'प्रतिशत ↔ भिन्न तेज़ सारणी',
      hook:'1/6=16.66% · 1/7=14.28% · 1/8=12.5% · 1/9=11.11%', hookHi:'1/6=16.66% · 1/7=14.28% · 1/8=12.5% · 1/9=11.11%',
      body:'Also lock: 1/3=33.33%, 1/4=25%, 1/5=20%, 1/11=9.09%, 1/12=8.33%, 1/15=6.67%, 1/16=6.25%. No calculator allowed in Mains — converting % to fraction cuts DI time in half!',
      bodyHi:'बिना कैलकुलेटर के DI तेज़ी से हल करने हेतु भिन्न मान याद रखें: 1/3=33.33%, 1/8=12.5%, 1/11=9.09%, 1/12=8.33%, 1/16=6.25%।',
      tip:'Successive % change: a + b + (ab / 100). For two discounts d1 & d2: d1 + d2 − (d1·d2 / 100).',
      tipHi:'क्रमिक परिवर्तन: a + b + (ab/100)। दो क्रमिक छूट: d1 + d2 − (d1·d2/100)।' },
    { id:'mm2', cat:'mains', badge:'Paper II · B', title:'CI − SI Difference Shortcuts (2 & 3 Yrs)', titleHi:'CI − SI अंतर के सीधे सूत्र (2 व 3 वर्ष)',
      hook:'2 Yrs: P(R/100)² · 3 Yrs: P(R/100)²(3 + R/100)', hookHi:'2 वर्ष: P(R/100)² · 3 वर्ष: P(R/100)²(3 + R/100)',
      body:'Simple Interest = PRT/100. Compound Amount = P(1 + R/100)ᵀ. When R=10%, 2-yr CI=21%, 3-yr CI=33.1% (vs SI 20% and 30%).',
      bodyHi:'साधारण ब्याज = PRT/100। R=10% पर 2 वर्ष का CI=21% और 3 वर्ष का CI=33.1% (बनाम SI 20% व 30%)।',
      tip:'Half-yearly compounding: halve R, double T. Quarterly: R/4, 4T.',
      tipHi:'अर्धवार्षिक: दर आधी, समय दुगुना। त्रैमासिक: दर/4, समय×4।' },
    { id:'mm3', cat:'mains', badge:'Paper II · B', title:'Profit, Loss & Markup Relation', titleHi:'लाभ, हानि व अंकित मूल्य संबंध',
      hook:'CP / MP = (100 − D%) / (100 + P%)', hookHi:'CP / MP = (100 − छूट%) / (100 + लाभ%)',
      body:'If same SP gives +x% profit on one item and −x% loss on another, overall result is ALWAYS a loss of (x² / 100)%.',
      bodyHi:'यदि समान विक्रय मूल्य पर एक वस्तु पर x% लाभ और दूसरी पर x% हानि हो, तो कुल मिलाकर हमेशा (x²/100)% की हानि होती है।',
      tip:'Dishonest dealer using false weight: Profit% = [(True − False) / False] × 100.',
      tipHi:'गलत बाट वाले दुकानदार का लाभ% = [(सही − गलत)/गलत] × 100।' },
    { id:'mm4', cat:'mains', badge:'Paper II · B', title:'Statistics: Mean, Median, Mode Formula', titleHi:'सांख्यिकी: माध्य, माध्यिका व बहुलक संबंध',
      hook:'Mode = 3·Median − 2·Mean', hookHi:'बहुलक = 3·माध्यिका − 2·माध्य',
      body:'Mean = sum / count. Median = middle value after SORTING ascending (average of two middles if even). Mode = most frequent value. Range = Max − Min.',
      bodyHi:'माध्य = योग/संख्या। माध्यिका = बढ़ते क्रम में रखकर बीच का मान। बहुलक = सर्वाधिक बार आने वाला मान। परिसर = अधिकतम − न्यूनतम।',
      tip:'Never calculate Median before sorting the data!',
      tipHi:'माध्यिका निकालने से पहले आँकड़ों को बढ़ते क्रम में रखना न भूलें!' },
    { id:'mm5', cat:'mains', badge:'Paper II · B', title:'Probability Quick Rules (Coins, Dice, Cards)', titleHi:'प्रायिकता तेज़ नियम (सिक्का, पासा, ताश)',
      hook:'P(E) = Favourable / Total · P(not E) = 1 − P(E)', hookHi:'P(E) = अनुकूल / कुल · P(नहीं) = 1 − P(E)',
      body:'1 coin: 2, 2 coins: 4, n coins: 2ⁿ. 1 die: 6, 2 dice: 36 (sum 7 has max 6 ways!). Deck = 52 cards (4 suits × 13, 12 face cards, 26 red / 26 black).',
      bodyHi:'n सिक्के: 2ⁿ परिणाम। 2 पासे: 36 परिणाम (योग 7 सर्वाधिक 6 तरीकों से)। ताश: 52 पत्ते (12 फेस कार्ड, 26 लाल / 26 काले)।',
      tip:'For “at least one”, always compute 1 − P(none)!',
      tipHi:'“कम से कम एक” वाले प्रश्नों में हमेशा 1 − P(कोई नहीं) निकालें!' },
    { id:'mm6', cat:'mains', badge:'Paper II · B', title:'Mensuration 2D & 3D Cheat Sheet', titleHi:'क्षेत्रमिति (2D व 3D) सूत्र शीट',
      hook:'Circle: πr² · Cylinder: πr²h · Cone: ⅓πr²h · Sphere: 4/3πr³', hookHi:'बेलन: πr²h · शंकु: ⅓πr²h · गोला: 4/3πr³',
      body:'Triangle = ½bh (Heron: √[s(s−a)(s−b)(s−c)]). Trapezium = ½(a+b)h. Cube vol = a³, diag = a√3. Cuboid diag = √(l²+b²+h²). Cone CSA = πrl (l=√(r²+h²)).',
      bodyHi:'समलंब = ½(a+b)h। घन का आयतन = a³, विकर्ण = a√3। घनाभ विकर्ण = √(l²+b²+h²) । शंकु वक्रपृष्ठ = πrl।',
      tip:'A cone has EXACTLY 1/3 the volume of a cylinder with the same base and height.',
      tipHi:'समान आधार व ऊँचाई वाले शंकु का आयतन बेलन का ठीक 1/3 होता है।' },
    { id:'mm7', cat:'mains', badge:'Paper II · B', title:'DI Pie Chart & Ratio Approximation', titleHi:'DI पाई चार्ट व अनुमान ट्रिक',
      hook:'1% = 3.6° · 10% = 36° · 25% = 90°', hookHi:'1% = 3.6° · 10% = 36° · 25% = 90°',
      body:'To convert degrees to %, divide by 3.6 (or multiply by 5/18). To convert % to degrees, multiply by 3.6 (or 18/5). Compare fractions fast by cross-multiplying (a/b vs c/d → ad vs bc).',
      bodyHi:'डिग्री को % में बदलने के लिए 5/18 से गुणा करें; % को डिग्री में बदलने के लिए 18/5 से। भिन्न तुलना में तिर्यक गुणा (ad vs bc) करें।',
      tip:'Skip exact long division when options are >5% apart — round and approximate!',
      tipHi:'जब विकल्पों में बड़ा अंतर हो, तो पूरा भाग देने के बजाय सन्निकटन (approximation) करें।' },
    { id:'mm8', cat:'mains', badge:'Paper II · B', title:'Reasoning: EJOTY, Clock & Calendar', titleHi:'रीज़निंग: EJOTY, घड़ी व कैलेंडर',
      hook:'EJOTY (5·10·15·20·25) · Angle = |30H − 5.5M|', hookHi:'EJOTY (5·10·15·20·25) · कोण = |30H − 5.5M|',
      body:'Opposite letter pairs sum to 27 (A↔Z=1+26, B↔Y=2+25, C↔X, D↔W, M↔N). Ordinary yr = 1 odd day; Leap yr = 2 odd days. 100 yrs = 5, 200 = 3, 300 = 1, 400 = 0 odd days.',
      bodyHi:'विपरीत अक्षरों का योग 27 होता है। सामान्य वर्ष में 1 विषम दिन, लीप वर्ष में 2 विषम दिन। 400 वर्ष में 0 विषम दिन।',
      tip:'In a 12-hour period, clock hands coincide 11 times (not 12!) and are opposite 11 times.',
      tipHi:'12 घंटे में घड़ी की सुइयाँ 11 बार मिलती हैं और 11 बार विपरीत होती हैं।' },
    { id:'mm9', cat:'mains', badge:'Paper II · A', title:'Money Laundering 3 Stages (PMLA 2002)', titleHi:'मनी लॉन्ड्रिंग के 3 चरण (PMLA 2002)',
      hook:'P-L-I (Placement → Layering → Integration)', hookHi:'प्लेसमेंट → लेयरिंग → इंटीग्रेशन',
      body:'Placement = putting illegal cash into the financial system. Layering = hiding the trail through shell companies/transfers. Integration = bringing “clean” money back as legitimate wealth. Enforced by ED (Directorate of Enforcement); FIU-IND analyses suspicious transactions.',
      bodyHi:'प्लेसमेंट (प्रवेश), लेयरिंग (जाल बिछाकर स्रोत छुपाना), इंटीग्रेशन (वैध धन के रूप में वापसी)। प्रवर्तन एजेंसी: ED; वित्तीय खुफिया इकाई: FIU-IND।',
      tip:'FATF (HQ: Paris) sets global AML/CFT standards (Grey List / Black List).',
      tipHi:'FATF (मुख्यालय: पेरिस) वैश्विक AML/CFT मानक तय करता है।' },
    { id:'mm10', cat:'mains', badge:'Paper II · A', title:'Cyber Security & IT Act Key Terms', titleHi:'साइबर सुरक्षा व IT अधिनियम प्रमुख शब्दावली',
      hook:'Phishing · Ransomware · DDoS · Zero-Day · CERT-In', hookHi:'फ़िशिंग · रैनसमवेयर · DDoS · ज़ीरो-डे · CERT-In',
      body:'Phishing = fake email/link trick. Ransomware = encrypts files for money. DDoS = floods server to crash it. Zero-Day = unpatched software flaw. CERT-In = India’s national cyber incident response agency. IT Act 2000 (amended 2008): Sec 66D (cheating by personation), Sec 66F (cyber terrorism).',
      bodyHi:'फ़िशिंग (जाली लिंक), रैनसमवेयर (फ़ाइल लॉक कर फिरौती), DDoS (सर्वर जाम)। CERT-In राष्ट्रीय साइबर आपातकालीन एजेंसी है। IT Act धारा 66F = साइबर आतंकवाद।',
      tip:'Digital Personal Data Protection (DPDP) Act was enacted in 2023.',
      tipHi:'डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम 2023 में पारित हुआ।' },
    { id:'mm11', cat:'mains', badge:'Paper II · A', title:'Role of Police in a Democracy', titleHi:'लोकतंत्र में पुलिस की भूमिका',
      hook:'Rule of Law · Community Policing · Prakash Singh (2006)', hookHi:'विधि का शासन · सामुदायिक पुलिसिंग · प्रकाश सिंह (2006)',
      body:'Democratic policing serves citizens (not rulers), upholds Fundamental Rights, stays politically neutral & accountable. SC’s Prakash Singh (2006) gave 7 directives incl. State Security Commission, fixed 2-yr DGP tenure, separating investigation from law & order.',
      bodyHi:'सुप्रीम कोर्ट के प्रकाश सिंह वाद (2006) में 7 पुलिस सुधार निर्देश दिए गए (DGP का न्यूनतम 2 वर्ष कार्यकाल, जाँच व कानून-व्यवस्था का पृथक्करण)।',
      tip:'MP follows a Police Commissionerate system in Bhopal & Indore (launched Dec 2021).',
      tipHi:'म.प्र. में भोपाल व इंदौर में पुलिस कमिश्नरेट प्रणाली लागू है (दिसंबर 2021)।' },
    { id:'mm12', cat:'mains', badge:'Paper I · B', title:'Key Social Justice Legislations (Years)', titleHi:'प्रमुख सामाजिक न्याय कानून व वर्ष',
      hook:'PCR 1955 · SC/ST PoA 1989 · DV 2005 · POCSO 2012 · RPwD 2016', hookHi:'PCR 1955 · SC/ST 1989 · DV 2005 · POCSO 2012 · RPwD 2016',
      body:'Protection of Civil Rights Act (1955) · SC/ST Prevention of Atrocities Act (1989) · RTI (2005) · Domestic Violence Act (2005) · Forest Rights Act (2006) · Parents & Senior Citizens Act (2007) · POCSO (2012) · POSH Act (2013) · NFSA (2013) · RPwD Act (2016, 21 disabilities).',
      bodyHi:'सिविल अधिकार संरक्षण (1955) · SC/ST अत्याचार निवारण (1989) · RTI (2005) · घरेलू हिंसा (2005) · POCSO (2012) · POSH (2013) · खाद्य सुरक्षा (2013) · दिव्यांगजन RPwD (2016, 21 श्रेणियाँ)।',
      tip:'Notice the 2005 cluster: RTI + DV + MGNREGA (all passed in 2005!).',
      tipHi:'2005 का त्रिक याद रखें: RTI + घरेलू हिंसा अधिनियम + मनरेगा!' },
    { id:'mm13', cat:'mains', badge:'Paper I · B', title:'Statutory Commissions for Vulnerable Groups', titleHi:'संवैधानिक बनाम वैधानिक आयोग',
      hook:'NCSC (338) · NCST (338A) · NCBC (338B) · NHRC (1993 Act)', hookHi:'NCSC (338) · NCST (338A) · NCBC (338B) · NHRC (1993)',
      body:'Constitutional: NCSC (Art. 338), NCST (338A, 89th Amdt), NCBC (338B, 102nd Amdt). Statutory: NHRC (Protection of Human Rights Act 1993), NCW (1990 Act), NCPCR (2005 Act), Central Vigilance Commission (2003 Act).',
      bodyHi:'338 = SC, 338A = ST (89वाँ संशोधन), 338B = OBC (102वाँ संशोधन)। NHRC (1993) और NCW (1990) वैधानिक निकाय हैं।',
      tip:'Don’t confuse NHRC (statutory) with NCSC/NCST/NCBC (constitutional)!',
      tipHi:'NHRC वैधानिक है जबकि SC/ST/OBC आयोग संवैधानिक हैं!' },
    { id:'mm14', cat:'mains', badge:'Mains Strategy', title:'MPSI Mains (−1/3) Attempt Strategy', titleHi:'MPSI मेन्स (−1/3 नेगेटिव) रणनीति',
      hook:'600 Marks · 2 Hrs/Paper · −1/3 Penalty · No Calculator', hookHi:'600 अंक · 2 घंटे/पेपर · −1/3 कटौती · कैलकुलेटर नहीं',
      body:'In Mains Paper I & II (300 marks each), wrong answers lose 1/3 mark. Attack sure-shot GS questions in Round 1 (saves maximum time for Paper II Part B Maths/DI!). Never burn 5 minutes on one DI table — mark & move.',
      bodyHi:'राउंड 1 में पक्के GS प्रश्न हल करें ताकि पेपर II भाग B (गणित/DI/रीज़निंग) के लिए अधिकतम समय बचे। किसी एक DI तालिका पर 5 मिनट न गँवाएँ।',
      tip:'Genuine 50-50 elimination yields positive expected marks (+0.33 to +0.67).',
      tipHi:'पक्के 50-50 एलिमिनेशन वाले प्रश्न हमेशा हल करें (+0.33 से +0.67 औसत लाभ)।' },
    // ===== MCQ ELIMINATION HACKS =====
    { id:'e1', cat:'elim', badge:'High ROI', title:'Extreme Words = Red Flag (Not Auto-Reject)', titleHi:'चरम शब्द = सावधान संकेत (अंधा अस्वीकार नहीं)',
      hook:'always · never · only · must · all · none', hookHi:'हमेशा · कभी नहीं · केवल · सभी · कोई नहीं',
      body:'Words like “always”, “never”, “only”, “must”, and “invariably” are frequent examiner traps — flag them first and check whether an exception exists. Never auto-reject every “only” though: some constitutional clauses are genuinely exclusive.',
      bodyHi:'“हमेशा”, “कभी नहीं”, “केवल”, “अनिवार्य रूप से” जैसे शब्द अक्सर गलत कथनों में मिलते हैं। इन्हें पहले चिह्नित करें और अपवाद जाँचें। लेकिन हर “केवल” को आँख बंद करके न काटें — कुछ संवैधानिक प्रावधान वास्तव में विशेष होते हैं।',
      tip:'Pair with knowledge: ask “Can I think of ONE real exception?” One exception kills the statement.',
      tipHi:'एक असली अपवाद खोजें — यदि एक भी अपवाद है, तो वह कथन गलत हो जाएगा।' },
    { id:'e2', cat:'elim', badge:'Math Rule', title:'Expected Value Rule for Smart Guessing', titleHi:'स्मार्ट अनुमान का गणितीय नियम',
      hook:'100% = +1 · 50-50 = +0.33 to +0.67 · 25% = ~0', hookHi:'50-50 में हमेशा प्रयास करें!',
      body:'With 1/3 negative marking: a blind 4-option guess averages 0. Eliminating 1 option (33% odds) is borderline risk. Eliminating 2 options (50-50) yields positive expected value — ALWAYS attempt genuine 50-50 questions.',
      bodyHi:'1/3 नेगेटिव मार्किंग में अंधा तुक्का लगभग 0 देता है। 1 विकल्प हटने पर (33%) जोखिम सीमा पर होता है। 2 विकल्प हटने पर (50-50) गणितीय लाभ धनात्मक होता है — ऐसे प्रश्न ज़रूर हल करें।',
      tip:'Only count it as a 50-50 if you can state in ONE sentence why each of the other two options fails.',
      tipHi:'तभी 50-50 मानें जब आप 1 वाक्य में बता सकें कि बाकी 2 विकल्प क्यों गलत हैं।' },
    { id:'e3', cat:'elim', badge:'Trap', title:'Authority-Swap Check (Top Prelims Trap)', titleHi:'प्राधिकारी-बदलाव (Authority Swap) जाल',
      hook:'President ↔ Governor · Parliament ↔ State · RBI ↔ Govt', hookHi:'राष्ट्रपति ↔ राज्यपाल · संसद ↔ राज्य · RBI ↔ सरकार',
      body:'Examiners love taking a TRUE fact and quietly swapping the constitutional office or ministry behind it (e.g., NBWL chaired by PM vs NTCA chaired by Environment Minister; UPSC vs SPSC; RBI vs Finance Ministry). Always verify WHO holds the power.',
      bodyHi:'परीक्षक सही तथ्य लेकर उसका मंत्रालय या पद बदल देते हैं (जैसे NBWL के अध्यक्ष प्रधानमंत्री हैं जबकि NTCA के पर्यावरण मंत्री)। हमेशा जाँचें कि शक्ति या अध्यक्षता किसके पास है।',
      tip:'Circle the subject/body name in every statement before judging the rest of the sentence.',
      tipHi:'हर कथन में संस्था या पद के नाम पर गोला लगाकर ही आगे पढ़ें।' },
    { id:'e4', cat:'elim', badge:'New Pattern', title:'“How Many Pairs/Statements?” Set-Breaker', titleHi:'“कितने कथन सही हैं?” प्रश्न तोड़ने की ट्रिक',
      hook:'Kill 1 item → “All” dies instantly', hookHi:'1 गलत कथन ढूँढें → “सभी” तुरंत खत्म',
      body:'In “Only one / Only two / All three” questions, old pair-elimination doesn’t work. Hunt FIRST for the single statement you can disprove with 100% certainty: that instantly kills “All”, narrowing the field dramatically.',
      bodyHi:'“केवल एक / केवल दो / सभी” वाले प्रश्नों में पहले वह 1 कथन खोजें जो 100% गलत हो। उससे “सभी सही हैं” तुरंत समाप्त हो जाता है।',
      tip:'Mark every item individually as T, F, or ? before looking at the options.',
      tipHi:'विकल्प देखने से पहले प्रत्येक कथन पर अलग से T, F या ? लिखें।' },
    { id:'e5', cat:'elim', badge:'Polity Trap', title:'“The Constitution Defines…” Trap', titleHi:'“संविधान परिभाषित करता है…” वाला जाल',
      hook:'No Article recalled? → Suspect it!', hookHi:'अनुच्छेद याद नहीं? → संदेह करें!',
      body:'Many words like “Basic Structure”, “Office of Profit”, “Minority”, “Cabinet” (except Art. 352), or “Judicial Review” are NOT defined in detail in the Constitution — they evolved via laws or Supreme Court rulings.',
      bodyHi:'“मूल ढाँचा”, “लाभ का पद”, “अल्पसंख्यक”, “न्यायिक पुनरावलोकन” जैसे शब्द संविधान में परिभाषित नहीं हैं — वे कानूनों या सुप्रीम कोर्ट के निर्णयों से आए हैं।',
      tip:'Ask: “Is this actually in an Article, or in an Act / SC judgment?”',
      tipHi:'स्वयं से पूछें: “क्या यह सचमुच किसी अनुच्छेद में है या कानून/न्यायालय निर्णय में?”' },
    { id:'e6', cat:'elim', badge:'Fast Check', title:'Contradictory Pair Technique', titleHi:'परस्पर विरोधी जोड़ी तकनीक',
      hook:'A says X · B says NOT-X → Answer is in {A, B}', hookHi:'A कहे X, B कहे NOT-X → उत्तर इन्हीं दोनों में',
      body:'When two options directly contradict each other (e.g., two different years like 1857 vs 1905, or “increases” vs “decreases”), one of them is almost certainly the right answer — giving you an instant 50-50!',
      bodyHi:'जब दो विकल्प सीधे एक-दूसरे के विपरीत हों (जैसे दो वर्ष या “बढ़ता है / घटता है”), तो उत्तर लगभग हमेशा उन्हीं दोनों में से एक होता है — यह तुरंत 50-50 बना देता है।',
      tip:'Eliminate the two neutral bystanders first and focus strictly on the contradicting pair.',
      tipHi:'तटस्थ दो विकल्पों को छोड़कर केवल विरोधी जोड़ी पर ध्यान केंद्रित करें।' },
    { id:'e7', cat:'elim', badge:'Exam Hall', title:'Moderate Statement Lean', titleHi:'संतुलित/नरम कथन को प्राथमिकता',
      hook:'“can / may / generally” > “invariably / solely”', hookHi:'“सकता है / सामान्यतः” > “अनिवार्यतः / केवल”',
      body:'Science, environment, and economy statements using measured wording (“can contribute to”, “may lead to”) are far more often accurate than sweeping claims (“drastically and invariably causes”).',
      bodyHi:'विज्ञान, पर्यावरण और अर्थव्यवस्था में “कारण बन सकता है” जैसे संतुलित कथन, “अनिवार्य रूप से नष्ट करता है” जैसे कठोर कथनों की तुलना में कहीं अधिक सही होते हैं।',
      tip:'Use as a tie-breaker after factual checks — never overrule a known fact.',
      tipHi:'इसे केवल तथ्य जाँच के बाद टाई-ब्रेकर की तरह प्रयोग करें।' },
    { id:'e8', cat:'elim', badge:'OMR Safety', title:'Batch-of-10 OMR + 4-Bucket Review', titleHi:'10-प्रश्न OMR बैचिंग व 4-बकेट विश्लेषण',
      hook:'Solve 10 → Bubble 10 → Check #10 matches', hookHi:'10 हल करें → 10 भरें → क्रम मिलाएँ',
      body:'Avoid filling all OMR bubbles in the last 3 minutes (row-shift disaster). Fill in batches of 5–10 and check the question number at every 10th bubble. After every mock, sort questions into 4 buckets: Confident-Right, Attempted-Wrong, Skipped-Knew, Truly-Unknown.',
      bodyHi:'आखिरी 3 मिनट में पूरी OMR न भरें। 5–10 प्रश्नों के बैच में भरें और हर 10वें प्रश्न पर संख्या मिलाएँ। मॉक टेस्ट के बाद हर प्रश्न को 4 बकेट में बाँटें: पक्का सही, गलत प्रयास, आता था पर छोड़ा, बिल्कुल नया।',
      tip:'Bucket 2 (Attempted-Wrong) gives the fastest score jump per hour of study.',
      tipHi:'बकेट 2 (गलत प्रयास) की समीक्षा से सबसे तेज़ी से अंक बढ़ते हैं।' },

    // ===== POLITY TRICKS =====
    { id:'p1', cat:'polity', badge:'Classic', title:'12 Schedules + Amendment Code', titleHi:'12 अनुसूचियाँ + संशोधन कोड',
      hook:'TEARS OF OLD PM · 1–52–73–74', hookHi:'TEARS OF OLD PM · 1–52–73–74',
      body:'T-Territories(1), E-Emoluments(2), A-Affirmations(3), R-Rajya Sabha(4), S-Scheduled Areas(5), O-Other Tribal(6), F-Federal Lists(7), O-Official Languages(8), L-Land Reforms(9), D-Defection(10), P-Panchayats(11, 29 subjects), M-Municipalities(12, 18 subjects).',
      bodyHi:'1-राज्यक्षेत्र, 2-वेतन, 3-शपथ, 4-राज्यसभा, 5-अनुसूचित क्षेत्र, 6-अन्य जनजातीय (AMTM), 7-सूचियाँ, 8-भाषाएँ, 9-भूमि सुधार (1st), 10-दलबदल (52nd), 11-पंचायत (73rd, 29 विषय), 12-नगरपालिका (74th, 18 विषय)।',
      tip:'“Village is bigger in number”: 11th has 29 subjects > 12th has 18 subjects.',
      tipHi:'याद रखें: 11वीं अनुसूची (गाँव/पंचायत) में 29 विषय > 12वीं (शहर) में 18 विषय।' },
    { id:'p2', cat:'polity', badge:'Trap Buster', title:'6th Schedule States (NOT Manipur!)', titleHi:'छठी अनुसूची के राज्य (मणिपुर नहीं!)',
      hook:'AMTM / “MEGH AS-TRA RAM ka”', hookHi:'AMTM / “मेघ अस्त्र राम का”',
      body:'Assam, Meghalaya, Tripura, and Mizoram. Exactly 4 NE states get Autonomous District Councils under the 6th Schedule.',
      bodyHi:'असम, मेघालय, त्रिपुरा और मिज़ोरम — केवल यही 4 पूर्वोत्तर राज्य छठी अनुसूची में हैं।',
      tip:'Manipur is the #1 exam distractor because it also starts with “M”.',
      tipHi:'परीक्षा में सबसे बड़ा जाल मणिपुर होता है क्योंकि उसका नाम भी “M” से शुरू होता है।' },
    { id:'p3', cat:'polity', badge:'Must-Know', title:'Article 15 — 5 Discrimination Grounds', titleHi:'अनुच्छेद 15 — भेदभाव के 5 आधार',
      hook:'RRPSC (Race, Religion, Place, Sex, Caste)', hookHi:'RRPSC (नस्ल, धर्म, जन्मस्थान, लिंग, जाति)',
      body:'The State cannot discriminate ONLY on grounds of Religion, Race, Caste, Sex, or Place of birth.',
      bodyHi:'राज्य केवल धर्म, मूलवंश (नस्ल), जाति, लिंग या जन्मस्थान के आधार पर भेदभाव नहीं करेगा।',
      tip:'“Residence” is NOT in Art. 15 (it appears in Art. 16 for public employment).',
      tipHi:'“निवास” अनुच्छेद 15 में नहीं है (वह अनुच्छेद 16 में सरकारी नौकरी के संदर्भ में है)।' },
    { id:'p4', cat:'polity', badge:'Writs', title:'5 Constitutional Writs (Art. 32 / 226)', titleHi:'5 संवैधानिक रिटें (अनु. 32 / 226)',
      hook:'CPM HQ (Certiorari, Prohibition, Mandamus, Habeas, Quo Warranto)', hookHi:'CPM HQ (उत्प्रेषण, प्रतिषेध, परमादेश, बंदी, अधिकार पृच्छा)',
      body:'Habeas = produce body · Mandamus = we command · Prohibition = stop before judgment · Certiorari = quash after judgment · Quo Warranto = by what authority.',
      bodyHi:'बंदी = शरीर प्रस्तुत करो · परमादेश = हम आदेश देते हैं · प्रतिषेध = निर्णय से पहले रोकना · उत्प्रेषण = निर्णय रद्द करना · अधिकार पृच्छा = किस अधिकार से।',
      tip:'Prohibition stops BEFORE a court decides; Certiorari cures AFTER it decides.',
      tipHi:'प्रतिषेध निर्णय से पहले रोकता है; उत्प्रेषण निर्णय के बाद उसे रद्द करता है।' },
    { id:'p5', cat:'polity', badge:'Citizenship', title:'3 Ways to Lose Citizenship (1955 Act)', titleHi:'नागरिकता समाप्ति के 3 तरीके (1955)',
      hook:'T-D-R (Termination · Deprivation · Renunciation)', hookHi:'T-D-R (समाप्ति · वंचन · परित्याग)',
      body:'Renunciation (voluntary), Termination (acquiring foreign citizenship automatically ends Indian), and Deprivation (compulsory by Govt for fraud/disloyalty).',
      bodyHi:'परित्याग (स्वैच्छिक), समाप्ति (विदेशी नागरिकता लेने पर स्वतः अंत), और वंचन (धोखाधड़ी/असंतोष पर सरकार द्वारा)।',
      tip:'5 ways to ACQUIRE = BRAND (Birth, Registration, Area incorporated, Naturalisation, Descent).',
      tipHi:'प्राप्ति के 5 तरीके = BRAND (जन्म, पंजीकरण, क्षेत्र विलय, देशीयकरण, वंश)।' },
    { id:'p6', cat:'polity', badge:'Pre-1950', title:'Provisions Enforced on 26 Nov 1949', titleHi:'26 नवंबर 1949 को ही लागू प्रावधान',
      hook:'C-SEPT (Citizenship, Short Title, Elections, Provisional Parl., Transitional)', hookHi:'C-SEPT (नागरिकता, संक्षिप्त नाम, निर्वाचन, अस्थायी संसद)',
      body:'These select articles took effect immediately on Constitution Day (26 Nov 1949), before the full commencement on 26 Jan 1950.',
      bodyHi:'ये प्रावधान 26 जनवरी 1950 से पहले ही संविधान दिवस (26 नवंबर 1949) को लागू हो गए थे।',
      tip:'Also remember Art. 394 lists the exact articles enforced early.',
      tipHi:'अनुच्छेद 394 में इन प्रारंभिक लागू अनुच्छेदों की सटीक सूची है।' },
    { id:'p7', cat:'polity', badge:'Languages', title:'8th Schedule Language Amendments', titleHi:'8वीं अनुसूची के भाषा संशोधन',
      hook:'21 + 71 = 92 (S · KMN · BDMS)', hookHi:'21 + 71 = 92 (सिंधी · को-म-ने · बो-डो-मै-सं)',
      body:'21st (1967): Sindhi · 71st (1992): Konkani, Manipuri, Nepali · 92nd (2003): Bodo, Dogri, Maithili, Santhali. Total: 14 → 15 → 18 → 22 languages!',
      bodyHi:'21वाँ: सिंधी (15वीं) · 71वाँ: कोंकणी, मणिपुरी, नेपाली (18 तक) · 92वाँ: बोडो, डोगरी, मैथिली, संथाली (22 तक)।',
      tip:'Note that 21 + 71 literally equals 92 — impossible to forget!',
      tipHi:'गजब ट्रिक: 21 + 71 = 92!' },
    { id:'p8', cat:'polity', badge:'States', title:'6 States with Bicameral Legislature', titleHi:'द्विसदनीय विधायिका वाले 6 राज्य',
      hook:'KUMBAT (minus Jammu & Kashmir)', hookHi:'KUMBAT (अब 6 राज्य: UP, बिहार, महा., कर्ना., आंध्र, तेलंगाना)',
      body:'Karnataka, Uttar Pradesh, Maharashtra, Bihar, Andhra Pradesh, and Telangana. (J&K became a UT in 2019.)',
      bodyHi:'कर्नाटक, उत्तर प्रदेश, महाराष्ट्र, बिहार, आंध्र प्रदेश और तेलंगाना। (जम्मू-कश्मीर 2019 में केंद्रशासित प्रदेश बन गया।)',
      tip:'Trick: “TAJ KUMBa” without J = 6 states.',
      tipHi:'अब केवल 6 राज्यों में विधान परिषद है — J&K हटा दें।' },
    { id:'p9', cat:'polity', badge:'Emergencies', title:'Emergency +4 Ladder & Parts I–XI', titleHi:'आपातकाल +4 नियम व संविधान भाग',
      hook:'352 → 356 → 360 · U-C-F-D', hookHi:'352 → 356 → 360 · संघ-नागरिक-मौलिक-नीति',
      body:'Every Emergency adds +4: 352 (National), 356 (President’s Rule), 360 (Financial — never imposed). Parts: I-Union, II-Citizenship, III-FR, IV-DPSP, IVA-FD.',
      bodyHi:'हर आपातकाल में +4 जोड़ें: 352 (राष्ट्रीय), 356 (राष्ट्रपति शासन), 360 (वित्तीय — कभी नहीं लगा)।',
      tip:'Art. 365 (not 356) is “failure to comply with Union directions”.',
      tipHi:'संघ के निर्देशों का पालन न करना अनुच्छेद 365 है (यह 356 लगाने का एक आधार बनता है)।' },

    // ===== HISTORY & CULTURE =====
    { id:'h1', cat:'history', badge:'Classic Hindi', title:'Delhi Sultanate Dynasties (1206–1526)', titleHi:'दिल्ली सल्तनत के 5 वंश (1206–1526)',
      hook:'“Gul Khile To Sais Lo” / S-K-T-S-L', hookHi:'“गुड़ खा तसले में” (गु-खि-तु-सै-लो)',
      body:'Slave/Mamluk (1206–90) → Khalji (1290–1320) → Tughlaq (1320–1414) → Sayyid (1414–51) → Lodi (1451–1526).',
      bodyHi:'गुलाम (1206–90) → खिलजी (1290–1320) → तुगलक (1320–1414) → सैय्यद (1414–51) → लोदी (1451–1526)।',
      tip:'Shortest dynasty = Khalji (30 yrs). Longest = Tughlaq (94 yrs).',
      tipHi:'सबसे छोटा शासन: खिलजी (30 वर्ष)। सबसे लंबा: तुगलक (94 वर्ष)।' },
    { id:'h2', cat:'history', badge:'Mughals', title:'Great Mughals + Babur’s 4 Battles', titleHi:'महान मुगल + बाबर के 4 युद्ध',
      hook:'B-H-A-J-S-A · Pani-Khana-Chanda-Ghar', hookHi:'भाजसा · पानी पिया, खाना खाया, चंदेरी गया, घर गया',
      body:'Babur (1526) → Humayun → Akbar → Jahangir → Shah Jahan → Aurangzeb (1707). Babur’s battles: 1526 Panipat · 1527 Khanwa · 1528 Chanderi · 1529 Ghaghra (died 1530).',
      bodyHi:'बाबर → हुमायूँ → अकबर → जहाँगीर → शाहजहाँ → औरंगजेब। युद्ध: 1526 पानीपत, 1527 खानवा, 1528 चंदेरी, 1529 घाघरा, 1530 मृत्यु।',
      tip:'All four of Babur’s battles happened in consecutive years: 26–27–28–29!',
      tipHi:'चारों युद्ध लगातार वर्षों 1526, 27, 28, 29 में हुए!' },
    { id:'h3', cat:'history', badge:'Gems', title:'Akbar’s Nine Gems (Navratnas)', titleHi:'अकबर के नवरत्न',
      hook:'BAT BAT MDH', hookHi:'BAT BAT MDH',
      body:'Birbal, Abul Fazl, Tansen · Bhagwan Das/Raja Man Singh? (Note: classic coaching list uses Bhagwandas/Fakir Aziao-Din), Abdur Rahim Khan-i-Khana, Todar Mal · Mullah Do-Piyaza, Faizi (or Das), Hakim Humam.',
      bodyHi:'बीरबल, अबुल फजल, तानसेन, अबुर्रहीम खानखाना, टोडरमल, राजा मान सिंह, फैज़ी, मुल्ला दो प्याज़ा, हकीम हुमाम (कुछ स्रोतों में फकीर अज़ियाओ-दीन)।',
      tip:'Check exact names carefully in MCQs: Todar Mal (revenue), Tansen (music), Abul Fazl (Akbarnama).',
      tipHi:'MCQs में टोडरमल (राजस्व), तानसेन (संगीत) व अबुल फजल (अकबरनामा) प्रमुख हैं।' },
    { id:'h4', cat:'history', badge:'Ancient', title:'4 Buddhist Councils (Places & Patrons)', titleHi:'चार बौद्ध संगीतियाँ (स्थान व शासक)',
      hook:'Place: R-V-P-K · King: A-K-A-K', hookHi:'स्थान: रा-वै-पा-कु · शासक: अ-का-अ-क',
      body:'1st: Rajgriha (Ajatashatru, 483 BCE) · 2nd: Vaishali (Kalasoka, 383 BCE) · 3rd: Pataliputra (Ashoka, 250 BCE) · 4th: Kundalvana/Kashmir (Kanishka, 1st c. CE).',
      bodyHi:'1: राजगृह (अजातशत्रु) · 2: वैशाली (कालाशोक) · 3: पाटलिपुत्र (अशोक) · 4: कुंडलवन/कश्मीर (कनिष्क)।',
      tip:'2nd split into Sthaviravadins/Mahasanghikas; 4th split into Hinayana/Mahayana.',
      tipHi:'चौथी संगीति में बौद्ध धर्म हीनयान और महायान में विभाजित हुआ।' },
    { id:'h5', cat:'history', badge:'Ancient', title:'Magadha Early Dynasties', titleHi:'मगध के प्रारंभिक राजवंश',
      hook:'“Haseen Masook Shah” (H-S-N-M)', hookHi:'“हसीन मसूक शाह” (हर्यक → शिशुनाग → नंद → मौर्य)',
      body:'Haryanka (Bimbisara) → Shishunaga → Nanda (Mahapadmananda) → Maurya (Chandragupta Maurya) → Shunga → Kanva → Satavahana.',
      bodyHi:'हर्यक → शिशुनाग → नंद → मौर्य → शुंग → कण्व → सातवाहन।',
      tip:'Remember this single Hindi phrase to lock 7 dynasties in sequence!',
      tipHi:'यह एक हिंदी वाक्य 7 प्राचीन वंशों का सटीक क्रम याद दिलाता है।' },
    { id:'h6', cat:'history', badge:'Modern', title:'Gandhian Mass Movements (1917–42)', titleHi:'गांधीजी के आंदोलन (1917–42)',
      hook:'“Cake”: C-A-K · then N-C-Q', hookHi:'चंपारण (17) → अहमदाबाद (18) → खेड़ा (18) → असहयोग (20) → सविनय (30) → भारत छोड़ो (42)',
      body:'Champaran (1917, indigo) → Ahmedabad Mill (Feb–Mar 1918, first hunger strike) → Kheda (1918, peasants) → Non-Cooperation (1920) → Civil Disobedience (1930) → Quit India (1942).',
      bodyHi:'चंपारण (1917, नील) → अहमदाबाद (1918, प्रथम भूख हड़ताल) → खेड़ा (1918) → असहयोग (1920) → सविनय अवज्ञा (1930) → भारत छोड़ो (1942)।',
      tip:'Often tested: Ahmedabad came BEFORE Kheda in 1918!',
      tipHi:'परीक्षा जाल: 1918 में अहमदाबाद मिल हड़ताल खेड़ा से पहले हुई थी!' },
    { id:'h7', cat:'history', badge:'World', title:'Causes of World War I', titleHi:'प्रथम विश्व युद्ध के कारण',
      hook:'M-A-I-N (Spark: Sarajevo 1914)', hookHi:'M-A-I-N (तात्कालिक: साराजेवो 1914)',
      body:'Militarism · Alliances (Triple Entente vs Triple Alliance) · Imperialism · Nationalism. Immediate spark: assassination of Archduke Franz Ferdinand.',
      bodyHi:'सैन्यवाद · गठबंधन · साम्राज्यवाद · राष्ट्रवाद। तात्कालिक कारण: आर्चड्यूक फ्रांसिस फर्डिनेंड की हत्या।',
      tip:'Remember the 3 “Central Powers” vs “Allied Powers” shifts (Italy switched in 1915!).',
      tipHi:'याद रखें: इटली ने 1915 में पाला बदलकर मित्र राष्ट्रों का साथ दिया।' },
    { id:'h8', cat:'history', badge:'Medieval', title:'Vijayanagara Dynasties (1336–1646)', titleHi:'विजयनगर के चार वंश',
      hook:'S-S-T-A', hookHi:'संगम → सलुव → तुलुव → अरविदु',
      body:'Sangama (Harihara & Bukka, 1336) → Saluva (1485) → Tuluva (Krishnadevaraya, 1505) → Aravidu (1570).',
      bodyHi:'संगम (हरिहर-बुक्का) → सलुव → तुलुव (कृष्णदेवराय) → अरविदु।',
      tip:'Battle of Talikota (Rakshasi-Tangadi, 1565) shattered Tuluva power.',
      tipHi:'तालीकोटा का युद्ध (1565) तुलुव वंश के दौरान हुआ।' },

    // ===== WORLD MAP & IR GROUPINGS =====
    { id:'ir1', cat:'map', badge:'Topper Fav', title:'Caspian Sea Bordering Countries (5)', titleHi:'कैस्पियन सागर के तटीय देश (5)',
      hook:'TARIK (or ATRIK)', hookHi:'TARIK / ATRIK',
      body:'Turkmenistan · Azerbaijan · Russia · Iran · Kazakhstan.',
      bodyHi:'तुर्कमेनिस्तान · अज़रबैजान · रूस · ईरान · कजाखस्तान।',
      tip:'Uzbekistan is NOT on the Caspian Sea (it borders the Aral Sea instead — “KyU”).',
      tipHi:'उज़्बेकिस्तान कैस्पियन से नहीं लगता — वह अरल सागर (कजाखस्तान + उज़्बेकिस्तान = KyU) से लगता है।' },
    { id:'ir2', cat:'map', badge:'Topper Fav', title:'Red Sea (6) vs Horn of Africa (4)', titleHi:'लाल सागर (6) बनाम हॉर्न ऑफ अफ्रीका (4)',
      hook:'Red Sea = DESSEY · Horn = SEED', hookHi:'लाल सागर = DESSEY · हॉर्न = SEED',
      body:'Red Sea: Djibouti, Eritrea, Saudi Arabia, Sudan, Egypt, Yemen. Horn of Africa: Somalia, Ethiopia, Eritrea, Djibouti.',
      bodyHi:'लाल सागर: जिबूती, इरिट्रिया, सऊदी अरब, सूडान, मिस्र, यमन। हॉर्न: सोमालिया, इथियोपिया, इरिट्रिया, जिबूती।',
      tip:'Exam trap: Red Sea has SUDAN (NOT Somalia)! Horn has SOMALIA (NOT Sudan)!',
      tipHi:'परीक्षा जाल: लाल सागर में सूडान है (सोमालिया नहीं); हॉर्न में सोमालिया है!' },
    { id:'ir3', cat:'map', badge:'Map Hack', title:'Black Sea Bordering Countries (6)', titleHi:'काला सागर के तटीय देश (6)',
      hook:'“Tea & BURGeR” (T-B-U-R-G-R)', hookHi:'Tea & BURGeR',
      body:'Turkey · Bulgaria · Ukraine · Russia · Georgia · Romania.',
      bodyHi:'तुर्की · बुल्गारिया · यूक्रेन · रूस · जॉर्जिया · रोमानिया।',
      tip:'Russia is the BBC champ: touches Black, Baltic & Caspian seas!',
      tipHi:'रूस तीनों सागरों (BBC: ब्लैक, बाल्टिक, कैस्पियन) को छूने वाला एकमात्र देश है।' },
    { id:'ir4', cat:'map', badge:'Groupings', title:'SAARC (8) vs BIMSTEC (7) vs Mekong-Ganga (6)', titleHi:'SAARC · BIMSTEC · मेकांग-गंगा',
      hook:'SAARC: MBBS PAIN · BIMSTEC: MBBS NIT · MGC: LIMCa TV', hookHi:'MBBS PAIN · MBBS NIT · LIMCa TV',
      body:'SAARC = SACEP = SAWEN (Maldives, Bangladesh, Bhutan, Sri Lanka, Pakistan, Afghanistan, India, Nepal). BIMSTEC drops Pak/Afg/Maldives and adds Myanmar + Thailand. MGC: Laos, India, Myanmar, Cambodia, Thailand, Vietnam.',
      bodyHi:'SAARC = MBBS PAIN (8)। BIMSTEC = MBBS NIT (7 — पाक/अफगान/मालदीव नहीं)। MGC = LIMCa TV (6 — चीन नहीं!)।',
      tip:'Trap: CHINA is NOT in Mekong-Ganga Cooperation!',
      tipHi:'ध्यान दें: चीन मेकांग-गंगा सहयोग (MGC) का सदस्य नहीं है!' },
    { id:'ir5', cat:'map', badge:'Groupings', title:'ASEAN (10) · G7 (7) · G20 (+AU)', titleHi:'ASEAN · G7 · G20 (+AU)',
      hook:'ASEAN: MBBS CLIP TV · G7: JUICE + GF', hookHi:'ASEAN: MBBS CLIP TV · G7: JUICE + GF',
      body:'ASEAN (10): Malaysia, Burma/Myanmar, Brunei, Singapore, Cambodia, Laos, Indonesia, Philippines, Thailand, Vietnam (Timor-Leste observer/accession track). G7: Japan, USA, Italy, Canada, England/UK, Germany, France.',
      bodyHi:'G7: जापान, USA, इटली, कनाडा, इंग्लैंड (UK), जर्मनी, फ्रांस। G20 ट्रिक: “GURU JI SITA AB SSC FCI ME” (2023 में अफ्रीकी संघ AU जुड़ा!)।',
      tip:'Updated note: African Union (AU) became a permanent G20 member at the 2023 New Delhi Summit.',
      tipHi:'अपडेट: 2023 दिल्ली शिखर सम्मेलन में अफ्रीकी संघ (AU) G20 का स्थायी सदस्य बना।' },
    { id:'ir6', cat:'map', badge:'Quick Map', title:'5 Great Lakes · Lake Victoria · G4', titleHi:'5 ग्रेट लेक्स · विक्टोरिया झील · G4',
      hook:'HOMES · KUT · BIG Japan', hookHi:'HOMES · KUT · BIG Japan',
      body:'Great Lakes (USA/Canada): Huron, Ontario, Michigan, Erie, Superior. Lake Victoria: Kenya, Uganda, Tanzania. G4 (UNSC reform): Brazil, India, Germany, Japan.',
      bodyHi:'ग्रेट लेक्स: ह्यूरन, ओंटारियो, मिशिगन, ईरी, सुपीरियर। विक्टोरिया: केन्या, युगांडा, तंजानिया। G4: ब्राज़ील, भारत, जर्मनी, जापान।',
      tip:'Lake Michigan is the only Great Lake entirely inside the USA.',
      tipHi:'मिशिगन झील पूरी तरह से केवल USA में स्थित है।' },

    // ===== GEOGRAPHY, ENVIRONMENT & MP GK =====
    { id:'g1', cat:'geo', badge:'Hindi Classic', title:'Ganga Left & Right Bank Tributaries', titleHi:'गंगा की बाएँ व दाएँ तट की सहायक नदियाँ',
      hook:'Left: राम-गोमती-घाघरा-गंडक-कोसी-महानंदा', hookHi:'बाएँ: “राम ने गोमती में घाघरा पहनकर गंदा डांस किया, कोसों से महान लोग देखने आए”',
      body:'Left bank (west→east): Ramganga, Gomti, Ghaghara, Gandak, Kosi, Mahananda. Right bank: Yamuna, Son, Damodar/Punpun/Karamnasa (“YaSoDa Ka Putra Chandan”).',
      bodyHi:'बाएँ (पश्चिम से पूर्व): रामगंगा, गोमती, घाघरा, गंडक, कोसी, महानंदा। दाएँ: “यशोदा का पुत्र चंदन” (यमुना, सोन, दामोदर, कर्मनाशा, पुनपुन)।',
      tip:'Kosi is called Saptakoshi (7 Himalayan streams); Gomti starts from a plain lake (Fulhar).',
      tipHi:'गोमती एकमात्र बड़ी सहायक नदी है जिसका उद्गम मैदानी झील से होता है।' },
    { id:'g2', cat:'geo', badge:'Mapping', title:'Panch Prayag (North → South)', titleHi:'पंच प्रयाग (उत्तर से दक्षिण क्रम)',
      hook:'V-N-K-R-D (Alaknanda collects all 5!)', hookHi:'विष्णु → नंद → कर्ण → रुद्र → देवप्रयाग',
      body:'Vishnuprayag (Dhauliganga) → Nandaprayag (Nandakini) → Karnaprayag (Pindar) → Rudraprayag (Mandakini) → Devprayag (Bhagirathi = Ganga begins!).',
      bodyHi:'अलकनंदा में क्रमशः धौलीगंगा (विष्णु), नंदाकिनी (नंद), पिंडर (कर्ण), मंदाकिनी (रुद्र), भागीरथी (देवप्रयाग = गंगा का जन्म)।',
      tip:'Every prayag shares the Alaknanda — only the joining stream changes.',
      tipHi:'हर प्रयाग में अलकनंदा स्थिर है; केवल मिलने वाली नदी बदलती है।' },
    { id:'g3', cat:'geo', badge:'Environment', title:'4 Indian Hotspots · NAQI 8 · Sedimentary P & S', titleHi:'4 हॉटस्पॉट · NAQI 8 · अवसादी P व S',
      hook:'H-I-W-S · No CO2/CH4 in NAQI · P & S = Rocks', hookHi:'हि-इं-प-सु · NAQI में CO2/CH4 नहीं · P & S अवसादी',
      body:'Hotspots: Himalaya, Indo-Burma, Western Ghats & SL, Sundaland (Nicobar). NAQI 8: PM10, PM2.5, NO2, SO2, CO, O3, NH3, Pb. Sedimentary cycles: Phosphorus & Sulphur.',
      bodyHi:'हॉटस्पॉट: हिमालय, इंडो-बर्मा, पश्चिमी घाट व श्रीलंका, सुंडालैंड (निकोबार)। NAQI: CO2/मीथेन शामिल नहीं। P और S अवसादी चक्र हैं।',
      tip:'IUCN “Threatened” = CR + EN + VU (never NT).',
      tipHi:'IUCN “संकटग्रस्त” = CR + EN + VU (NT शामिल नहीं)।' },
    { id:'g4', cat:'geo', badge:'MP Special', title:'MP’s 3 Biosphere Reserves & 5 Ramsar Sites', titleHi:'म.प्र. के 3 बायोस्फीयर व 5 रामसर स्थल',
      hook:'P-A-P (99·05·11) · Bhoj(02)-SSY(22)-Tawa(24)', hookHi:'प-अ-प (99·05·11) · भोज-साख्य-सिरपुर-यशवंत-तवा',
      body:'Biosphere Reserves: Pachmarhi (1999), Achanakmar-Amarkantak (2005), Panna (2011; MAB 2020). Ramsar: Bhoj Wetland (2002), Sakhya Sagar / Sirpur / Yashwant Sagar (2022), Tawa Reservoir (2024).',
      bodyHi:'बायोस्फीयर: पचमढ़ी (1999), अचानकमार-अमरकंटक (2005), पन्ना (2011)। रामसर: भोज (2002), साख्य सागर, सिरपुर, यशवंत सागर (2022), तवा जलाशय (2024)।',
      tip:'MP leads India with 9 Tiger Reserves (incl. Ratapani 2024 & Madhav 2025) and 785 tigers (AITE 2022).',
      tipHi:'म.प्र. में सर्वाधिक 9 टाइगर रिज़र्व (रातापानी 2024 व माधव 2025 सहित) और 785 बाघ (2022 गणना) हैं।' },

    // ===== ECONOMY & SCIENCE HACKS =====
    { id:'ec1', cat:'econ', badge:'Topper Fav', title:'8 Core Industries (IIP Weightage ~40%)', titleHi:'भारत के 8 कोर उद्योग',
      hook:'CCC FRENS', hookHi:'CCC FRENS',
      body:'Coal · Crude Oil · Cement · Fertilizers · Refinery Products (highest weight!) · Electricity · Natural Gas · Steel.',
      bodyHi:'कोयला · कच्चा तेल · सीमेंट · उर्वरक · रिफाइनरी उत्पाद (सर्वाधिक भार!) · विद्युत · प्राकृतिक गैस · इस्पात।',
      tip:'Refinery Products carries the single largest weight; Fertilizers carries the smallest.',
      tipHi:'रिफाइनरी उत्पादों का भार सबसे अधिक और उर्वरक का सबसे कम है।' },
    { id:'ec2', cat:'econ', badge:'Economy', title:'First Three Five-Year Plans & Fragile Five', titleHi:'प्रथम 3 पंचवर्षीय योजनाएँ व फ्रैजाइल फाइव',
      hook:'H-M-G · “India BT + SA + Indonesia”', hookHi:'हेरोड → महालनोबिस → गाडगिल',
      body:'1st (51–56): Harrod-Domar (Agri) · 2nd (56–61): Mahalanobis (Heavy Industry) · 3rd (61–66): Gadgil (Self-reliance). Fragile Five (2013): India, Brazil, Turkey, South Africa, Indonesia.',
      bodyHi:'1ली: हेरोड-डोमर (कृषि) · 2री: महालनोबिस (भारी उद्योग) · 3री: गाडगिल। फ्रैजाइल फाइव: भारत, ब्राज़ील, तुर्की, दक्षिण अफ्रीका, इंडोनेशिया।',
      tip:'Plan Holiday followed the 3rd Plan (1966–69) due to war and drought.',
      tipHi:'तीसरी योजना के बाद युद्ध व सूखे के कारण योजना अवकाश (1966–69) आया।' },
    { id:'ec3', cat:'econ', badge:'RBI', title:'Quantitative vs Qualitative Monetary Tools', titleHi:'RBI के मात्रात्मक बनाम गुणात्मक उपकरण',
      hook:'Quant = CRR, SLR, Bank, Repo, OMO', hookHi:'मात्रात्मक = CRR, SLR, बैंक, रेपो, OMO',
      body:'Quantitative tools adjust total money/liquidity across the whole economy. Qualitative (selective) tools target specific sectors: margin requirements, moral suasion, credit rationing, direct action.',
      bodyHi:'मात्रात्मक उपकरण पूरी अर्थव्यवस्था की तरलता बदलते हैं। गुणात्मक उपकरण (मार्जिन, नैतिक दबाव, साख राशनिंग) विशेष क्षेत्रों पर लागू होते हैं।',
      tip:'Repo rate = short-term; Bank rate = long-term (without collateral).',
      tipHi:'रेपो दर अल्पकालिक (प्रतिभूति सहित); बैंक दर दीर्घकालिक (बिना प्रतिभूति)।' },
    { id:'ec4', cat:'econ', badge:'Sci & Env', title:'London vs LA Smog · Acid Rain Threshold', titleHi:'लंदन बनाम लॉस एंजिल्स स्मॉग · अम्ल वर्षा',
      hook:'London = SO2 + Cold (Reducing) · LA = NOx + Sun (Oxidising)', hookHi:'लंदन = SO2 + ठंड (अपचायक) · LA = NOx + धूप (ऑक्सीकारक)',
      body:'Classical (London 1952) smog combines smoke, fog & SO2 in cool damp winters. Photochemical (LA) smog needs sunlight + NOx + VOCs (forms ground-level ozone & PAN). Acid rain = pH below 5.6.',
      bodyHi:'लंदन स्मॉग (1952) = धुआँ + कोहरा + SO2 (ठंडी सर्दी)। प्रकाश-रासायनिक (LA) स्मॉग = धूप + NOx + VOC (ओज़ोन/PAN)। अम्ल वर्षा = pH < 5.6।',
      tip:'Natural rainwater is slightly acidic (~5.6) due to dissolved CO2.',
      tipHi:'प्राकृतिक वर्षा जल CO2 घुलने के कारण पहले से हल्का अम्लीय (pH ~5.6) होता है।' },
    { id:'ec5', cat:'econ', badge:'Memory Palace', title:'17 SDGs Imagination Peg Technique', titleHi:'17 SDGs कल्पना पेग तकनीक',
      hook:'Absurd vivid image > boring bullet list', hookHi:'अजीब और रोचक चित्र बनाओ → कभी नहीं भूलोगे',
      body:'When memorizing long numbered lists (17 SDGs, 18 Biosphere Reserves, 22 languages), coaching toppers link items into a funny visual story moving through familiar places (the “Method of Loci” / Memory Palace).',
      bodyHi:'लंबी सूचियों (17 SDG, 18 बायोस्फीयर, 22 भाषाएँ) के लिए उन्हें किसी मज़ेदार दृश्य कहानी या अपने घर के कमरों के क्रम (मेमोरी पैलेस) से जोड़ें।',
      tip:'Review your story at Day 1 → Day 3 → Day 7 → Day 21 to lock it into long-term memory.',
      tipHi:'अपनी कहानी को दिन 1 → 3 → 7 → 21 पर दोहराएँ ताकि वह दीर्घकालिक स्मृति में बस जाए।' }
  ];

  // ---------- Styles ----------
  function injectStyles(){
    if(document.getElementById('mgStyles')) return;
    var css = [
      '.mg-banner{margin:0 0 16px;padding:14px 16px;border-radius:18px;background:linear-gradient(135deg,rgba(59,109,240,.14),rgba(249,115,22,.14));border:1px solid rgba(59,109,240,.28);display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;transition:transform .16s ease,box-shadow .16s ease}',
      '.mg-banner:hover{transform:translateY(-2px);box-shadow:var(--shadow-sm)}',
      '.mg-banner-l{display:flex;align-items:center;gap:12px;min-width:0}',
      '.mg-banner-ico{font-size:26px;line-height:1;flex-shrink:0}',
      '.mg-banner-t{font-weight:800;font-size:15px;color:var(--text)}',
      '.mg-banner-s{font-size:12px;color:var(--muted);margin-top:2px}',
      '.mg-banner-cta{background:var(--accent);color:#fff;border:none;border-radius:999px;padding:7px 13px;font-size:12px;font-weight:700;white-space:nowrap;flex-shrink:0}',
      '.mg-overlay{position:fixed;inset:0;z-index:10000;background:var(--bg);display:none;flex-direction:column;overflow:hidden}',
      '.mg-overlay.open{display:flex}',
      '.mg-top{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line);background:var(--card);flex-shrink:0}',
      '.mg-title{font-weight:800;font-size:15px;flex:1;color:var(--text);display:flex;align-items:center;gap:6px}',
      '.mg-btn{border:1px solid var(--line);background:var(--card-2);color:var(--text);border-radius:10px;padding:7px 11px;font-size:12.5px;font-weight:600;cursor:pointer;font-family:inherit}',
      '.mg-btn:hover{border-color:var(--accent)}',
      '.mg-btn.pri{background:var(--accent);border-color:var(--accent);color:#fff}',
      '.mg-body{flex:1;overflow-y:auto;padding:14px 16px 32px;max-width:900px;width:100%;margin:0 auto;box-sizing:border-box}',
      '.mg-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:11px}',
      '.mg-chip{font-size:11.5px;padding:5px 11px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--muted);cursor:pointer;font-weight:600;font-family:inherit}',
      '.mg-chip.on{background:var(--accent);border-color:var(--accent);color:#fff}',
      '.mg-search{flex:1;min-width:170px;border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:10px;padding:8px 11px;font-size:13px;font-family:inherit}',
      '.mg-stats{font-size:12px;color:var(--muted);margin-left:auto}',
      '.mg-grid{display:grid;grid-template-columns:1fr;gap:11px}',
      '@media(min-width:660px){.mg-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '.mg-card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 15px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:7px}',
      '.mg-card.done{border-color:rgba(22,163,74,.45)}',
      '.mg-card.hi-pop{outline:2px solid var(--accent);outline-offset:2px}',
      '.mg-card-hd{display:flex;align-items:center;justify-content:space-between;gap:6px}',
      '.mg-tag{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.03em;color:var(--accent);background:rgba(59,109,240,.1);padding:3px 8px;border-radius:999px}',
      '.mg-actions{display:flex;gap:4px}',
      '.mg-ico-btn{border:1px solid var(--line);background:var(--card-2);color:var(--muted);border-radius:8px;padding:2px 7px;font-size:12px;cursor:pointer;font-family:inherit}',
      '.mg-ico-btn.star-on{color:#d97706;border-color:#d97706;background:var(--warnbg)}',
      '.mg-ico-btn.done-on{color:var(--ok);border-color:var(--ok);background:var(--okbg)}',
      '.mg-ctitle{font-weight:750;font-size:14.5px;line-height:1.3;color:var(--text)}',
      '.mg-hook{display:inline-block;padding:6px 10px;border-radius:10px;background:var(--warnbg);color:var(--warn);font-weight:800;font-size:13px;line-height:1.35;align-self:flex-start}',
      '.mg-desc{margin:0;font-size:13px;line-height:1.5;color:var(--text)}',
      '.mg-tip{margin:2px 0 0;padding:8px 10px;border-radius:10px;background:var(--card-2);border:1px solid var(--line);font-size:12px;line-height:1.45;color:var(--muted)}',
      '.mg-tip b{color:var(--text)}',
      '.mg-empty{text-align:center;padding:36px 14px;color:var(--muted);font-size:14px}'
    ].join('\n');
    var st = document.createElement('style');
    st.id = 'mgStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  var state = { cat:'all', q:'', popId:null };
  var overlay = null;

  function ensureOverlay(){
    if(overlay) return overlay;
    injectStyles();
    var el = document.createElement('div');
    el.id = 'mgOverlay';
    el.className = 'mg-overlay';
    el.innerHTML =
      '<div class="mg-top">'
      + '<button type="button" class="mg-btn" id="mgClose">←</button>'
      + '<div class="mg-title">✨ <span id="mgHeadTxt">Magic Learning Mode</span></div>'
      + '<button type="button" class="mg-btn" id="mgRand">🎲</button>'
      + '<button type="button" class="mg-btn" id="mgLang">EN/हिं</button>'
      + '</div>'
      + '<div class="mg-body" id="mgBody"></div>';
    document.body.appendChild(el);
    overlay = el;
    el.querySelector('#mgClose').addEventListener('click', close);
    el.querySelector('#mgLang').addEventListener('click', function(){
      var lg = document.getElementById('lgBtn');
      if(lg) lg.click();
      setTimeout(render, 40);
    });
    el.querySelector('#mgRand').addEventListener('click', function(){
      var pick = TRICKS[Math.floor(Math.random() * TRICKS.length)];
      state.cat = 'all'; state.q = ''; state.popId = pick.id;
      render();
      setTimeout(function(){
        var card = el.querySelector('[data-mgcard="'+pick.id+'"]');
        if(card) card.scrollIntoView({ behavior:'smooth', block:'center' });
      }, 60);
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && overlay.classList.contains('open')) close();
    });
    return el;
  }

  function open(){
    ensureOverlay();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }
  function close(){
    if(overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
    updateBannerCount();
  }

  function render(){
    if(!overlay) return;
    overlay.querySelector('#mgHeadTxt').textContent = t('Magic Learning Mode','मैजिक लर्निंग मोड');
    overlay.querySelector('#mgLang').textContent = isHi() ? 'EN' : 'हिं';
    overlay.querySelector('#mgRand').textContent = '🎲 ' + t('Surprise','सरप्राइज़');

    var store = getStore();
    var doneTotal = Object.keys(store.done || {}).length;
    var query = state.q.trim().toLowerCase();

    var list = TRICKS.filter(function(tr){
      if(state.cat === 'star' && !store.star[tr.id]) return false;
      if(state.cat !== 'all' && state.cat !== 'star' && tr.cat !== state.cat) return false;
      if(!query) return true;
      var hay = [tr.title, tr.titleHi, tr.hook, tr.hookHi, tr.body, tr.bodyHi, tr.tip, tr.tipHi, tr.badge, tr.cat].join(' ').toLowerCase();
      return hay.indexOf(query) >= 0;
    });

    var body = overlay.querySelector('#mgBody');
    var html = '<div class="mg-row">'
      + CATS.map(function(c){
          return '<button type="button" class="mg-chip'+(state.cat===c.id?' on':'')+'" data-mgcat="'+c.id+'">'+esc(t(c.en, c.hi))+'</button>';
        }).join('')
      + '</div>'
      + '<div class="mg-row">'
      + '<input class="mg-search" id="mgSearch" placeholder="'+esc(t('Search tricks, elimination hacks, rivers, articles...','ट्रिक, एलिमिनेशन, नदियाँ, अनुच्छेद खोजें...'))+'" value="'+esc(state.q)+'">'
      + '<span class="mg-stats">'+esc(t('Mastered: ','याद: '))+doneTotal+' / '+TRICKS.length+'</span>'
      + '</div>';

    if(!list.length){
      html += '<div class="mg-empty">'+esc(t('No tricks match this filter yet.','इस फ़िल्टर में कोई ट्रिक नहीं मिली।'))+'</div>';
    } else {
      html += '<div class="mg-grid">' + list.map(function(tr){
        var isStar = !!store.star[tr.id];
        var isDone = !!store.done[tr.id];
        return '<article class="mg-card'+(isDone?' done':'')+(state.popId===tr.id?' hi-pop':'')+'" data-mgcard="'+esc(tr.id)+'">'
          + '<div class="mg-card-hd">'
          +   '<span class="mg-tag">'+esc(tr.badge)+'</span>'
          +   '<div class="mg-actions">'
          +     '<button type="button" class="mg-ico-btn'+(isStar?' star-on':'')+'" data-mgstar="'+esc(tr.id)+'" title="Star">★</button>'
          +     '<button type="button" class="mg-ico-btn'+(isDone?' done-on':'')+'" data-mgdone="'+esc(tr.id)+'" title="Mark mastered">✓</button>'
          +   '</div>'
          + '</div>'
          + '<div class="mg-ctitle">'+esc(t(tr.title, tr.titleHi))+'</div>'
          + '<div class="mg-hook">'+esc(t(tr.hook, tr.hookHi))+'</div>'
          + '<p class="mg-desc">'+esc(t(tr.body, tr.bodyHi))+'</p>'
          + '<div class="mg-tip"><b>'+esc(t('Exam tip: ','परीक्षा टिप: '))+'</b>'+esc(t(tr.tip, tr.tipHi))+'</div>'
          + '</article>';
      }).join('') + '</div>';
    }

    body.innerHTML = html;
    body.querySelectorAll('[data-mgcat]').forEach(function(b){
      b.addEventListener('click', function(){ state.cat = b.getAttribute('data-mgcat'); state.popId = null; render(); });
    });
    var sr = body.querySelector('#mgSearch');
    if(sr) sr.addEventListener('input', function(){
      state.q = sr.value; state.popId = null; render();
      var el = body.querySelector('#mgSearch');
      if(el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    body.querySelectorAll('[data-mgstar]').forEach(function(b){
      b.addEventListener('click', function(){
        var id = b.getAttribute('data-mgstar');
        var st = getStore();
        if(st.star[id]) delete st.star[id]; else st.star[id] = 1;
        saveStore(st);
        render();
      });
    });
    body.querySelectorAll('[data-mgdone]').forEach(function(b){
      b.addEventListener('click', function(){
        var id = b.getAttribute('data-mgdone');
        var st = getStore();
        if(st.done[id]) delete st.done[id]; else st.done[id] = 1;
        saveStore(st);
        render();
      });
    });
  }

  function updateBannerCount(){
    var s = document.getElementById('mgBannerSub');
    if(!s) return;
    var doneN = Object.keys(getStore().done || {}).length;
    s.textContent = TRICKS.length + ' topper tricks, MCQ elimination hacks & EN/HI memory hooks · ' + doneN + ' mastered';
  }

  function injectBanner(){
    if(document.getElementById('mgBanner')) return;
    injectStyles();
    var home = document.getElementById('home');
    if(!home) return;
    var b = document.createElement('div');
    b.id = 'mgBanner';
    b.className = 'mg-banner';
    b.setAttribute('role','button');
    b.setAttribute('tabindex','0');
    b.innerHTML =
      '<div class="mg-banner-l">'
      + '<span class="mg-banner-ico">✨</span>'
      + '<div><div class="mg-banner-t">Magic Learning Mode</div>'
      + '<div class="mg-banner-s" id="mgBannerSub"></div></div>'
      + '</div>'
      + '<button type="button" class="mg-banner-cta">Open Tricks →</button>';
    b.addEventListener('click', open);
    b.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } });

    var lm = document.getElementById('lmStrip');
    var anchor = lm || document.getElementById('modes') || document.getElementById('resume');
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(b, anchor);
    else home.appendChild(b);
    updateBannerCount();
  }

  window.ParikshaMagicMode = { open: open, close: close, count: TRICKS.length };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(injectBanner, 180); });
  } else {
    setTimeout(injectBanner, 180);
  }
  window.addEventListener('load', function(){ setTimeout(function(){ injectBanner(); updateBannerCount(); }, 320); });
})();
