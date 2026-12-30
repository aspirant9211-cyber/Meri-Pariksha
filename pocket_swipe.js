/* Pariksha Pocket Sheet & Swipe-Friendly One-Handed Study Bar (v83)
 * 1. Pinned Floating Pocket Sheet (1-second access from anywhere: Home, Quiz, Flashcards, Magic Mode)
 *    - Articles (12–368), Key Amendments (1st–106th), BNS/BNSS/BSA (2023–24) changes, Maths/Stats/Mensuration formulas
 *    - Instant EN/HI search, left/right-hand pin toggle, tap-to-copy
 * 2. Reels/Anki-style Swipe Gestures & One-Handed Bottom Thumb Bar on Flashcards & One-Liners
 *    - Swipe Left = Hard/Again/Re-queue, Swipe Right = Easy/Got It, Swipe Up = Flip/Reveal
 * Offline-first, EN+HI bilingual, dark/light theme synced.
 */
(function(){
  'use strict';

  var PREF_KEY = 'pariksha_pocket_pref_v1';
  function loadPref(){
    try{ return JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}; }catch(_){ return {}; }
  }
  function savePref(p){
    try{ localStorage.setItem(PREF_KEY, JSON.stringify(p)); }catch(_){}
  }
  function isHi(){
    var hl = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if(hl === 'hi') return true;
    var btn = document.getElementById('lgBtn');
    if(btn){
      var tx = (btn.textContent || '').trim();
      if(tx === 'EN' || tx === 'En') return true;
    }
    try{ var pk = JSON.parse(localStorage.getItem('pk1') || '{}'); if(pk && pk.lang === 'hi') return true; }catch(_){}
    return false;
  }
  function t(en, hi){ return (isHi() && hi) ? hi : (en || hi || ''); }
  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  // ---------- Curated Pocket Sheet Data (EN + HI) ----------
  var DATA = {
    articles: [
      { k: 'Art. 12', g: 'FR', en: 'Definition of "State" for Part III (Fundamental Rights)', hi: 'भाग III (मौलिक अधिकार) के लिए "राज्य" की परिभाषा' },
      { k: 'Art. 13', g: 'FR', en: 'Laws inconsistent with FR are void (Judicial Review basis)', hi: 'मौलिक अधिकारों से असंगत विधियाँ शून्य (न्यायिक समीक्षा आधार)' },
      { k: 'Art. 14', g: 'FR', en: 'Equality before law & equal protection of laws', hi: 'विधि के समक्ष समता और विधियों का समान संरक्षण' },
      { k: 'Art. 15', g: 'FR', en: 'No discrimination (religion, race, caste, sex, birth); 15(4)–(6) quotas', hi: 'भेदभाव निषेध; 15(4)–(6) शैक्षणिक आरक्षण' },
      { k: 'Art. 16', g: 'FR', en: 'Equal opportunity in public employment; 16(4A) promotion, 16(4B) carry-forward', hi: 'लोक नियोजन में समान अवसर; 16(4A) पदोन्नति, 16(4B) बैकलॉग' },
      { k: 'Art. 17', g: 'FR', en: 'Abolition of untouchability', hi: 'अस्पृश्यता (छुआछूत) का अंत' },
      { k: 'Art. 19', g: 'FR', en: '6 freedoms (speech, assembly, union, movement, residence, trade)', hi: '6 स्वतंत्रताएँ (वाक्, सभा, संघ, संचरण, निवास, व्यापार)' },
      { k: 'Art. 20', g: 'FR', en: 'Protection in conviction (no ex-post facto, double jeopardy, self-incrimination)', hi: 'अपराध दोषसिद्धि में संरक्षण (दोहरे दंड व आत्म-अभिशंसा से सुरक्षा)' },
      { k: 'Art. 21', g: 'FR', en: 'Right to life & personal liberty (cannot be suspended in Emergency)', hi: 'प्राण एवं दैहिक स्वतंत्रता (आपातकाल में निलंबित नहीं)' },
      { k: 'Art. 21A', g: 'FR', en: 'Free & compulsory education (6–14 yrs) — 86th Amendment 2002', hi: 'निःशुल्क व अनिवार्य शिक्षा (6–14 वर्ष) — 86वाँ संशोधन 2002' },
      { k: 'Art. 23–24', g: 'FR', en: '23: No trafficking/forced labour; 24: No child labour (<14 yrs)', hi: '23: मानव तस्करी/बेगार निषेध; 24: बाल श्रम निषेध (<14 वर्ष)' },
      { k: 'Art. 25–28', g: 'FR', en: 'Freedom of religion (conscience, manage affairs, tax, instruction)', hi: 'धार्मिक स्वतंत्रता का अधिकार' },
      { k: 'Art. 29–30', g: 'FR', en: 'Cultural & educational rights of minorities', hi: 'अल्पसंख्यकों के सांस्कृतिक एवं शैक्षणिक अधिकार' },
      { k: 'Art. 32', g: 'FR', en: 'Constitutional remedies — 5 writs ("Heart & Soul" — Ambedkar)', hi: 'संवैधानिक उपचार — 5 रिटें ("संविधान की आत्मा" — अम्बेडकर)' },
      { k: 'Art. 37', g: 'DPSP', en: 'DPSP non-justiciable yet fundamental in governance', hi: 'DPSP गैर-न्याययोग्य परंतु शासन में मूलभूत' },
      { k: 'Art. 39A', g: 'DPSP', en: 'Equal justice & free legal aid (42nd Amend.)', hi: 'समान न्याय एवं निःशुल्क विधिक सहायता (42वाँ संशोधन)' },
      { k: 'Art. 40', g: 'DPSP', en: 'Organisation of village panchayats', hi: 'ग्राम पंचायतों का संगठन' },
      { k: 'Art. 44', g: 'DPSP', en: 'Uniform Civil Code (UCC)', hi: 'समान नागरिक संहिता (UCC)' },
      { k: 'Art. 46–47', g: 'DPSP', en: '46: SC/ST & weaker sections; 47: Nutrition & public health', hi: '46: SC/ST व कमज़ोर वर्ग; 47: पोषण व लोक स्वास्थ्य' },
      { k: 'Art. 50', g: 'DPSP', en: 'Separation of judiciary from executive', hi: 'कार्यपालिका से न्यायपालिका का पृथक्करण' },
      { k: 'Art. 51A', g: 'FD', en: '11 Fundamental Duties (Part IVA, Swaran Singh Comm.)', hi: '11 मौलिक कर्तव्य (भाग IVA, स्वर्ण सिंह समिति)' },
      { k: 'Art. 61', g: 'Exec', en: 'Impeachment of the President', hi: 'राष्ट्रपति पर महाभियोग' },
      { k: 'Art. 72 / 161', g: 'Exec', en: 'Pardoning power: 72 President (incl. death); 161 Governor', hi: 'क्षमादान शक्ति: 72 राष्ट्रपति (मृत्युदंड सहित); 161 राज्यपाल' },
      { k: 'Art. 76 / 165', g: 'Exec', en: '76: Attorney General of India; 165: Advocate General of State', hi: '76: महान्यायवादी (AG); 165: राज्य महाधिवक्ता' },
      { k: 'Art. 79', g: 'Parl', en: 'Parliament = President + Rajya Sabha + Lok Sabha', hi: 'संसद = राष्ट्रपति + राज्यसभा + लोकसभा' },
      { k: 'Art. 108', g: 'Parl', en: 'Joint sitting of Parliament (presided by LS Speaker)', hi: 'संयुक्त बैठक (अध्यक्षता लोकसभा अध्यक्ष)' },
      { k: 'Art. 110 / 112', g: 'Parl', en: '110: Money Bill (LS only, RS 14 days); 112: Annual Budget', hi: '110: धन विधेयक; 112: वार्षिक वित्तीय विवरण (बजट)' },
      { k: 'Art. 123 / 213', g: 'Exec', en: 'Ordinance power: 123 President; 213 Governor (6 wks after reassembly)', hi: 'अध्यादेश शक्ति: 123 राष्ट्रपति; 213 राज्यपाल' },
      { k: 'Art. 124 / 214', g: 'Jud', en: '124: Supreme Court (retire 65); 214: High Courts (retire 62)', hi: '124: सर्वोच्च न्यायालय (65 वर्ष); 214: उच्च न्यायालय (62 वर्ष)' },
      { k: 'Art. 131 / 136 / 142', g: 'Jud', en: '131: Original Centre-State; 136: SLP; 142: Complete Justice', hi: '131: मूल क्षेत्राधिकार; 136: SLP; 142: पूर्ण न्याय' },
      { k: 'Art. 143', g: 'Jud', en: 'Advisory jurisdiction (Presidential Reference)', hi: 'परामर्श क्षेत्राधिकार (राष्ट्रपति संदर्भ)' },
      { k: 'Art. 148', g: 'Body', en: 'Comptroller & Auditor General (CAG)', hi: 'नियंत्रक एवं महालेखा परीक्षक (CAG)' },
      { k: 'Art. 200', g: 'Exec', en: 'Governor assent/return/reserve for President', hi: 'विधेयक पर राज्यपाल की अनुमति/आरक्षण' },
      { k: 'Art. 226', g: 'Jud', en: 'High Court writ jurisdiction (FR + other legal rights)', hi: 'उच्च न्यायालय की रिट शक्ति (मौलिक + विधिक अधिकार)' },
      { k: 'Art. 243A–243ZD', g: 'Local', en: '243A Gram Sabha · 243K SEC · 243ZD DPC · 243ZE MPC', hi: '243A ग्राम सभा · 243K राज्य निर्वाचन आयोग · 243ZD DPC' },
      { k: 'Art. 246A / 279A', g: 'Fed', en: '246A: Concurrent GST law; 279A: GST Council', hi: '246A: GST विधि शक्ति; 279A: GST परिषद' },
      { k: 'Art. 249 / 252 / 253', g: 'Fed', en: 'Parliament on State list: 249 RS 2/3; 252 2+ States; 253 treaties', hi: 'राज्य सूची पर संसद: 249 RS प्रस्ताव; 252 राज्य अनुरोध; 253 संधि' },
      { k: 'Art. 262 / 263', g: 'Fed', en: '262: Inter-State Water Disputes; 263: Inter-State Council', hi: '262: नदी जल विवाद; 263: अंतर्राज्यीय परिषद' },
      { k: 'Art. 280', g: 'Body', en: 'Finance Commission (every 5 yrs; 16th: Arvind Panagariya)', hi: 'वित्त आयोग (प्रति 5 वर्ष; 16वें: अरविंद पनगढ़िया)' },
      { k: 'Art. 312 / 315', g: 'Body', en: '312: New All-India Service; 315: UPSC & State PSCs', hi: '312: अखिल भारतीय सेवा; 315: UPSC एवं राज्य PSC' },
      { k: 'Art. 324', g: 'Body', en: 'Election Commission of India (25 Jan 1950)', hi: 'भारत निर्वाचन आयोग (25 जनवरी 1950)' },
      { k: 'Art. 338 / 338A / 338B', g: 'Body', en: '338: NCSC · 338A: NCST (89th) · 338B: NCBC (102nd)', hi: '338: NCSC · 338A: NCST · 338B: NCBC' },
      { k: 'Art. 352 / 356 / 360', g: 'Emerg', en: '352: National (1 mo); 356: State (2 mo); 360: Financial (never used)', hi: '352: राष्ट्रीय (1 माह); 356: राष्ट्रपति शासन; 360: वित्तीय' },
      { k: 'Art. 368', g: 'Amend', en: 'Power & procedure to amend the Constitution (South Africa)', hi: 'संविधान संशोधन प्रक्रिया (दक्षिण अफ्रीका से)' }
    ],
    amendments: [
      { k: '1st (1951)', g: 'Amend', en: 'Added 9th Schedule (land reforms) & Art. 15(4)', hi: '9वीं अनुसूची (भूमि सुधार) और अनु. 15(4) जोड़ा' },
      { k: '7th (1956)', g: 'Amend', en: 'States Reorganisation (14 States, 6 UTs); abolished A/B/C/D', hi: 'राज्य पुनर्गठन (14 राज्य, 6 केंद्र शासित प्रदेश)' },
      { k: '24th (1971)', g: 'Amend', en: 'Affirmed Parliament can amend any part incl. FR (Golaknath reply)', hi: 'संसद को मौलिक अधिकार सहित संशोधन की शक्ति (गोलकनाथ उत्तर)' },
      { k: '42nd (1976)', g: 'Amend', en: 'Mini-Constitution: Socialist/Secular/Integrity, FD (51A), 39A, 43A, 48A, Tribunals (323A/B), 5 subjects to Concurrent', hi: 'लघु संविधान: समाजवादी/पंथनिरपेक्ष/अखंडता, मौलिक कर्तव्य, 39A, अधिकरण' },
      { k: '44th (1978)', g: 'Amend', en: 'Property → legal right (300A); "armed rebellion"; Cabinet word in 352(3); Art. 20–21 non-suspendable', hi: 'संपत्ति अधिकार → 300A; "सशस्त्र विद्रोह"; अनु. 20–21 सुरक्षित' },
      { k: '52nd (1985)', g: 'Amend', en: 'Anti-defection law (10th Schedule)', hi: 'दलबदल विरोधी कानून (10वीं अनुसूची)' },
      { k: '61st (1988)', g: 'Amend', en: 'Voting age lowered 21 → 18 yrs (Art. 326)', hi: 'मतदान आयु 21 से 18 वर्ष (अनु. 326)' },
      { k: '69th (1991)', g: 'Amend', en: 'NCT Delhi Assembly & Council of Ministers (Art. 239AA)', hi: 'दिल्ली विधानसभा एवं मंत्रिपरिषद (अनु. 239AA)' },
      { k: '73rd (1992)', g: 'Amend', en: 'Panchayati Raj (Part IX, 11th Sch., 29 subjects, 24 Apr 1993)', hi: 'पंचायती राज (भाग IX, 11वीं अनुसूची, 29 विषय)' },
      { k: '74th (1992)', g: 'Amend', en: 'Municipalities (Part IXA, 12th Sch., 18 subjects, 1 Jun 1993)', hi: 'नगरपालिकाएँ (भाग IXA, 12वीं अनुसूची, 18 विषय)' },
      { k: '77th / 81st / 85th', g: 'Quota', en: '77th: 16(4A) SC/ST promotion · 81st: 16(4B) backlog · 85th: consequential seniority', hi: '77वाँ: पदोन्नति · 81वाँ: बैकलॉग · 85वाँ: परिणामी वरिष्ठता' },
      { k: '86th (2002)', g: 'Edu', en: 'Art. 21A (RTE 6–14 yrs), new Art. 45, 11th FD (51A(k))', hi: 'अनु. 21A (शिक्षा), नया अनु. 45, 11वाँ मौलिक कर्तव्य' },
      { k: '89th (2003)', g: 'Body', en: 'Bifurcated NCSC (338) & NCST (338A)', hi: 'NCSC (338) और NCST (338A) अलग-अलग' },
      { k: '91st (2003)', g: 'Exec', en: 'Capped Council of Ministers at 15% of House; ended 1/3 split', hi: 'मंत्रिपरिषद की सीमा 15%; 1/3 विभाजन छूट समाप्त' },
      { k: '93rd (2005)', g: 'Quota', en: 'Art. 15(5) reservation in private unaided edu. inst. (excl. minority)', hi: 'निजी गैर-सहायता प्राप्त संस्थानों में प्रवेश आरक्षण (अनु. 15(5))' },
      { k: '97th (2011)', g: 'Coop', en: 'Cooperative societies (Art. 19(1)(c), 43B, Part IXB)', hi: 'सहकारी समितियाँ (अनु. 43B, भाग IXB)' },
      { k: '101st (2016)', g: 'Tax', en: 'GST enabled (Arts. 246A, 269A, 279A)', hi: 'GST लागू (अनु. 246A, 269A, 279A)' },
      { k: '102nd (2018)', g: 'Body', en: 'Constitutional status to NCBC (Art. 338B)', hi: 'NCBC को संवैधानिक दर्जा (अनु. 338B)' },
      { k: '103rd (2019)', g: 'Quota', en: '10% EWS reservation (Arts. 15(6), 16(6))', hi: '10% EWS आरक्षण (अनु. 15(6), 16(6))' },
      { k: '104th (2019)', g: 'Quota', en: 'SC/ST seats extended to 25 Jan 2030; ended Anglo-Indian nomination', hi: 'SC/ST सीटें 2030 तक बढ़ाईं; आंग्ल-भारतीय नामांकन समाप्त' },
      { k: '105th (2021)', g: 'Quota', en: 'Restored State power to maintain own SEBC/OBC lists', hi: 'राज्यों को अपनी SEBC/OBC सूची बनाने का अधिकार बहाल' },
      { k: '106th (2023)', g: 'Women', en: 'Nari Shakti Vandan: 33% women seats in LS & Assemblies (post-delimitation)', hi: 'नारी शक्ति वंदन: लोकसभा व विधानसभाओं में 33% महिला आरक्षण' }
    ],
    laws: [
      { k: 'Effective Date', g: 'Core', en: '1 July 2024: BNS replaces IPC (358 vs 511), BNSS replaces CrPC (531 vs 484), BSA replaces IEA (170 vs 167)', hi: '1 जुलाई 2024 से लागू: BNS (358), BNSS (531), BSA (170)' },
      { k: 'Murder', g: 'BNS', en: 'IPC 302 → BNS 103(1) | Mob lynching (5+ persons): BNS 103(2)', hi: 'IPC 302 → BNS 103(1) | मॉब लिंचिंग (5+): BNS 103(2)' },
      { k: 'Culpable Homicide', g: 'BNS', en: 'IPC 304 → BNS 105 | Death by negligence: IPC 304A → BNS 106', hi: 'IPC 304 → BNS 105 | लापरवाही से मृत्यु: IPC 304A → BNS 106' },
      { k: 'Attempt to Murder', g: 'BNS', en: 'IPC 307 → BNS 109', hi: 'IPC 307 → BNS 109 (हत्या का प्रयास)' },
      { k: 'New BNS Offences', g: 'BNS', en: '111: Organised Crime · 112: Petty Org. Crime · 113: Terrorism · 304: Snatching · 69: Deceitful sexual intercourse', hi: '111: संगठित अपराध · 112: छोटा संगठित · 113: आतंकवाद · 304: झपटमारी · 69: छल से संबंध' },
      { k: 'Community Service', g: 'BNS', en: 'New 6th punishment under BNS 4(f) for petty offences', hi: 'BNS 4(f) में छोटे अपराधों के लिए सामुदायिक सेवा (नया दंड)' },
      { k: 'Sedition → Sovereignty', g: 'BNS', en: 'IPC 124A removed/recast → BNS 152 (acts endangering sovereignty & unity)', hi: 'IPC 124A समाप्त/पुनर्गठित → BNS 152 (संप्रभुता विरुद्ध कृत्य)' },
      { k: 'Rape / Women', g: 'BNS', en: 'IPC 376 → BNS 64 | IPC 354 → BNS 74 | IPC 354A → BNS 75 | IPC 498A → BNS 85 & 86', hi: '376→64 (बलात्कार) · 354→74 · 354A→75 · 498A→85/86 (क्रूरता)' },
      { k: 'Hurt / Grievous Hurt', g: 'BNS', en: 'IPC 323 → BNS 115(2) | IPC 325 → BNS 117(2)', hi: '323→115(2) (उपहति) · 325→117(2) (घोर उपहति)' },
      { k: 'Theft / Robbery / CBT', g: 'BNS', en: 'IPC 379 → BNS 303(2) | IPC 392 → BNS 309(4) | IPC 406 → BNS 316(2)', hi: '379→303(2) (चोरी) · 392→309(4) (लूट) · 406→316(2) (न्याय भंग)' },
      { k: 'Cheating (420)', g: 'BNS', en: 'IPC 420 → BNS 318(4) | Defamation: IPC 500 → BNS 356(2) | Intimidation: IPC 506 → BNS 351', hi: '420→318(4) (छल) · 500→356(2) (मानहानि) · 506→351 (धमकी)' },
      { k: 'Conspiracy', g: 'BNS', en: 'IPC 120B → BNS 61', hi: 'IPC 120B → BNS 61 (आपराधिक षड्यंत्र)' },
      { k: 'FIR / Zero FIR / e-FIR', g: 'BNSS', en: 'CrPC 154 → BNSS 173 (statutory Zero FIR + e-FIR signed in 3 days)', hi: 'CrPC 154 → BNSS 173 (जीरो FIR और e-FIR कानूनी अधिकार)' },
      { k: 'Notice / Arrest', g: 'BNSS', en: 'CrPC 41A → BNSS 35 (notice of appearance for <7 yr offences)', hi: 'CrPC 41A → BNSS 35 (गिरफ्तारी से पूर्व नोटिस)' },
      { k: 'Search Videography', g: 'BNSS', en: 'BNSS 105: mandatory audio-video recording of search & seizure', hi: 'BNSS 105: तलाशी व जब्ती की अनिवार्य ऑडियो-वीडियो रिकॉर्डिंग' },
      { k: 'Forensic Mandate', g: 'BNSS', en: 'BNSS 176(3): mandatory forensic visit for offences punishable 7+ yrs', hi: 'BNSS 176(3): 7+ वर्ष सज़ा वाले अपराधों में फॉरेंसिक जाँच अनिवार्य' },
      { k: 'Remand / Custody', g: 'BNSS', en: 'CrPC 167 → BNSS 187 (15 days police custody in parts within 40/60 days)', hi: 'CrPC 167 → BNSS 187 (40/60 दिन के भीतर 15 दिन पुलिस रिमांड)' },
      { k: 'Maintenance', g: 'BNSS', en: 'CrPC 125 → BNSS 144 | Confession/Stmt: CrPC 164 → BNSS 183', hi: '125→144 (भरण-पोषण) · 164→183 (बयान/स्वीकारोक्ति)' },
      { k: 'Bail & Quashing Trap', g: 'BNSS', en: 'CrPC 437→480 · 438 (Anticipatory)→482 · 439 (Regular)→483 · 482 (Quash)→528!', hi: '⚠️ ट्रैप: 438→482 (अग्रिम जमानत), 439→483, और 482→528 (HC शक्ति)' },
      { k: 'Judgment & Absentia', g: 'BNSS', en: 'BNSS 258: judgment in 30 days (max 45) | BNSS 356: trial in absentia', hi: 'BNSS 258: 30 दिन में निर्णय | BNSS 356: अनुपस्थिति में विचारण' },
      { k: 'Electronic Evidence', g: 'BSA', en: 'IEA 65B → BSA 63 (certificate); electronic records = primary evidence (BSA 57 & 61)', hi: 'IEA 65B → BSA 63 (इलेक्ट्रॉनिक प्रमाणपत्र); डिजिटल रिकॉर्ड = प्राथमिक साक्ष्य' }
    ],
    formulas: [
      { k: '% ↔ Fraction', g: 'Maths', en: '1/2=50% · 1/3=33.33% · 1/4=25% · 1/5=20% · 1/6=16.67% · 1/7=14.28% · 1/8=12.5% · 1/9=11.11% · 1/11=9.09% · 1/12=8.33%', hi: '1/3=33.33% · 1/6=16.67% · 1/7=14.28% · 1/8=12.5% · 1/9=11.11% · 1/11=9.09%' },
      { k: 'Net % Change', g: 'Maths', en: 'Successive x%, y%: x + y + (xy / 100) | +x% then −x% ⇒ −(x²/100)% loss', hi: 'क्रमिक परिवर्तन: x + y + (xy/100) | +x% फिर −x% ⇒ x²/100% हानि' },
      { k: 'CI − SI Difference', g: 'Maths', en: '2 yrs: P·(R/100)²  |  3 yrs: P·(R/100)² · (300 + R)/100', hi: '2 वर्ष: P(R/100)²  |  3 वर्ष: P(R/100)² · (300+R)/100' },
      { k: 'Profit / Discount', g: 'Maths', en: 'SP = CP(1 ± P/L%) = MP(1 − D%)  |  CP : MP = (100 − D) : (100 + P)', hi: 'CP : MP = (100 − छूट%) : (100 + लाभ%)' },
      { k: 'Work & Time', g: 'Maths', en: 'A & B together = (A·B)/(A+B)  |  M₁·D₁·H₁ / W₁ = M₂·D₂·H₂ / W₂', hi: 'दोनों मिलकर = (A·B)/(A+B)  |  M₁D₁H₁/W₁ = M₂D₂H₂/W₂' },
      { k: 'Speed / Train', g: 'Maths', en: 'km/h → m/s: ×(5/18)  |  m/s → km/h: ×(18/5)  |  Avg speed = 2xy/(x+y)', hi: 'km/h → m/s: ×5/18  |  m/s → km/h: ×18/5  |  औसत चाल = 2xy/(x+y)' },
      { k: 'Mean / Median / Mode', g: 'Stats', en: 'Mode = 3·Median − 2·Mean  |  Mean = Σx / n  |  Range = Max − Min', hi: 'बहुलक (Mode) = 3·माध्यिका − 2·माध्य' },
      { k: 'Variance & SD', g: 'Stats', en: 'Variance σ² = Σ(x − x̄)² / n  |  SD (σ) = √Variance  |  CV = (σ / x̄) × 100%', hi: 'प्रसरण σ² = Σ(x−x̄)²/n  |  मानक विचलन σ = √प्रसरण' },
      { k: 'Probability Basics', g: 'Prob', en: 'P(E) = Fav / Total · P(not E) = 1 − P(E) · 2 coins=4 · 3 coins=8 · 2 dice=36 · cards=52', hi: '2 सिक्के=4 · 3 सिक्के=8 · 2 पासे=36 · ताश=52 (13×4)' },
      { k: 'Pie Chart (DI)', g: 'DI', en: '1% = 3.6°  |  10% = 36°  |  25% = 90°  |  Angle = (Part / Total) × 360°', hi: '1% = 3.6°  |  10% = 36°  |  कोण = (भाग/कुल) × 360°' },
      { k: '2D Areas', g: 'Mens', en: 'Circle: πr² (2πr) · Triangle: ½bh or √[s(s−a)(s−b)(s−c)] · Equil. Δ: (√3/4)a² · Trapezium: ½(a+b)h', hi: 'वृत्त: πr² · समबाहु Δ: (√3/4)a² · समलंब: ½(a+b)h' },
      { k: '3D Volume / Surface', g: 'Mens', en: 'Cylinder: V=πr²h, CSA=2πrh · Cone: V=⅓πr²h, CSA=πrl · Sphere: V=⁴⁄₃πr³, SA=4πr² · Cube: V=a³, d=a√3', hi: 'बेलन: πr²h · शंकु: ⅓πr²h · गोला: ⁴⁄₃πr³ (SA=4πr²) · घन: a³' },
      { k: 'Clock Angle', g: 'Reas', en: 'Angle between H & M hands = |30H − 5.5M|  (if >180°, subtract from 360°)', hi: 'घड़ी कोण = |30H − 5.5M|  (>180° हो तो 360° से घटाएँ)' },
      { k: 'EJOTY / Series', g: 'Reas', en: 'E=5, J=10, O=15, T=20, Y=25 · Opposite letter sum = 27 (A↔Z, B↔Y, M↔N)', hi: 'E=5, J=10, O=15, T=20, Y=25 · विपरीत अक्षर योग = 27' }
    ]
  };

  // ---------- Styles ----------
  function injectStyles(){
    if(document.getElementById('pkSwStyles')) return;
    var css = ''
      // Floating Pocket Pill
      + '.pks-fab{position:fixed;bottom:84px;right:14px;z-index:9750;display:inline-flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;border:1px solid rgba(59,109,240,.35);background:linear-gradient(135deg,#3b6df0,#5b5cf0);color:#fff;font:700 13px/1 system-ui,sans-serif;box-shadow:0 8px 24px rgba(59,109,240,.38);cursor:pointer;transition:transform .12s ease,left .2s,right .2s;-webkit-tap-highlight-color:transparent}'
      + '.pks-fab.left{right:auto;left:14px}'
      + '.pks-fab:active{transform:scale(.95)}'
      + '.pks-fab.in-lm{bottom:96px}'
      // Pocket Bottom Sheet
      + '.pks-ov{position:fixed;inset:0;z-index:9850;display:none;background:rgba(15,23,42,.58);align-items:flex-end;justify-content:center}'
      + '.pks-ov.open{display:flex}'
      + '.pks-sheet{width:100%;max-width:720px;max-height:84vh;display:flex;flex-direction:column;background:var(--bg,#f8fafc);color:var(--text,#0f172a);border-radius:20px 20px 0 0;border-top:1px solid var(--line,rgba(125,135,160,.3));box-shadow:0 -12px 40px rgba(0,0,0,.22);overflow:hidden;padding-bottom:env(safe-area-inset-bottom,0)}'
      + '.pks-grab{width:38px;height:4px;border-radius:999px;background:rgba(125,135,160,.45);margin:8px auto 4px;flex-shrink:0}'
      + '.pks-hd{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line,rgba(125,135,160,.22));background:var(--card,#fff)}'
      + '.pks-hd h3{margin:0;font-size:15px;font-weight:800;flex:1}'
      + '.pks-ib{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:var(--text,#0f172a);padding:6px 10px;border-radius:9px;font:700 12px system-ui,sans-serif;cursor:pointer}'
      + '.pks-tabs{display:flex;gap:6px;padding:10px 14px 6px;overflow-x:auto;background:var(--card,#fff)}'
      + '.pks-tab{border:1px solid var(--line,rgba(125,135,160,.28));background:transparent;color:var(--muted,#64748b);padding:6px 12px;border-radius:999px;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap}'
      + '.pks-tab.on{background:#3b6df0;border-color:#3b6df0;color:#fff}'
      + '.pks-sbar{padding:6px 14px 10px;background:var(--card,#fff);border-bottom:1px solid var(--line,rgba(125,135,160,.2))}'
      + '.pks-inp{width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid var(--line,rgba(125,135,160,.35));background:var(--bg,#f8fafc);color:var(--text,#0f172a);font:inherit;font-size:13.5px}'
      + '.pks-list{flex:1;overflow-y:auto;padding:12px 14px 20px;-webkit-overflow-scrolling:touch}'
      + '.pks-item{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.22));background:var(--card,#fff);margin-bottom:8px;cursor:pointer;transition:border-color .12s,transform .1s}'
      + '.pks-item:active{transform:scale(.99);border-color:#3b6df0}'
      + '.pks-key{min-width:96px;max-width:130px;font-size:12px;font-weight:800;color:#3b6df0;line-height:1.3;flex-shrink:0}'
      + '.pks-val{font-size:13px;line-height:1.42;color:var(--text,#0f172a);flex:1}'
      + '.pks-tag{display:inline-block;font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:999px;background:rgba(125,135,160,.16);color:var(--muted,#64748b);margin-top:3px}'
      + '.pks-toast{position:fixed;bottom:146px;left:50%;transform:translateX(-50%);z-index:9999;background:#0f172a;color:#fff;padding:7px 14px;border-radius:999px;font:700 12px system-ui,sans-serif;pointer-events:none;opacity:0;transition:opacity .18s}'
      + '.pks-toast.show{opacity:1}'
      // Swipe feedback & overlay inside Flashcards / One-Liners
      + '.pks-swipeable{position:relative;touch-action:pan-y;user-select:none;-webkit-user-select:none;will-change:transform}'
      + '.pks-swipe-badge{position:absolute;top:14px;padding:6px 12px;border-radius:10px;font:800 13px system-ui,sans-serif;letter-spacing:.02em;opacity:0;pointer-events:none;z-index:5;border:2px solid currentColor;background:rgba(255,255,255,.9)}'
      + '.pks-swipe-badge.l{left:14px;color:#dc2626;transform:rotate(-8deg)}'
      + '.pks-swipe-badge.r{right:14px;color:#16a34a;transform:rotate(8deg)}'
      + '.pks-swipe-badge.u{left:50%;transform:translateX(-50%);top:50%;color:#2563eb}'
      + '.pks-swipe-hint{text-align:center;font-size:11.5px;color:var(--muted,#64748b);margin:6px 0 4px;font-weight:600}'
      // One-Handed Bottom Thumb Dock inside Learning Modes overlay
      + '.pks-dock{position:sticky;bottom:0;left:0;right:0;z-index:9700;display:none;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0));background:var(--card,#fff);border-top:1px solid var(--line,rgba(125,135,160,.28));box-shadow:0 -8px 24px rgba(0,0,0,.09)}'
      + '.pks-dock.show{display:flex}'
      + '.pks-dbtn{flex:1;min-height:48px;border-radius:14px;border:1px solid var(--line,rgba(125,135,160,.3));background:var(--bg,#f8fafc);color:var(--text,#0f172a);font:800 13px/1.15 system-ui,sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;-webkit-tap-highlight-color:transparent}'
      + '.pks-dbtn:active{transform:scale(.96)}'
      + '.pks-dbtn.bad{background:rgba(220,38,38,.12);border-color:rgba(220,38,38,.4);color:#dc2626}'
      + '.pks-dbtn.warn{background:rgba(217,119,6,.12);border-color:rgba(217,119,6,.4);color:#b45309}'
      + '.pks-dbtn.ok{background:rgba(22,163,74,.12);border-color:rgba(22,163,74,.4);color:#15803d}'
      + '.pks-dbtn.pri{background:#3b6df0;border-color:#3b6df0;color:#fff}'
      + '.pks-dbtn.mini{flex:0 0 48px}';
    var st = document.createElement('style');
    st.id = 'pkSwStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  // ---------- Toast ----------
  var toastEl = null, toastTimer = null;
  function showToast(msg){
    if(!toastEl){
      toastEl = document.createElement('div');
      toastEl.className = 'pks-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 1400);
  }

  // ---------- Pocket Sheet ----------
  var pState = { tab: 'articles', q: '', side: loadPref().side || 'right' };
  var fab = null, sheetOv = null;

  function ensurePocketUI(){
    injectStyles();
    if(!fab){
      fab = document.createElement('button');
      fab.type = 'button';
      fab.id = 'pkFloatBtn';
      fab.className = 'pks-fab' + (pState.side === 'left' ? ' left' : '');
      fab.setAttribute('aria-label', 'Open Quick Formula & Article Pocket Sheet');
      fab.innerHTML = '<span>📑</span><span>' + esc(t('Pocket','पॉकेट')) + '</span>';
      fab.addEventListener('click', openPocket);
      document.body.appendChild(fab);
    }
    if(!sheetOv){
      sheetOv = document.createElement('div');
      sheetOv.id = 'pkSheetOv';
      sheetOv.className = 'pks-ov';
      sheetOv.innerHTML = ''
        + '<div class="pks-sheet" role="dialog" aria-modal="true">'
        +   '<div class="pks-grab"></div>'
        +   '<div class="pks-hd">'
        +     '<h3 id="pkSheetTitle">Quick Pocket Sheet</h3>'
        +     '<button type="button" class="pks-ib" id="pkHandBtn" title="Switch left/right hand">L↔R</button>'
        +     '<button type="button" class="pks-ib" id="pkCloseBtn">✕</button>'
        +   '</div>'
        +   '<div class="pks-tabs" id="pkTabs">'
        +     '<button type="button" class="pks-tab" data-pkt="articles">Articles</button>'
        +     '<button type="button" class="pks-tab" data-pkt="amendments">Amendments</button>'
        +     '<button type="button" class="pks-tab" data-pkt="laws">BNS/BNSS/BSA</button>'
        +     '<button type="button" class="pks-tab" data-pkt="formulas">Maths &amp; Stats</button>'
        +   '</div>'
        +   '<div class="pks-sbar"><input type="search" class="pks-inp" id="pkSearch" placeholder="Search article, section, formula…"></div>'
        +   '<div class="pks-list" id="pkList"></div>'
        + '</div>';
      document.body.appendChild(sheetOv);

      sheetOv.addEventListener('click', function(e){ if(e.target === sheetOv) closePocket(); });
      sheetOv.querySelector('#pkCloseBtn').addEventListener('click', closePocket);
      sheetOv.querySelector('#pkHandBtn').addEventListener('click', function(){
        pState.side = pState.side === 'left' ? 'right' : 'left';
        var pr = loadPref(); pr.side = pState.side; savePref(pr);
        fab.classList.toggle('left', pState.side === 'left');
        showToast(pState.side === 'left' ? t('Pinned left (left-hand mode)','बाएँ पिन किया गया') : t('Pinned right (right-hand mode)','दाएँ पिन किया गया'));
      });
      sheetOv.querySelectorAll('[data-pkt]').forEach(function(b){
        b.addEventListener('click', function(){ pState.tab = b.getAttribute('data-pkt'); renderPocket(); });
      });
      sheetOv.querySelector('#pkSearch').addEventListener('input', function(e){
        pState.q = e.target.value || '';
        renderPocketList();
      });
    }
  }

  function openPocket(){
    ensurePocketUI();
    renderPocket();
    sheetOv.classList.add('open');
  }
  function closePocket(){
    if(sheetOv) sheetOv.classList.remove('open');
  }

  function renderPocket(){
    if(!sheetOv) return;
    sheetOv.querySelector('#pkSheetTitle').textContent = t('Quick Pocket Sheet','त्वरित पॉकेट शीट');
    sheetOv.querySelector('#pkSearch').placeholder = t('Search article, amendment, BNS, formula…','अनुच्छेद, संशोधन, BNS, सूत्र खोजें…');
    if(fab) fab.innerHTML = '<span>📑</span><span>' + esc(t('Pocket','पॉकेट')) + '</span>';
    sheetOv.querySelectorAll('[data-pkt]').forEach(function(b){
      var k = b.getAttribute('data-pkt');
      b.classList.toggle('on', k === pState.tab);
      if(k === 'articles') b.textContent = t('Articles','अनुच्छेद');
      if(k === 'amendments') b.textContent = t('Amendments','संशोधन');
      if(k === 'laws') b.textContent = 'BNS/BNSS/BSA';
      if(k === 'formulas') b.textContent = t('Maths & Stats','गणित व सांख्यिकी');
    });
    renderPocketList();
  }

  function renderPocketList(){
    if(!sheetOv) return;
    var listEl = sheetOv.querySelector('#pkList');
    var q = pState.q.trim().toLowerCase();
    var arr = DATA[pState.tab] || [];
    var filtered = arr.filter(function(it){
      if(!q) return true;
      return (it.k + ' ' + it.g + ' ' + it.en + ' ' + it.hi).toLowerCase().indexOf(q) >= 0;
    });
    if(!filtered.length){
      listEl.innerHTML = '<div style="text-align:center;padding:24px;color:var(--muted,#64748b);font-size:13px">'+esc(t('No matching entry.','कोई मिलान नहीं मिला।'))+'</div>';
      return;
    }
    listEl.innerHTML = filtered.map(function(it, idx){
      var txt = t(it.en, it.hi);
      return '<div class="pks-item" data-cp="'+idx+'">'
        + '<div class="pks-key">'+esc(it.k)+'<br><span class="pks-tag">'+esc(it.g)+'</span></div>'
        + '<div class="pks-val">'+esc(txt)+'</div>'
        + '</div>';
    }).join('');
    listEl.querySelectorAll('[data-cp]').forEach(function(el){
      el.addEventListener('click', function(){
        var it = filtered[Number(el.getAttribute('data-cp'))];
        if(!it) return;
        var copyStr = it.k + ': ' + t(it.en, it.hi);
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(copyStr).then(function(){ showToast(t('Copied!','कॉपी हो गया!')); }).catch(function(){ showToast(it.k); });
        } else {
          showToast(it.k);
        }
      });
    });
  }

  // ---------- Swipe Gestures + One-Handed Bottom Thumb Dock ----------
  var dock = null;

  function ensureDock(){
    var lmOv = document.getElementById('lmOverlay');
    if(!lmOv) return null;
    if(!dock || !lmOv.contains(dock)){
      dock = document.createElement('div');
      dock.id = 'pkThumbBar';
      dock.className = 'pks-dock';
      lmOv.appendChild(dock);
    }
    return dock;
  }

  var _lastDockKey = '';
  var _pksRaf = 0;
  var _pksUpdating = false;

  function scheduleUpdate(){
    if(_pksUpdating || _pksRaf) return;
    _pksRaf = requestAnimationFrame(function(){
      _pksRaf = 0;
      updateDockAndSwipe();
    });
  }

  function updateDockAndSwipe(){
    if(_pksUpdating) return;
    _pksUpdating = true;
    try{
      var lmOv = document.getElementById('lmOverlay');
      var isOpen = !!(lmOv && lmOv.classList.contains('open'));
      if(fab && fab.classList.contains('in-lm') !== isOpen){
        fab.classList.toggle('in-lm', isOpen);
      }
      if(!isOpen){
        _lastDockKey = '';
        if(dock && dock.classList.contains('show')) dock.classList.remove('show');
        return;
      }

      var fCard = document.getElementById('lmFCard');
      var oCard = document.getElementById('lmOCard');
      var d = ensureDock();
      if(!d) return;

      var hiKey = isHi() ? 'hi' : 'en';
      if(fCard){
        attachSwipe(fCard, 'flash');
        ensureHint(fCard, t('← Again · ↑ Flip · Easy →','← फिर से · ↑ पलटें · आसान →'));
        var rateBtns = lmOv.querySelectorAll('[data-q]');
        var modeKey = 'flash:' + (rateBtns.length >= 4 ? 'rate' : 'flip') + ':' + hiKey;
        if(_lastDockKey !== modeKey){
          _lastDockKey = modeKey;
          if(rateBtns.length >= 4){
            d.innerHTML = ''
              + '<button type="button" class="pks-dbtn bad" data-act="q1"><span>↻</span><span>'+esc(t('Again','फिर से'))+'</span></button>'
              + '<button type="button" class="pks-dbtn warn" data-act="q2"><span>~</span><span>'+esc(t('Hard','कठिन'))+'</span></button>'
              + '<button type="button" class="pks-dbtn ok" data-act="q3"><span>✓</span><span>'+esc(t('Good','अच्छा'))+'</span></button>'
              + '<button type="button" class="pks-dbtn pri" data-act="q4"><span>★</span><span>'+esc(t('Easy','आसान'))+'</span></button>';
          } else {
            d.innerHTML = ''
              + '<button type="button" class="pks-dbtn" data-act="prev"><span>←</span><span>'+esc(t('Prev','पिछला'))+'</span></button>'
              + '<button type="button" class="pks-dbtn pri" data-act="flip" style="flex:1.6"><span>↕</span><span>'+esc(t('Show Answer','उत्तर देखें'))+'</span></button>'
              + '<button type="button" class="pks-dbtn mini" data-act="pocket" title="Pocket"><span>📑</span></button>'
              + '<button type="button" class="pks-dbtn" data-act="next"><span>→</span><span>'+esc(t('Skip','आगे'))+'</span></button>';
          }
          bindDock(d, lmOv, fCard, 'flash');
        }
        if(!d.classList.contains('show')) d.classList.add('show');
      } else if(oCard){
        attachSwipe(oCard, 'one');
        ensureHint(oCard, t('← Re-queue · ↑ Reveal · Got It →','← फिर पूछें · ↑ उत्तर · याद हो गया →'));
        var oneKey = 'one:' + hiKey;
        if(_lastDockKey !== oneKey){
          _lastDockKey = oneKey;
          d.innerHTML = ''
            + '<button type="button" class="pks-dbtn warn" data-act="req"><span>↻</span><span>'+esc(t('Re-queue','फिर पूछें'))+'</span></button>'
            + '<button type="button" class="pks-dbtn pri" data-act="flip" style="flex:1.3"><span>↕</span><span>'+esc(t('Reveal','पलटें'))+'</span></button>'
            + '<button type="button" class="pks-dbtn mini" data-act="pocket" title="Pocket"><span>📑</span></button>'
            + '<button type="button" class="pks-dbtn ok" data-act="got"><span>✓</span><span>'+esc(t('Got It','याद'))+'</span></button>';
          bindDock(d, lmOv, oCard, 'one');
        }
        if(!d.classList.contains('show')) d.classList.add('show');
      } else {
        _lastDockKey = '';
        if(d.classList.contains('show')) d.classList.remove('show');
      }
    } finally {
      _pksUpdating = false;
    }
  }

  function ensureHint(card, text){
    if(card.previousElementSibling && card.previousElementSibling.classList && card.previousElementSibling.classList.contains('pks-swipe-hint')){
      return;
    }
    var h = document.createElement('div');
    h.className = 'pks-swipe-hint';
    h.textContent = text;
    if(card.parentNode) card.parentNode.insertBefore(h, card);
  }

  function bindDock(d, lmOv, card, mode){
    d.querySelectorAll('[data-act]').forEach(function(b){
      b.onclick = function(){
        var a = b.getAttribute('data-act');
        if(a === 'pocket'){ openPocket(); return; }
        if(a === 'flip'){ card.click(); return; }
        if(mode === 'flash'){
          if(a === 'prev'){ var pv = document.getElementById('lmFPrev'); if(pv) pv.click(); }
          else if(a === 'next'){ var nx = document.getElementById('lmFNext'); if(nx) nx.click(); }
          else if(a === 'q1' || a === 'q2' || a === 'q3' || a === 'q4'){
            var qn = a.charAt(1);
            var qb = lmOv.querySelector('[data-q="' + qn + '"]');
            if(qb) qb.click();
          }
        } else {
          if(a === 'req'){ var rq = document.getElementById('lmORequeue'); if(rq) rq.click(); }
          else if(a === 'got'){ var gt = document.getElementById('lmOGot'); if(gt) gt.click(); }
        }
      };
    });
  }

  function attachSwipe(card, mode){
    if(card.__pksBound) return;
    card.__pksBound = true;
    card.classList.add('pks-swipeable');

    var bL = document.createElement('div'); bL.className = 'pks-swipe-badge l'; bL.textContent = mode === 'flash' ? t('AGAIN','फिर से') : t('RE-QUEUE','फिर पूछें');
    var bR = document.createElement('div'); bR.className = 'pks-swipe-badge r'; bR.textContent = mode === 'flash' ? t('EASY','आसान') : t('GOT IT','याद');
    var bU = document.createElement('div'); bU.className = 'pks-swipe-badge u'; bU.textContent = t('FLIP','पलटें');
    card.appendChild(bL); card.appendChild(bR); card.appendChild(bU);

    var startX = 0, startY = 0, dx = 0, dy = 0, active = false, moved = false;
    var THRESH = 82;

    function onStart(e){
      var pt = e.touches ? e.touches[0] : e;
      startX = pt.clientX; startY = pt.clientY;
      dx = 0; dy = 0; active = true; moved = false;
      card.style.transition = 'none';
    }
    function onMove(e){
      if(!active) return;
      var pt = e.touches ? e.touches[0] : e;
      dx = pt.clientX - startX;
      dy = pt.clientY - startY;
      if(Math.abs(dx) > 10 || Math.abs(dy) > 10) moved = true;
      var rot = Math.max(-10, Math.min(10, dx / 22));
      card.style.transform = 'translate(' + dx + 'px,' + (dy < 0 ? dy * 0.45 : dy * 0.15) + 'px) rotate(' + rot + 'deg)';
      bR.style.opacity = dx > 25 ? Math.min(1, (dx - 25) / 55) : 0;
      bL.style.opacity = dx < -25 ? Math.min(1, (-dx - 25) / 55) : 0;
      bU.style.opacity = (dy < -30 && Math.abs(dx) < 40) ? Math.min(1, (-dy - 30) / 50) : 0;
    }
    function onEnd(){
      if(!active) return;
      active = false;
      bL.style.opacity = 0; bR.style.opacity = 0; bU.style.opacity = 0;
      if(Math.abs(dx) >= THRESH && Math.abs(dx) > Math.abs(dy)){
        // Prevent synthetic click right after swipe
        card.addEventListener('click', function stop(ev){ ev.stopPropagation(); ev.preventDefault(); }, { capture: true, once: true });
        card.style.transition = 'transform .18s ease, opacity .18s ease';
        card.style.transform = 'translate(' + (dx > 0 ? 420 : -420) + 'px, 0) rotate(' + (dx > 0 ? 14 : -14) + 'deg)';
        card.style.opacity = '0.2';
        setTimeout(function(){ triggerSwipeAction(mode, dx > 0 ? 'right' : 'left', card); }, 150);
      } else if(dy <= -65 && Math.abs(dx) < 55){
        card.addEventListener('click', function stop(ev){ ev.stopPropagation(); ev.preventDefault(); }, { capture: true, once: true });
        card.style.transition = 'transform .16s ease';
        card.style.transform = '';
        card.click();
      } else {
        card.style.transition = 'transform .18s ease';
        card.style.transform = '';
      }
      if(!moved) return;
    }

    card.addEventListener('touchstart', onStart, { passive: true });
    card.addEventListener('touchmove', onMove, { passive: true });
    card.addEventListener('touchend', onEnd, { passive: true });
    card.addEventListener('touchcancel', onEnd, { passive: true });
  }

  function triggerSwipeAction(mode, dir, card){
    var lmOv = document.getElementById('lmOverlay');
    if(!lmOv) return;
    if(mode === 'one'){
      var btn = document.getElementById(dir === 'right' ? 'lmOGot' : 'lmORequeue');
      if(btn) btn.click();
      return;
    }
    // Flashcards: if answer is already visible, rate directly; otherwise reveal or skip
    var qb = lmOv.querySelector(dir === 'right' ? '[data-q="4"]' : '[data-q="1"]');
    if(qb){
      qb.click();
    } else {
      var nb = document.getElementById(dir === 'right' ? 'lmFNext' : 'lmFPrev');
      if(nb) nb.click(); else card.click();
    }
  }

  // ---------- Keyboard Shortcut (P) & Observer ----------
  document.addEventListener('keydown', function(e){
    var tag = e.target && e.target.tagName;
    if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if(e.key === 'p' || e.key === 'P'){
      e.preventDefault();
      if(sheetOv && sheetOv.classList.contains('open')) closePocket(); else openPocket();
    } else if(e.key === 'Escape' && sheetOv && sheetOv.classList.contains('open')){
      closePocket();
    }
  });

  function init(){
    ensurePocketUI();
    updateDockAndSwipe();
    var lmObs = null;
    function attachLmObs(){
      var lmOv = document.getElementById('lmOverlay');
      if(!lmOv || lmObs) return !!lmOv;
      lmObs = new MutationObserver(function(muts){
        for(var i = 0; i < muts.length; i++){
          var tgt = muts[i].target;
          if(tgt && tgt.closest && (tgt.closest('#pkThumbBar') || tgt.closest('.pks-swipe-badge') || tgt.closest('.pks-swipe-hint'))) continue;
          scheduleUpdate();
          return;
        }
      });
      lmObs.observe(lmOv, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      return true;
    }
    if(!attachLmObs()){
      // Wait only for #lmOverlay to appear, then disconnect body observer immediately!
      var bootObs = new MutationObserver(function(){
        if(attachLmObs()){ bootObs.disconnect(); scheduleUpdate(); }
      });
      bootObs.observe(document.body, { childList: true });
    }
    // Also re-sync dock labels on global language switch
    new MutationObserver(function(){ _lastDockKey = ''; scheduleUpdate(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  window.ParikshaPocket = { open: openPocket, close: closePocket };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(init, 200); });
  } else {
    setTimeout(init, 200);
  }
})();
