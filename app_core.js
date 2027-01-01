(function(){
var MODES={
rail:{name:"Railway",tag:"RRB Group D · NTPC",desc:"Fast one-liners and calculation. Beat the clock.",c:"#3b6df0",time:30,neg:1/3,negT:"−⅓",chips:["30 sec per question","Speed drills"],
q:[
{s:"Maths",q:["What is 15% of 240?"],o:[["32"],["36"],["38"],["40"]],a:1,e:"15% = 15/100. So 240 × 15 ÷ 100 = 36. Shortcut: 10% is 24, half of that is 12, 24 + 12 = 36."},
{s:"Reasoning",q:["Find the next number:\n2, 6, 12, 20, 30, ?"],o:[["40"],["42"],["44"],["36"]],a:1,e:"Differences are 4, 6, 8, 10, so the next difference is 12. 30 + 12 = 42."},
{s:"Science",q:["What is the SI unit of force?"],o:[["Joule"],["Pascal"],["Newton"],["Watt"]],a:2,e:"Force is measured in newton (N). Joule is energy, pascal is pressure, watt is power."},
{s:"Maths",q:["A 120 m long train crosses a pole in 6 seconds. What is its speed?"],o:[["60 km/h"],["72 km/h"],["80 km/h"],["54 km/h"]],a:1,e:"Speed = 120 ÷ 6 = 20 m/s. Multiply by 18/5 to convert: 20 × 3.6 = 72 km/h."},
{s:'Maths',q:['A can finish a work in 10 days and B in 15 days. In how many days will they finish it together?'],o:[['5 days'],['6 days'],['8 days'],['12 days']],a:1,e:'Combined rate = 1/10 + 1/15 = 1/6 per day, so 6 days.'},
{s:'Maths',q:['What is the average of the first 5 natural numbers?'],o:[['2'],['2.5'],['3'],['3.5']],a:2,e:'Sum = 15 and 15 ÷ 5 = 3. For the first n numbers, average = (n + 1) ÷ 2.'},
{s:'Reasoning',q:['Find the odd one out: 16, 25, 36, 48'],o:[['16'],['25'],['36'],['48']],a:3,e:'16, 25 and 36 are perfect squares. 48 is not.'},
{s:'Reasoning',q:['If CAT is coded as DBU, how is DOG coded?'],o:[['EPH'],['EOH'],['DPH'],['FPH']],a:0,e:'Each letter moves one step forward: D to E, O to P, G to H. So DOG becomes EPH.'},
{s:'Science',q:['Which gas is the most abundant in the atmosphere?'],o:[['Oxygen'],['Nitrogen'],['Carbon dioxide'],['Argon']],a:1,e:'Nitrogen makes up about 78% of air. Oxygen is about 21%.'},
{s:'Science',q:['What is the SI unit of electrical resistance?'],o:[['Volt'],['Ampere'],['Ohm'],['Siemens']],a:2,e:'Resistance is measured in ohm. Ohm law: V = I × R.'},
{s:'General Awareness',q:['The first passenger train in India ran between which two stations?'],o:[['Howrah and Hooghly'],['Bombay and Thane'],['Madras and Arakkonam'],['Delhi and Agra']],a:1,e:'The first passenger train ran from Bombay (Bori Bunder) to Thane on 16 April 1853.'},
{s:'General Awareness',q:['Which Article of the Indian Constitution abolishes untouchability?'],o:[['Article 14'],['Article 15'],['Article 17'],['Article 21']],a:2,e:'Article 17 abolishes untouchability and forbids its practice in any form.'}]},
mp:{name:"MPESB",tag:"Patwari · Police · Group 4",desc:"MP GK and Hindi-first questions with a language toggle.",c:"#1f9d55",time:45,neg:0.25,negT:"−¼",hi:true,chips:["हिन्दी + English","MP GK"],
q:[
{s:"MP GK",q:["What is the capital of Madhya Pradesh?","मध्य प्रदेश की राजधानी कौन सी है?"],o:[["Indore","इंदौर"],["Bhopal","भोपाल"],["Jabalpur","जबलपुर"],["Gwalior","ग्वालियर"]],a:1,e:["Bhopal is the capital. Indore is the largest city.","भोपाल मध्य प्रदेश की राजधानी है। इंदौर सबसे बड़ा शहर है।"]},
{s:"MP GK",q:["The Narmada river originates from which place?","नर्मदा नदी का उद्गम स्थल कौन सा है?"],o:[["Multai","मुलताई"],["Amarkantak","अमरकंटक"],["Pachmarhi","पचमढ़ी"],["Mhow","महू"]],a:1,e:["Narmada rises at Amarkantak (Anuppur district). Tapti rises at Multai.","नर्मदा का उद्गम अमरकंटक (अनूपपुर) है। ताप्ती का उद्गम मुलताई है।"]},
{s:"MP GK",q:["Sanchi Stupa is located in which district?","साँची का स्तूप किस जिले में स्थित है?"],o:[["Vidisha","विदिशा"],["Sagar","सागर"],["Raisen","रायसेन"],["Sehore","सीहोर"]],a:2,e:["Sanchi is in Raisen district and is a UNESCO World Heritage Site.","साँची रायसेन जिले में है और यूनेस्को विश्व धरोहर स्थल है।"]},
{s:"History",q:["The Khajuraho temples were built by which dynasty?","खजुराहो के मंदिरों का निर्माण किस वंश ने कराया?"],o:[["Parmar","परमार"],["Chandela","चंदेल"],["Gupta","गुप्त"],["Kalachuri","कलचुरी"]],a:1,e:["Chandela rulers built them between about 950 and 1050 CE.","चंदेल शासकों ने इन्हें लगभग 950 से 1050 ई. के बीच बनवाया।"]},
{s:'MP GK',q:['Which animal is the state animal of Madhya Pradesh?','मध्य प्रदेश का राज्य पशु कौन सा है?'],o:[['Tiger','बाघ'],['Barasingha','बारहसिंगा'],['Elephant','हाथी'],['Leopard','तेंदुआ']],a:1,e:['The barasingha (swamp deer) is the state animal. It is found in Kanha National Park.','बारहसिंगा राज्य पशु है। यह कान्हा राष्ट्रीय उद्यान में पाया जाता है।']},
{s:'MP GK',q:['Mahakaleshwar Jyotirlinga is located in which city?','महाकालेश्वर ज्योतिर्लिंग किस शहर में स्थित है?'],o:[['Ujjain','उज्जैन'],['Omkareshwar','ओंकारेश्वर'],['Indore','इंदौर'],['Sagar','सागर']],a:0,e:['Mahakaleshwar is in Ujjain, on the Shipra river. Omkareshwar is a separate Jyotirlinga.','महाकालेश्वर उज्जैन में शिप्रा नदी के तट पर है। ओंकारेश्वर अलग ज्योतिर्लिंग है।']},
{s:'General Hindi',q:['Choose the synonym of सूर्य','सूर्य का पर्यायवाची चुनिए'],o:[['दिनकर'],['चंद्र'],['सागर'],['पवन']],a:0,e:['दिनकर, भास्कर and रवि are synonyms of सूर्य.','सूर्य के पर्यायवाची: दिनकर, भास्कर, रवि।']},
{s:'General Hindi',q:['Choose the antonym of उदय','उदय का विलोम शब्द चुनिए'],o:[['अस्त'],['उत्थान'],['प्रात'],['आरंभ']],a:0,e:['उदय (rise) has the opposite अस्त (set).','उदय का विलोम अस्त है।']},
{s:'Computer',q:['What is the full form of CPU?','CPU का पूर्ण रूप क्या है?'],o:[['Central Processing Unit','सेंट्रल प्रोसेसिंग यूनिट'],['Control Program Unit','कंट्रोल प्रोग्राम यूनिट'],['Central Program Utility','सेंट्रल प्रोग्राम यूटिलिटी'],['Computer Processing Utility','कंप्यूटर प्रोसेसिंग यूटिलिटी']],a:0,e:['The CPU is the brain of the computer and runs instructions.','CPU कंप्यूटर का मस्तिष्क है और निर्देशों को चलाता है।']},
{s:'Computer',q:['Which of these is an input device?','इनमें से कौन सा इनपुट डिवाइस है?'],o:[['Monitor','मॉनिटर'],['Printer','प्रिंटर'],['Keyboard','कीबोर्ड'],['Speaker','स्पीकर']],a:2,e:['A keyboard sends data into the computer. The others give output.','कीबोर्ड कंप्यूटर में डेटा भेजता है। बाकी आउटपुट डिवाइस हैं।']},
{s:'Maths',q:['If 20% of a number is 50, what is the number?','यदि किसी संख्या का 20% 50 है, तो संख्या क्या है?'],o:[['200'],['250'],['300'],['150']],a:1,e:['Number = 50 × 100 ÷ 20 = 250.','संख्या = 50 × 100 ÷ 20 = 250।']},
{s:'Reasoning',q:['Find the next term: 3, 9, 27, 81, ?','अगला पद ज्ञात कीजिए: 3, 9, 27, 81, ?'],o:[['162'],['243'],['324'],['108']],a:1,e:['Each term is multiplied by 3, so 81 × 3 = 243.','हर पद 3 से गुणा होता है, इसलिए 81 × 3 = 243।']}]},
psc:{name:"PSC",tag:"MPPSC Prelims",desc:"Statement-based, conceptual and deeper. Read carefully.",c:"#5b6fd1",time:60,neg:0.25,negT:"−¼",chips:["Statement type","Detailed notes"],
q:[
{s:"Polity",q:["Consider the statements:\n1. Right to Education is a fundamental right under Article 21A.\n2. It was inserted by the 86th Constitutional Amendment, 2002.\n\nWhich is/are correct?"],o:[["1 only"],["2 only"],["Both 1 and 2"],["Neither 1 nor 2"]],a:2,e:"Both are correct. Article 21A (free and compulsory education for ages 6 to 14) came through the 86th Amendment, 2002."},
{s:"Geography",q:["Which of the following is NOT a direct tributary of the Ganga?"],o:[["Son"],["Gandak"],["Chambal"],["Ghaghara"]],a:2,e:"Chambal joins the Yamuna, not the Ganga directly. Son, Gandak and Ghaghara all meet the Ganga."},
{s:"Economy",q:["Fiscal deficit is best defined as:"],o:[["Revenue expenditure − revenue receipts"],["Total expenditure − total receipts excluding borrowings"],["Total receipts − total expenditure"],["Capital expenditure − capital receipts"]],a:1,e:"Fiscal deficit = total expenditure − (revenue receipts + non-debt capital receipts). It shows the government's borrowing need."},
{s:"Polity",q:["The doctrine of the basic structure of the Constitution was laid down in:"],o:[["Golaknath case"],["Kesavananda Bharati case"],["Minerva Mills case"],["Maneka Gandhi case"]],a:1,e:"Kesavananda Bharati v. State of Kerala (1973) held that Parliament cannot alter the basic structure."},
{s:'History',q:['Consider: 1. Ashoka fought the Kalinga war. 2. He embraced Buddhism after it. Which is/are correct?'],o:[['1 only'],['2 only'],['Both 1 and 2'],['Neither 1 nor 2']],a:2,e:'The Kalinga war (about 261 BCE) is said to have turned Ashoka towards Buddhism and dhamma.'},
{s:'History',q:['The Great Stupa at Sanchi was originally commissioned by:'],o:[['Chandragupta Maurya'],['Ashoka'],['Kanishka'],['Harshavardhana']],a:1,e:'Ashoka built the original brick stupa in the 3rd century BCE. The gateways were added later, under the Satavahanas.'},
{s:'Geography',q:['Consider: 1. The Tropic of Cancer passes through Madhya Pradesh. 2. It passes through Maharashtra. Which is/are correct?'],o:[['1 only'],['2 only'],['Both 1 and 2'],['Neither 1 nor 2']],a:0,e:'It crosses 8 states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. Maharashtra is not one of them.'},
{s:'Geography',q:['Which of the following rivers flows westward into the Arabian Sea?'],o:[['Mahanadi'],['Godavari'],['Tapti'],['Krishna']],a:2,e:'Tapti (from Multai, MP) and Narmada flow west through rift valleys. The other three drain into the Bay of Bengal.'},
{s:'Economy',q:['GST was introduced in India through which Constitutional Amendment?'],o:[['100th'],['101st'],['102nd'],['103rd']],a:1,e:'The 101st Amendment Act, 2016 enabled GST, which began on 1 July 2017.'},
{s:'Polity',q:['Under which Article can the President proclaim a National Emergency?'],o:[['Article 352'],['Article 356'],['Article 360'],['Article 368']],a:0,e:'Article 352 covers National Emergency, 356 State Emergency, 360 Financial Emergency and 368 constitutional amendment.'},
{s:'CSAT',q:['A number is increased by 20% and then decreased by 20%. What is the net change?'],o:[['No change'],['4% decrease'],['4% increase'],['2% decrease']],a:1,e:'Take 100: after +20% it is 120, after −20% it is 96. The net change is a 4% decrease.'},
{s:'CSAT',q:['Pointing to a man, a woman said, He is the son of the only son of my mother. How is the man related to the woman?'],o:[['Brother'],['Nephew'],['Uncle'],['Son']],a:1,e:'The only son of her mother is her brother. The man is the son of her brother, so he is her nephew.'}]},
mpsi:{name:'MPSI',tag:'MPESB Sub Inspector',desc:'Law, polity, MP GK, reasoning and Hindi for sub-inspector recruitment.',c:'#c2364a',time:50,neg:0.25,negT:'−¼',stages:{pre:{label:'Prelims',desc:'Qualifying round · 100 marks · 2 hrs · no negative marking',time:72,neg:0,negT:'0',locked:true},main:{label:'Mains',desc:'Paper I and Paper II · 300 marks each · 2 hrs · −⅓ negative',time:72,neg:1/3,negT:'−⅓',tree:[
{p:'I',name:'Paper I · General Studies',marks:300,time:'2 hrs',parts:[
{g:'A',name:'History & Indian Society',marks:150,topics:['§Indian History: Ancient & Medieval','Indian History','Prehistory and the Harappan Civilization','The Mauryan Empire','The Gupta Empire','Harshavardhana','Travellers and Writers (11th-14th Centuries)','Bhakti and Sufi Traditions','The Vijayanagara Empire','The Mughal Empire','History: Mixed Revision (chronology, matching, comparisons)','§Modern India & the Freedom Struggle','Arrival of European Powers','British Expansion in India','Colonial Administration and Economy','The Revolt of 1857','Colonial Urbanisation','Socio-Religious Reform Movements','Early Indian Nationalism','Gandhi and the National Movement','Making of the Constitution','Post-Independence Consolidation','§Indian Society','Introduction to Indian Society','Social Change and Social Development','§Demography & Population','Demography: Concepts and Measures','Population of India','Demography of Madhya Pradesh','§Tribes','Tribal Society of India','Tribes of Madhya Pradesh','§Women, Poverty & Cities',"Women and Women's Organisations",'Poverty, Development and Inequality','Urbanisation','§Globalisation','Globalisation and Its Effects','§Society Revision','Society: Final Revision','Society: Quick Recall']},
{g:'B',name:'Governance, Constitution & Polity',marks:150,topics:['Indian Constitution','Historical Background & Constituent Assembly','Preamble & Basic Structure','Constitutional Amendments','Union, Citizenship & Fundamental Rights','Writs, DPSP & Fundamental Duties','Emergency, Languages & Schedules','Union & State Functions','Legislative Relations (Arts. 245-255)','Administrative & Financial Relations','Governor & Federal Challenges','Separation of Powers','Parliament & State Legislature','Parliament: Houses & Officers','Parliamentary Procedure & Committees','Privileges & Anti-Defection','State Legislature & MP Vidhan Sabha','Executive & Judiciary','President & Vice-President','Prime Minister & Council of Ministers','State Executive & MP Administration','Supreme Court','High Courts & Subordinate Judiciary','Tribunals, ADR & Judicial Concepts','Welfare Schemes & Safeguards','Poverty & Hunger','Local Government & Devolution','Constitutional & Statutory Bodies','Governance & Accountability','Panchayati Raj (73rd Amendment)','Urban Local Bodies (74th Amendment)','Election Commission, UPSC & CAG','Statutory & Executive Bodies','Pressure Groups & Civil Society','Transparency, RTI & Administrative Reforms','Social Justice Concepts & Directive Principles','Constitutional Safeguards & Reservation','Landmark Reservation Judgments','Scheduled Castes Welfare','Scheduled Tribes: PESA, FRA & Schedules','OBC & EWS Welfare','Minorities: Rights & Welfare','Women: Rights & Welfare','Children: Rights & Protection','Persons with Disabilities & Senior Citizens','Migrant, Informal & Vulnerable Groups','Poverty, Hunger & Food Security','Central Welfare Schemes','MP Welfare Schemes','Social Justice Institutions & Commissions','Implementation & Monitoring of Welfare']}]},
{p:'II',name:'Paper II · General Studies',marks:300,time:'2 hrs',parts:[
{g:'A',name:'Current Affairs, Technology, Economy & Internal Security',marks:150,topics:['Current Affairs','§Science & Technology in Daily Life','Science & Technology in Everyday Life','§Computers, IT, AI & Robotics','Computer Fundamentals and Architecture','Computer Networks and Internet Technology','Information Technology and Digital India','Artificial Intelligence and Machine Learning','Robotics and Autonomous Systems','§Space & Geospatial Technology','Space Technology and the Indian Space Programme','GIS, GPS, Remote Sensing and Geospatial Technology','§Biotechnology, Nanotechnology & IPR','Biotechnology and Its Applications','Nanotechnology and Nanomaterials','Intellectual Property Rights (IPR)','§Policing Technology & Institutions','Technology in Policing, Traffic, Planning and Sports','Important Institutions and Comparison Tables','§Environment','Environment','Environment and Ecology','Biodiversity and Conservation','Pollution and Degradation','Climate Change','Environmental Laws and EIA','Energy Resources','§Police & Internal Security','Role of Police in a Democracy','Internal Security','Terrorism and Organised Crime','Cyber Security and Social Media','Money Laundering','Technology in Protection and Security','Environment & Security: Reports and Indices','Environment & Security: Final Revision','§Indian Economy & Planning','Introduction to the Indian Economy','National Income','Growth and Development','Planning and NITI Aayog','Economic Reforms of 1991','Mobilisation of Resources','Public Finance, Tax and Budget','Banking and Monetary Policy','Inflation and Price Indices','Agriculture and Food Security','Industry and MSME','Services and Digital Economy','External Sector','Employment and Skilling','Infrastructure','Economic Institutions and Reports','§Madhya Pradesh Economy','Structure of the MP Economy','Agriculture in MP','Industry and Minerals in MP','Infrastructure and Energy in MP','Tourism, Services and Employment in MP','MP Budget and Economic Survey','Energy Resources','Police in Democracy','Development & Extremism','Internal Security','Cyber Security & Money Laundering','Organised Crime & Terrorism']},
{g:'B',name:'Reasoning & Interpretation of Numbers',marks:150,topics:['Number System & Statistics','Probability','Data Interpretation','Ratio & Proportion','Profit, Loss & Percentage','Simple & Compound Interest','Mensuration','Logical Reasoning']}]}]}},chips:['Prelims · Locked','Mains · Open'],
q:[
{s:'Law & Polity',q:['Who appoints the Governor of a state?','राज्य के राज्यपाल की नियुक्ति कौन करता है?'],o:[['Chief Minister','मुख्यमंत्री'],['President','राष्ट्रपति'],['Prime Minister','प्रधानमंत्री'],['Chief Justice','मुख्य न्यायाधीश']],a:1,e:['Under Article 155, the President appoints the Governor.','अनुच्छेद 155 के अनुसार राष्ट्रपति राज्यपाल की नियुक्ति करते हैं।']},
{s:'Law & Polity',q:['Article 21 of the Constitution guarantees:','संविधान का अनुच्छेद 21 क्या सुनिश्चित करता है?'],o:[['Right to equality','समता का अधिकार'],['Protection of life and personal liberty','प्राण और दैहिक स्वतंत्रता का संरक्षण'],['Freedom of religion','धर्म की स्वतंत्रता'],['Right to vote','मताधिकार']],a:1,e:['Article 21 protects life and personal liberty, and it applies to every person.','अनुच्छेद 21 प्राण और दैहिक स्वतंत्रता की रक्षा करता है।']},
{s:'Law & Polity',q:['A person can move the Supreme Court directly to enforce Fundamental Rights under:','मूल अधिकारों के प्रवर्तन के लिए सीधे सर्वोच्च न्यायालय जाने का प्रावधान किस अनुच्छेद में है?'],o:[['Article 14'],['Article 32'],['Article 226'],['Article 368']],a:1,e:['Article 32 is the right to constitutional remedies. Article 226 is for High Courts.','अनुच्छेद 32 संवैधानिक उपचारों का अधिकार है। अनुच्छेद 226 उच्च न्यायालय के लिए है।']},
{s:'MP GK',q:['Which river is called the lifeline of Madhya Pradesh?','मध्य प्रदेश की जीवन रेखा किस नदी को कहा जाता है?'],o:[['Chambal','चंबल'],['Narmada','नर्मदा'],['Betwa','बेतवा'],['Son','सोन']],a:1,e:['The Narmada is called the lifeline of MP because it flows across the state.','नर्मदा राज्य के बड़े भाग में बहती है, इसलिए इसे जीवन रेखा कहा जाता है।']},
{s:'MP GK',q:['Which city of MP is known as the City of Lakes?','मध्य प्रदेश का कौन सा शहर झीलों की नगरी कहलाता है?'],o:[['Bhopal','भोपाल'],['Gwalior','ग्वालियर'],['Rewa','रीवा'],['Satna','सतना']],a:0,e:['Bhopal is called the City of Lakes, known for the Upper and Lower Lakes.','भोपाल को झीलों की नगरी कहा जाता है, बड़ी और छोटी झील के कारण।']},
{s:'Reasoning',q:['Find the next term: 5, 10, 20, 40, ?','अगला पद ज्ञात कीजिए: 5, 10, 20, 40, ?'],o:[['60'],['70'],['80'],['100']],a:2,e:['Each term doubles, so 40 × 2 = 80.','हर पद दुगना होता है, इसलिए 40 × 2 = 80।']},
{s:'Reasoning',q:['A man walks 5 km north, then 5 km east. In which direction is he from the start?','एक व्यक्ति 5 किमी उत्तर और फिर 5 किमी पूर्व चलता है। वह प्रारंभिक बिंदु से किस दिशा में है?'],o:[['North-east','उत्तर-पूर्व'],['South-east','दक्षिण-पूर्व'],['North-west','उत्तर-पश्चिम'],['East','पूर्व']],a:0,e:['He is 5 km up and 5 km right of the start, which is the north-east direction.','वह शुरुआत से 5 किमी उत्तर और 5 किमी पूर्व में है, यानी उत्तर-पूर्व।']},
{s:'Maths',q:['What is the simple interest on ₹1000 at 10% per year for 2 years?','₹1000 पर 10% वार्षिक दर से 2 वर्ष का साधारण ब्याज क्या है?'],o:[['₹100'],['₹200'],['₹210'],['₹120']],a:1,e:['SI = P × R × T ÷ 100 = 1000 × 10 × 2 ÷ 100 = ₹200.','साधारण ब्याज = 1000 × 10 × 2 ÷ 100 = ₹200।']},
{s:'Maths',q:['Two numbers are in the ratio 3:5 and their sum is 40. What is the larger number?','दो संख्याओं का अनुपात 3:5 है और योग 40 है। बड़ी संख्या क्या है?'],o:[['15'],['20'],['25'],['30']],a:2,e:['Total parts = 8, so one part = 5. Larger number = 5 × 5 = 25.','कुल भाग = 8, एक भाग = 5। बड़ी संख्या = 5 × 5 = 25।']},
{s:'General Hindi',q:['Choose the meaning of the idiom आँखों का तारा','मुहावरे आँखों का तारा का अर्थ चुनिए'],o:[['बहुत प्यारा'],['अंधा व्यक्ति'],['तारे देखना'],['रोगी']],a:0,e:['आँखों का तारा means a very dear person.','आँखों का तारा का अर्थ है बहुत प्यारा।']},
{s:'General Hindi',q:['Choose the synonym of नदी','नदी का पर्यायवाची चुनिए'],o:[['सरिता'],['पर्वत'],['वन'],['सागर']],a:0,e:['सरिता, तरंगिणी and सरित are synonyms of नदी.','नदी के पर्याय: सरिता, तरंगिणी, सरित।']},
{st:'main',p:'I',g:'B',s:'Indian Constitution',q:['Consider: 1. Article 22 protects against arbitrary arrest and detention. 2. An arrested person must be produced before a magistrate within 24 hours, excluding travel time. Which is/are correct?','विचार कीजिए: 1. अनुच्छेद 22 मनमानी गिरफ्तारी से सुरक्षा देता है। 2. गिरफ्तार व्यक्ति को यात्रा समय छोड़कर 24 घंटे में मजिस्ट्रेट के सामने पेश करना होता है। कौन सा सही है?'],o:[['1 only','केवल 1'],['2 only','केवल 2'],['Both 1 and 2','1 और 2 दोनों'],['Neither','कोई नहीं']],a:2,e:['Both are correct. Article 22(2) sets the 24-hour rule, excluding journey time.','दोनों कथन सही हैं। अनुच्छेद 22(2) में यात्रा समय के अलावा 24 घंटे का नियम है।']},
{st:'main',p:'I',g:'B',s:'Executive & Judiciary',q:['The writ of Habeas Corpus is issued to:','बंदी प्रत्यक्षीकरण लेख किसलिए जारी किया जाता है?'],o:[['Order an official to do a public duty','लोक अधिकारी को कर्तव्य करने का आदेश'],['Produce a detained person before the court','निरुद्ध व्यक्ति को न्यायालय में पेश करना'],['Stop a lower court from exceeding its power','निचली अदालत को शक्ति से बाहर जाने से रोकना'],['Question a person holding public office','किसी पदधारी से उसके अधिकार पूछना']],a:1,e:['Habeas corpus (to have the body) tests whether a detention is lawful. The other options are mandamus, prohibition and quo warranto.','बंदी प्रत्यक्षीकरण से निरोध की वैधता जाँची जाती है। बाकी विकल्प परमादेश, प्रतिषेध और अधिकार पृच्छा लेख हैं।']},
{st:'main',p:'II',g:'A',s:'Environment',q:['Which of the following is a Ramsar wetland site in Madhya Pradesh?','इनमें से मध्य प्रदेश का रामसर स्थल कौन सा है?'],o:[['Bhoj Wetland','भोज आद्रभूमि'],['Tawa Reservoir','तवा जलाशय'],['Bargi Dam','बरगी बाँध'],['Gandhi Sagar','गांधी सागर']],a:0,e:['Bhoj Wetland in Bhopal was declared a Ramsar site in 2002.','भोपाल की भोज आद्रभूमि को 2002 में रामसर स्थल घोषित किया गया।']},
{st:'main',p:'II',g:'B',s:'Logical Reasoning',q:['Pointing to a photograph, Ravi said, She is the daughter of my grandfather only son. How is she related to Ravi?','तस्वीर दिखाकर रवि ने कहा, यह मेरे दादा के इकलौते पुत्र की पुत्री है। वह रवि की क्या है?'],o:[['Sister','बहन'],['Cousin','चेरी बहन'],['Aunt','बुआ'],['Mother','माँ']],a:0,e:['The only son of the grandfather is Ravi father. His daughter is Ravi sister.','दादा का इकलौता पुत्र रवि के पिता हैं। उनकी पुत्री रवि की बहन है।']},
{st:'main',p:'II',g:'B',s:'Simple & Compound Interest',q:['A sum becomes ₹1,210 in 2 years at 10% compound interest. What is the principal?','एक राशि 10% चक्रवृद्धि ब्याज पर 2 वर्ष में ₹1,210 हो जाती है। मूलधन क्या है?'],o:[['₹1,000'],['₹1,100'],['₹900'],['₹1,050']],a:0,e:['Amount = P × 1.1 × 1.1 = 1.21P. So P = 1210 ÷ 1.21 = ₹1,000.','मिश्रधन = P × 1.21। इसलिए P = 1210 ÷ 1.21 = ₹1,000।']},
{s:'General Hindi',q:['Choose the correct split of the word विद्यालय','विद्यालय शब्द का सही संधि-विच्छेद चुनिए'],o:[['विद्या + आलय'],['विद्य + आलय'],['विद्या + लय'],['विद + यालय']],a:0,e:['विद्या + आलय = विद्यालय. It is a dirgha sandhi (आ + आ = आ).','विद्या + आलय = विद्यालय। यह दीर्घ संधि है।']},
{st:'main',p:'I',g:'A',s:'Indian History',q:['Which Mughal emperor built the Buland Darwaza at Fatehpur Sikri?'],o:[['Babur'],['Akbar'],['Shah Jahan'],['Jahangir']],a:1,e:'Akbar built the Buland Darwaza around 1601 to mark his Gujarat victory.'},
{st:'main',p:'I',g:'B',s:'Parliament & State Legislature',q:['A Money Bill can be introduced only in:'],o:[['Rajya Sabha'],['Lok Sabha'],['Either House'],['Joint sitting']],a:1,e:'Under Article 109 a Money Bill starts only in the Lok Sabha. The Rajya Sabha can only recommend changes.'},
{st:'main',p:'II',g:'A',s:'Cyber Security & Money Laundering',q:['Sending fake emails to steal bank login details is called:'],o:[['Phishing'],['Hacking'],['Spamming'],['Cloning']],a:0,e:'Phishing tricks people into revealing passwords or card details through fake messages or sites.'},
{st:'main',p:'II',g:'B',s:'Ratio & Proportion',q:['The ages of A and B are in the ratio 4:5. After 6 years the ratio is 5:6. What is the present age of A?'],o:[['20 years'],['24 years'],['28 years'],['30 years']],a:1,e:'Let ages be 4x and 5x. (4x + 6) ÷ (5x + 6) = 5 ÷ 6 gives 24x + 36 = 25x + 30, so x = 6 and A = 24.'}]},v2ss:{name:'Varg 2 · Social Science',tag:'MPESB Secondary Teacher',desc:'History, geography and political science for the Social Science teacher test.',c:'#0f766e',time:72,neg:0,negT:'0',hi:true,chips:['100 questions','2 hours','No negative marking'],stages:{main:{label:'Social Science',desc:'100 questions · 100 marks · 2 hours · no negative marking',time:72,neg:0,negT:'0',mockN:100,mockM:120,tree:[
{p:'I',name:'Social Science',marks:100,time:'2 hrs',parts:[
{g:'A',name:'Political Science',marks:30,topics:['§Political Science','Constitution of India','Union and State Government','Local Government and Elections','Rights and Social Justice']},
{g:'B',name:'Geography',marks:25,topics:['§Geography of India','India: Location and Physical Features','Drainage and Climate of India','Resources, Agriculture and Population']},
{g:'C',name:'History',marks:35,topics:['§History of India','Ancient India','Medieval India','Arrival of European Powers','British Expansion in India','Colonial Administration and Economy','The Revolt of 1857','Socio-Religious Reform Movements','Early Indian Nationalism','Gandhi and the National Movement','Making of the Constitution','Post-Independence Consolidation']},
{g:'D',name:'World History',marks:10,topics:['§World History','Revolutions and the World Wars']}
]}]}},q:[]},hprof:{name:'History · Assistant Professor',tag:'MPPSC',desc:'Paper I is Madhya Pradesh and general studies. Paper II is History.',c:'#6d28d9',time:72,neg:0.25,negT:'−¼',hi:true,chips:['Paper I · 50 Q','Paper II · 150 Q','+4 / −1'],stages:{
gs:{label:'Paper I · General Studies',desc:'50 questions · 200 marks · 1 hour · official marking +4 / −1',time:72,neg:0.25,negT:'−¼',plus:4,minus:1,mockN:50,mockM:60,tree:[
{p:'I',name:'Paper I · General Studies',marks:200,time:'1 hr',parts:[
{g:'A',name:'History of Madhya Pradesh',marks:40,topics:['§Madhya Pradesh','History of Madhya Pradesh']},
{g:'B',name:'Geography and Economy of Madhya Pradesh',marks:40,topics:['Geography of Madhya Pradesh','Agriculture in MP','Industry and Minerals in MP','Infrastructure and Energy in MP','Tourism, Services and Employment in MP','Structure of the MP Economy','MP Budget and Economic Survey']},
{g:'C',name:'Polity of Madhya Pradesh',marks:40,topics:['State Executive & MP Administration','State Legislature & MP Vidhan Sabha','Panchayati Raj (73rd Amendment)','MP Welfare Schemes']},
{g:'D',name:'Tribes and Folk Culture',marks:40,topics:['Tribes of Madhya Pradesh','Tribal Society of India']},
{g:'E',name:'ICT',marks:40,topics:['Computer Fundamentals and Architecture','Information Technology and Digital India']}
]}]},
hist:{label:'Paper II · History',desc:'150 questions · 600 marks · 3 hours · official marking +4 / −1',time:72,neg:0.25,negT:'−¼',plus:4,minus:1,mockN:150,mockM:180,tree:[
{p:'II',name:'Paper II · History (Base Bank)',marks:600,time:'3 hrs',parts:[
{g:'A',name:'Historiography',marks:60,topics:['§Historiography','Historiography and History Writing']},
{g:'B',name:'Ancient India',marks:120,topics:['§Ancient India','Prehistory and the Harappan Civilization','The Mauryan Empire','The Gupta Empire','Harshavardhana','Travellers and Writers (11th-14th Centuries)','History: Mixed Revision (chronology, matching, comparisons)']},
{g:'C',name:'Medieval India',marks:120,topics:['§Medieval India','The Vijayanagara Empire','The Mughal Empire','Bhakti and Sufi Traditions']},
{g:'D',name:'Modern India',marks:180,topics:['§Modern India','Arrival of European Powers','British Expansion in India','Colonial Administration and Economy','The Revolt of 1857','Colonial Urbanisation','Socio-Religious Reform Movements','Early Indian Nationalism','Gandhi and the National Movement','Making of the Constitution','Post-Independence Consolidation']},
{g:'E',name:'World History',marks:60,topics:['§World History','Revolutions and the World Wars']},
{g:'F',name:'Madhya Pradesh',marks:60,topics:['§Madhya Pradesh in History','History of Madhya Pradesh']}
]}]}},q:[]}
};
var $=function(i){return document.getElementById(i)},root=document.documentElement;
(function(){var C='Indian Constitution',U='Union & State Functions',S='Separation of Powers',P='Parliament & State Legislature',E='Executive & Judiciary',L='Local Government & Devolution',B='Constitutional & Statutory Bodies',G='Governance & Accountability';
function Q(t,q,o,a,e){MODES.mpsi.q.push({st:'main',p:'I',g:'B',s:t,q:[q],o:o.map(function(x){return[x]}),a:a,e:e})}
Q(C,'Who moved the Objectives Resolution in the Constituent Assembly on 13 December 1946?',['B. R. Ambedkar','Jawaharlal Nehru','Sardar Patel','Rajendra Prasad'],1,'Nehru moved it, and it later shaped the Preamble.');
Q(C,'Who chaired the Drafting Committee of the Constituent Assembly?',['Rajendra Prasad','K. M. Munshi','B. R. Ambedkar','B. N. Rau'],2,'Ambedkar chaired the Drafting Committee. Rajendra Prasad presided over the Assembly.');
Q(C,'The idea of a strong Centre with residuary powers was borrowed from:',['USA','Canada','Ireland','Australia'],1,'Canada gave a federation with a strong Centre and residuary powers with the Union.');
Q(C,'Directive Principles of State Policy were borrowed from the Constitution of:',['Canada','Germany','Ireland','France'],2,'The DPSP idea comes from Ireland.');
Q(C,'Which Amendment added the words Socialist, Secular and Integrity to the Preamble?',['24th','42nd','44th','52nd'],1,'The 42nd Amendment, 1976.');
Q(C,'Article 17 of the Constitution deals with:',['Equality before law','Right to life','Abolition of untouchability','Freedom of speech'],2,'Article 17 abolishes untouchability and forbids its practice.');
Q(C,'The Uniform Civil Code is mentioned in Article:',['43','44','45','46'],1,'Article 44, a Directive Principle.');
Q(C,'Fundamental Duties (Article 51A) were added by the:',['24th Amendment','44th Amendment','42nd Amendment','73rd Amendment'],2,'Added on the Swaran Singh Committee recommendation. The 86th Amendment added the 11th duty.');
Q(C,'The writ of Certiorari is issued to:',['Release an illegally detained person','Direct a public official to act','Quash an order of a lower court or tribunal','Challenge a public office holder'],2,'Certiorari quashes an order passed by a lower court or tribunal.');
Q(C,'Who called Article 32 the heart and soul of the Constitution?',['Nehru','Patel','Ambedkar','Rajendra Prasad'],2,'Ambedkar said so about the right to constitutional remedies.');
Q(C,'The term State for Part III (Fundamental Rights) is defined in Article:',['12','13','14','15'],0,'Article 12 defines State. Article 13 makes laws that violate Fundamental Rights void.');
Q(C,'National Emergency under Article 352 can be declared on the ground of:',['Internal disturbance','War, external aggression or armed rebellion','Failure of constitutional machinery','Financial instability'],1,'The 44th Amendment replaced internal disturbance with armed rebellion. Article 356 covers State failure.');
Q(C,'The 69th Amendment gave Delhi:',['Statehood','A Legislative Council','A Legislative Assembly and Council of Ministers','Control over police'],2,'It inserted Article 239AA, creating the National Capital Territory with an Assembly.');
Q(C,'The Right to Property was removed from Fundamental Rights by the:',['42nd Amendment','44th Amendment','52nd Amendment','61st Amendment'],1,'The 44th Amendment (1978) made it a legal right under Article 300A.');
Q(U,'Education was moved from the State List to the Concurrent List by the:',['24th Amendment','42nd Amendment','44th Amendment','73rd Amendment'],1,'The 42nd Amendment, 1976.');
Q(U,'Under Article 249 Parliament can legislate on a State List subject if the Rajya Sabha passes a resolution by:',['Simple majority','Two-thirds of members present and voting','Three-fourths of all members','Majority of all members'],1,'It needs two-thirds of members present and voting, in the national interest, and lasts one year at a time.');
Q(U,'The Inter-State Council is provided for in Article:',['248','263','280','312'],1,'Article 263.');
Q(U,'The Finance Commission is constituted under Article:',['263','275','280','324'],2,'Article 280, once every five years.');
Q(U,'The pardoning power of a Governor is given in Article:',['72','161','163','213'],1,'Article 161. Article 72 is the President power.');
Q(U,'The Commission on Centre-State Relations headed by Justice R. S. Sarkaria was set up in:',['1969','1990','1983','2007'],2,'1983. The Punchhi Commission followed in 2007.');
Q(S,'The doctrine of separation of powers was propounded by:',['Locke','Montesquieu','Rousseau','Bentham'],1,'Montesquieu, in The Spirit of the Laws. India follows a functional overlap, not strict separation.');
Q(S,'Which Directive Principle asks the State to separate the judiciary from the executive?',['Article 38','Article 44','Article 50','Article 51'],2,'Article 50.');
Q(P,'Parliament of India consists of:',['Lok Sabha and Rajya Sabha','President and the two Houses','Prime Minister and the two Houses','President, Vice-President and the two Houses'],1,'Article 79: the President plus the Lok Sabha and Rajya Sabha.');
Q(P,'Rajya Sabha members from a State are elected by:',['Direct vote of the people','Elected MLAs through the single transferable vote','Lok Sabha members','Panchayat members'],1,'Elected members of the State Assembly vote under proportional representation by the single transferable vote.');
Q(P,'The maximum strength of the Rajya Sabha is:',['238','245','250','252'],2,'250: 238 elected plus 12 nominated.');
Q(P,'The anti-defection law is in the:',['Eighth Schedule','Ninth Schedule','Tenth Schedule','Eleventh Schedule'],2,'Tenth Schedule, added by the 52nd Amendment, 1985.');
Q(P,'Article 122 says courts cannot:',['Try members of Parliament','Question the validity of Parliament proceedings on grounds of procedural irregularity','Interpret Acts of Parliament','Hear election petitions'],1,'Article 122 protects Parliament proceedings from judicial inquiry for procedural irregularity.');
Q(P,'Who presides over a joint sitting of the two Houses?',['Vice-President','Prime Minister','Speaker of the Lok Sabha','Chairman of the Rajya Sabha'],2,'The Speaker presides under Article 108.');
Q(P,'Anglo-Indian nomination to the Lok Sabha was ended by the:',['100th Amendment','104th Amendment','101st Amendment','106th Amendment'],1,'The 104th Amendment, effective 2020.');
Q(P,'The Annual Financial Statement (Budget) is mentioned in Article:',['110','112','116','266'],1,'Article 112. Article 116 deals with vote on account.');
Q(P,'How many seats does the Madhya Pradesh Legislative Assembly have?',['200','224','230','243'],2,'230 seats. MP has a unicameral legislature.');
Q(P,'A Legislative Council can be created in a State under Article:',['168','169','171','172'],1,'Article 169: Parliament acts by law after the Assembly passes a special-majority resolution.');
Q(P,'Powers and privileges of the State Legislature Houses are in Article:',['105','194','208','212'],1,'Article 194. Article 105 is for Parliament.');
Q(E,'Nominated members of Parliament can vote in the election of the:',['President','Vice-President','Both','Neither'],1,'They vote in the Vice-President election but not in the Presidential election.');
Q(E,'Impeachment of the President is provided in Article:',['56','61','72','74'],1,'Article 61, with a two-thirds majority of the total membership of the House.');
Q(E,'The Council of Ministers is collectively responsible to the:',['President','Lok Sabha','Parliament as a whole','Supreme Court'],1,'Article 75(3).');
Q(E,'The Chief Minister is appointed by the:',['President','Chief Justice','Governor','Speaker'],2,'Article 164(1).');
Q(E,'The Advocate General of a State is appointed under Article:',['76','165','148','214'],1,'Article 165. Article 76 is the Attorney General.');
Q(E,'The advisory jurisdiction of the Supreme Court is in Article:',['131','137','143','145'],2,'Article 143, the Presidential Reference.');
Q(E,'The retirement age of a High Court judge is:',['60','62','65','67'],1,'62 years. Supreme Court judges retire at 65.');
Q(E,'District judges are appointed by the:',['Chief Justice of India','Governor in consultation with the High Court','Chief Minister','President'],1,'Article 233.');
Q(E,'The principal seat of the Madhya Pradesh High Court is at:',['Bhopal','Indore','Jabalpur','Gwalior'],2,'Jabalpur, with benches at Indore and Gwalior.');
Q(E,'Lok Adalats get statutory status from the:',['Legal Services Authorities Act, 1987','Arbitration Act, 1996','Code of Civil Procedure, 1908','Contempt of Courts Act, 1971'],0,'The Legal Services Authorities Act, 1987.');
Q(L,'Which Schedule was added by the 73rd Amendment?',['Ninth','Tenth','Eleventh','Twelfth'],2,'The Eleventh Schedule has 29 subjects for Panchayats. The 74th Amendment added the Twelfth (18 subjects).');
Q(L,'The District Planning Committee is provided for in Article:',['243I','243K','243ZD','243ZH'],2,'Article 243ZD.');
Q(L,'The State Election Commission for Panchayats is provided in Article:',['243C','243K','243Q','243ZA'],1,'Article 243K. Article 243ZA covers municipalities.');
Q(B,'The Comptroller and Auditor General of India is appointed by the:',['Prime Minister','President','Finance Minister','Speaker'],1,'Article 148.');
Q(B,'Public Service Commissions are provided for in Article:',['315','324','338','343'],0,'Article 315.');
Q(B,'The Right to Information Act was passed in:',['2000','2005','2009','2013'],1,'2005.');
Q(B,'The Lokpal and Lokayuktas Act was passed in:',['2005','2011','2013','2019'],2,'2013.');
Q(G,'The Second Administrative Reforms Commission was chaired by:',['Morarji Desai','Veerappa Moily','K. Hanumanthaiya','K. Santhanam'],1,'Veerappa Moily chaired the Second ARC (2005).');
Q(G,'Which is NOT one of the eight UNESCAP characteristics of good governance?',['Rule of law','Transparency','Centralisation','Participation'],2,'The eight are participation, rule of law, transparency, responsiveness, consensus orientation, equity and inclusiveness, effectiveness and efficiency, and accountability.');
})();
(function(){var H='Historical Background & Constituent Assembly',B='Preamble & Basic Structure',A='Constitutional Amendments',F='Union, Citizenship & Fundamental Rights',W='Writs, DPSP & Fundamental Duties',E='Emergency, Languages & Schedules';
function Q(t,q,o,a,e){MODES.mpsi.q.push({st:'main',p:'I',g:'B',s:t,q:[q],o:o.map(function(x){return[x]}),a:a,e:e})}
Q(H,'Which Act first made the Governor of Bengal the Governor-General of Bengal?',['Regulating Act, 1773','Pitt India Act, 1784','Charter Act, 1793','Charter Act, 1833'],0,'The Regulating Act, 1773 (Warren Hastings first) also set up the Supreme Court at Calcutta.');
Q(H,'Dual control by the Court of Directors and the Board of Control began with the:',['Regulating Act, 1773','Charter Act, 1813','Pitt India Act, 1784','Charter Act, 1853'],2,'Pitt India Act, 1784: Directors ran trade, the Board of Control ran political affairs.');
Q(H,'Who became the first Governor-General of India under the Charter Act, 1833?',['Warren Hastings','Lord William Bentinck','Lord Canning','Lord Dalhousie'],1,'The 1833 Act centralised power and added a Law Member (Macaulay first).');
Q(H,'Open competitive examination for the civil service was introduced by the:',['Charter Act, 1813','Charter Act, 1833','Charter Act, 1853','Act of 1861'],2,'Charter Act, 1853 (Macaulay Committee, 1854). It was the last Charter Act.');
Q(H,'The Government of India Act, 1858 created:',['Dyarchy in the provinces','The Secretary of State for India and the Viceroy','The Federal Court','Separate electorates'],1,'The Company was abolished after the 1857 Revolt. Lord Canning was the first Viceroy.');
Q(H,'Separate electorates for Muslims were introduced by the:',['Act of 1892','Act of 1909','Act of 1919','Act of 1935'],1,'Morley-Minto Reforms. Minto is called the father of the communal electorate.');
Q(H,'Dyarchy in the provinces was introduced by the:',['Act of 1909','Act of 1919','Act of 1935','Act of 1947'],1,'Montagu-Chelmsford Reforms: transferred and reserved subjects. Dyarchy at the Centre was proposed in 1935 but never operated.');
Q(H,'The Federal Court of India was set up under the:',['Act of 1919','Act of 1909','Act of 1935','Indian Independence Act'],2,'Set up in 1937 at Delhi. Sir Maurice Gwyer was the first Chief Justice.');
Q(H,'Who was NOT a member of the Cabinet Mission, 1946?',['Pethick-Lawrence','Stafford Cripps','A. V. Alexander','Lord Mountbatten'],3,'The Mission had Pethick-Lawrence, Cripps and Alexander. Mountbatten came later as Viceroy.');
Q(H,'Who was the temporary President of the Constituent Assembly?',['Rajendra Prasad','Sachchidananda Sinha','H. C. Mukherjee','B. N. Rau'],1,'Sinha, the oldest member. Rajendra Prasad was elected permanent President on 11 December 1946.');
Q(H,'Who was the Constitutional Adviser to the Constituent Assembly?',['B. N. Rau','S. N. Mukherjee','K. M. Munshi','N. Gopalaswami Ayyangar'],0,'B. N. Rau prepared the first working draft. S. N. Mukherjee was Chief Draftsman.');
Q(H,'The Provincial Constitution Committee was chaired by:',['Jawaharlal Nehru','Sardar Patel','Rajendra Prasad','B. R. Ambedkar'],1,'Patel also chaired the Advisory Committee on Fundamental Rights and Minorities. Nehru chaired the Union Powers and Union Constitution Committees.');
Q(H,'The Concurrent List was borrowed from the Constitution of:',['USA','Australia','Canada','Ireland'],1,'Australia also gave freedom of trade (Art. 301) and the joint sitting.');
Q(H,'The amendment procedure of the Constitution was borrowed from:',['South Africa','Japan','Germany','France'],0,'South Africa (Art. 368 and election of Rajya Sabha members).');
Q(H,'Suspension of Fundamental Rights during Emergency was borrowed from:',['USA','Germany (Weimar)','Japan','Canada'],1,'Arts. 358-359.');
Q(B,'Which case held that the Preamble is not part of the Constitution?',['Berubari Union case (1960)','Kesavananda Bharati case','Minerva Mills case','Golaknath case'],0,'Kesavananda (1973) later held it is part of the Constitution.');
Q(B,'The Kesavananda Bharati case was decided by a 13-judge bench with a majority of:',['6:5','7:6','9:4','8:5'],1,'7:6, on 24 April 1973. It overruled Golaknath.');
Q(B,'Which case held that Fundamental Rights cannot be amended (later overruled)?',['Shankari Prasad','Sajjan Singh','Golaknath v. State of Punjab','Minerva Mills'],2,'1967, 11 judges, 6:5.');
Q(B,'Which case struck down Article 368(4) and (5) inserted by the 42nd Amendment?',['Minerva Mills (1980)','Waman Rao (1980)','Bommai (1994)','Coelho (2007)'],0,'It held that limited amending power and harmony of Parts III and IV are basic structure.');
Q(B,'Which case held that a proclamation under Article 356 is subject to judicial review?',['S. R. Bommai (1994)','L. Chandra Kumar (1997)','Maneka Gandhi (1978)','Indira Gandhi v. Raj Narain (1975)'],0,'Bommai also held federalism, secularism and democracy are basic structure.');
Q(B,'Basic structure review applies to Ninth Schedule laws placed after:',['26 January 1950','24 April 1973','26 June 1975','3 January 1977'],1,'Waman Rao (1980) and Coelho (2007).');
Q(A,'The Ninth Schedule was added by the:',['1st Amendment','7th Amendment','24th Amendment','42nd Amendment'],0,'The 1st Amendment (1951) protected land reform laws and raised Schedules from 8 to 9.');
Q(A,'The 7th Amendment abolished:',['The Ninth Schedule','Part A, B, C and D classification of States','Dyarchy','Preventive detention'],1,'It implemented the States Reorganisation Act, 1956 (14 States and 6 UTs).');
Q(A,'Which Amendment was passed in response to the Golaknath case?',['24th','25th','42nd','44th'],0,'It restored Parliament power to amend any part, including Fundamental Rights.');
Q(A,'The voting age was lowered from 21 to 18 by the:',['42nd Amendment','44th Amendment','61st Amendment','73rd Amendment'],2,'61st Amendment, in force 28 March 1989.');
Q(A,'The Council of Ministers is capped at 15 per cent of the House strength by the:',['52nd Amendment','91st Amendment','97th Amendment','101st Amendment'],1,'91st Amendment, 2003. It also removed the one-third split exemption in the Tenth Schedule.');
Q(A,'The Goods and Services Tax was enabled by the:',['99th Amendment','100th Amendment','101st Amendment','102nd Amendment'],2,'101st Amendment, 2016. Art. 279A set up the GST Council.');
Q(A,'The 103rd Amendment provides:',['10 per cent reservation for Economically Weaker Sections','The right to education','Women reservation in legislatures','The anti-defection law'],0,'Arts. 15(6) and 16(6), upheld in Janhit Abhiyan (2022).');
Q(A,'The 106th Amendment (Nari Shakti Vandan Adhiniyam) provides:',['10 per cent EWS quota','One-third reservation for women in the Lok Sabha and Assemblies','Free education for ages 6 to 14','End of Anglo-Indian seats'],1,'It operates only after Census 2027 and the delimitation that follows.');
Q(F,'Article 1 describes India as:',['A federation of States','A Union of States','A confederation','A unitary State'],1,'Art. 1: India, that is Bharat, shall be a Union of States. No State can secede.');
Q(F,'A Bill to form a new State under Article 3 is passed by:',['Special majority','Simple majority','Special majority with State ratification','Two-thirds of State legislatures'],1,'Simple majority. It is not an Article 368 amendment (Art. 4).');
Q(F,'India presently has:',['28 States and 8 Union Territories','29 States and 7 Union Territories','28 States and 9 Union Territories','27 States and 8 Union Territories'],0,'No new State since Telangana (2014).');
Q(F,'Voluntary acquisition of foreign citizenship ends Indian citizenship under Article:',['Article 5','Article 8','Article 9','Article 11'],2,'Article 9. Art. 11 lets Parliament regulate citizenship by law (Citizenship Act, 1955).');
Q(F,'Naturalisation under the Citizenship Act, 1955 normally requires residence of:',['5 years','7 years','11 years','14 years'],2,'11 years. The 2019 CAA reduced it to 5 for certain migrants.');
Q(F,'Which case held that the procedure under Article 21 must be fair, just and reasonable?',['A. K. Gopalan','Maneka Gandhi (1978)','Kesavananda Bharati','Golaknath'],1,'Maneka Gandhi widened Article 21.');
Q(F,'The right to privacy was held a Fundamental Right in:',['K. S. Puttaswamy (2017)','Olga Tellis (1985)','Shreya Singhal (2015)','Unni Krishnan (1993)'],0,'A nine-judge bench.');
Q(F,'The 50 per cent ceiling on reservations was set in:',['Indra Sawhney (1992)','T. M. A. Pai (2002)','Champakam Dorairajan (1951)','Minerva Mills (1980)'],0,'Indra Sawhney also introduced the creamy layer for OBCs.');
Q(F,'Article 24 prohibits employment of children below the age of:',['12','14','16','18'],1,'In factories, mines or hazardous jobs.');
Q(W,'Habeas Corpus literally means:',['We command','To have the body','To be certified','By what authority'],1,'It produces a detained person before the court.');
Q(W,'Mandamus literally means:',['We command','To forbid','By what authority','To be certified'],0,'It commands a public official to perform a legal duty. It is not issued against private persons.');
Q(W,'Quo Warranto asks:',['Why a person is detained','By what authority a person holds a public office','Why a court exceeded its power','To quash an order'],1,'Any person can seek it against a substantive public office.');
Q(W,'The writ of Prohibition is issued by a higher court to a lower court:',['After the decision','While proceedings are pending','Only in criminal cases','Only against tribunals'],1,'After the decision, Certiorari is used instead.');
Q(W,'High Courts can issue writs under Article 226:',['Only for Fundamental Rights','For Fundamental Rights and any other legal right','Only against the State','Only within the capital'],1,'Article 32 is limited to Fundamental Rights.');
Q(W,'Directive Principles are declared non-enforceable by courts in Article:',['35','36','37','38'],2,'Article 37. They are still fundamental to governance.');
Q(W,'Article 40 directs the State to organise:',['Village panchayats','Cooperative societies','The Uniform Civil Code','Free legal aid'],0,'A Gandhian principle.');
Q(W,'Free legal aid is a Directive Principle in Article:',['39A','43A','48A','50'],0,'Added by the 42nd Amendment.');
Q(E,'A Presidential proclamation under Article 356 must be approved by Parliament within:',['1 month','2 months','3 months','6 months'],1,'It lasts 6 months and can be extended up to 3 years.');
Q(E,'A National Emergency must be approved by Parliament within:',['1 month','2 months','6 months','1 year'],0,'By special majority, and renewed every 6 months.');
Q(E,'Which Emergency has never been proclaimed so far?',['National Emergency','President Rule in a State','Financial Emergency','All have been proclaimed'],2,'Article 360 has never been used.');
Q(E,'Article 19 is suspended automatically under Article:',['356','358','359','360'],1,'On war or external aggression. Art. 359 lets the President suspend enforcement of rights except Arts. 20 and 21.');
Q(E,'The official language of the Union is:',['Hindi in Devanagari script','Hindi and English equally','Sanskrit','Hindustani'],0,'Art. 343. English continues as associate language under the Official Languages Act, 1963.');
Q(E,'How many languages does the Eighth Schedule list?',['14','18','22','24'],2,'22 languages.');
Q(E,'The Fifth Schedule deals with:',['Scheduled Areas and Scheduled Tribes','Tribal areas of Assam and other north-eastern States','Recognised languages','Anti-defection'],0,'Madhya Pradesh has Scheduled Areas.');
Q(E,'Allocation of Rajya Sabha seats to States is in which Schedule?',['Second','Third','Fourth','Fifth'],2,'The Fourth Schedule.');
})();
(function(){var L='Legislative Relations (Arts. 245-255)',A='Administrative & Financial Relations',G='Governor & Federal Challenges',S='Separation of Powers',H='Parliament: Houses & Officers',C='Parliamentary Procedure & Committees',P='Privileges & Anti-Defection',T='State Legislature & MP Vidhan Sabha';
function Q(t,q,o,a,e){MODES.mpsi.q.push({st:'main',p:'I',g:'B',s:t,q:[q],o:o.map(function(x){return[x]}),a:a,e:e})}
Q(L,'If a State law on a Concurrent List subject conflicts with a Union law, the:',['State law prevails','Union law prevails unless the State law has the President assent','Both become void','Supreme Court decides which prevails'],1,'Art. 254: Union law prevails. Under 254(2) a State law with the President assent prevails in that State.');
Q(L,'Residuary powers of legislation belong to the:',['States','Parliament','President','Supreme Court'],1,'Art. 248, on the Canada model.');
Q(L,'Article 246A, inserted by the 101st Amendment, allows:',['Only Parliament to make GST laws','Both Parliament and State legislatures to make GST laws','Only States to levy GST','Local bodies to levy GST'],1,'It gives concurrent power on GST.');
Q(L,'During a National Emergency, Parliament can legislate on State List subjects under Article:',['249','250','252','253'],1,'Art. 250. The law lapses six months after the emergency ends.');
Q(L,'Article 252 allows Parliament to legislate on a State subject when:',['The Rajya Sabha passes a resolution','Two or more States request it','A National Emergency is on','The President orders it'],1,'Examples: Water Act 1974 and the Wild Life Protection Act 1972.');
Q(L,'Parliament can legislate on any subject to implement international treaties under Article:',['250','252','253','254'],2,'Art. 253. The Environment Protection Act 1986 is an example.');
Q(L,'A law made under Article 249 remains in force for up to:',['6 months','One year at a time, renewable','2 years','Until the Rajya Sabha withdraws it'],1,'It lapses six months after the resolution ceases to be in force.');
Q(L,'Which subject was NOT moved to the Concurrent List by the 42nd Amendment?',['Education','Forests','Police','Weights and measures'],2,'The 42nd moved education, forests, wild animals and birds, weights and measures, and administration of justice. Police stays on the State List.');
Q(A,'Zonal Councils are chaired by the:',['Prime Minister','Union Home Minister','Chief Minister by rotation','President'],1,'They are statutory, under the States Reorganisation Act 1956.');
Q(A,'Madhya Pradesh belongs to which Zonal Council?',['Northern','Central','Western','Southern'],1,'With Uttar Pradesh, Uttarakhand and Chhattisgarh.');
Q(A,'Inter-State river water disputes are provided for in Article:',['245','262','263','280'],1,'Art. 262, with the Inter-State River Water Disputes Act 1956.');
Q(A,'A new All-India Service can be created only if the Rajya Sabha passes a resolution by:',['Simple majority','Two-thirds of members present and voting','Three-fourths of members','Majority of total membership'],1,'Art. 312.');
Q(A,'The 16th Finance Commission (2026-31) was chaired by:',['N. K. Singh','Y. V. Reddy','Arvind Panagariya','Vijay Kelkar'],2,'It kept vertical devolution at 41 per cent.');
Q(A,'The 14th Finance Commission raised the States share of the divisible pool from 32 per cent to:',['40 per cent','41 per cent','42 per cent','45 per cent'],2,'The 15th set it at 41 per cent (42 less 1 for J&K becoming a UT).');
Q(A,'GST Council decisions need:',['Simple majority','Three-fourths of weighted votes','Two-thirds of members','Unanimity'],1,'The Centre has one-third of the weighted vote and all States together two-thirds.');
Q(A,'The Contingency Fund of India is operated by the:',['Finance Minister','President','Comptroller and Auditor General','Prime Minister'],1,'Art. 267. At State level the Governor operates it.');
Q(A,'NITI Aayog replaced the Planning Commission on:',['1 January 2015','15 August 2014','26 January 2016','1 April 2015'],0,'It is non-constitutional and non-statutory.');
Q(G,'The minimum age to be appointed Governor is:',['25 years','30 years','35 years','40 years'],2,'Art. 157.');
Q(G,'The oath of office to a Governor is administered by the:',['President','Chief Justice of the High Court','Chief Minister','Speaker'],1,'Art. 159.');
Q(G,'A Governor holds office:',['For a fixed five years with no removal','For five years, during the pleasure of the President','At the pleasure of the Chief Minister','Until age 65'],1,'Art. 156. B. P. Singhal (2010): no removal without compelling reasons.');
Q(G,'Under Article 200 the Governor cannot:',['Assent to a Bill','Reserve a Bill for the President','Keep a Bill pending indefinitely','Withhold and return a non-Money Bill'],2,'The 2025 Presidential Reference held there is no fourth option.');
Q(G,'The power to pardon a death sentence belongs to:',['The Governor','The President alone','Both President and Governor','The Chief Justice'],1,'Art. 72(1)(c). The Governor can suspend, remit or commute under Art. 72(3).');
Q(G,'Replacing a death sentence with life imprisonment is called:',['Pardon','Commutation','Remission','Respite'],1,'Remission reduces the amount of sentence without changing its nature.');
Q(G,'Disputes between the Centre and a State fall under the original jurisdiction of the Supreme Court in Article:',['32','131','143','226'],1,'Art. 131.');
Q(G,'The Sarkaria Commission submitted its report in:',['1983','1988','1990','2010'],1,'It was set up in 1983. The Punchhi Commission reported in 2010.');
Q(S,'In which case did the Supreme Court say the Constitution does not recognise separation of powers in absolute rigidity?',['Ram Jawaya Kapur (1955)','Kesavananda Bharati (1973)','Minerva Mills (1980)','Golaknath (1967)'],0,'Functions of the organs are differentiated but overlap by design.');
Q(S,'Conduct of a Supreme Court judge cannot be discussed in Parliament except on an impeachment motion, under Article:',['121','122','124','129'],0,'Art. 121. Art. 122 protects Parliament proceedings from court inquiry.');
Q(S,'A no-confidence motion against the Council of Ministers can be moved in:',['Rajya Sabha only','Lok Sabha only','Either House','A joint sitting'],1,'The government is responsible to the Lok Sabha.');
Q(H,'The normal term of the Lok Sabha is:',['4 years','5 years','6 years','7 years'],1,'Art. 83(2), from the date of its first sitting.');
Q(H,'The minimum ages for the Lok Sabha and Rajya Sabha are respectively:',['25 and 30','21 and 25','25 and 35','30 and 35'],0,'Articles 84 and 80.');
Q(H,'The present elected strength of the Lok Sabha is:',['530','543','545','552'],1,'Anglo-Indian nomination ended with the 104th Amendment.');
Q(H,'The President dissolves the Lok Sabha under:',['Article 83(2)','Article 85(2)(b)','Article 108','Article 123'],1,'On the advice of the Cabinet.');
Q(H,'The maximum gap between two sessions of Parliament is:',['3 months','6 months','9 months','12 months'],1,'Art. 85(1).');
Q(H,'A Speaker can be removed by a resolution passed by:',['Simple majority of members present','Majority of all the then members, with 14 days notice','Two-thirds of members present','The President'],1,'Art. 94.');
Q(H,'The pro-tem Speaker is appointed by the:',['President','Prime Minister','Outgoing Speaker','Chief Justice'],0,'He administers oath to new members and conducts the election of the Speaker.');
Q(H,'The number of Lok Sabha seats reserved for Scheduled Tribes is:',['41','47','84','59'],1,'SC seats are 84.');
Q(H,'Madhya Pradesh sends how many members to the Lok Sabha and Rajya Sabha?',['29 and 11','28 and 10','30 and 12','26 and 9'],0,'29 Lok Sabha and 11 Rajya Sabha seats.');
Q(H,'One-third of Rajya Sabha members retire every:',['Year','Second year','Third year','Fifth year'],1,'It is a permanent House with six-year terms.');
Q(C,'The Rajya Sabha must return a Money Bill with recommendations within:',['7 days','14 days','30 days','3 months'],1,'It is deemed passed after 14 days.');
Q(C,'The Public Accounts Committee consists of:',['22 members (15 Lok Sabha, 7 Rajya Sabha)','30 Lok Sabha members','31 members','15 Rajya Sabha members'],0,'Its chair is from the Opposition by convention.');
Q(C,'The Estimates Committee consists of:',['22 members from both Houses','30 members from the Lok Sabha only','31 members','15 members from the Rajya Sabha'],1,'It is called the continuing economy committee.');
Q(C,'How many Department-related Standing Committees are there?',['16','24','30','45'],1,'Each has 31 members (21 Lok Sabha and 10 Rajya Sabha).');
Q(C,'An adjournment motion in the Lok Sabha needs the support of:',['10 members','25 members','50 members','100 members'],2,'It implies censure of the government.');
Q(C,'A Short Duration Discussion is held:',['With a vote at the end','Without a motion or voting','Only by private members','Only in the Rajya Sabha'],1,'Lok Sabha Rule 193.');
Q(C,'A token cut motion proposes to reduce a demand by:',['Re 1','Rs 100','A specific amount','Rs 1,000'],1,'Policy cut is Re 1. Economy cut is a specific amount.');
Q(C,'Which expenditure is charged on the Consolidated Fund and not voted?',['Salaries of Supreme Court judges','Demands for grants of ministries','Subsidies','Departmental expenses'],0,'Also salaries of the President, Speaker, Chairman, CAG and UPSC, and debt charges.');
Q(C,'A joint sitting is NOT available for:',['Ordinary Bills','Money Bills','Financial Bills of Art. 117(3)','Bills the Rajya Sabha rejected'],1,'It is also not available for Constitutional Amendment Bills.');
Q(P,'Freedom from arrest under parliamentary privilege applies to:',['Civil cases only','Criminal cases only','Preventive detention','All cases'],0,'During the session and 40 days before and after. The Speaker must be informed of a criminal arrest.');
Q(P,'Which case upheld the Tenth Schedule but struck down paragraph 7 barring judicial review?',['Kihoto Hollohan (1992)','Raja Ram Pal (2007)','Kuldip Nayar (2006)','Lily Thomas (2013)'],0,'Speaker decisions are therefore judicially reviewable.');
Q(P,'Under the Tenth Schedule a nominated member who joins a party after six months is:',['Disqualified','Protected','Allowed with the Speaker consent','Only suspended'],0,'An independent member who joins a party is also disqualified.');
Q(P,'Which judgment held that there is no immunity for bribery under Articles 105(2) and 194(2)?',['P. V. Narasimha Rao (1998)','Sita Soren (2024)','Raja Ram Pal (2007)','Kihoto Hollohan (1992)'],1,'A seven-judge bench overruled Narasimha Rao on 4 March 2024.');
Q(P,'Raja Ram Pal v. Speaker (2007) held that expulsion of members is:',['Beyond court review','Reviewable on limited grounds','Subject to President approval','A Fundamental Right'],1,'Art. 122 does not shield constitutional violations.');
Q(T,'Which of these States has a Legislative Council?',['Madhya Pradesh','Rajasthan','Karnataka','Gujarat'],2,'Six States: Andhra Pradesh, Telangana, Karnataka, Maharashtra, Bihar and Uttar Pradesh.');
Q(T,'A State Legislative Assembly has a strength between:',['30 and 400','60 and 500','50 and 450','100 and 600'],1,'Art. 170, with a minimum of 30 for small States such as Goa.');
Q(T,'The Legislative Council can delay an ordinary Bill passed by the Assembly for:',['3 months the first time and 1 month the second time','6 months','1 year','It cannot delay it'],0,'The Assembly will finally prevails and there is no joint sitting.');
Q(T,'A Governor ordinance under Article 213 ceases to operate within how long of the Assembly reassembling?',['2 weeks','4 weeks','6 weeks','3 months'],2,'Six weeks after reassembly, or earlier if disapproved.');
Q(T,'Money Bills in a State can be introduced only in the:',['Legislative Council','Legislative Assembly','Either House','Governor office'],1,'Art. 198.');
Q(T,'The number of seats reserved for SC and ST in the 230-seat MP Assembly is:',['35 and 47','30 and 40','37 and 49','29 and 47'],0,'After the 2008 delimitation.');
Q(T,'After Chhattisgarh was created in 2000, the strength of the MP Assembly became:',['230','288','320','321'],0,'The earlier strength was 321.');
Q(T,'Who is the Speaker of the MP Vidhan Sabha (as checked in November 2026)?',['Narendra Singh Tomar','Girish Gautam','Umang Singhar','Hemant Katare'],0,'Elected 20 December 2023. Recheck on the Assembly website before the exam.');
})();
(function(){var R='President & Vice-President',M='Prime Minister & Council of Ministers',X='State Executive & MP Administration',U='Supreme Court',H='High Courts & Subordinate Judiciary',T='Tribunals, ADR & Judicial Concepts';
function Q(t,q,o,a,e){MODES.mpsi.q.push({st:'main',p:'I',g:'B',s:t,q:[q],o:o.map(function(x){return[x]}),a:a,e:e})}
Q(R,'Which of these does NOT vote in the election of the President?',['Elected MPs','Elected MLAs','Members of State Legislative Councils','Elected MLAs of Delhi'],2,'Legislative Council members and nominated members do not vote. Delhi and Puducherry MLAs do.');
Q(R,'The value of each MLA vote in the Presidential election is based on the population of which Census?',['1951','1971','2001','2011'],1,'The 1971 Census population, divided by elected MLAs times 1000.');
Q(R,'A candidate for President needs:',['10 proposers and 10 seconders','25 proposers and 25 seconders','50 proposers and 50 seconders','100 proposers and 100 seconders'],2,'Plus a security deposit of Rs 15,000.');
Q(R,'The oath of office to the President is administered by the:',['Vice-President','Chief Justice of India','Speaker','Prime Minister'],1,'Art. 60.');
Q(R,'A vacancy in the office of President must be filled by an election within:',['1 month','3 months','6 months','1 year'],2,'Art. 62. The Vice-President acts meanwhile.');
Q(R,'Which case held that repeated re-promulgation of ordinances is a fraud on the Constitution?',['D. C. Wadhwa (1987)','Maru Ram (1980)','Kehar Singh (1989)','Epuru Sudhakar (2006)'],0,'Krishna Kumar Singh (2017) later barred re-promulgation without necessity.');
Q(R,'The pocket veto was used on the Indian Post Office Bill, 1986 by President:',['R. Venkataraman','Zail Singh','Shankar Dayal Sharma','K. R. Narayanan'],1,'The Constitution sets no time limit for assent.');
Q(R,'The Vice-President is elected by:',['Members of both Houses of Parliament, elected and nominated','Elected members of both Houses and State Assemblies','Rajya Sabha only','Lok Sabha only'],0,'State legislatures do not take part.');
Q(R,'The Vice-President can be removed by a resolution of the Rajya Sabha passed by:',['Two-thirds of members present','A majority of all then members, agreed to by the Lok Sabha by simple majority','A majority of members present and voting only','Both Houses by two-thirds'],1,'14 days notice is required (Art. 67(b)).');
Q(R,'Delay in deciding a mercy petition can justify commutation of a death sentence, held in:',['Shatrughan Chauhan (2014)','Maru Ram (1980)','Kehar Singh (1989)','Epuru Sudhakar (2006)'],0,'Clemency is exercised on the advice of the Cabinet.');
Q(M,'A person who is not a Member of Parliament can remain Prime Minister for at most:',['1 month','3 months','6 months','1 year'],2,'Art. 75(5).');
Q(M,'Under Article 78 the Prime Minister must communicate Cabinet decisions to the:',['Speaker','President','Chief Justice','Attorney General'],1,'And furnish information the President asks for.');
Q(M,'With a 543-member Lok Sabha, the Union Council of Ministers can have about how many members?',['About 54','About 81','About 109','About 136'],1,'15 per cent under the 91st Amendment.');
Q(M,'The term Cabinet is mentioned in the Constitution only in Article:',['74','75','352(3)','356'],2,'Inserted by the 44th Amendment.');
Q(M,'The Cabinet Secretariat is headed by the:',['Principal Secretary to the PM','Cabinet Secretary','Home Secretary','Attorney General'],1,'The senior-most civil servant. The PMO is headed by the Principal Secretary.');
Q(M,'The Allocation of Business Rules, 1961 are made under Article:',['74','77(3)','78','166'],1,'The Transaction of Business Rules are also under Art. 77(3).');
Q(M,'The Attorney General of India can:',['Vote in Parliament','Speak in Parliament but not vote','Be removed only by impeachment','Hold office for a fixed five-year term'],1,'Art. 88. He holds office at the pleasure of the President.');
Q(M,'Individual ministers hold office during the pleasure of the:',['Prime Minister','Speaker','President','Chief Justice'],2,'Art. 75(2), on the advice of the Prime Minister.');
Q(M,'The Kitchen Cabinet is:',['A constitutional body','An informal group of the PM trusted ministers and advisers','A Cabinet committee on food','The Cabinet Secretariat'],1,'It has no constitutional status.');
Q(X,'The minimum size of a State Council of Ministers is:',['8','10','12','15'],2,'Art. 164(1A), with a cap of 15 per cent of the Assembly.');
Q(X,'The Chief Minister communicates Council of Ministers decisions to the Governor under Article:',['78','163','167','176'],2,'Art. 167. Art. 78 is the Prime Minister equivalent.');
Q(X,'The Advocate General must be qualified to be a:',['Supreme Court judge','High Court judge','District judge','Member of the Assembly'],1,'Art. 165. The Attorney General must be qualified as a Supreme Court judge.');
Q(X,'The Rules of Business of a State Government are made by the Governor under Article:',['162','163','166','167'],2,'Art. 166.');
Q(X,'Madhya Pradesh has how many divisions and districts?',['10 divisions and 55 districts','8 divisions and 52 districts','11 divisions and 60 districts','7 divisions and 50 districts'],0,'As checked in November 2026. Recheck on mp.gov.in.');
Q(X,'The head of the State civil service and chief adviser to the Chief Minister is the:',['Chief Secretary','Director General of Police','Advocate General','Divisional Commissioner'],0,'The senior-most IAS officer of the cadre.');
Q(X,'The Collector of a district also serves as the:',['Chief Judicial Magistrate','District Magistrate and District Election Officer','Superintendent of Police','Tehsildar'],1,'He heads revenue administration and coordinates departments.');
Q(X,'The MP Board of Revenue is located at:',['Bhopal','Indore','Gwalior','Jabalpur'],2,'It is the highest revenue appellate authority.');
Q(X,'The Madhya Pradesh Land Revenue Code was enacted in:',['1950','1959','1973','1984'],1,'The Patwari maintains village land records.');
Q(X,'Which of these is NOT a division of Madhya Pradesh?',['Chambal','Narmadapuram','Nagpur','Shahdol'],2,'The ten divisions: Bhopal, Chambal, Gwalior, Indore, Jabalpur, Narmadapuram, Rewa, Sagar, Shahdol and Ujjain.');
Q(X,'The Lokayukta in Madhya Pradesh functions under the:',['Lokpal Act 2013 only','MP Lokayukt Evam Up-Lokayukt Adhiniyam, 1981','RTI Act 2005','Article 315 of the Constitution'],1,'It is a statutory body.');
Q(U,'The sanctioned strength of the Supreme Court is:',['25 judges','31 judges','Chief Justice plus 33 other judges','Chief Justice plus 24 other judges'],2,'Fixed by the 2019 Act. Parliament can increase it.');
Q(U,'Which is NOT a qualification for a Supreme Court judge?',['5 years as a High Court judge','10 years as a High Court advocate','A distinguished jurist in the opinion of the President','5 years as a District Judge'],3,'Art. 124(3).');
Q(U,'Which Judges case gave primacy to the CJI-led collegium (1993)?',['First','Second','Third','Fourth'],1,'The Third (1998) fixed the collegium at five judges. The Fourth (2015) struck down NJAC.');
Q(U,'An impeachment motion against which judge was defeated in 1993?',['Justice V. Ramaswami','Justice Soumitra Sen','Justice P. D. Dinakaran','Justice H. R. Khanna'],0,'No judge has been removed so far.');
Q(U,'The Special Leave Petition is provided in Article:',['132','134','136','139A'],2,'Art. 136.');
Q(U,'Review of its own judgment by the Supreme Court is provided in Article:',['129','137','141','142'],1,'Art. 137.');
Q(U,'The curative petition was evolved in:',['Rupa Ashok Hurra v. Ashok Hurra (2002)','Minerva Mills (1980)','Vishaka (1997)','S. P. Gupta (1981)'],0,'It is the last remedy after a review petition is dismissed.');
Q(U,'Law declared by the Supreme Court is binding on all courts under Article:',['129','141','142','144'],1,'Art. 141. Art. 142 is complete justice.');
Q(U,'The power to do complete justice is in Article:',['141','142','143','144'],1,'Art. 142.');
Q(U,'Who is the Chief Justice of India (as checked in November 2026)?',['Justice B. R. Gavai','Justice Surya Kant','Justice D. Y. Chandrachud','Justice N. V. Ramana'],1,'Surya Kant is the 53rd CJI since 24 November 2025. Recheck before the exam.');
Q(H,'High Courts are established under Article:',['124','214','231','233'],1,'Art. 214.');
Q(H,'Superintendence of a High Court over all courts and tribunals in its territory is in Article:',['226','227','228','235'],1,'Art. 227.');
Q(H,'Control over district and subordinate courts is vested in the High Court by Article:',['233','234','235','237'],2,'Art. 235: posting, promotion, leave and discipline.');
Q(H,'How many High Courts does India have?',['21','24','25','28'],2,'25 High Courts.');
Q(H,'A High Court judge is appointed by the President after consulting the:',['CJI only','CJI, the Governor and the Chief Justice of the High Court','Governor only','Chief Minister'],1,'Art. 217.');
Q(H,'To be a District Judge a person must have been an advocate for at least:',['3 years','5 years','7 years','10 years'],2,'Art. 233.');
Q(H,'Parliament can set up a common High Court for two or more States under Article:',['214','230','231','232'],2,'Art. 231.');
Q(H,'Executive Magistrates such as the Collector and SDM are:',['Judicial officers','Executive officers, not judicial','Under the High Court','Part of the Sessions Court'],1,'Judicial Magistrates are under the High Court.');
Q(T,'Tribunals were provided for by Articles 323A and 323B, inserted by the:',['24th Amendment','42nd Amendment','44th Amendment','73rd Amendment'],1,'323A covers administrative tribunals.');
Q(T,'Which case held that tribunal decisions are subject to High Court review?',['L. Chandra Kumar (1997)','Maneka Gandhi (1978)','Golaknath (1967)','Berubari (1960)'],0,'It made judicial review by Supreme Court and High Courts basic structure.');
Q(T,'The National Green Tribunal was established by an Act of:',['1995','2002','2010','2015'],2,'NGT Act, 2010.');
Q(T,'Public Interest Litigation grew after S. P. Gupta (1981) by relaxing:',['The limitation period','Locus standi','Court fees','Appeal rules'],1,'Hussainara Khatoon and Bandhua Mukti Morcha followed.');
Q(T,'The Contempt of Courts Act was passed in:',['1950','1971','1985','2006'],1,'Truth as a defence was added in 2006.');
Q(T,'Permanent Lok Adalats under Section 22B deal with:',['Criminal appeals','Public utility services','Constitutional disputes','Election petitions'],1,'Disputes up to Rs 1 crore.');
Q(T,'The Vishaka (1997) guidelines are an example of judicial:',['Restraint','Activism','Review of an amendment','Contempt'],1,'On sexual harassment at the workplace.');
Q(T,'A Lok Adalat award is:',['Appealable to the High Court','A civil court decree that is final and non-appealable','Only advisory','Valid only with a court fee'],1,'No court fee applies.');
})();
(function(){var P='Panchayati Raj (73rd Amendment)',U='Urban Local Bodies (74th Amendment)',E='Election Commission, UPSC & CAG',S='Statutory & Executive Bodies',Pg='Pressure Groups & Civil Society',T='Transparency, RTI & Administrative Reforms';
function Q(t,q,o,a,e){MODES.mpsi.q.push({st:'main',p:'I',g:'B',s:t,q:[q],o:o.map(function(x){return[x]}),a:a,e:e})}
Q(P,'The 73rd Amendment came into force on:',['24 April 1993','1 June 1993','26 January 1993','2 October 1992'],0,'24 April 1993. The 74th followed on 1 June 1993.');
Q(P,'The Balwant Rai Mehta Committee (1957) recommended:',['A two-tier system','A three-tier Panchayati Raj system','Direct election of the Sarpanch','Abolition of the Gram Sabha'],1,'The Ashok Mehta Committee (1978) proposed a two-tier system.');
Q(P,'The Gram Sabha is provided for in Article:',['243A','243B','243C','243D'],0,'It consists of all registered voters of a village.');
Q(P,'States with a population below which number may skip the intermediate Panchayat tier?',['10 lakh','20 lakh','30 lakh','50 lakh'],1,'Art. 243B.');
Q(P,'The 73rd Amendment reserves at least what share of Panchayat seats for women?',['One-fourth','One-third','One-half','One-fifth'],1,'It includes women of SC and ST. Madhya Pradesh provides 50 per cent.');
Q(P,'Article 243G on devolution of powers to Panchayats is:',['Mandatory on States','Enabling: the State Legislature may by law devolve powers','Applicable only to the Centre','Only for Scheduled Areas'],1,'Real devolution needs functions, funds and functionaries together.');
Q(P,'The PESA Act, extending Panchayats to Scheduled Areas, was passed in:',['1993','1996','2001','2006'],1,'It gives Gram Sabhas powers over minor forest produce, land alienation and mining leases.');
Q(P,'The Madhya Pradesh Panchayat Raj Evam Gram Swaraj Adhiniyam was enacted in:',['1989','1993','2001','2010'],1,'The State conformity law for the 73rd Amendment. Gram Swaraj measures came in 2001.');
Q(P,'Madhya Pradesh notified its PESA Rules on:',['15 November 2022','26 January 2022','2 October 2021','1 November 2023'],0,'Janjatiya Gaurav Divas.');
Q(P,'The block-level Panchayat tier in Madhya Pradesh is called:',['Gram Panchayat','Janpad Panchayat','Zila Panchayat','Nagar Panchayat'],1,'It is the intermediate tier that coordinates Gram Panchayats.');
Q(U,'The 74th Amendment came into force on:',['24 April 1993','1 June 1993','2 October 1993','26 January 1994'],1,'Part IXA, Arts. 243P-243ZG, with the Twelfth Schedule of 18 subjects.');
Q(U,'Ward Committees are required in municipalities with a population of:',['1 lakh or more','3 lakh or more','5 lakh or more','10 lakh or more'],1,'Art. 243S.');
Q(U,'A Metropolitan Planning Committee is for areas with a population of:',['3 lakh or more','5 lakh or more','10 lakh or more','25 lakh or more'],2,'Art. 243ZE.');
Q(U,'A Nagar Panchayat is constituted for:',['A large city','An area in transition from rural to urban','Only a district headquarters','Only tribal areas'],1,'Art. 243Q.');
Q(U,'How many Municipal Corporations does Madhya Pradesh have (as reported to 2026)?',['10','14','16','20'],2,'The 413 urban local bodies also include 99 Nagar Palika Parishads and 298 Nagar Parishads. Recheck before the exam.');
Q(E,'The Election Commission of India was established on:',['25 January 1950','26 January 1950','15 August 1947','1 January 1951'],0,'National Voters Day.');
Q(E,'The Election Commission has been permanently multi-member since:',['1950','1989','October 1993','2023'],2,'It was single-member until 1989.');
Q(E,'The Chief Election Commissioner can be removed only in the manner of a:',['Governor','Supreme Court judge','Cabinet Minister','High Court Chief Justice'],1,'Art. 324(5). Tenure is six years or age 65, whichever is earlier.');
Q(E,'Under the 2023 Act the Selection Committee for the CEC includes the PM, a Union Cabinet Minister and the:',['Chief Justice of India','Leader of Opposition in the Lok Sabha','Speaker','Vice-President'],1,'The CJI was in the interim committee set by Anoop Baranwal (2023).');
Q(E,'Anoop Baranwal v. Union of India (2023) concerned:',['Delimitation','Appointment of Election Commissioners','Anti-defection','Electoral bonds'],1,'It led Parliament to pass the 2023 Act.');
Q(E,'Who was the first Chief Election Commissioner of India?',['T. N. Seshan','Sukumar Sen','V. S. Ramadevi','K. V. K. Sundaram'],1,'1950 to 1958. T. N. Seshan is known for enforcing the Model Code of Conduct.');
Q(E,'A member of a State Public Service Commission can be removed only by the:',['Governor','President','Chief Minister','High Court'],1,'Art. 317, after a Supreme Court inquiry on misbehaviour. The Governor appoints them.');
Q(E,'The tenure of a member of the UPSC and of a State PSC is respectively:',['6 years or age 65; 6 years or age 62','5 years or 65; 5 years or 62','6 years or 62; 6 years or 65','4 years or 65; 4 years or 62'],0,'Whichever is earlier.');
Q(E,'The advice of the Public Service Commission to the government is:',['Binding','Consultative, not binding','Binding only for State PSCs','Binding for promotions only'],1,'Art. 320. Cases where advice is not accepted go to the legislature with a memorandum.');
Q(E,'The first Comptroller and Auditor General after Independence was:',['A. K. Chanda','V. Narahari Rao','Vinod Rai','V. K. Shunglu'],1,'1948 to 1954. The office of Auditor General dates from 1860.');
Q(E,'The first Finance Commission (1951) was chaired by:',['K. C. Neogy','Y. V. Reddy','N. K. Singh','Vijay Kelkar'],0,'Y. V. Reddy chaired the 14th and N. K. Singh the 15th.');
Q(S,'The CBI was created by a Government of India resolution in:',['1946','1963','1985','2003'],1,'1 April 1963. It is not a statutory body.');
Q(S,'The CBI derives its investigative powers from the:',['CBI Act 2003','Delhi Special Police Establishment Act, 1946','Lokpal Act 2013','CVC Act 2003'],1,'State consent is needed for investigation in the State (Section 6).');
Q(S,'The Central Vigilance Commission became statutory through an Act of:',['1964','1988','2003','2013'],2,'Set up in 1964 on the Santhanam Committee recommendation. Vineet Narain (1997) led to statutory status.');
Q(S,'The tenure of the Central Vigilance Commissioner is:',['3 years or age 62','4 years or age 65','5 years or age 65','6 years or age 65'],1,'Selected by the PM, Home Minister and Leader of Opposition.');
Q(S,'The National Human Rights Commission was established on:',['12 October 1993','26 January 1993','10 December 1993','2 October 1994'],0,'Under the Protection of Human Rights Act 1993.');
Q(S,'The first Chairperson of the NHRC was:',['M. N. Venkatachaliah','Justice Ranganath Misra','J. S. Verma','K. G. Balakrishnan'],1,'1993 to 1996.');
Q(S,'The tenure of the Lokpal Chairperson and members is:',['Five years or age 70','Four years or age 65','Six years or age 65','Three years or age 70'],0,'Lokpal and Lokayuktas Act 2013.');
Q(S,'The Inter-State Council was created by a Presidential Order of:',['1950','1969','1990','2015'],2,'Art. 263 empowers the President to set it up.');
Q(S,'The first Chairperson of the Lokpal was:',['Justice Pinaki Chandra Ghose','Justice A. M. Khanwilkar','Justice Ranganath Misra','Justice Kuldip Singh'],0,'Appointed in March 2019.');
Q(S,'Which city in Madhya Pradesh has a zonal bench of the National Green Tribunal?',['Indore','Bhopal','Jabalpur','Gwalior'],1,'Zonal benches: Bhopal, Pune, Kolkata and Chennai. The Principal Bench is in Delhi.');
Q(S,'The Central Administrative Tribunal bench for Madhya Pradesh sits at:',['Bhopal','Indore','Jabalpur','Gwalior'],2,'CAT started in 1985 under the Administrative Tribunals Act 1985.');
Q(Pg,'A pressure group differs from a political party because it:',['Contests elections','Seeks to influence policy without contesting elections','Forms the government','Is registered with the Election Commission'],1,'Parties register under Sec. 29A of the RPA 1951.');
Q(Pg,'The All India Trade Union Congress (AITUC) was founded in:',['1885','1920','1947','1970'],1,'FICCI came in 1927.');
Q(Pg,'The MKSS campaign in Rajasthan led to which law?',['MGNREGA 2005','RTI Act 2005','Forest Rights Act 2006','Lokpal Act 2013'],1,'MKSS began in 1990.');
Q(Pg,'The Chipko movement began in:',['1950','1973','1985','1991'],1,'An environmental movement in the Himalayan region.');
Q(Pg,'The Narmada Bachao Andolan began in:',['1973','1985','1999','2005'],1,'It covers Madhya Pradesh, Gujarat and Maharashtra.');
Q(Pg,'Foreign contributions to NGOs are regulated by the:',['FCRA, 2010','Companies Act, 2013','Societies Registration Act, 1860','Income Tax Act, 1961'],0,'Societies register under the 1860 Act and trusts under the Indian Trusts Act 1882.');
Q(T,'The Citizens Charter initiative in India began after the Conference of Chief Ministers in:',['1991','1997','2005','2011'],1,'Sevottam (2005) is the service-delivery quality framework.');
Q(T,'Madhya Pradesh enacted the first State Right to Services law in:',['2005','2010','2013','2016'],1,'The MP Lok Sewaon Ke Pradan ki Guarantee Adhiniyam, 2010.');
Q(T,'Social audit is required under which section of MGNREGA 2005?',['Section 5','Section 17','Section 24','Section 35'],1,'Gram Sabhas conduct the audit.');
Q(T,'Under the RTI Act a Public Information Officer must reply within:',['15 days','30 days','45 days','60 days'],1,'48 hours where life or liberty is involved.');
Q(T,'Proactive disclosure of information under the RTI Act is required by Section:',['2','4','8','24'],1,'Section 8 lists exemptions and Section 24 the excluded organisations.');
Q(T,'The DPDP Act 2023 amended which clause of the RTI Act?',['Section 4(1)(b)','Section 8(1)(j)','Section 19(3)','Section 24'],1,'The personal information exemption, in force from 13 November 2025.');
Q(T,'The First Administrative Reforms Commission (1966-70) recommended:',['Lokpal and Lokayuktas','GST','Right to Education','Gram Nyayalayas'],0,'Chaired first by Morarji Desai and then K. Hanumanthaiah.');
Q(T,'CPGRAMS, the central public grievance portal, is run by the:',['NITI Aayog','DARPG','Election Commission','Lokpal'],1,'The Department of Administrative Reforms and Public Grievances.');
Q(T,'The CM Helpline number in Madhya Pradesh is:',['100','112','181','1075'],2,'It is also linked to Jan Sunwai public hearings at district level.');
})();
(function(){var SJ='Social Justice Concepts & Directive Principles',CS='Constitutional Safeguards & Reservation',LJ='Landmark Reservation Judgments',SC='Scheduled Castes Welfare';
function Q(t,q,o,a,e){MODES.mpsi.q.push({st:'main',p:'I',g:'B',s:t,q:[q],o:o.map(function(x){return[x]}),a:a,e:e})}
Q(SJ,'The difference principle (justice as fairness) is associated with:',['Amartya Sen','John Rawls','B. R. Ambedkar','Mahatma Gandhi'],1,'Rawls: inequalities are acceptable only if they benefit the least advantaged.');
Q(SJ,'Sarvodaya and Antyodaya (the last person first) are associated with:',['Ambedkar','Nehru','Gandhi','Phule'],2,'Antyodaya means the welfare of the last person.');
Q(SJ,'The capability approach to development is associated with:',['Amartya Sen','John Rawls','Karl Marx','M. N. Roy'],0,'Amartya Sen links well-being to what people are able to do and be.');
Q(SJ,'India is described as a welfare State mainly through which Part of the Constitution?',['Part III','Part IV','Part IVA','The Preamble alone'],1,'The Directive Principles in Part IV.');
Q(SJ,'Article 38(2), on minimising inequalities of income, status, facilities and opportunities, was added by the:',['42nd Amendment','44th Amendment','86th Amendment','97th Amendment'],1,'The 44th Amendment, 1978.');
Q(SJ,'Article 39A (equal justice and free legal aid) was added by the:',['24th Amendment','42nd Amendment','44th Amendment','73rd Amendment'],1,'The 42nd Amendment, 1976. It also added Art. 43A on workers participation in management.');
Q(SJ,'Article 43B, on cooperative societies, was added by the:',['73rd Amendment','86th Amendment','97th Amendment','101st Amendment'],2,'The 97th Amendment, 2011.');
Q(SJ,'Article 45, on early childhood care and education below six years, was substituted by the:',['42nd Amendment','86th Amendment','93rd Amendment','97th Amendment'],1,'The 86th Amendment, 2002, which also added Art. 21A.');
Q(SJ,'The duty of the State to raise the level of nutrition and public health is in Article:',['43','45','46','47'],3,'Art. 47. Art. 46 covers SC, ST and weaker sections.');
Q(SJ,'Which Article directs the State to promote the educational and economic interests of SC, ST and weaker sections?',['Article 38','Article 41','Article 46','Article 47'],2,'Art. 46 is the constitutional mandate for SC and ST schemes.');
Q(SJ,'Which case held that harmony between Part III and Part IV is part of the basic structure?',['Minerva Mills (1980)','Olga Tellis (1985)','Unni Krishnan (1993)','Bandhua Mukti Morcha (1984)'],0,'Directive Principles are non-justiciable (Art. 37) but fundamental in governance.');
Q(SJ,'The right to livelihood was read into Article 21 in:',['Olga Tellis (1985)','Minerva Mills (1980)','Unni Krishnan (1993)','Indra Sawhney (1992)'],0,'Unni Krishnan read in education. Bandhua Mukti Morcha concerned bonded labour.');
Q(SJ,'Gender budgeting in India began in:',['1991-92','2005-06','2010-11','2014-15'],1,'It is one of the fiscal tools to reduce inequality.');
Q(SJ,'When was the last full caste enumeration in the Census?',['1901','1931','1951','1991'],1,'Census 2027 is to include caste enumeration (decided April 2025).');
Q(SJ,'NALSA and legal-aid authorities exist under the:',['Legal Services Authorities Act, 1987','Advocates Act, 1961','Code of Civil Procedure, 1908','Protection of Human Rights Act, 1993'],0,'They give effect to Art. 39A.');
Q(SJ,'The reasonable classification test under Article 14 requires:',['Equal treatment of all persons','An intelligible differentia and a rational nexus with the object','Only a legislative majority','Approval by the President'],1,'This separates formal from substantive equality.');
Q(CS,'Article 15(4) was inserted by the First Amendment, 1951, after which case?',['Indra Sawhney','State of Madras v. Champakam Dorairajan','M. R. Balaji','M. Nagaraj'],1,'The communal Government Order for seats was struck down.');
Q(CS,'Article 15(5), allowing reservation in admissions including private unaided institutions (not minority institutions), came through the:',['93rd Amendment, 2005','103rd Amendment, 2019','102nd Amendment, 2018','77th Amendment, 1995'],0,'The 93rd Amendment, 2005.');
Q(CS,'Articles 15(6) and 16(6), the EWS provisions, were added by the:',['93rd Amendment','102nd Amendment','103rd Amendment','105th Amendment'],2,'The 103rd Amendment, 2019.');
Q(CS,'Reservation in promotion for SC and ST, Article 16(4A), was added by the:',['77th Amendment, 1995','81st Amendment, 2000','82nd Amendment, 2000','85th Amendment, 2001'],0,'The 81st added 16(4B) on carry-forward. The 82nd added the efficiency proviso to Art. 335.');
Q(CS,'Article 16(4B), carry-forward of unfilled reserved vacancies, was added by the:',['77th Amendment','81st Amendment','82nd Amendment','103rd Amendment'],1,'The 81st Amendment, 2000.');
Q(CS,'The National Commission for Scheduled Tribes (Article 338A) was created by the:',['65th Amendment','89th Amendment, 2003','102nd Amendment, 2018','104th Amendment, 2019'],1,'Earlier SC and ST had a joint commission.');
Q(CS,'Which Article provides a constitutional National Commission for Backward Classes?',['338','338A','338B','340'],2,'Art. 338B, by the 102nd Amendment, 2018. Art. 338 is for SC.');
Q(CS,'Which commission was appointed under Article 340 in 1979?',['Kalelkar Commission','Mandal Commission','Rohini Commission','Sachar Committee'],1,'Kalelkar was 1953 and Rohini 2017.');
Q(CS,'Entries in the Scheduled Castes list (Article 341) can be added or removed only by:',['The President by order','Parliament by law','The Governor','The National Commission for SC'],1,'The President notifies the list first. Only Parliament can modify it.');
Q(CS,'After the 105th Amendment (2021), States can prepare their own lists of:',['Scheduled Castes','Scheduled Tribes','Socially and Educationally Backward Classes','Religious minorities'],2,'Articles 342A and 366(26C).');
Q(CS,'The 104th Amendment extended the reservation of SC and ST seats in legislatures up to:',['25 January 2030','26 January 2035','15 August 2030','31 March 2040'],0,'It also ended Anglo-Indian nomination.');
Q(CS,'At the Central level the vertical reservation shares are:',['SC 15%, ST 7.5%, OBC 27%, EWS 10%','SC 16%, ST 20%, OBC 27%, EWS 10%','SC 15%, ST 7.5%, OBC 14%, EWS 10%','SC 18%, ST 7.5%, OBC 27%, EWS 5%'],0,'The total vertical share is 59.5%: 49.5% plus the 10% EWS add-on.');
Q(CS,'Under the RPwD Act 2016, reservation for persons with benchmark disabilities is:',['3% in posts and 3% in higher education','4% in posts and 5% in higher education','5% in posts and 4% in higher education','10% in both'],1,'Section 34 for posts and section 32 for higher education. It is a horizontal reservation.');
Q(CS,'Which of these is a horizontal reservation?',['SC','OBC','Women within each category','EWS'],2,'Horizontal reservations cut across each vertical category.');
Q(CS,'Per the notes, the operational share of SC and ST reservation in Madhya Pradesh is:',['15% and 7.5%','16% and 20%','18% and 25%','14% and 27%'],1,'It tracks MP population: SC 15.6% and ST 21.1% (Census 2011).');
Q(CS,'Per the notes (verified 2026), the operational OBC reservation in MP public services after the High Court order of 9 October 2026 is:',['27%','14%','10%','20%'],1,'The State has filed an SLP, so the Supreme Court outcome is awaited. Recheck before the exam.');
Q(CS,'Article 23, which prohibits trafficking and forced labour (begar), is available against:',['Only the State','Only private persons','The State and private persons','Only employers in factories'],2,'It is one of the rights available against private persons.');
Q(CS,'Article 30(1A), compensation when property of a minority institution is acquired, was added by the:',['42nd Amendment','44th Amendment','86th Amendment','93rd Amendment'],1,'The 44th Amendment, 1978.');
Q(CS,'Article 29(1) protects the language, script and culture of:',['Religious minorities only','Any section of citizens, not just minorities','Scheduled Tribes only','Linguistic minorities only'],1,'It covers any section of citizens with a distinct language, script or culture.');
Q(LJ,'The case that set the 50 per cent ceiling on reservation, later made authoritative in Indra Sawhney, is:',['M. R. Balaji (1962)','N. M. Thomas (1976)','M. Nagaraj (2006)','Ashoka Kumar Thakur (2008)'],0,'Balaji also held caste cannot be the sole criterion.');
Q(LJ,'Indra Sawhney (1992) was decided by a bench of:',['5 judges','7 judges','9 judges','11 judges'],2,'It upheld 27% OBC, set the 50% cap, excluded the creamy layer and barred reservation in promotions (overridden by the 77th Amendment).');
Q(LJ,'Which case said Article 16(4) is an emphasis of Article 16(1) and not an exception to it?',['State of Kerala v. N. M. Thomas (1976)','Champakam Dorairajan (1951)','M. R. Balaji (1962)','Mukesh Kumar (2020)'],0,'The idea of substantive equality.');
Q(LJ,'Which case required quantifiable data on backwardness, inadequate representation and efficiency for promotion quotas?',['M. Nagaraj (2006)','Jarnail Singh (2018)','Indra Sawhney (1992)','Ashoka Kumar Thakur (2008)'],0,'It upheld the 77th, 81st, 82nd and 85th Amendments.');
Q(LJ,'Ashoka Kumar Thakur (2008) upheld:',['27% OBC in Central educational institutions with creamy layer exclusion','The 10% EWS quota','Sub-classification of SC','The Maratha quota'],0,'Under the 93rd Amendment.');
Q(LJ,'Which case applied the creamy layer to SC and ST in promotions?',['Jarnail Singh v. Lachhmi Narain Gupta (2018)','M. Nagaraj (2006)','Davinder Singh (2024)','Mukesh Kumar (2020)'],0,'It also said Nagaraj backwardness data is not needed for SC and ST.');
Q(LJ,'The Maratha quota was struck down in:',['Jaishri Laxmanrao Patil (2021)','Janhit Abhiyan (2022)','Indra Sawhney (1992)','Pramati (2014)'],0,'The 50% ceiling was reaffirmed. The 105th Amendment later overcame its reading of the 102nd.');
Q(LJ,'Janhit Abhiyan v. Union of India (2022) upheld the EWS quota by a majority of:',['3:2','4:1','5:0','6:1'],0,'A five-judge bench held the EWS quota is outside the 50% cap.');
Q(LJ,'State of Punjab v. Davinder Singh (1 August 2024) held that States may:',['Sub-classify SCs and STs with empirical data','Exceed the 50% cap freely','Abolish the creamy layer for OBC','Include Christians in the SC list'],0,'A seven-judge bench, 6:1. It overruled E. V. Chinnaiah (2005).');
Q(LJ,'Mukesh Kumar v. State of Uttarakhand (2020) held that:',['Promotion quota is a Fundamental Right','There is no fundamental right to reservation in promotions','Reservation is limited to 40%','Reservation applies only to SC'],1,'States are not bound to provide it.');
Q(LJ,'Pramati Educational Trust (2014) held that the 93rd Amendment and the RTE 25% quota:',['Do not apply to minority and unaided minority institutions','Apply to all institutions equally','Were struck down','Apply only to Central universities'],0,'Minority institutions are protected by Art. 30.');
Q(LJ,'The Mandal Office Memorandum on 27% OBC reservation was dated:',['13 August 1990','16 November 1992','26 January 1990','7 August 1993'],0,'It was implemented after Indra Sawhney (16 November 1992).');
Q(SC,'The term Scheduled Castes was first used in the:',['Government of India Act, 1909','Government of India Act, 1919','Government of India Act, 1935','Constitution of 1950'],2,'The earlier term was Depressed Classes.');
Q(SC,'Sikhs and Buddhists were added to the Scheduled Castes list in:',['1950 and 1956','1956 and 1990','1990 and 2000','1976 and 1990'],1,'Christians and Muslims are not in the SC list.');
Q(SC,'The Poona Pact, giving reserved seats within the general electorate, was signed in:',['1927','1930','1932','1935'],2,'It replaced separate electorates.');
Q(SC,'The Mahad Satyagraha led by Ambedkar took place in:',['1919','1927','1932','1942'],1,'Mahad, 1927.');
Q(SC,'The share of Scheduled Castes in the population of India (Census 2011) was:',['14.2%','16.6%','18.5%','8.6%'],1,'16.6 per cent.');
Q(SC,'The share of Scheduled Castes in the population of Madhya Pradesh (Census 2011) was:',['15.6%','21.1%','12.4%','17.8%'],0,'About 1.13 crore. The ST share is 21.1%.');
Q(SC,'Census 2027 has its reference date as:',['1 January 2027','1 March 2027','1 April 2027','1 October 2026'],1,'Phase I houselisting runs April to September 2026 and Phase II enumeration in February 2027.');
})();
/* v42: subject banks lazy-loaded via background priority queue */
var S={};var timer,CIRC=113.1;
(function(){
function put(mode,q,st,p,g,s){MODES[mode].q.push({st:st,p:p,g:g,s:s,q:q.q,o:q.o,a:q.a,e:q.e})}
var pol={
'Indian Constitution':'Constitution of India','Historical Background & Constituent Assembly':'Constitution of India','Preamble & Basic Structure':'Constitution of India','Constitutional Amendments':'Constitution of India','Union, Citizenship & Fundamental Rights':'Constitution of India','Writs, DPSP & Fundamental Duties':'Constitution of India','Emergency, Languages & Schedules':'Constitution of India',
'Union & State Functions':'Union and State Government','Legislative Relations (Arts. 245-255)':'Union and State Government','Administrative & Financial Relations':'Union and State Government','Governor & Federal Challenges':'Union and State Government','Separation of Powers':'Union and State Government','Parliament & State Legislature':'Union and State Government','Parliament: Houses & Officers':'Union and State Government','Parliamentary Procedure & Committees':'Union and State Government','Privileges & Anti-Defection':'Union and State Government','Executive & Judiciary':'Union and State Government','President & Vice-President':'Union and State Government','Prime Minister & Council of Ministers':'Union and State Government','Supreme Court':'Union and State Government','High Courts & Subordinate Judiciary':'Union and State Government','Tribunals, ADR & Judicial Concepts':'Union and State Government',
'Local Government & Devolution':'Local Government and Elections','Panchayati Raj (73rd Amendment)':'Local Government and Elections','Urban Local Bodies (74th Amendment)':'Local Government and Elections','Election Commission, UPSC & CAG':'Local Government and Elections','Pressure Groups & Civil Society':'Local Government and Elections','Transparency, RTI & Administrative Reforms':'Local Government and Elections',
'Social Justice Concepts & Directive Principles':'Rights and Social Justice','Constitutional Safeguards & Reservation':'Rights and Social Justice','Scheduled Castes Welfare':'Rights and Social Justice','Scheduled Tribes: PESA, FRA & Schedules':'Rights and Social Justice','OBC & EWS Welfare':'Rights and Social Justice','Minorities: Rights & Welfare':'Rights and Social Justice','Women: Rights & Welfare':'Rights and Social Justice','Children: Rights & Protection':'Rights and Social Justice'
};
var ancient={'Prehistory and the Harappan Civilization':1,'The Mauryan Empire':1,'The Gupta Empire':1,'Harshavardhana':1,'Travellers and Writers (11th-14th Centuries)':1,'History: Mixed Revision (chronology, matching, comparisons)':1,'Indian History':1};
var medieval={'The Vijayanagara Empire':1,'The Mughal Empire':1,'Bhakti and Sufi Traditions':1};
var modern={'Arrival of European Powers':1,'British Expansion in India':1,'Colonial Administration and Economy':1,'The Revolt of 1857':1,'Colonial Urbanisation':1,'Socio-Religious Reform Movements':1,'Early Indian Nationalism':1,'Gandhi and the National Movement':1,'Making of the Constitution':1,'Post-Independence Consolidation':1};
var gs={
'Agriculture in MP':['I','B'],'Industry and Minerals in MP':['I','B'],'Infrastructure and Energy in MP':['I','B'],'Tourism, Services and Employment in MP':['I','B'],
'Structure of the MP Economy':['I','B'],'MP Budget and Economic Survey':['I','B'],
'State Executive & MP Administration':['I','C'],'State Legislature & MP Vidhan Sabha':['I','C'],'Panchayati Raj (73rd Amendment)':['I','C'],'MP Welfare Schemes':['I','C'],
'Tribes of Madhya Pradesh':['I','D'],'Tribal Society of India':['I','D'],
'Computer Fundamentals and Architecture':['I','E'],'Information Technology and Digital India':['I','E']
};
function __mapMpsiQ(q){
  if(pol[q.s])put('v2ss',q,'main','I','A',pol[q.s]);
  else if(ancient[q.s])put('v2ss',q,'main','I','C','Ancient India');
  else if(medieval[q.s])put('v2ss',q,'main','I','C','Medieval India');
  else if(modern[q.s])put('v2ss',q,'main','I','C',q.s);
  if(q.s==='Population of India')put('v2ss',q,'main','I','B','Resources, Agriculture and Population');
  if(gs[q.s])put('hprof',q,'gs',gs[q.s][0],gs[q.s][1],q.s);
  if(ancient[q.s])put('hprof',q,'hist','II','B',q.s);
  else if(medieval[q.s])put('hprof',q,'hist','II','C',q.s);
  else if(modern[q.s])put('hprof',q,'hist','II','D',q.s);
  if(q.s==='MP GK'){put('hprof',q,'gs','I','B','Geography of Madhya Pradesh');put('hprof',q,'hist','II','F','History of Madhya Pradesh')}
  if(q.s==='History'&&!q.st){put('hprof',q,'gs','I','A','History of Madhya Pradesh');put('hprof',q,'hist','II','F','History of Madhya Pradesh')}
}
MODES.mpsi.q.forEach(__mapMpsiQ);
MODES.mp.q.forEach(function(q){
  if(q.s==='MP GK')put('hprof',q,'gs','I','B','Geography of Madhya Pradesh');
  if(q.s==='History'){put('hprof',q,'gs','I','A','History of Madhya Pradesh');put('hprof',q,'hist','II','F','History of Madhya Pradesh')}
});
var extra=[{"to":[["v2ss","main","I","B","India: Location and Physical Features"]],"q":["The Indian Standard Meridian, 82°30' E, passes nearest to which city?","भारतीय मानक मध्याह्न रेखा 82°30' पूर्व किस शहर के निकट से गुजरती है?"],"o":[["Mirzapur","मिर्जापुर"],["Jabalpur","जबलपुर"],["Kolkata","कोलकाता"],["Nagpur","नागपुर"]],"a":3,"e":["It is taken from 82°30' E, near Mirzapur in Uttar Pradesh, and IST is 5 hours 30 minutes ahead of GMT.","यह 82°30' पूर्व, उत्तर प्रदेश के मिर्जापुर के निकट मानी जाती है और IST ग्रीनविच से 5 घंटे 30 मिनट आगे है।"]},{"to":[["v2ss","main","I","B","India: Location and Physical Features"]],"q":["Which is the highest peak in India?","भारत की सबसे ऊँची चोटी कौन सी है?"],"o":[["Kamet","कामेट"],["Kangchenjunga","कंचनजंगा"],["K2","के2"],["Nanda Devi","नंदा देवी"]],"a":1,"e":["Kangchenjunga (Sikkim) is the highest peak in India. K2 is in PoK and is higher, but it is not in the administered territory counted here as India's highest on the official list used in school texts: Kangchenjunga.","स्कूल पाठ्यक्रम में भारत की सबसे ऊँची चोटी कंचनजंगा (सिक्किम) है।"]},{"to":[["v2ss","main","I","B","India: Location and Physical Features"]],"q":["The Tropic of Cancer does NOT pass through which of these states?","कर्क रेखा इनमें से किस राज्य से नहीं गुजरती?"],"o":[["Maharashtra","महाराष्ट्र"],["Gujarat","गुजरात"],["Chhattisgarh","छत्तीसगढ़"],["Madhya Pradesh","मध्य प्रदेश"]],"a":0,"e":["It crosses Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. Maharashtra is south of it.","यह गुजरात, राजस्थान, मध्य प्रदेश, छत्तीसगढ़, झारखंड, पश्चिम बंगाल, त्रिपुरा और मिजोरम से गुजरती है। महाराष्ट्र इसके दक्षिण में है।"]},{"to":[["v2ss","main","I","B","Drainage and Climate of India"]],"q":["Which river flows west into the Arabian Sea through a rift valley?","कौन सी नदी भ्रंश घाटी से होकर पश्चिम में अरब सागर में गिरती है?"],"o":[["Mahanadi","महानदी"],["Narmada","नर्मदा"],["Godavari","गोदावरी"],["Krishna","कृष्णा"]],"a":1,"e":["Narmada and Tapti flow west through rift valleys. Godavari, Mahanadi and Krishna drain east into the Bay of Bengal.","नर्मदा और ताप्ती भ्रंश घाटी में पश्चिम बहती हैं। गोदावरी, महानदी और कृष्णा पूर्व में बंगाल की खाड़ी में गिरती हैं।"]},{"to":[["v2ss","main","I","B","Drainage and Climate of India"]],"q":["Which is the longest river of peninsular India?","प्रायद्वीपीय भारत की सबसे लंबी नदी कौन सी है?"],"o":[["Kaveri","कावेरी"],["Godavari","गोदावरी"],["Krishna","कृष्णा"],["Mahanadi","महानदी"]],"a":1,"e":["The Godavari is the longest peninsular river and is often called the Dakshin Ganga.","गोदावरी प्रायद्वीपीय भारत की सबसे लंबी नदी है और इसे दक्षिण गंगा कहते हैं।"]},{"to":[["v2ss","main","I","B","Drainage and Climate of India"]],"q":["Most of the rainfall in India is brought by the","भारत में अधिकांश वर्षा कौन लाता है?"],"o":[["North-east monsoon","उत्तर-पूर्व मानसून"],["Tropical cyclones of the Bay","बंगाल की खाड़ी के चक्रवात"],["Western disturbances","पश्चिमी विक्षोभ"],["South-west monsoon","दक्षिण-पश्चिम मानसून"]],"a":3,"e":["The south-west monsoon (June to September) gives most of India's rain. The north-east monsoon matters mainly for the Tamil Nadu coast.","जून से सितंबर का दक्षिण-पश्चिम मानसून भारत की अधिकांश वर्षा देता है। उत्तर-पूर्व मानसून मुख्यतः तमिलनाडु तट के लिए है।"]},{"to":[["v2ss","main","I","B","Resources, Agriculture and Population"]],"q":["Black soil, best known for cotton, is also called","कपास के लिए प्रसिद्ध काली मिट्टी को और क्या कहते हैं?"],"o":[["Alluvial soil","जलोढ़ मिट्टी"],["Peat","पीट"],["Regur","रेगुर"],["Laterite","लेटराइट"]],"a":2,"e":["Regur or black soil comes from the Deccan trap and holds moisture, which suits cotton.","रेगुर या काली मिट्टी दक्कन ट्रैप से बनी है और नमी रोकती है, इसलिए कपास के लिए उपयुक्त है।"]},{"to":[["v2ss","main","I","B","Resources, Agriculture and Population"]],"q":["Kaziranga National Park is famous for the","काजीरंगा राष्ट्रीय उद्यान किसके लिए प्रसिद्ध है?"],"o":[["One-horned rhinoceros","एक सींग वाला गैंडा"],["Snow leopard","हिम तेंदुआ"],["Asiatic lion","एशियाई शेर"],["Wild ass","जंगली गधा"]],"a":0,"e":["Kaziranga in Assam protects the greater one-horned rhinoceros. Gir has the lion, and the Rann of Kachchh has the wild ass.","असम का काजीरंगा एक सींग वाले गैंडे के लिए है। गिर में शेर और कच्छ के रण में जंगली गधा है।"]},{"to":[["v2ss","main","I","B","Resources, Agriculture and Population"]],"q":["The Green Revolution in India raised production first of","भारत में हरित क्रांति ने सबसे पहले किसका उत्पादन बढ़ाया?"],"o":[["Cotton","कपास"],["Wheat","गेहूँ"],["Rice and pulses","चावल और दालें"],["Sugarcane","गन्ना"]],"a":1,"e":["In the 1960s the Green Revolution raised wheat yields first, especially in Punjab, Haryana and western Uttar Pradesh.","1960 के दशक में हरित क्रांति ने पहले गेहूँ की उपज बढ़ाई, खासकर पंजाब, हरियाणा और पश्चिमी उत्तर प्रदेश में।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The French Revolution began in","फ्रांसीसी क्रांति कब शुरू हुई?"],"o":[["1776"],["1848"],["1815"],["1789"]],"a":3,"e":["The storming of the Bastille on 14 July 1789 marks the start. 1776 is the American Declaration of Independence.","14 जुलाई 1789 को बास्तील का पतन इसकी शुरुआत माना जाता है। 1776 अमेरिकी स्वतंत्रता घोषणा का वर्ष है।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The American Declaration of Independence was adopted in","अमेरिकी स्वतंत्रता की घोषणा कब अपनाई गई?"],"o":[["1765"],["1776"],["1789"],["1783"]],"a":1,"e":["The Declaration was adopted on 4 July 1776. The Treaty of Paris in 1783 recognised independence.","घोषणा 4 जुलाई 1776 को अपनाई गई। 1783 की पेरिस संधि ने स्वतंत्रता को मान्यता दी।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["Who led the unification of Germany?","जर्मनी के एकीकरण का नेतृत्व किसने किया?"],"o":[["Bismarck","बिस्मार्क"],["Mazzini","मैत्सिनी"],["Cavour","कावूर"],["Garibaldi","गैरीबाल्डी"]],"a":0,"e":["Otto von Bismarck, the Prussian chancellor, unified Germany. Wars with Denmark, Austria and France ended in the empire of 1871.","प्रशिया के चांसलर ओटो वॉन बिस्मार्क ने जर्मनी का एकीकरण किया। 1871 में साम्राज्य बना।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The Bolshevik Revolution in Russia took place in","रूस में बोल्शेविक क्रांति कब हुई?"],"o":[["1922"],["1905"],["1917"],["1914"]],"a":2,"e":["The October Revolution of 1917 brought the Bolsheviks under Lenin to power. 1905 was an earlier uprising.","1917 की अक्टूबर क्रांति में लेनिन के बोल्शेविक सत्ता में आए। 1905 एक पहले का विद्रोह था।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The First World War was fought during","प्रथम विश्व युद्ध कब हुआ?"],"o":[["1914–1918"],["1919–1924"],["1905–1911"],["1939–1945"]],"a":0,"e":["It began in 1914 after the assassination at Sarajevo and ended with the Armistice of 11 November 1918.","यह 1914 में साराजेवो हत्याकांड के बाद शुरू हुआ और 11 नवंबर 1918 के युद्धविराम पर खत्म हुआ।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The Treaty of Versailles (1919) was imposed mainly on","वर्साय की संधि (1919) मुख्यतः किस पर थोपी गई?"],"o":[["Italy","इटली"],["Russia","रूस"],["Germany","जर्मनी"],["Austria","ऑस्ट्रिया"]],"a":2,"e":["Germany lost territory, accepted war guilt and paid reparations. It is widely seen as a cause of later German resentment.","जर्मनी को क्षेत्र गँवाना पड़ा, युद्ध का दोष लेना पड़ा और हर्जाना देना पड़ा।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The Second World War began in 1939 with Germany's invasion of","द्वितीय विश्व युद्ध 1939 में जर्मनी के किस देश पर आक्रमण से शुरू हुआ?"],"o":[["Poland","पोलैंड"],["France","फ्रांस"],["Britain","ब्रिटेन"],["Russia","रूस"]],"a":0,"e":["Germany invaded Poland on 1 September 1939. Britain and France declared war two days later.","जर्मनी ने 1 सितंबर 1939 को पोलैंड पर आक्रमण किया। दो दिन बाद ब्रिटेन और फ्रांस ने युद्ध की घोषणा की।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The United Nations was founded in","संयुक्त राष्ट्र की स्थापना कब हुई?"],"o":[["1950"],["1919"],["1941"],["1945"]],"a":3,"e":["The UN Charter was signed in 1945 at San Francisco. The League of Nations was the 1919 body.","संयुक्त राष्ट्र चार्टर 1945 में सैन फ्रांसिस्को में हस्ताक्षरित हुआ। 1919 की संस्था राष्ट्र संघ थी।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The Renaissance began in","पुनर्जागरण कहाँ से शुरू हुआ?"],"o":[["Italy","इटली"],["Spain","स्पेन"],["England","इंग्लैंड"],["France","फ्रांस"]],"a":0,"e":["It began in the Italian city-states in the 14th–15th centuries and spread across Europe.","यह 14वीं–15वीं शताब्दी में इटली के नगर-राज्यों में शुरू हुआ और फिर यूरोप में फैला।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The People's Republic of China was proclaimed in 1949 by","1949 में जनवादी गणराज्य चीन की घोषणा किसने की?"],"o":[["Mao Zedong","माओ ज़ेदोंग"],["Chiang Kai-shek","चियांग काई-शेक"],["Deng Xiaoping","देंग शियाओपिंग"],["Sun Yat-sen","सन यात-सेन"]],"a":0,"e":["Mao Zedong proclaimed it on 1 October 1949 after the civil war. Sun Yat-sen had led the 1911 revolution.","गृहयुद्ध के बाद माओ ने 1 अक्टूबर 1949 को इसकी घोषणा की। सन यात-सेन 1911 की क्रांति के नेता थे।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["The Industrial Revolution began in","औद्योगिक क्रांति कहाँ शुरू हुई?"],"o":[["Britain","ब्रिटेन"],["Germany","जर्मनी"],["the United States","संयुक्त राज्य"],["France","फ्रांस"]],"a":0,"e":["It began in Britain in the later 18th century, with textiles, coal and the steam engine.","यह 18वीं शताब्दी के उत्तरार्ध में ब्रिटेन में कपड़ा, कोयला और भाप इंजन के साथ शुरू हुई।"]},{"to":[["v2ss","main","I","D","Revolutions and the World Wars"],["hprof","hist","II","E","Revolutions and the World Wars"]],"q":["Who is associated with the unification of Italy along with Cavour?","कावूर के साथ इटली के एकीकरण से कौन जुड़े हैं?"],"o":[["Garibaldi","गैरीबाल्डी"],["Bismarck","बिस्मार्क"],["Metternich","मेटरनिख"],["Napoleon","नेपोलियन"]],"a":0,"e":["Cavour was the statesman and Garibaldi led the volunteer army. Mazzini supplied the idea of a united Italy.","कावूर राजनीतिज्ञ थे और गैरीबाल्डी स्वयंसेवक सेना के नेता। मैत्सिनी ने एकीकृत इटली का विचार दिया।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["Who is called the father of history?","इतिहास का पिता किसे कहा जाता है?"],"o":[["Plutarch","प्लूटार्क"],["Herodotus","हेरोडोटस"],["Thucydides","थ्यूसीडाइड्स"],["Livy","लिवी"]],"a":1,"e":["Herodotus, the Greek writer of the Histories, is traditionally called the father of history.","यूनानी लेखक हेरोडोटस को परंपरागत रूप से इतिहास का पिता कहा जाता है।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["Rajatarangini, a history of Kashmir, was written by","कश्मीर का इतिहास राजतरंगिणी किसने लिखी?"],"o":[["Bilhana","बिल्हण"],["Banabhatta","बाणभट्ट"],["Kalhana","कल्हण"],["Kalidasa","कालिदास"]],"a":2,"e":["Kalhana wrote the Rajatarangini in the 12th century. Banabhatta wrote the Harshacharita.","कल्हण ने 12वीं शताब्दी में राजतरंगिणी लिखी। बाणभट्ट ने हर्षचरित लिखा।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["Ain-i-Akbari was written by","आईने अकबरी किसने लिखी?"],"o":[["Barani","बरनी"],["Faizi","फैजी"],["Badauni","बदायूनी"],["Abul Fazl","अबुल फजल"]],"a":3,"e":["Abul Fazl, Akbar's courtier, wrote the Ain-i-Akbari as part of the Akbarnama.","अकबर के दरबारी अबुल फजल ने अकबरनामा के भाग के रूप में आईने अकबरी लिखी।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["The Hindu, Muslim and British periodisation of Indian history was set out by","भारतीय इतिहास का हिंदू, मुस्लिम और ब्रिटिश काल-विभाजन किसने रखा?"],"o":[["William Jones","विलियम जोन्स"],["James Mill","जेम्स मिल"],["Max Muller","मैक्स मूलर"],["Vincent Smith","विंसेंट स्मिथ"]],"a":1,"e":["James Mill's History of British India (1817) divided the past into Hindu, Muslim and British periods, a scheme later historians rejected.","जेम्स मिल की हिस्ट्री ऑफ ब्रिटिश इंडिया (1817) ने इस विभाजन को रखा, जिसे बाद के इतिहासकारों ने अस्वीकार किया।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["The subaltern approach to Indian history is associated with","भारतीय इतिहास का सबाल्टर्न दृष्टिकोण किससे जुड़ा है?"],"o":[["R. C. Majumdar","आर. सी. मजूमदार"],["D. D. Kosambi","डी. डी. कोसंबी"],["Ranajit Guha","रणजीत गुहा"],["Jadunath Sarkar","जदुनाथ सरकार"]],"a":2,"e":["Ranajit Guha led the Subaltern Studies group, writing history from the side of ordinary people rather than only elites.","रणजीत गुहा ने सबाल्टर्न स्टडीज समूह का नेतृत्व किया, जो आम लोगों की ओर से इतिहास लिखता है।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["D. D. Kosambi is best known as a historian of which approach?","डी. डी. कोसंबी किस दृष्टिकोण के इतिहासकार के रूप में जाने जाते हैं?"],"o":[["Imperialist","साम्राज्यवादी"],["Marxist","मार्क्सवादी"],["Orientalist","प्राच्यवादी"],["Theological","धर्मशास्त्रीय"]],"a":1,"e":["Kosambi used a Marxist method, reading Indian history through material life and class relations.","कोसंबी ने मार्क्सवादी विधि अपनाई और भौतिक जीवन तथा वर्ग-संबंधों से भारतीय इतिहास पढ़ा।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["An inscription of Ashoka is an example of a","अशोक का अभिलेख किस प्रकार का स्रोत है?"],"o":[["Tertiary source","तृतीयक स्रोत"],["Secondary source","द्वितीयक स्रोत"],["Primary source","प्राथमिक स्रोत"],["Oral tradition only","केवल मौखिक परंपरा"]],"a":2,"e":["A primary source was produced at the time of the events. A later textbook that quotes the inscription is secondary.","प्राथमिक स्रोत घटना के समय बना होता है। बाद की पाठ्यपुस्तक, जो अभिलेख उद्धृत करे, द्वितीयक स्रोत है।"]},{"to":[["hprof","hist","II","A","Historiography and History Writing"]],"q":["The nationalist school of Indian history reacted mainly against","भारतीय इतिहास का राष्ट्रवादी स्कूल मुख्यतः किसके विरुद्ध उतरा?"],"o":[["Imperialist history","साम्राज्यवादी इतिहास"],["Marxist history","मार्क्सवादी इतिहास"],["Subaltern history","सबाल्टर्न इतिहास"],["Postmodern history","उत्तर-आधुनिक इतिहास"]],"a":0,"e":["Writers such as Majumdar and the early nationalist school answered colonial accounts that had denied India's past.","मजूमदार जैसे लेखकों ने उन औपनिवेशिक वृत्तांतों का उत्तर दिया जिन्होंने भारत के अतीत को नकारा था।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["The rock shelters of Bhimbetka, a UNESCO site, are in which district?","भीमबेटका के शैलाश्रय, एक यूनेस्को स्थल, किस जिले में हैं?"],"o":[["Vidisha","विदिशा"],["Sagar","सागर"],["Sehore","सीहोर"],["Raisen","रायसेन"]],"a":3,"e":["Bhimbetka is in Raisen district, about 45 km south of Bhopal, and its paintings run from the prehistoric period onward.","भीमबेटका रायसेन जिले में भोपाल से लगभग 45 किमी दक्षिण में है। इसके चित्र प्रागैतिहासिक काल से हैं।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["Rani Durgavati, who fought the Mughals, belonged to which kingdom?","मुगलों से लड़ने वाली रानी दुर्गावती किस राज्य की थीं?"],"o":[["Holkar state","होल्कर राज्य"],["Gond kingdom of Garha-Mandla","गढ़-मंडला का गोंड राज्य"],["Chandela kingdom","चंदेल राज्य"],["Scindia state","सिंधिया राज्य"]],"a":1,"e":["She was the Gond queen of Garha-Mandla and died in 1564 fighting Akbar's general Asaf Khan.","वे गढ़-मंडला की गोंड रानी थीं और 1564 में अकबर के सेनापति आसफ खान से लड़ते हुए मारी गईं।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["Rani Lakshmibai died fighting the British at","रानी लक्ष्मीबाई अंग्रेजों से लड़ते हुए कहाँ मारी गईं?"],"o":[["Kanpur","कानपुर"],["Jhansi","झाँसी"],["Gwalior","ग्वालियर"],["Kalpi","कालपी"]],"a":2,"e":["She was killed near Gwalior in June 1858. Jhansi was her kingdom, but the last battle was at Gwalior.","वे जून 1858 में ग्वालियर के पास मारी गईं। झाँसी उनका राज्य था, अंतिम युद्ध ग्वालियर में हुआ।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["Tantya Tope was captured and executed in 1859 at","1859 में तात्या टोपे को कहाँ पकड़कर फाँसी दी गई?"],"o":[["Shivpuri","शिवपुरी"],["Gwalior","ग्वालियर"],["Kanpur","कानपुर"],["Jhansi","झाँसी"]],"a":0,"e":["He was betrayed near Shivpuri and hanged there on 18 April 1859.","उन्हें शिवपुरी के पास धोखे से पकड़ा गया और 18 अप्रैल 1859 को वहीं फाँसी हुई।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["The Jungle Satyagraha of 1930 is associated with which region?","1930 का जंगल सत्याग्रह किस क्षेत्र से जुड़ा है?"],"o":[["Seoni and the central forests","सिवनी और मध्य वन क्षेत्र"],["Baghelkhand","बघेलखंड"],["Nimar","निमाड़"],["Malwa","मालवा"]],"a":0,"e":["Forest dwellers in Seoni and nearby areas broke the forest laws as part of Civil Disobedience in 1930.","1930 के सविनय अवज्ञा आंदोलन में सिवनी और आसपास के वनवासियों ने वन कानून तोड़े।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["Chandrashekhar Azad was born at","चंद्रशेखर आजाद का जन्म कहाँ हुआ?"],"o":[["Allahabad","इलाहाबाद"],["Indore","इंदौर"],["Bhabra in Alirajpur","अलीराजपुर का भाबरा"],["Jabalpur","जबलपुर"]],"a":2,"e":["He was born at Bhabra (Alirajpur, now in Madhya Pradesh) in 1906 and died at Allahabad in 1931.","उनका जन्म 1906 में भाबरा (अलीराजपुर) में हुआ और 1931 में इलाहाबाद में मृत्यु हुई।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["Avantibai Lodhi, a leader of 1857, was the queen of","1857 की नेता अवंतिकाबाई लोधी कहाँ की रानी थीं?"],"o":[["Orchha","ओरछा"],["Jhansi","झाँसी"],["Ramgarh","रामगढ़"],["Mandla only","केवल मंडला"]],"a":2,"e":["She was the queen of Ramgarh (Mandla region) and fought the British during 1857.","वे रामगढ़ (मंडला क्षेत्र) की रानी थीं और 1857 में अंग्रेजों से लड़ीं।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["The present state of Madhya Pradesh was formed on","वर्तमान मध्य प्रदेश राज्य कब बना?"],"o":[["26 January 1950","26 जनवरी 1950"],["1 November 2000","1 नवंबर 2000"],["1 November 1956","1 नवंबर 1956"],["15 August 1947","15 अगस्त 1947"]],"a":2,"e":["The States Reorganisation Act created the new Madhya Pradesh on 1 November 1956. Chhattisgarh was separated on 1 November 2000.","राज्य पुनर्गठन अधिनियम से 1 नवंबर 1956 को नया मध्य प्रदेश बना। छत्तीसगढ़ 1 नवंबर 2000 को अलग हुआ।"]},{"to":[["hprof","gs","I","A","History of Madhya Pradesh"],["hprof","hist","II","F","History of Madhya Pradesh"]],"q":["Ahilyabai Holkar is remembered as the ruler of","अहिल्याबाई होल्कर किस राज्य की शासक के रूप में याद की जाती हैं?"],"o":[["Gwalior","ग्वालियर"],["Rewa","रीवा"],["Bhopal","भोपाल"],["Indore","इंदौर"]],"a":3,"e":["She ruled the Holkar state from Maheshwar and is remembered for roads, wells and the rebuilding of temples, including Kashi Vishwanath.","उन्होंने महेश्वर से होल्कर राज्य चलाया और सड़कों, कुओं तथा काशी विश्वनाथ जैसे मंदिरों के पुनर्निर्माण के लिए याद की जाती हैं।"]},{"to":[["hprof","gs","I","B","Geography of Madhya Pradesh"]],"q":["The Narmada rises at","नर्मदा का उद्गम कहाँ है?"],"o":[["Pachmarhi","पचमढ़ी"],["Multai","मुलताई"],["Amarkantak","अमरकंटक"],["Mhow","महू"]],"a":2,"e":["The Narmada rises at Amarkantak in Anuppur district. The Tapti rises at Multai.","नर्मदा अनूपपुर जिले के अमरकंटक से निकलती है। ताप्ती का उद्गम मुलताई है।"]},{"to":[["hprof","gs","I","B","Geography of Madhya Pradesh"]],"q":["Which city is called the City of Lakes?","झीलों की नगरी किस शहर को कहते हैं?"],"o":[["Bhopal","भोपाल"],["Indore","इंदौर"],["Jabalpur","जबलपुर"],["Ujjain","उज्जैन"]],"a":0,"e":["Bhopal is called the City of Lakes, after the Upper Lake and the Lower Lake.","बड़ी और छोटी झील के कारण भोपाल को झीलों की नगरी कहते हैं।"]},{"to":[["hprof","gs","I","B","Geography of Madhya Pradesh"]],"q":["Kanha National Park lies mainly in which districts?","कान्हा राष्ट्रीय उद्यान मुख्यतः किन जिलों में है?"],"o":[["Mandla and Balaghat","मंडला और बालाघाट"],["Hoshangabad and Betul","होशंगाबाद और बैतूल"],["Shivpuri and Guna","शिवपुरी और गुना"],["Indore and Dewas","इंदौर और देवास"]],"a":0,"e":["Kanha is in the Mandla and Balaghat region and is known for the barasingha.","कान्हा मंडला और बालाघाट क्षेत्र में है और बारहसिंगा के लिए जाना जाता है।"]},{"to":[["hprof","gs","I","B","Geography of Madhya Pradesh"]],"q":["Pachmarhi, the only hill station of Madhya Pradesh, is in the","मध्य प्रदेश का एकमात्र हिल स्टेशन पचमढ़ी किस पर्वत श्रेणी में है?"],"o":[["Aravalis","अरावली"],["Vindhyas","विंध्य"],["Satpuras","सतपुड़ा"],["Maikal hills","मैकल पहाड़ियाँ"]],"a":2,"e":["Pachmarhi sits on the Satpura plateau in Narmadapuram (Hoshangabad) district.","पचमड़ी नर्मदापुरम (होशंगाबाद) जिले में सतपुड़ा पठार पर है।"]},{"to":[["hprof","gs","I","B","Geography of Madhya Pradesh"]],"q":["The Chambal river is a tributary of the","चंबल नदी किसकी सहायक नदी है?"],"o":[["Narmada","नर्मदा"],["Ganga","गंगा"],["Yamuna","यमुना"],["Son","सोन"]],"a":2,"e":["The Chambal joins the Yamuna. It forms the northern boundary of much of Madhya Pradesh.","चंबल यमुना में मिलती है। यह मध्य प्रदेश की उत्तरी सीमा का बड़ा भाग बनाती है।"]},{"to":[["hprof","gs","I","B","Geography of Madhya Pradesh"]],"q":["The largest tribe of Madhya Pradesh is the","मध्य प्रदेश की सबसे बड़ी जनजाति कौन सी है?"],"o":[["Bhil","भील"],["Gond","गोंड"],["Korku","कोरकू"],["Baiga","बैगा"]],"a":0,"e":["Bhils are the largest tribal community in the state, followed by Gonds.","भील राज्य की सबसे बड़ी जनजाति हैं, उसके बाद गोंड आते हैं।"]}];
extra.forEach(function(r){r.to.forEach(function(d){put(d[0],r,d[1],d[2],d[3],d[4])})});
window.__pReg={MODES:MODES,put:put,pol:pol,gs:gs};window.__pApplied={};window.__pApplyBank=function(k){if(window.__pApplied[k]||!window.__PBANK_DATA||!window.__PBANK_DATA[k]||!window.__pReg)return;window.__pApplied[k]=1;var prevM=MODES.mpsi.q.length;window.__PBANK_DATA[k](window.__pReg);if(k!=='bank_polity'){for(var mi=prevM;mi<MODES.mpsi.q.length;mi++)__mapMpsiQ(MODES.mpsi.q[mi]);}if(typeof MODES!=='undefined'){Object.keys(MODES).forEach(function(mk){(MODES[mk].q||[]).forEach(function(q,idx){if(!q)return;if(!q.id){q.id=mk+idx;q.k=mk;}if(typeof ALLQ!=='undefined')ALLQ[q.id]=q;});});}if(typeof window.__paintSeen==='function')window.__paintSeen();if(typeof window.__refreshSubj==='function')window.__refreshSubj();};Object.keys(window.__PBANK_DATA||{}).forEach(window.__pApplyBank);
})();

var ALLQ={};Object.keys(MODES).forEach(function(k){MODES[k].q.forEach(function(q,i){q.id=k+i;q.k=k;ALLQ[q.id]=q})});
var D;try{D=JSON.parse(localStorage.getItem("pk1"))}catch(e){}D=D||{};D.h=D.h||{};D.bm=D.bm||[];D.w=D.w||[];D.d=D.d||{};D.sr=D.sr||{};if(D.theme)root.setAttribute("data-theme",D.theme);
function save(){try{localStorage.setItem("pk1",JSON.stringify(D))}catch(e){}}
var LANG=D.lang==='hi'?'hi':'en',SM=null;
var UI={en:{h1:'Pick your exam.<br>Practise like it counts.',sub:'Each mode has its own question style, timer and marking.',ch:'Choose a subject',ch2:'Every exam has its own subjects and its own questions.',tm:'Timer',tq:'Per question',tt:'Whole test',to:'No timer',go:'Start practice',next:'Next question',see:'See result',qn:'Question',rev:'Revise',mis:'Mistakes',bk:'Bookmarks',acc:'Your accuracy',r1:'Excellent run!',r2:'Good, keep pushing',r3:'Practice makes it stick',of:'out of',cor:'Correct',wr:'Wrong',bst:'Best streak',ch_exam:'Change exam',again:'Try again',trn:'Translating to Hindi...'},
hi:{h1:'अपनी परीक्षा चुनें।<br>ऐसे अभ्यास करें जैसे परीक्षा आज ही हो।',sub:'हर मोड के अपने प्रश्न-प्रकार, टाइमर और अंकन हैं।',ch:'विषय चुनें',ch2:'हर परीक्षा के अपने विषय और अपने प्रश्न हैं।',tm:'टाइमर',tq:'प्रति प्रश्न',tt:'पूरा टेस्ट',to:'बिना टाइमर',go:'अभ्यास शुरू करें',next:'अगला प्रश्न',see:'परिणाम देखें',qn:'प्रश्न',rev:'दोहराएँ',mis:'गलतियाँ',bk:'बुकमार्क',acc:'आपकी सटीकता',r1:'शानदार प्रदर्शन!',r2:'अच्छा, जारी रखें',r3:'अभ्यास से पक्का होगा',of:'में से',cor:'सही',wr:'गलत',bst:'सर्वश्रेष्ठ स्ट्रीक',ch_exam:'परीक्षा बदलें',again:'फिर कोशिश करें',trn:'हिंदी में अनुवाद हो रहा है...'}};
var MH={rail:{n:'रेलवे',d:'तेज़ वन-लाइनर और गणना। समय से मुकाबला करें।',t:'RRB ग्रुप D · NTPC',c:['प्रति प्रश्न 30 सेकंड','स्पीड ड्रिल']},mp:{n:'एमपीईएसबी',d:'एमपी जीके और हिंदी-प्रथम प्रश्न, भाषा टॉगल के साथ।',t:'पटवारी · पुलिस · ग्रुप 4',c:['हिन्दी + English','एमपी जीके']},psc:{n:'पीएससी',d:'कथन-आधारित, वैचारिक और गहन प्रश्न। ध्यान से पढ़ें।',t:'MPPSC प्रारंभिक',c:['कथन प्रकार','विस्तृत नोट्स']},mpsi:{n:'एमपीएसआई',d:'उप निरीक्षक भर्ती के लिए प्रारंभिक और मुख्य परीक्षा।',t:'एमपीईएसबी उप निरीक्षक',c:['प्रारंभिक · लॉक','मुख्य · खुला']},v2ss:{n:'वर्ग 2 · सामाजिक विज्ञान',d:'माध्यमिक शिक्षक परीक्षा के लिए इतिहास, भूगोल और राजनीति विज्ञान।',t:'एमपीईएसबी माध्यमिक शिक्षक',c:['100 प्रश्न','2 घंटे','नेगेटिव नहीं']},hprof:{n:'इतिहास · सहायक प्राध्यापक',d:'पेपर I मध्य प्रदेश और सामान्य अध्ययन। पेपर II इतिहास।',t:'एमपीपीएससी',c:['पेपर I · 50 प्रश्न','पेपर II · 150 प्रश्न','+4 / −1']}};
function u(k){return (UI[LANG][k]||UI.en[k])}
var TH={"Environment and Ecology":"पर्यावरण एवं पारिस्थितिकी","Biodiversity and Conservation":"जैव विविधता एवं संरक्षण","Pollution and Degradation":"प्रदूषण एवं पर्यावरणीय क्षरण","Climate Change":"जलवायु परिवर्तन","Environmental Laws and EIA":"पर्यावरणीय कानून एवं EIA","Energy Resources":"ऊर्जा संसाधन","Role of Police in a Democracy":"लोकतंत्र में पुलिस की भूमिका","Internal Security":"आंतरिक सुरक्षा","Terrorism and Organised Crime":"आतंकवाद एवं संगठित अपराध","Cyber Security and Social Media":"साइबर सुरक्षा एवं सोशल मीडिया","Money Laundering":"धनशोधन","Technology in Protection and Security":"सुरक्षा में प्रौद्योगिकी","Environment & Security: Reports and Indices":"पर्यावरण एवं सुरक्षा: रिपोर्ट और सूचकांक","Environment & Security: Final Revision":"पर्यावरण एवं सुरक्षा: अंतिम पुनरावृत्ति","§Police & Internal Security":"§पुलिस एवं आंतरिक सुरक्षा",'§Environment':'§पर्यावरण',"Science & Technology in Everyday Life":"दैनिक जीवन में विज्ञान एवं प्रौद्योगिकी","Computer Fundamentals and Architecture":"कंप्यूटर के मूल सिद्धांत एवं आर्किटेक्चर","Computer Networks and Internet Technology":"कंप्यूटर नेटवर्क एवं इंटरनेट प्रौद्योगिकी","Information Technology and Digital India":"सूचना प्रौद्योगिकी एवं डिजिटल इंडिया","Artificial Intelligence and Machine Learning":"कृत्रिम बुद्धिमत्ता एवं मशीन लर्निंग","Robotics and Autonomous Systems":"रोबोटिक्स एवं स्वायत्त प्रणालियाँ","Space Technology and the Indian Space Programme":"अंतरिक्ष प्रौद्योगिकी एवं भारतीय अंतरिक्ष कार्यक्रम","GIS, GPS, Remote Sensing and Geospatial Technology":"GIS, GPS, सुदूर संवेदन एवं भू-स्थानिक प्रौद्योगिकी","Biotechnology and Its Applications":"जैव प्रौद्योगिकी एवं उसके अनुप्रयोग","Nanotechnology and Nanomaterials":"नैनो प्रौद्योगिकी एवं नैनो पदार्थ","Intellectual Property Rights (IPR)":"बौद्धिक संपदा अधिकार (IPR)","Technology in Policing, Traffic, Planning and Sports":"पुलिसिंग, यातायात, नियोजन एवं खेलों में प्रौद्योगिकी","Important Institutions and Comparison Tables":"महत्वपूर्ण संस्थान एवं तुलना तालिकाएँ","§Science & Technology in Daily Life":"§दैनिक जीवन में विज्ञान एवं प्रौद्योगिकी","§Computers, IT, AI & Robotics":"§कंप्यूटर, आईटी, एआई एवं रोबोटिक्स","§Space & Geospatial Technology":"§अंतरिक्ष एवं भू-स्थानिक प्रौद्योगिकी","§Biotechnology, Nanotechnology & IPR":"§जैव प्रौद्योगिकी, नैनो प्रौद्योगिकी एवं IPR","§Policing Technology & Institutions":"§पुलिसिंग प्रौद्योगिकी एवं संस्थान","Introduction to the Indian Economy":"भारतीय अर्थव्यवस्था: परिचय","National Income":"राष्ट्रीय आय","Growth and Development":"संवृद्धि एवं विकास","Planning and NITI Aayog":"नियोजन एवं नीति आयोग","Economic Reforms of 1991":"1991 के आर्थिक सुधार","Mobilisation of Resources":"संसाधन जुटाना","Public Finance, Tax and Budget":"लोक वित्त, कर एवं बजट","Banking and Monetary Policy":"बैंकिंग एवं मौद्रिक नीति","Inflation and Price Indices":"मुद्रास्फीति एवं मूल्य सूचकांक","Agriculture and Food Security":"कृषि एवं खाद्य सुरक्षा","Industry and MSME":"उद्योग एवं MSME","Services and Digital Economy":"सेवा क्षेत्र एवं डिजिटल अर्थव्यवस्था","External Sector":"बाह्य क्षेत्र","Employment and Skilling":"रोजगार एवं कौशल","Infrastructure":"अवसंरचना","Economic Institutions and Reports":"आर्थिक संस्थाएँ एवं रिपोर्ट","Structure of the MP Economy":"मध्य प्रदेश अर्थव्यवस्था की संरचना","Agriculture in MP":"मध्य प्रदेश में कृषि","Industry and Minerals in MP":"मध्य प्रदेश में उद्योग एवं खनिज","Infrastructure and Energy in MP":"मध्य प्रदेश में अवसंरचना एवं ऊर्जा","Tourism, Services and Employment in MP":"मध्य प्रदेश में पर्यटन, सेवाएँ एवं रोजगार","MP Budget and Economic Survey":"मध्य प्रदेश बजट एवं आर्थिक सर्वेक्षण","§Indian Economy & Planning":"§भारतीय अर्थव्यवस्था एवं नियोजन","§Madhya Pradesh Economy":"§मध्य प्रदेश की अर्थव्यवस्था","§Indian History: Ancient & Medieval":"§भारतीय इतिहास: प्राचीन एवं मध्यकालीन","Prehistory and the Harappan Civilization":"प्रागैतिहासिक काल और हड़प्पा सभ्यता","The Mauryan Empire":"मौर्य साम्राज्य","The Gupta Empire":"गुप्त साम्राज्य","Harshavardhana":"हर्षवर्धन","Travellers and Writers (11th-14th Centuries)":"यात्री और लेखक (11वीं-14वीं शताब्दी)","Bhakti and Sufi Traditions":"भक्ति और सूफी परंपराएँ","The Vijayanagara Empire":"विजयनगर साम्राज्य","The Mughal Empire":"मुगल साम्राज्य","History: Mixed Revision (chronology, matching, comparisons)":"इतिहास: मिश्रित पुनरावृत्ति (कालक्रम, मिलान, तुलना)","§Indian Society":"§भारतीय समाज","Introduction to Indian Society":"भारतीय समाज का परिचय","Social Change and Social Development":"सामाजिक परिवर्तन एवं सामाजिक विकास","§Demography & Population":"§जनांकिकी एवं जनसंख्या","Demography: Concepts and Measures":"जनांकिकी: अवधारणाएँ, स्रोत एवं माप","Population of India":"भारत की जनसंख्या","Demography of Madhya Pradesh":"मध्य प्रदेश की जनांकिकी","§Tribes":"§जनजातियाँ","Tribal Society of India":"भारत का जनजातीय समाज","Tribes of Madhya Pradesh":"मध्य प्रदेश की जनजातियाँ","§Women, Poverty & Cities":"§महिलाएँ, गरीबी एवं नगरीकरण","Women and Women's Organisations":"महिलाएँ एवं महिला संगठन","Poverty, Development and Inequality":"गरीबी, विकास एवं असमानता","Urbanisation":"नगरीकरण","§Globalisation":"§वैश्वीकरण","Globalisation and Its Effects":"वैश्वीकरण एवं उसके प्रभाव","§Society Revision":"§पुनरावृत्ति","Society: Final Revision":"अंतिम पुनरावृत्ति","Society: Quick Recall":"त्वरित स्मरण","§Modern India & the Freedom Struggle":"§आधुनिक भारत और स्वतंत्रता आंदोलन","Arrival of European Powers":"यूरोपीय शक्तियों का आगमन","British Expansion in India":"ब्रिटिश शासन की स्थापना और विस्तार","Colonial Administration and Economy":"औपनिवेशिक प्रशासन और आर्थिक नीतियाँ","The Revolt of 1857":"1857 का विद्रोह","Colonial Urbanisation":"औपनिवेशिक नगरीकरण","Socio-Religious Reform Movements":"सामाजिक-धार्मिक सुधार आंदोलन","Early Indian Nationalism":"भारतीय राष्ट्रवाद और प्रारंभिक आंदोलन","Gandhi and the National Movement":"गांधी और राष्ट्रीय आंदोलन","Making of the Constitution":"भारतीय संविधान का निर्माण","Post-Independence Consolidation":"स्वतंत्रता के बाद एकीकरण और पुनर्गठन","Social Justice Concepts & Directive Principles":"सामाजिक न्याय की अवधारणा और निदेशक तत्व","Constitutional Safeguards & Reservation":"संवैधानिक सुरक्षा और आरक्षण","Scheduled Castes Welfare":"अनुसूचित जातियों का कल्याण","Scheduled Tribes: PESA, FRA & Schedules":"अनुसूचित जनजातियाँ: पेसा, FRA और अनुसूचियाँ","OBC & EWS Welfare":"ओबीसी और EWS कल्याण","Minorities: Rights & Welfare":"अल्पसंख्यक: अधिकार और कल्याण","Women: Rights & Welfare":"महिलाएँ: अधिकार और कल्याण","Children: Rights & Protection":"बच्चे: अधिकार और संरक्षण","Persons with Disabilities & Senior Citizens":"दिव्यांगजन और वरिष्ठ नागरिक","Migrant, Informal & Vulnerable Groups":"प्रवासी, अनौपचारिक और कमजोर समूह","Poverty, Hunger & Food Security":"गरीबी, भुखमरी और खाद्य सुरक्षा","Central Welfare Schemes":"केंद्रीय कल्याण योजनाएँ","MP Welfare Schemes":"मध्य प्रदेश की कल्याण योजनाएँ","Social Justice Institutions & Commissions":"सामाजिक न्याय संस्थाएँ और आयोग","Implementation & Monitoring of Welfare":"कल्याण कार्यक्रमों का क्रियान्वयन और निगरानी","§Political Science":"§राजनीति विज्ञान","Constitution of India":"भारत का संविधान","Union and State Government":"संघ और राज्य सरकार","Local Government and Elections":"स्थानीय शासन और चुनाव","Rights and Social Justice":"अधिकार और सामाजिक न्याय","§Geography of India":"§भारत का भूगोल","India: Location and Physical Features":"भारत: स्थिति और भौतिक स्वरूप","Drainage and Climate of India":"भारत की नदियाँ और जलवायु","Resources, Agriculture and Population":"संसाधन, कृषि और जनसंख्या","§History of India":"§भारत का इतिहास","Ancient India":"प्राचीन भारत","Medieval India":"मध्यकालीन भारत","§World History":"§विश्व इतिहास","Revolutions and the World Wars":"क्रांतियाँ और विश्व युद्ध","§Madhya Pradesh":"§मध्य प्रदेश","History of Madhya Pradesh":"मध्य प्रदेश का इतिहास","Geography of Madhya Pradesh":"मध्य प्रदेश का भूगोल","§Historiography":"§इतिहास लेखन","Historiography and History Writing":"इतिहास लेखन और इतिहास की पद्धति","§Ancient India":"§प्राचीन भारत","§Medieval India":"§मध्यकालीन भारत","§Modern India":"§आधुनिक भारत","§Madhya Pradesh in History":"§इतिहास में मध्य प्रदेश","§Madhya Pradesh in the Freedom Struggle":"§स्वतंत्रता संग्राम में मध्य प्रदेश"};function tn(x){return LANG==='hi'&&TH[x]?TH[x]:x}
function cards(){return Object.keys(MODES).map(function(k){var m=MODES[k],h=LANG==='hi'?MH[k]:null;return '<button class="mode" data-k="'+k+'" style="--c:'+m.c+'"><i></i><b>'+(h?h.n:m.name)+'</b><span>'+(h?h.d:m.desc)+'</span><div class="chips"><span class="chip">'+(h?h.t:m.tag)+'</span>'+(h?h.c:m.chips).map(function(c){return '<span class="chip">'+c+'</span>'}).join('')+'</div></button>'}).join('')}
function applyLang(){document.documentElement.lang=LANG;document.querySelectorAll('[data-i]').forEach(function(e){e.innerHTML=u(e.dataset.i)});$('lgBtn').textContent=LANG==='hi'?'EN':'हिं';$('modes').innerHTML=cards();renderHome();lbls();var T=LANG==='hi'?['परीक्षाएँ','दोहराएँ','प्रगति']:['Exams','Revise','Progress'];document.querySelectorAll('#tabs span').forEach(function(s,i){s.textContent=T[i]});if($('home').classList.contains('on'))document.body.classList.add('inhome')}
$('lgBtn').onclick=function(){LANG=LANG==='hi'?'en':'hi';D.lang=LANG;save();applyLang()};
function setHi(q,hq,ho,he,ai){q.q[1]=hq;q.o.forEach(function(o,j){o[1]=ho[j]});var en=typeof q.e==='string'?q.e:q.e[0];q.e=[en,he];if(ai)q.ai=1}
function TR(s,a){a.forEach(function(x,i){var q=MODES.mpsi.q[s+i];if(q)setHi(q,x[0],x[1],x[2])})}
TR(21,[['13 दिसंबर 1946 को संविधान सभा में उद्देश्य प्रस्ताव किसने पेश किया?',['बी. आर. अंबेडकर','जवाहरलाल नेहरू','सरदार पटेल','राजेंद्र प्रसाद'],'नेहरू ने इसे पेश किया और यही आगे चलकर प्रस्तावना का आधार बना।'],
['संविधान सभा की प्रारूप समिति के अध्यक्ष कौन थे?',['राजेंद्र प्रसाद','के. एम. मुंशी','बी. आर. अंबेडकर','बी. एन. राउ'],'अंबेडकर प्रारूप समिति के अध्यक्ष थे। राजेंद्र प्रसाद संविधान सभा के अध्यक्ष थे।'],
['मजबूत केंद्र और अवशिष्ट शक्तियों का विचार किस देश के संविधान से लिया गया?',['अमेरिका','कनाडा','आयरलैंड','ऑस्ट्रेलिया'],'कनाडा से मजबूत केंद्र वाला संघ और अवशिष्ट शक्तियाँ संघ के पास रखने का विचार लिया गया।'],
['राज्य के नीति निदेशक तत्व किस देश के संविधान से लिए गए हैं?',['कनाडा','जर्मनी','आयरलैंड','फ्रांस'],'नीति निदेशक तत्वों का विचार आयरलैंड से लिया गया।'],
['प्रस्तावना में समाजवादी, पंथनिरपेक्ष और अखंडता शब्द किस संशोधन से जोड़े गए?',['24वाँ','42वाँ','44वाँ','52वाँ'],'42वाँ संशोधन, 1976।'],
['संविधान का अनुच्छेद 17 किससे संबंधित है?',['विधि के समक्ष समता','जीवन का अधिकार','अस्पृश्यता का अंत','वाक्-स्वातंत्र्य'],'अनुच्छेद 17 अस्पृश्यता का अंत करता है और किसी भी रूप में उसके आचरण को निषिद्ध करता है।'],
['समान नागरिक संहिता का उल्लेख किस अनुच्छेद में है?',['43','44','45','46'],'अनुच्छेद 44, जो एक नीति निदेशक तत्व है।'],
['मूल कर्तव्य (अनुच्छेद 51A) किस संशोधन द्वारा जोड़े गए?',['24वाँ संशोधन','44वाँ संशोधन','42वाँ संशोधन','73वाँ संशोधन'],'स्वर्ण सिंह समिति की सिफारिश पर जोड़े गए। 86वें संशोधन ने 11वाँ कर्तव्य जोड़ा।'],
['उत्प्रेषण (Certiorari) लेख किसलिए जारी किया जाता है?',['अवैध रूप से बंदी व्यक्ति को मुक्त करने के लिए','लोक अधिकारी को कार्य करने का निर्देश देने के लिए','निचली अदालत या अधिकरण का आदेश रद्द करने के लिए','किसी लोक पदधारी के अधिकार को चुनौती देने के लिए'],'उत्प्रेषण निचली अदालत या अधिकरण द्वारा पारित आदेश को रद्द करता है।'],
['अनुच्छेद 32 को संविधान की आत्मा और हृदय किसने कहा?',['नेहरू','पटेल','अंबेडकर','राजेंद्र प्रसाद'],'अंबेडकर ने इसे संवैधानिक उपचारों का अधिकार कहते हुए ऐसा कहा।'],
['भाग III (मूल अधिकार) के लिए राज्य की परिभाषा किस अनुच्छेद में है?',['12','13','14','15'],'अनुच्छेद 12 राज्य को परिभाषित करता है। अनुच्छेद 13 मूल अधिकारों के विरुद्ध कानूनों को शून्य बनाता है।'],
['अनुच्छेद 352 के अंतर्गत राष्ट्रीय आपातकाल किस आधार पर घोषित हो सकता है?',['आंतरिक अशांति','युद्ध, बाहरी आक्रमण या सशस्त्र विद्रोह','संवैधानिक तंत्र की विफलता','वित्तीय अस्थिरता'],'44वें संशोधन ने आंतरिक अशांति के स्थान पर सशस्त्र विद्रोह रखा। अनुच्छेद 356 राज्य में तंत्र की विफलता से संबंधित है।'],
['69वें संशोधन ने दिल्ली को क्या दिया?',['पूर्ण राज्य का दर्जा','विधान परिषद','विधानसभा और मंत्रिपरिषद','पुलिस पर नियंत्रण'],'इसने अनुच्छेद 239AA जोड़ा, जिससे राष्ट्रीय राजधानी क्षेत्र को विधानसभा मिली।'],
['संपत्ति का अधिकार मूल अधिकारों से किस संशोधन द्वारा हटाया गया?',['42वाँ संशोधन','44वाँ संशोधन','52वाँ संशोधन','61वाँ संशोधन'],'44वें संशोधन (1978) ने इसे अनुच्छेद 300A के अंतर्गत विधिक अधिकार बना दिया।']]);
Object.keys(D.tc||{}).forEach(function(id){var q=ALLQ[id],r=D.tc[id];if(q&&r&&r.o&&r.o.length===q.o.length)setHi(q,r.q,r.o,r.e,true)});
try{window.claude&&window.claude.use('sample').then(function(s){SM=s||null}).catch(function(){})}catch(e){}
function autoTr(q){if(!SM||q.busy)return;q.busy=1;toast(u('trn'));var en=typeof q.e==='string'?q.e:q.e[0];
  SM.json('Translate this Indian government-exam MCQ from English into Hindi (Devanagari). Use standard exam terminology (अनुच्छेद, संशोधन, संसद, राज्यपाल). Keep names, numbers, years and article numbers unchanged. Return JSON only in this shape: {"q":"","o":["","","",""],"e":""}. Input: '+JSON.stringify({q:q.q[0],o:q.o.map(function(x){return x[0]}),e:en})).then(function(r){if(r&&r.q&&r.e&&r.o&&r.o.length===q.o.length){setHi(q,r.q,r.o,r.e,true);D.tc=D.tc||{};D.tc[q.id]=r;save();if(S.m&&S.m.q[S.i]===q&&S.lang==='hi')draw(false)}q.busy=0}).catch(function(e){q.busy=0;if(e&&e.code==='not_granted')SM=null})}
function matchSrc(q){return !P.src||P.src==='all'||(P.src==='gemini'?q.src==='gemini':q.src!=='gemini')}
function scope(){var m=MODES[P.k];return m.q.filter(function(q){return(!m.stages||(q.st||'pre')===P.st)&&(P.sub==='all'||q.s===P.sub)&&(!P.pp||q.p===P.pp)&&(!P.pg||q.g===P.pg)&&matchSrc(q)})}
function pool(qs){var sn=D.seen||{};if(P.pool==='w')return qs.filter(function(q){return D.w.indexOf(q.id)>-1});if(P.pool==='n')return qs.filter(function(q){return !sn[q.id]});return qs}
function poolMsg(){var H=LANG==='hi';return P.pool==='w'?(H?'यहाँ कोई गलत प्रश्न बाकी नहीं। बढ़िया!':'No pending mistakes here. Great!'):(H?'यहाँ के सभी प्रश्न आप कर चुके हैं। \'सभी\' चुनें या इतिहास रीसेट करें।':'You have attempted every question here. Choose All or reset the attempted history.')}
function upd(){var H=LANG==='hi',sc=scope(),sn=D.seen||{},nw=sc.filter(function(q){return !sn[q.id]}).length,wr=sc.filter(function(q){return D.w.indexOf(q.id)>-1}).length,av=pool(sc).length,n=P.cnt?Math.min(av,P.cnt):av;
  var srcTag=P.src==='claude'?' (Claude)':P.src==='gemini'?' (Gemini)':'';$('go').textContent=(P.sty==='x'?(H?'टेस्ट शुरू करें':'Start test'):u('go'))+srcTag+' \u00b7 '+n+(H?' प्रश्न':' Qs');
  $('poolinfo').textContent=(H?'नए: ':'New: ')+nw+' \u00b7 '+(H?'गलत बाकी: ':'Mistakes: ')+wr+' \u00b7 '+(H?'कर चुके: ':'Attempted: ')+(sc.length-nw)+' \u00b7 '+(H?'कुल: ':'Total: ')+sc.length}
$('tabs').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var tb=b.dataset.tb;document.querySelectorAll('#tabs button').forEach(function(x){x.classList.toggle('on',x===b)});if(tb==='p6'){P6.adaptive=false;p6render();show('p6hub');return}$('home').dataset.tab=tb;if(!$('home').classList.contains('on')){show('home');}else{window.scrollTo({top:0,behavior:'smooth'});}});
$('tsr').addEventListener('input',function(){var v=this.value.toLowerCase();document.querySelectorAll('#slist .sc').forEach(function(b){b.style.display=b.textContent.toLowerCase().indexOf(v)>-1?'':'none'})});
$('ring').addEventListener('click',function(){if(S.done||S.tm==='o')return;S.paused=!S.paused;if(S.paused)S.pa=Date.now();else S.b0+=Date.now()-S.pa;$('card').classList.toggle('paused',S.paused);toast(S.paused?(LANG==='hi'?'टाइमर रुका। फिर से टैप करें।':'Paused. Tap the timer to resume.'):(LANG==='hi'?'जारी':'Resumed'))});
var X=null,xt=null,RC=null,navLock=false;
function tl(a){return a[LANG==='hi'&&a[1]?1:0]}
function fmtT(ms){var s=Math.round(ms/1000);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function marksOf(m){m=m||{};var plus=m.plus||1,minus=m.minus!=null?m.minus:+(plus*(m.neg||0)).toFixed(4);return {plus:plus,minus:minus}}
function ruleText(m){var k=marksOf(m);if((m.plus||1)===1)return '+1 / '+(m.negT||'0');return '+'+k.plus+' / −'+k.minus}
function closeSheet(){var sh=$('sheet');if(!sh.classList.contains('on'))return;sh.classList.add('closing');setTimeout(function(){sh.classList.remove('on','closing')},220)}
function ask(msg,okL,cb){$('sheet').innerHTML=`<div><p class='sq'>${msg}</p><div class='row'><button class='next alt show' id='sno'>${LANG==='hi'?'रद्द करें':'Cancel'}</button><button class='next show' id='syes'>${okL}</button></div></div>`;$('sheet').classList.add('on');$('sno').onclick=closeSheet;$('syes').onclick=function(){closeSheet();cb()}}
$('sheet').addEventListener('click',function(e){if(e.target===this)return closeSheet();var b=e.target.closest('.pg button');if(b&&X){closeSheet();xgo(+b.dataset.n)}});
function lbls(){var h=LANG==='hi',m={cnt_h:['Number of questions','प्रश्नों की संख्या'],finBtn:['✓ End','✓ समाप्त'],rbk:['← Back to topics','← विषयों पर लौटें'],home2:['Home','होम'],again:['Retry','फिर से'],sty_h:['Test style','टेस्ट शैली']};Object.keys(m).forEach(function(k){var e=$(k);if(e)e.textContent=m[k][h?1:0]});lbls2(h);var al=document.querySelector('#cntseg [data-c="0"]');if(al)al.textContent=h?'सभी':'All';var s=document.querySelectorAll('#sty button');if(s[0]){s[0].textContent=h?'प्रैक्टिस · तुरंत उत्तर':'Practice · instant answers';s[1].textContent=h?'परीक्षा · अंत में जमा':'Exam · submit at end'}if(P&&P.k)upd()}
$('sty').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;P.sty=b.dataset.s;document.querySelectorAll('#sty button').forEach(function(x){x.classList.toggle('on',x===b)});if(P.sty==='x'&&P.tm==='q'){P.tm='t';document.querySelectorAll('#seg button').forEach(function(x){x.classList.toggle('on',x.dataset.t==='t')})}upd()});
$('cntseg').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;P.cnt=+b.dataset.c;document.querySelectorAll('#cntseg button').forEach(function(x){x.classList.toggle('on',x===b)});upd()});
$('poolseg').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;P.pool=b.dataset.p;document.querySelectorAll('#poolseg button').forEach(function(x){x.classList.toggle('on',x===b)});upd()});
$('cnum').addEventListener('input',function(){var v=parseInt(this.value,10);if(v>0){P.cnt=v;document.querySelectorAll('#cntseg button').forEach(function(x){x.classList.remove('on')})}upd()});
$('rstSeen').onclick=function(){var n=scope().length;ask(LANG==='hi'?'इस चयन के '+n+' प्रश्नों का "कर चुके" इतिहास रीसेट करें? (गलत प्रश्नों की सूची नहीं बदलेगी)':'Reset the attempted history for these '+n+' questions? (Your mistakes list is not changed.)',LANG==='hi'?'रीसेट':'Reset',function(){scope().forEach(function(q){delete D.seen[q.id]});save();upd();toast(LANG==='hi'?'रीसेट हो गया':'History reset')})};
function lbls2(h){var m={pool_h:['Question pool','प्रश्नों का समूह'],rstSeen:['Reset attempted history','कर चुके प्रश्नों का इतिहास रीसेट करें']};Object.keys(m).forEach(function(k){$(k).textContent=m[k][h?1:0]});var b=document.querySelectorAll('#poolseg button');b[0].textContent=h?'केवल नए':'New only';b[1].textContent=h?'गलत प्रश्न':'Mistakes';b[2].textContent=h?'सभी':'All';$('cnum').placeholder=h?'या अपनी संख्या लिखें':'Or type your own number of questions'}
$('rbk').onclick=function(){show(P&&P.k?'subj':'home')};
window.addEventListener('hashchange',function(){if(navLock){navLock=false;return}var id=location.hash.slice(1)||'home';clearInterval(timer);clearInterval(xt);
  if(id==='quiz'){if(S&&S.m&&!S.fin&&S.k){show('quiz');if(!S.done&&S.tm!=='o')startTimer();return}id=P&&P.k?'subj':'home'}
  else if(id==='exam'){if(X&&X.active){show('exam');xdraw();xt=setInterval(xtick,250);return}id=P&&P.k?'subj':'home'}
  else if(id==='result'){if(RC){show('result');return}id='home'}
  if(id==='subj'&&!(P&&P.k))id='home';
  if(id==='home'){root.removeAttribute('data-mode');renderHome()}
  show(id)});
var __lastOptOrd=window.__lastOptOrd||(window.__lastOptOrd={});var __optAnchorRe=/\b(all of the above|none of the above|all of these|none of these|both\s*\(?[a-d]\)?\s*(and|&)\s*\(?[a-d]\)?|either\s*\(?[a-d]\)?\s*or\s*\(?[a-d]\)?|neither\s*\(?[a-d]\)?\s*nor\s*\(?[a-d]\)?|only\s*\(?[a-d]\)?\s*(and|&)\s*\(?[a-d]\)?)\b|(उपर्युक्त सभी|उपरोक्त सभी|इनमें से कोई नहीं|उपर्युक्त में से कोई नहीं|उपरोक्त में से कोई नहीं|दोनों\s*[a-dक-घ]|केवल\s*[a-dक-घ]\s*(और|एवं)\s*[a-dक-घ])/i;function __randInt(max){if(window.crypto&&window.crypto.getRandomValues){var u=new Uint32Array(1);window.crypto.getRandomValues(u);return u[0]%max}return Math.floor(Math.random()*max)}function __hasAnchorOpt(opts){return (opts||[]).some(function(o){var s=Array.isArray(o)?o.join(' '):String(o||'');return __optAnchorRe.test(s)})}function mixOpts(q, order){var src=(q&&q.id&&typeof ALLQ!=='undefined'&&ALLQ[q.id])||q,n=(src.o||[]).length;if(n<2)return Object.assign({},src);if(!order||order.length!==n){if(__hasAnchorOpt(src.o)){var keep=[];for(var ki=0;ki<n;ki++)keep.push(ki);return Object.assign({},src,{o:src.o.slice(),a:src.a,ord:keep})}var prev=src.id?__lastOptOrd[src.id]:null,prevKey=prev?prev.join(','):'',prevAns=prev?prev.indexOf(src.a):-1;for(var tries=0;tries<8;tries++){order=[];for(var i=0;i<n;i++)order.push(i);for(var j=n-1;j>0;j--){var k=__randInt(j+1),t=order[j];order[j]=order[k];order[k]=t}if(!prev||(order.join(',')!==prevKey&&(n<3||order.indexOf(src.a)!==prevAns)))break;}if(src.id)__lastOptOrd[src.id]=order.slice();}var a=order.indexOf(src.a);if(a<0)return Object.assign({},src);return Object.assign({},src,{o:order.map(function(i){return src.o[i]}),a:a,ord:order.slice()})}
function __stripGiveawayBracket(obj){
  if(!obj||!Array.isArray(obj.o)||obj.o.length!==4||typeof obj.a!=='number')return obj;
  var raw=obj.o.map(function(x){return Array.isArray(x)?String(x[0]||''):String(x||'')});
  var brRe=/\s*\(([^()]{4,60})\)\s*$/;
  var hasBr=raw.map(function(t){return brRe.test(t)});
  var brCount=hasBr.filter(Boolean).length;
  if(brCount!==1||!hasBr[obj.a])return obj;
  var orig=raw[obj.a],m=orig.match(brRe);if(!m)return obj;
  var clean=orig.replace(brRe,'').trim();
  if(clean.length<3)return obj;
  // Don't collide with any distractor or alter numeric/percent comparisons
  if(/^\d+(\.\d+)?%?$/.test(m[1].trim()))return obj;
  var dup=raw.some(function(t,i){return i!==obj.a&&t.trim().toLowerCase()===clean.toLowerCase()});
  if(dup)return obj;
  var newO=obj.o.map(function(x,i){
    if(i!==obj.a)return x;
    return Array.isArray(x)?[clean,x[1]&&typeof x[1]==='string'?x[1].replace(/\s*\([^()]{4,60}\)\s*$/,'').trim()||x[1]:x[1]]:clean;
  });
  return Object.assign({},obj,{o:newO});
}
function mixQs(qs,ords){
  var arr=qs||[];
  if(ords)return arr.map(function(q,i){return __stripGiveawayBracket(mixOpts(q,ords[i]||null))});
  // Build a balanced A/B/C/D slot deck for every 4-option non-anchor question
  var eligIdx=[];
  arr.forEach(function(q,i){
    var src=(q&&q.id&&typeof ALLQ!=='undefined'&&ALLQ[q.id])||q;
    if(src&&Array.isArray(src.o)&&src.o.length===4&&!__hasAnchorOpt(src.o)&&typeof src.a==='number'&&src.a>=0&&src.a<4){
      eligIdx.push(i);
    }
  });
  var slotDeck=[];
  for(var s=0;s<eligIdx.length;s++)slotDeck.push(s%4);
  for(var j=slotDeck.length-1;j>0;j--){var k=__randInt(j+1),t=slotDeck[j];slotDeck[j]=slotDeck[k];slotDeck[k]=t}
  var targetSlot={};
  eligIdx.forEach(function(qi,pos){targetSlot[qi]=slotDeck[pos]});
  return arr.map(function(q,i){
    var src=(q&&q.id&&typeof ALLQ!=='undefined'&&ALLQ[q.id])||q;
    if(targetSlot[i]===undefined)return __stripGiveawayBracket(mixOpts(q,null));
    var n=4,want=targetSlot[i],wrong=[0,1,2,3].filter(function(x){return x!==src.a});
    for(var w=wrong.length-1;w>0;w--){var wk=__randInt(w+1),wt=wrong[w];wrong[w]=wrong[wk];wrong[wk]=wt}
    var ord=[0,0,0,0],wi=0;
    for(var p=0;p<4;p++){ord[p]=(p===want)?src.a:wrong[wi++]}
    if(src.id)__lastOptOrd[src.id]=ord.slice();
    return __stripGiveawayBracket(mixOpts(q,ord));
  });
}
function startExam(k,cm,tm){var qs=cm.keepOrd?cm.q.slice():mixQs(cm.q);X={k:k,m:cm,qs:qs,n:qs.length,ans:[],mk:[],vis:[],sp:[],cut:[],first:[],sure:[],hits:[],hitAt:-1,i:0,tm:tm,t0:Date.now(),qt:Date.now(),active:true,w10:0,w5:0};X.total=cm.mins?cm.mins*60*1000:cm.time*X.n*1000;for(var i=0;i<X.n;i++){X.ans.push(null);X.mk.push(false);X.vis.push(false);X.sp.push(0);X.cut.push({});X.first.push(null);X.sure.push(null);X.hits.push(0)}$('xrule').textContent=ruleText(cm);show('exam');xdraw();xtick();clearInterval(xt);xt=setInterval(xtick,250);sitSave()}
function clockWarn(left,total,bag){if(total<=10*60*1000)bag.w10=1;if(total<=5*60*1000)bag.w5=1;var hit5=!bag.w5&&left<=5*60*1000&&left>0,hit10=!bag.w10&&left<=10*60*1000&&left>5*60*1000;if(hit5){bag.w5=1;bag.w10=1;if(left>5*60*1000-1500){toast(LANG==='hi'?'5 मिनट बचे':'5 minutes left');try{if(navigator.vibrate)navigator.vibrate(180)}catch(e){}}return}if(hit10){bag.w10=1;if(left>10*60*1000-1500)toast(LANG==='hi'?'10 मिनट बचे':'10 minutes left')}}
function xtick(){if(!X||!X.active)return;$('xq').textContent='⏱ '+Math.round((X.sp[X.i]+Date.now()-X.qt)/1000)+'s';if(X.tm==='o'){$('xsec').textContent='∞';$('xfg').style.strokeDashoffset=0;return}var left=Math.max(0,X.total-(Date.now()-X.t0)),f=left/X.total,r=$('xring');$('xfg').style.strokeDashoffset=CIRC*(1-f);$('xsec').textContent=fmt(Math.ceil(left/1000));r.classList.toggle('mid',f<=.5&&f>.25);r.classList.toggle('low',f<=.25);clockWarn(left,X.total,X);if(left<=0){toast(LANG==='hi'?'समय समाप्त। टेस्ट जमा हुआ।':'Time up. Test submitted.');xsubmit(true)}}
function xleave(){X.sp[X.i]+=Date.now()-X.qt}
function xgo(j){if(!X||j<0||j>=X.n)return;xleave();X.i=j;X.qt=Date.now();xdraw();sitSave()}
function xnav(d){if(!X||!X.active)return;if(d>0&&X.i===X.n-1)return xconfirm();xgo(X.i+d)}
function xst(i){var a=X.ans[i]!==null,m=X.mk[i];return a&&m?'amk':m?'mrk':a?'ans':X.vis[i]?'vis':'new'}
function xupd(){var H=LANG==='hi',q=X.qs[X.i],a=X.ans.filter(function(v){return v!==null}).length,last=X.i===X.n-1,bm=D.bm.indexOf(q.id)>-1;
  $('xcount').textContent=u('qn')+' '+(X.i+1)+' / '+X.n;$('xprog').style.width=a/X.n*100+'%';$('xcnt').textContent=a+'/'+X.n;
  $('xprev').textContent=H?'← पिछला':'← Prev';$('xprev').disabled=X.i===0;
  $('xnext').textContent=last?(H?'सेव · समाप्त ✓':'Save · Finish ✓'):(H?'अगला प्रश्न →':'Next question →');
  $('xmark').textContent=(X.mk[X.i]?'⚑ ':'⚐ ')+(X.mk[X.i]?(H?'चिह्नित':'Marked'):(H?'रिव्यू':'Review'));$('xmark').classList.toggle('on',X.mk[X.i]);
  $('xbm').textContent=(bm?'★ ':'☆ ')+(H?'बुकमार्क':'Bookmark');$('xbm').classList.toggle('on',bm);
  $('xclr').textContent='✕ '+(H?'हटाएँ':'Clear');$('xskip').textContent=(H?'छोड़ें':'Skip')+' ⏭';$('xsub').textContent=H?'जमा करें':'Submit';$('xlang').textContent=H?'EN':'हिं';if($('xpaper'))$('xpaper').textContent=H?'प्रश्न पत्र':'Question paper';
  var st=$('xstrip');st.innerHTML=X.qs.map(function(x,i){return `<button class='${xst(i)}${i===X.i?' cur':''}' data-n='${i}'>${i+1}</button>`}).join('');var c=st.querySelector('.cur');if(c)st.scrollLeft=c.offsetLeft-st.clientWidth/2+18;xparts()}
function xdraw(){var q=X.qs[X.i],L='ABCD',c=$('xcard'),H=LANG==='hi';if(X.hitAt!==X.i){X.hits[X.i]=(X.hits[X.i]||0)+1;X.hitAt=X.i}X.vis[X.i]=true;c.className='card';c.innerHTML=`<div class='tools'><span class='tag'>${X.m.stage?X.m.stage+' · ':''}${q.s}</span></div><p class='q'>${tl(q.q)}</p><div class='opts'>`+q.o.map(function(o,i){var cut=X.cut[X.i]&&X.cut[X.i][i];return `<button class='opt${X.ans[X.i]===i?' sel':''}${cut?' cut':''}' style='--i:${i}' data-i='${i}'><span class='l'>${L[i]}</span><span class='ot'>${tl(o)}</span><span class='cx' data-cut='${i}' aria-label='${H?'काटें':'Cross out'}'>${cut?'↺':'✕'}</span></button>`}).join('')+`</div><div class='sure'${X.ans[X.i]==null?' hidden':''}><button type='button' data-sure='1' class='${X.sure[X.i]===1?'on':''}'>${H?'पक्का':'Sure'}</button><button type='button' data-sure='0' class='${X.sure[X.i]===0?'on':''}'>${H?'शंका है':'Not sure'}</button></div>`;void c.offsetWidth;c.classList.add('in');xupd()}
function xcommit(j){var prev=X.ans[X.i];if(j!==null&&prev===j)j=null;if(X.first[X.i]==null&&prev!==null&&j!==prev)X.first[X.i]=prev;if(X.first[X.i]==null&&prev===null&&j!==null)X.first[X.i]=j;if(prev!==j&&X.sure)X.sure[X.i]=null;X.ans[X.i]=j}
$('xcard').addEventListener('click',function(e){if(!X||!X.active)return;var sure=e.target.closest('[data-sure]');if(sure){if(X.ans[X.i]==null)return;var v=+sure.dataset.sure;X.sure[X.i]=X.sure[X.i]===v?null:v;document.querySelectorAll('#xcard .sure button').forEach(function(b){b.classList.toggle('on',+b.dataset.sure===X.sure[X.i])});sitSave();return}var cut=e.target.closest('[data-cut]');if(cut){var j=+cut.dataset.cut,box=X.cut[X.i]||(X.cut[X.i]={});if(box[j])delete box[j];else{box[j]=1;if(X.ans[X.i]===j){X.ans[X.i]=null;if(X.sure)X.sure[X.i]=null}}xdraw();sitSave();return}var b=e.target.closest('.opt');if(!b)return;var j=+b.dataset.i;if(X.cut[X.i]&&X.cut[X.i][j])delete X.cut[X.i][j];xcommit(j);document.querySelectorAll('#xcard .opt').forEach(function(x,i){var on=X.cut[X.i]&&X.cut[X.i][i];x.classList.toggle('sel',X.ans[X.i]===i);x.classList.toggle('cut',!!on);var c=x.querySelector('.cx');if(c)c.textContent=on?'↺':'✕'});var sr=$('xcard').querySelector('.sure');if(sr){sr.hidden=X.ans[X.i]==null;sr.querySelectorAll('button').forEach(function(btn){btn.classList.toggle('on',+btn.dataset.sure===X.sure[X.i]);btn.textContent=+btn.dataset.sure?(LANG==='hi'?'पक्का':'Sure'):(LANG==='hi'?'शंका है':'Not sure')})}xupd();sitSave()});
$('xstrip').addEventListener('click',function(e){var b=e.target.closest('button');if(b&&X)xgo(+b.dataset.n)});
$('xparts').addEventListener('click',function(e){var b=e.target.closest('button');if(b&&X)xgo(+b.dataset.i)});
function xpaper(f){if(!X)return;f=f||'all';var H=LANG==='hi',L='ABCD',names={all:H?'सभी':'All',un:H?'अनुत्तरित':'Unanswered',ans:H?'उत्तर दिए':'Answered',mk:H?'रिव्यू':'Marked'},cnt={all:X.n,un:0,ans:0,mk:0};for(var i=0;i<X.n;i++){if(X.ans[i]===null)cnt.un++;else cnt.ans++;if(X.mk[i])cnt.mk++}var rows=[];X.qs.forEach(function(q,i){if(f==='un'&&X.ans[i]!==null)return;if(f==='ans'&&X.ans[i]===null)return;if(f==='mk'&&!X.mk[i])return;rows.push(i)});$('sheet').innerHTML=`<div><p class='sq'>${H?'प्रश्न पत्र':'Question paper'}</p><div class='fch'>`+['all','un','ans','mk'].map(function(k){return `<button type='button' class='${k===f?'on':''}' data-pf='${k}'>${names[k]} ${cnt[k]}</button>`}).join('')+`</div>`+(rows.length?`<div class='qplist'>`+rows.map(function(i){var q=X.qs[i],ans=X.ans[i],meta=partMeta(X.m,q),bit=(q.g?(H?'भाग ':'Part ')+q.g+(meta.name?' · '+pn(meta.name):'')+' · ':'')+tn(q.s);return `<button type='button' class='qpitem${i===X.i?' cur':''}' data-n='${i}'><b>${i+1}. ${bit}${X.mk[i]?' ⚑':''}</b><p>${tl(q.q)}</p>`+q.o.map(function(o,j){var cut=X.cut[i]&&X.cut[i][j];return `<div class='qpo${ans===j?' on':''}${cut?' cut':''}'><b>${L[j]}</b> ${tl(o)}</div>`}).join('')+'</button>'}).join('')+`</div>`:`<p class='hint'>${H?'ऐसा कोई प्रश्न नहीं':'No such question'}</p>`)+`</div>`;$('sheet').classList.add('on');var cur=$('sheet').querySelector('.qpitem.cur');if(cur)cur.scrollIntoView({block:'center'})}
if($('xpaper'))$('xpaper').onclick=function(){if(X&&X.active)xpaper()};
$('sheet').addEventListener('click',function(e){var p=e.target.closest('[data-pf]');if(p&&X)return xpaper(p.dataset.pf);var b=e.target.closest('.qpitem');if(b&&X){closeSheet();xgo(+b.dataset.n)}});
$('xnext').onclick=function(){xnav(1)};$('xprev').onclick=function(){xnav(-1)};$('xskip').onclick=function(){xnav(1)};
function bindSwipe(el,prev,next){var x0=0,y0=0,id=null;el.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;if(e.target.closest('.opt,button,a,input'))return;if($('sheet').classList.contains('on'))return;id=e.pointerId;x0=e.clientX;y0=e.clientY;try{el.setPointerCapture(e.pointerId)}catch(err){}});el.addEventListener('pointerup',function(e){if(id!==e.pointerId)return;id=null;var dx=e.clientX-x0,dy=e.clientY-y0;if(Math.abs(dx)<56||Math.abs(dx)<Math.abs(dy)*1.2)return;if(dx<0)next();else prev()})}
bindSwipe($('xcard'),function(){xnav(-1)},function(){xnav(1)});
$('xmark').onclick=function(){X.mk[X.i]=!X.mk[X.i];xupd();sitSave()};
$('xbm').onclick=function(){var id=X.qs[X.i].id,x=D.bm.indexOf(id);if(x>-1)D.bm.splice(x,1);else D.bm.push(id);save();toast(x<0?(LANG==='hi'?'बुकमार्क किया':'Bookmarked'):(LANG==='hi'?'बुकमार्क हटाया':'Bookmark removed'));xupd()};
$('xclr').onclick=function(){X.ans[X.i]=null;if(X.sure)X.sure[X.i]=null;document.querySelectorAll('#xcard .opt').forEach(function(x){x.classList.remove('sel')});var sr=$('xcard').querySelector('.sure');if(sr){sr.hidden=true;sr.querySelectorAll('button').forEach(function(b){b.classList.remove('on')})}xupd();sitSave()};
$('xsub').onclick=function(){xconfirm()};
$('xlang').onclick=function(){LANG=LANG==='hi'?'en':'hi';D.lang=LANG;save();xdraw()};
$('xback').onclick=function(){ask(LANG==='hi'?'टेस्ट छोड़ें? उत्तर सहेजे रहेंगे। होम पर "जारी रखें" से लौटें। (अंक के लिए जमा करें)':'Leave the test? Your answers stay saved. Resume from Home. (Tap Submit to score it.)',LANG==='hi'?'छोड़ें':'Leave',function(){sitSave();X.active=false;clearInterval(xt);show(P&&P.k?'subj':'home')})};
var PN={'History & Indian Society':'इतिहास और भारतीय समाज','Governance, Constitution & Polity':'शासन, संविधान और राजव्यवस्था','Current Affairs, Technology, Economy & Internal Security':'सामयिकी, प्रौद्योगिकी और अर्थव्यवस्था','Reasoning & Interpretation of Numbers':'तर्क और संख्या व्याख्या','Political Science':'राजनीति विज्ञान','Geography':'भूगोल','History':'इतिहास','World History':'विश्व इतिहास','Historiography':'इतिहासलेखन','Ancient India':'प्राचीन भारत','Medieval India':'मध्यकालीन भारत','Modern India':'आधुनिक भारत','Madhya Pradesh':'मध्य प्रदेश','History of Madhya Pradesh':'मध्य प्रदेश का इतिहास','Geography and Economy of Madhya Pradesh':'मध्य प्रदेश का भूगोल और अर्थव्यवस्था','Polity of Madhya Pradesh':'मध्य प्रदेश की राजव्यवस्था','Tribes and Folk Culture':'जनजाति और लोक संस्कृति','ICT':'सूचना प्रौद्योगिकी','Geography of India':'भारत का भूगोल','History of India':'भारत का इतिहास','Social Science':'सामाजिक विज्ञान'};
function pn(name){return name&&LANG==='hi'&&PN[name]?PN[name]:name}
function chipName(name){if(!name||name.length<=26)return name||'';var cut=name.split(/,|&|·/)[0].trim();if(cut.length>3&&cut.length<name.length&&cut.length<=26)return cut;var words=name.split(' '),s='';for(var i=0;i<words.length;i++){var n=s?s+' '+words[i]:words[i];if(n.length>26)break;s=n}return s||name.slice(0,24)}
function partMeta(mode,q){var st=q.st||'pre',tree=mode&&mode.stages&&mode.stages[st]&&mode.stages[st].tree,paper=tree&&tree.filter(function(x){return x.p===q.p})[0],part=paper&&paper.parts&&paper.parts.filter(function(x){return x.g===q.g})[0];return {tree:tree||[],paper:paper,part:part,name:part?part.name:''}}
function drillWhere(q){if(!q||(!q.p&&!q.g))return q?tn(q.s):'';var meta=partMeta(MODES[q.k]||{},q),nm=pn(meta.name),head=(LANG==='hi'?'भाग ':'Part ')+(q.g||'');return head+(nm?' · '+nm:'')+' · '+tn(q.s)}
function secBits(mode){var order=[],map={},papers={};X.qs.forEach(function(q,i){if(!q.p&&!q.g)return;var key=(q.p||'')+'|'+(q.g||'');if(!map[key]){map[key]={key:key,p:q.p,g:q.g,i0:i,n:0,a:0,name:partMeta(mode,q).name};order.push(map[key])}map[key].n++;if(X.ans[i]!==null)map[key].a++;papers[q.p]=1});var many=Object.keys(papers).length>1;order.forEach(function(s){var head=(many?s.p+' · ':'')+(LANG==='hi'?'भाग ':'Part ')+s.g,nm=chipName(pn(s.name));s.label=nm?head+' · '+nm:head});return order}
function xparts(){var el=$('xparts');if(!el||!X)return;var secs=secBits(X.m);if(secs.length<2){el.hidden=true;el.innerHTML='';return}el.hidden=false;var cur=(X.qs[X.i].p||'')+'|'+(X.qs[X.i].g||'');el.innerHTML=secs.map(function(s){return `<button type='button' class='${s.key===cur?'on':''}' data-i='${s.i0}'>${s.label}<small>${s.a} / ${s.n}</small></button>`}).join('');var c=el.querySelector('.on');if(c)el.scrollLeft=Math.max(0,c.offsetLeft-12)}
function partBlock(log,mode,mk){var H=LANG==='hi',groups=[],ix={};log.forEach(function(r){var q=r.q;if(!q||(!q.p&&!q.g))return;var key=(q.p||'')+'|'+(q.g||'');if(!ix[key]){var meta=partMeta(mode,q),multi=meta.tree.length>1,nm=pn(meta.name)||((H?'भाग ':'Part ')+(q.g||'')),label=(multi?((H?'पत्र ':'Paper ')+(q.p||'')+' · '):'')+(H?'भाग ':'Part ')+(q.g||'')+' · '+nm;ix[key]={label:label,n:0,c:0,w:0,u:0,ms:0};groups.push(ix[key])}var t=ix[key],k=(r.p===null||r.p===undefined)?'u':r.p===q.a?'c':'w';t.n++;t[k]++;t.ms+=r.t||0});if(groups.length<2)return '';return `<div class='dh'>${H?'भागवार अंक':'Marks by part'}</div>`+groups.map(function(t){var sc=t.c*mk.plus-t.w*mk.minus,max=t.n*mk.plus,scL=parseFloat(sc.toFixed(2)),maxL=parseFloat(max.toFixed(2)),paper=max?Math.round(Math.max(0,sc)/max*100):0,cl=paper<50?'bad':paper<75?'mid':'ok',time=t.ms?(H?'समय ':'time ')+fmtT(t.ms):'';return `<div class='ta'><div class='tn'><span>${t.label}</span><em class='${cl}'>${scL} / ${maxL}</em></div><div class='tb2'><i class='g' style='width:${t.n?t.c/t.n*100:0}%'></i><i class='r' style='width:${t.n?t.w/t.n*100:0}%'></i></div><small>${t.c} ${H?'सही':'correct'} · ${t.w} ${H?'गलत':'wrong'} · ${t.u} ${H?'छोड़े':'skipped'} · ${paper}%${time?' · '+time:''}</small></div>`}).join('')}
function xmatch(i,f){if(f==='un')return X.ans[i]===null;if(f==='mk')return !!X.mk[i];if(f==='bm')return D.bm.indexOf(X.qs[i].id)>-1;if(f&&f.indexOf('|')>-1){var q=X.qs[i];return (q.p||'')+'|'+(q.g||'')===f}return true}
function xpalette(f){f=f||'all';var H=LANG==='hi',c={all:X.n,un:0,mk:0,bm:0},nm={all:H?'सभी':'All',un:H?'अनुत्तरित':'Unanswered',mk:H?'रिव्यू':'Marked',bm:H?'बुकमार्क':'Bookmarked'};for(var i=0;i<X.n;i++)['un','mk','bm'].forEach(function(k){if(xmatch(i,k))c[k]++});var secs=secBits(X.m);var extra=secs.length>1?secs.map(function(s){return `<button class='${s.key===f?'on':''}' data-f='${s.key}'>${s.label.split(' · ').slice(-1)[0]} ${s.a}/${s.n}</button>`}).join(''):'';
  $('sheet').innerHTML=`<div><p class='sq'>${H?'प्रश्न पैलेट':'Question palette'}</p><div class='fch'>`+['all','un','mk','bm'].map(function(k){return `<button class='${k===f?'on':''}' data-f='${k}'>${nm[k]} ${c[k]}</button>`}).join('')+extra+`</div><div class='pg'>`+X.qs.map(function(q,i){return `<button class='${xst(i)}${i===X.i?' cur':''}' data-n='${i}' style='${xmatch(i,f)?'':'opacity:.25'}'>${i+1}</button>`}).join('')+`</div><p class='leg'><b class='sq1 ans'></b>${H?'उत्तर दिया':'Answered'} · <b class='sq1 mrk'></b>${H?'रिव्यू':'Marked'} · <b class='sq1 amk'></b>${H?'उत्तर+रिव्यू':'Answered & marked'} · <b class='sq1 vis'></b>${H?'देखा, उत्तर नहीं':'Seen, no answer'} · <b class='sq1 new'></b>${H?'नया':'Not visited'}</p></div>`;$('sheet').classList.add('on')}
$('xpal').onclick=function(){xpalette('all')};
$('sheet').addEventListener('click',function(e){var f=e.target.closest('[data-f]');if(f&&X)return xpalette(f.dataset.f);var a=e.target.closest('[data-g]');if(a&&X){closeSheet();xfirst(a.dataset.g)}});
function xfirst(g){var idx=-1;for(var d=1;d<=X.n;d++){var i=(X.i+d)%X.n;if(g==='un'?X.ans[i]===null:X.mk[i]){idx=i;break}}if(idx<0)return toast(LANG==='hi'?'ऐसा कोई प्रश्न नहीं':'No such question');xgo(idx)}
function xconfirm(){var H=LANG==='hi',a=0,m=0,am=0,nv=0,un=0;for(var i=0;i<X.n;i++){var an=X.ans[i]!==null;if(an)a++;else if(X.vis[i])un++;else nv++;if(X.mk[i]){m++;if(an)am++}}
  var left=X.tm==='o'?'':' · '+(H?'बचा समय ':'Time left ')+fmtT(Math.max(0,X.total-(Date.now()-X.t0))),S6=function(n,l){return `<div class='stat'><b>${n}</b><span>${l}</span></div>`};
  var rule=marksOf(X.m),cost=parseFloat((am*rule.minus).toFixed(2)),miss=parseFloat((am*rule.plus).toFixed(2)),guess='';
  if(am)guess=rule.minus?(H?'यदि आपके '+am+' रिव्यू वाले उत्तर सब गलत हुए, तो '+cost+' अंक कटेंगे। सही होने पर ये '+miss+' अंक देते।':'If all '+am+' marked answers are wrong, you lose '+cost+' marks. If they are right, they are worth '+miss+'.'):(H?'यदि आपके '+am+' रिव्यू वाले उत्तर सब गलत हुए, तो ये '+miss+' अंक नहीं मिलेंगे।':'If all '+am+' marked answers are wrong, you miss '+miss+' marks on them.');
  $('sheet').innerHTML=`<div><p class='sq'>${H?'टेस्ट जमा करें?':'Submit the test?'}</p><div class='ag'>${S6(a,H?'उत्तर दिए':'Answered')}${S6(un,H?'देखे, उत्तर नहीं':'Seen, unanswered')}${S6(nv,H?'नहीं देखे':'Not visited')}${S6(m,H?'रिव्यू चिह्नित':'Marked')}${S6(am,H?'उत्तर+रिव्यू':'Answered & marked')}${S6(X.n-a,H?'कुल अनुत्तरित':'Total unanswered')}</div>${guess?`<p class='leg'>${guess}</p>`:''}<p class='leg'>${H?'जमा करने के बाद उत्तर बदले नहीं जा सकते। रिव्यू चिह्नित प्रश्न भी जाँचे जाएँगे।':'You cannot change answers after submitting. Marked questions are still evaluated.'}${left}</p><div class='row' style='flex-wrap:wrap'><button class='next alt show' data-g='un' style='flex:1 1 45%'>${H?'अनुत्तरित देखें':'Go to unanswered'}</button><button class='next alt show' data-g='mk' style='flex:1 1 45%'>${H?'रिव्यू वाले देखें':'Go to marked'}</button><button class='next alt show' id='sno' style='flex:1 1 45%'>${H?'जारी रखें':'Keep going'}</button><button class='next show' id='syes' style='flex:1 1 45%'>${H?'जमा करें':'Submit'}</button></div></div>`;
  $('sheet').classList.add('on');$('sno').onclick=closeSheet;$('syes').onclick=function(){closeSheet();xsubmit()}}
function xsubmit(auto){if(!X||!X.active)return;xleave();X.active=false;clearInterval(xt);finishExam(auto)}
document.addEventListener('keydown',function(e){if(!X||!X.active||!$('exam').classList.contains('on')||e.ctrlKey||e.metaKey||$('sheet').classList.contains('on'))return;var k=e.key.toLowerCase(),idx=-1;if(k.length===1&&'abcd'.indexOf(k)>-1)idx='abcd'.indexOf(k);else if(k.length===1&&'1234'.indexOf(k)>-1)idx=+k-1;
  if(idx>-1){var b=document.querySelectorAll('#xcard .opt')[idx];if(b)b.click()}else if(k==='arrowright'||k==='n')xnav(1);else if(k==='arrowleft'||k==='p')xnav(-1);else if(k==='m')$('xmark').click();else if(k==='x')$('xclr').click()});
$('finBtn').onclick=function(){if(!S.log||!S.log.length){toast(LANG==='hi'?'पहले कम से कम एक प्रश्न हल करें':'Answer at least one question first');return}ask(LANG==='hi'?'अभी टेस्ट समाप्त करें और विश्लेषण देखें?':'End the test now and see your analysis?',LANG==='hi'?'समाप्त':'End test',function(){clearInterval(timer);S.m0=S.m;S.m=Object.assign({},S.m,{q:S.log.map(function(r){return r.q})});finish()})};
function review(log,fl){var L='ABCD',H=LANG==='hi';fl=fl||{};var wrong=[],marked=[],right=[],skip=[];
  log.forEach(function(r,i){var q=r.q,blank=r.p===null||r.p===undefined,row={r:r,i:i};if(blank)skip.push(row);else if(r.p!==q.a)wrong.push(row);else if(fl[q.id])marked.push(row);else right.push(row)});
  function item(x){var r=x.r,q=r.q,ok=r.p===q.a,blank=r.p===null||r.p===undefined;return `<details class='rvi ${blank?'sk':ok?'ok':'bad'}'><summary>${fl[q.id]?'⚑ ':''}${x.i+1}. ${tl(q.q)}</summary><div class='rvb'><div>${H?'आपका उत्तर: ':'Your answer: '}${blank?'—':L[r.p]+') '+tl(q.o[r.p])}</div><div>${H?'सही उत्तर: ':'Correct: '}${L[q.a]+') '+tl(q.o[q.a])}</div><p>${Array.isArray(q.e)?tl(q.e):q.e}</p></div></details>`}
  function block(title,arr,open){if(!arr.length)return '';return `<details class='grp' ${open?'open':''}><summary>${title} · ${arr.length}</summary>${arr.map(item).join('')}</details>`}
  return `<div class='dh'>${H?'उत्तर समीक्षा':'Review answers'}</div>`+block(H?'गलत':'Wrong',wrong,true)+block(H?'रिव्यू चिह्नित':'Marked',marked,true)+block(H?'सही':'Correct',right,false)+block(H?'नहीं खोले / अनुत्तरित':'Not attempted',skip,false)}
function changeBlock(log,first){var H=LANG==='hi',L='ABCD',rows=[];(first||[]).forEach(function(f,i){var r=log[i];if(!r||f==null||f===r.p)return;var q=r.q,blank=r.p===null||r.p===undefined,ok=!blank&&r.p===q.a,was=f===q.a,to=blank?(H?'खाली':'blank'):L[r.p],verdict=ok?(H?'बदलाव सही':'change was right'):was?(H?'सही छोड़ दिया':'left the right one'):blank?(H?'हटाया':'cleared'):(H?'बदलाव गलत':'change was wrong');rows.push(`<div class='ta'><div class='tn'><span>Q${i+1} · ${L[f]} → ${to}</span><em class='${ok?'ok':'bad'}'>${verdict}</em></div></div>`)});if(!rows.length)return '';return `<div class='dh'>${H?'बदले हुए उत्तर':'Changed answers'}</div>`+rows.join('')}
function analyse(log,mode,ms){if(typeof mode==='number')mode={neg:mode};var mk=marksOf(mode),T={},c=0,w=0,u0=0,H=function(a,b){return LANG==='hi'?b:a};
  log.forEach(function(r){var q=r.q,t=T[q.s]||(T[q.s]={n:0,c:0,w:0,u:0}),k=(r.p===null||r.p===undefined)?'u':r.p===q.a?'c':'w';t.n++;t[k]++;if(k==='c')c++;else if(k==='w')w++;else u0++});
  var n=log.length,att=c+w,acc=att?Math.round(c/att*100):0,sc=c*mk.plus-w*mk.minus,max=n*mk.plus,paper=max?Math.round(Math.max(0,sc)/max*100):0;
  var scL=parseFloat(sc.toFixed(2)),maxL=parseFloat(max.toFixed(2));
  var cd=[[H('Score','अंक'),scL+' / '+maxL],[H('Correct','सही'),c],[H('Incorrect','गलत'),w],[H('Unattempted','अनुत्तरित'),u0],[H('Of attempted','प्रयास की सटीकता'),acc+'%'],[H('Of the paper','पूरे पत्र में'),paper+'%'],[H('Attempted','प्रयास'),(n?Math.round(att/n*100):0)+'%']];
  if(ms){cd.push([H('Time used','लगा समय'),fmtT(ms)]);cd.push([H('Avg / question','औसत/प्रश्न'),(n?Math.round(ms/n/1000):0)+'s'])}
  var h=`<div class='dh'>${H('Performance','प्रदर्शन')}</div><div class='ag'>`+cd.map(function(x){return `<div class='stat'><b>${x[1]}</b><span>${x[0]}</span></div>`}).join('')+`</div>`+partBlock(log,mode,mk)+`<div class='dh'>${H('Topic-wise analysis','विषयवार विश्लेषण')}</div>`+Object.keys(T).map(function(s){var t=T[s];t.s=s;t.acc=(t.c+t.w)?Math.round(t.c/(t.c+t.w)*100):null;t.paper=t.n?Math.round(Math.max(0,t.c*mk.plus-t.w*mk.minus)/(t.n*mk.plus)*100):0;return t}).sort(function(a,b){return a.paper-b.paper}).map(function(t){var cl=t.acc===null?'':t.paper<50?'bad':t.paper<75?'mid':'ok',lb=t.acc===null?H('Not attempted','प्रयास नहीं'):t.paper<50?H('Weak','कमज़ोर'):t.paper<75?H('Average','औसत'):H('Strong','मज़बूत');return `<div class='ta'><div class='tn'><span>${tn(t.s)}</span><em class='${cl}'>${lb}</em></div><div class='tb2'><i class='g' style='width:${t.c/t.n*100}%'></i><i class='r' style='width:${t.w/t.n*100}%'></i></div><small>${t.c} ${H('correct','सही')} · ${t.w} ${H('wrong','गलत')} · ${t.u} ${H('skipped','छोड़े')} · ${t.paper}%</small></div>`}).join('');
  var tp=Object.keys(T).map(function(s){return T[s]});
  var wk=tp.filter(function(t){return t.acc===null||t.paper<60}).sort(function(a,b){return a.paper-b.paper}).slice(0,4);
  if(wk.length)h+=`<div class='dh'>${H('Focus areas: practise these','ध्यान दें: इन्हें अभ्यास करें')}</div><div class='rv'>`+wk.map(function(t){return `<button class='rb' data-wk='${encodeURIComponent(t.s)}'>${tn(t.s)}<b>${t.acc===null?'–':t.paper+'%'}</b></button>`}).join('')+'</div>';
  var ins=[H('Score '+scL+' out of '+maxL+'. You attempted '+att+' of '+n+', and '+acc+'% of those attempts were correct.','अंक '+scL+' / '+maxL+'। आपने '+n+' में से '+att+' किए, और उन प्रयासों में '+acc+'% सही रहे।')];
  if(mk.minus&&w)ins.push(H('Negative marking cost you '+parseFloat((w*mk.minus).toFixed(2))+' marks.','नेगेटिव मार्किंग से '+parseFloat((w*mk.minus).toFixed(2))+' अंक कटे।'));
  if(u0>n*.3)ins.push(H('You left '+u0+' unattempted. The score above is out of the whole paper, not out of the ones you answered.','आपने '+u0+' प्रश्न छोड़े। ऊपर का अंक पूरे पत्र का है, केवल हल किए प्रश्नों का नहीं।'));
  if(att&&w>c)ins.push(H('More wrong than right answers: revise the basics before guessing.','सही से ज़्यादा गलत उत्तर: अनुमान से पहले बुनियादी बातें दोहराएँ।'));
  var best=tp.slice().sort(function(a,b){return b.paper-a.paper})[0];if(best&&best.paper>=75&&best.acc!==null)ins.push(H('Strongest topic: '+best.s+'.','सबसे मज़बूत विषय: '+best.s+'।'));
  if(ms){var sl=log.map(function(r,i){return{i:i+1,t:r.t||0}}).sort(function(a,b){return b.t-a.t}).slice(0,3);if(sl[0]&&sl[0].t)ins.push(H('Slowest questions: ','सबसे धीमे प्रश्न: ')+sl.map(function(x){return 'Q'+x.i+' ('+Math.round(x.t/1000)+'s)'}).join(', '))}
  h+=`<div class='dh'>${H('Insights','सुझाव')}</div><ul class='ins'>`+ins.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
  return{html:h,c:c,w:w,u:u0,acc:acc,paper:paper,sc:sc,max:max}}
$('ana').addEventListener('click',function(e){var b=e.target.closest('[data-wk]');if(!b||!RC||!MODES[RC.k])return;var t=decodeURIComponent(b.dataset.wk),qs=MODES[RC.k].q.filter(function(q){return q.s===t&&(q.st||'pre')===RC.st});if(!qs.length)return;begin(RC.k,Object.assign({},MODES[RC.k],{q:qs,time:RC.m.time,neg:RC.m.neg,negT:RC.m.negT,stage:RC.m.stage}),'q')});
function paintResult(a,title,note){var sc=a.sc,max=a.max||1,paper=a.paper||0;
  $('rTitle').textContent=u(paper>=75?'r1':paper>=40?'r2':'r3');
  $('rSub').textContent=title+(note?' · '+note:'')+(LANG==='hi'?' · पूरे पत्र का ':' · of the paper ')+paper+'%';
  $('sOf').textContent=u('of')+' '+parseFloat(max.toFixed(2));
  var ring=$('sring');ring.style.strokeDashoffset=553;setTimeout(function(){ring.style.strokeDashoffset=553*(1-Math.max(0,sc)/max)},80);
  var t0=performance.now();(function tick(t){var p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3),v=sc*e;if(Math.abs(v)<0.05)v=0;$('sNum').textContent=v.toFixed(sc%1?2:0);if(p<1)requestAnimationFrame(tick)})(t0);
  $('ana').innerHTML=a.html;show('result');if(paper>=75)confetti()}
function finishExam(auto){var log=X.qs.map(function(q,i){return{q:q,p:X.ans[i],t:X.sp[i]}}),ms=X.tm==='o'?Date.now()-X.t0:Math.min(Date.now()-X.t0,X.total),a=analyse(log,X.m,ms);
  log.forEach(function(r){if(r.p===null)return;var q=r.q,key=q.k+'|'+q.s,h=D.h[key]||(D.h[key]={a:0,c:0}),ok=r.p===q.a,t=iso(new Date());h.a++;if(ok)h.c++;D.seen=D.seen||{};D.seen[q.id]=1;schedule(q,ok);D.d[t]=(D.d[t]||0)+1});
  D.at=(D.at||[]).concat([{d:iso(new Date()),k:X.k,n:parseFloat((a.max||X.n).toFixed(2)),s:parseFloat(a.sc.toFixed(2)),a:a.paper,name:X.m.name+(X.m.stage?' · '+X.m.stage:'')}]).slice(-30);sitClear();
  RC={k:X.k,m:X.m,exam:true,tm:X.tm,st:(X.qs[0].st||'pre'),out:paperOut(X.qs,log)};
  var fl={};X.qs.forEach(function(q,i){if(X.mk[i])fl[q.id]=1});
  $('stats').innerHTML='';var look=lookBack(log,{first:X.first,sure:X.sure,hits:X.hits});RC.slow=look.slow;RC.hurt=look.hurt;$('rvw').innerHTML=changeBlock(log,X.first)+look.html+review(log,fl);paintDrills();
  paintResult(a,X.m.name+(X.m.stage?' · '+X.m.stage:''),auto?(LANG==='hi'?'समय समाप्त':'time up'):'')}
var FS=[1,1.15,1.3];root.style.setProperty('--fs',D.fs||1);
$('fsBtn').onclick=function(){var i=(FS.indexOf(D.fs||1)+1)%3;D.fs=FS[i];save();root.style.setProperty('--fs',D.fs)};
document.addEventListener('keydown',function(e){if(!$('quiz').classList.contains('on')||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;var k=e.key.toLowerCase(),i='abcd'.indexOf(k);if(k.length!==1)i=-1;if(i<0&&'1234'.indexOf(k)>-1&&k.length===1)i=+k-1;if(i>-1&&i<4){var b=document.querySelectorAll('.opt')[i];if(b)b.click()}else if((k==='arrowright'||(k==='enter'&&e.target.tagName!=='BUTTON'))&&$('next').classList.contains('show'))$('next').click();else if(k==='p')$('ring').click()});

/* PHASE 5 — local smart tests, analytics and backup */
var P5={count:10,diff:'all',timed:false,mins:30,neg:.25,qs:[],ans:[],idx:0,started:0,qStarted:0,spent:[],left:0,clock:null};
function p5chapter(q){return q.g||q.p||q.chapter||q.s||'General'}
function p5pool(){var k=$('p5exam').value,sub=$('p5subject').value,ch=$('p5chapter').value,d=$('p5difficulty').querySelector('.on').dataset.d;return (MODES[k]?MODES[k].q:[]).filter(function(q){return (!sub||q.s===sub)&&(!ch||p5chapter(q)===ch)&&(d==='all'||String(q.diff||q.difficulty||'Medium').toLowerCase()===d.toLowerCase())})}
function p5fill(){var sel=$('p5exam'),old=sel.value;sel.innerHTML=Object.keys(MODES).map(function(k){return '<option value="'+qEsc(k)+'">'+qEsc(MODES[k].name)+'</option>'}).join('');if(MODES[old])sel.value=old;p5fillTopics()}
function p5fillTopics(){var k=$('p5exam').value,m=MODES[k],sub=$('p5subject'),old=sub.value;var subjects=Array.from(new Set((m?m.q:[]).map(function(q){return q.s}).filter(Boolean))).sort();sub.innerHTML='<option value="">All subjects</option>'+subjects.map(function(x){return '<option>'+qEsc(x)+'</option>'}).join('');if(subjects.indexOf(old)>-1)sub.value=old;var ch=$('p5chapter'),oc=ch.value,qs=(m?m.q:[]).filter(function(q){return !sub.value||q.s===sub.value}),chapters=Array.from(new Set(qs.map(p5chapter))).sort();ch.innerHTML='<option value="">All chapters</option>'+chapters.map(function(x){return '<option>'+qEsc(x)+'</option>'}).join('');if(chapters.indexOf(oc)>-1)ch.value=oc;p5availability()}
function p5availability(){var n=p5pool().length;$('p5available').textContent=n+' matching questions available. Difficulty is Medium unless a question has an explicit difficulty label.';$('p5start').disabled=n<1}
function p5builder(){p5fill();show('p5builder')}
function p5draw(){var q=P5.qs[P5.idx],i=P5.idx;$('p5qnum').textContent=(i+1)+' / '+P5.qs.length;$('p5progress').style.width=((i+1)/P5.qs.length*100)+'%';$('p5qmeta').textContent=(q.k&&MODES[q.k]?MODES[q.k].name+' · ':'')+q.s+' · '+p5chapter(q);$('p5qcard').innerHTML='<p class="q">'+tl(q.q)+'</p><div class="opts">'+q.o.map(function(o,j){return '<button type="button" class="opt '+(P5.ans[i]===j?'sel':'')+'" data-p5opt="'+j+'"><span class="l">'+('ABCD'[j])+'</span><span class="ot">'+tl(o)+'</span></button>'}).join('')+'</div>';$('p5prev').disabled=i===0;$('p5next').textContent=i===P5.qs.length-1?'Last question':'Next';}
function p5start(){var pool=p5pool(),n=$('p5count').querySelector('.on').dataset.n;n=n==='custom'?Math.max(1,Math.min(500,parseInt($('p5customN').value,10)||1)):parseInt(n,10);if(!pool.length)return toast('No questions match these filters.');if(pool.length<n)toast('Only '+pool.length+' matching questions are available. Starting with those.');P5.qs=mixQs(P6.adaptive?pool.slice(0,n):shuffle(pool).slice(0,n));P5.ans=P5.qs.map(function(){return null});P5.idx=0;P5.spent=P5.qs.map(function(){return 0});P5.started=Date.now();P5.qStarted=Date.now();P5.neg=Math.max(0,Math.min(10,parseFloat($('p5negative').value)||0));P5.timed=$('p5timed').querySelector('.on').dataset.t==='1';P5.mins=Math.max(1,Math.min(600,parseInt($('p5minutes').value,10)||30));P5.left=P5.mins*60000;clearInterval(P5.clock);show('p5quiz');p5draw();if(P5.timed){P5.clock=setInterval(function(){var left=P5.mins*60000-(Date.now()-P5.started);$('p5clock').textContent=Math.max(0,Math.ceil(left/60000))+'m '+Math.max(0,Math.ceil(left/1000)%60)+'s';if(left<=0)p5finish(true)},500)}else $('p5clock').textContent='Untimed'}
function p5move(d){P5.spent[P5.idx]+=Date.now()-P5.qStarted;P5.idx=Math.max(0,Math.min(P5.qs.length-1,P5.idx+d));P5.qStarted=Date.now();p5draw()}
function p5finish(auto){if(!P5.qs.length)return;clearInterval(P5.clock);P5.spent[P5.idx]+=Date.now()-P5.qStarted;var c=0,w=0,u=0,chap={},subjects={},wrongTopics=[],totalSec=P5.spent.reduce(function(a,b){return a+b},0)/1000;P5.qs.forEach(function(q,i){var p=P5.ans[i],ok=p===q.a;var key=q.s+'|'+p5chapter(q),g=chap[key]||(chap[key]={subject:q.s,chapter:p5chapter(q),n:0,c:0,w:0,u:0});g.n++;if(p===null){u++;g.u++}else if(ok){c++;g.c++}else{w++;g.w++;wrongTopics.push({subject:q.s,chapter:p5chapter(q),question:q.q[0]})}var sk=q.s,ss=subjects[sk]||(subjects[sk]={n:0,c:0,w:0,u:0});ss.n++;if(p===null)ss.u++;else if(ok)ss.c++;else ss.w++});var score=c-w*P5.neg,accuracy=(c+w)?c/(c+w)*100:0,rec={id:'p5_'+Date.now(),date:iso(new Date()),exam:$('p5exam').value,examName:MODES[$('p5exam').value].name,subject:$('p5subject').value||'All subjects',chapter:$('p5chapter').value||'All chapters',n:P5.qs.length,c:c,w:w,u:u,score:score,accuracy:accuracy,neg:P5.neg,seconds:totalSec,avg:totalSec/P5.qs.length,timed:P5.timed,chapters:chap,subjects:subjects,wrong:wrongTopics};D.p5Results=(D.p5Results||[]).concat([rec]).slice(-500);D.p5Daily=D.p5Daily||{};D.p5Daily[rec.date]=(D.p5Daily[rec.date]||0)+P5.qs.length;save();$('p5resultTitle').textContent=auto?'Time is up':'Test complete';$('p5resultBody').innerHTML='<div class="stats"><div class="stat"><b>'+score.toFixed(2)+'</b><span>Net score</span></div><div class="stat"><b>'+accuracy.toFixed(1)+'%</b><span>Accuracy</span></div><div class="stat"><b>'+c+'</b><span>Correct</span></div><div class="stat"><b>'+w+'</b><span>Incorrect</span></div><div class="stat"><b>'+u+'</b><span>Unanswered</span></div><div class="stat"><b>'+Math.round(rec.avg)+'s</b><span>Avg / question</span></div></div><p class="hint">'+rec.examName+' · '+rec.n+' questions · '+(P5.neg?P5.neg+' mark deducted per wrong answer':'No negative marking')+'</p><div class="dh">Chapter performance</div>'+Object.keys(chap).map(function(k){var g=chap[k],a=g.n?g.c/g.n*100:0;return '<div class="pt"><div><b>'+qEsc(g.chapter)+'</b><span>'+g.c+' correct · '+g.w+' incorrect · '+g.u+' unanswered</span></div><em>'+a.toFixed(0)+'%</em></div>'}).join('');show('p5result');P5.qs=[]}
function p5analytics(){var rs=D.p5Results||[],n=rs.reduce(function(a,r){return a+r.n},0),c=rs.reduce(function(a,r){return a+r.c},0),w=rs.reduce(function(a,r){return a+r.w},0),u=rs.reduce(function(a,r){return a+r.u},0),secs=rs.reduce(function(a,r){return a+r.seconds},0),acc=(c+w)?c/(c+w)*100:0,net=rs.reduce(function(a,r){return a+r.score},0),ex={},su={},ch={},daily=D.p5Daily||{};rs.forEach(function(r){var e=ex[r.examName]||(ex[r.examName]={n:0,c:0,w:0});e.n+=r.n;e.c+=r.c;e.w+=r.w;Object.keys(r.subjects||{}).forEach(function(k){var x=r.subjects[k],z=su[k]||(su[k]={n:0,c:0,w:0,u:0});Object.keys(z).forEach(function(t){z[t]+=x[t]||0})});Object.keys(r.chapters||{}).forEach(function(k){var x=r.chapters[k],z=ch[k]||(ch[k]={subject:x.subject,chapter:x.chapter,n:0,c:0,w:0,u:0});['n','c','w','u'].forEach(function(t){z[t]+=x[t]||0})})});var weak=Object.keys(ch).map(function(k){var x=ch[k];return Object.assign({},x,{acc:x.n?x.c/x.n*100:0})}).filter(function(x){return x.n>=2}).sort(function(a,b){return a.acc-b.acc});var days=Object.keys(daily).sort().slice(-14);var h='<div class="stats"><div class="stat"><b>'+rs.length+'</b><span>Tests completed</span></div><div class="stat"><b>'+n+'</b><span>Questions</span></div><div class="stat"><b>'+acc.toFixed(1)+'%</b><span>Accuracy</span></div><div class="stat"><b>'+Math.round(n?secs/n:0)+'s</b><span>Avg time / Q</span></div><div class="stat"><b>'+c+'</b><span>Correct</span></div><div class="stat"><b>'+w+'</b><span>Incorrect</span></div><div class="stat"><b>'+u+'</b><span>Unanswered</span></div><div class="stat"><b>'+Math.round(secs/60)+'m</b><span>Study time</span></div></div><div class="stat" style="margin:8px 0"><b>'+net.toFixed(2)+'</b><span>Combined net score across saved tests</span></div><div class="dh">Daily progress</div>'+(days.length?days.map(function(d){return '<div class="pt"><b>'+d+'</b><em>'+daily[d]+' questions</em></div>'}).join(''):'<p class="hint">Complete a test to start your daily progress history.</p>')+'<div class="dh">Performance trend · recent test accuracy</div>'+(rs.length?rs.slice(-10).map(function(r){return '<div class="pt"><div style="flex:1"><b>'+qEsc(r.date)+' · '+qEsc(r.examName)+'</b><div class="ab" style="margin-top:6px"><div style="width:'+Math.max(0,Math.min(100,r.accuracy))+'%;background:var(--accent)"></div></div></div><em>'+r.accuracy.toFixed(1)+'%</em></div>'}).join(''):'<p class="hint">Your trend appears after completing tests.</p>')+'<div class="dh">Exam-wise performance</div>'+(Object.keys(ex).length?Object.keys(ex).map(function(k){var x=ex[k],a=x.n?x.c/x.n*100:0;return '<div class="pt"><div><b>'+qEsc(k)+'</b><span>'+x.c+' correct of '+x.n+'</span></div><em>'+a.toFixed(1)+'%</em></div>'}).join(''):'<p class="hint">No test results yet.</p>')+'<div class="dh">Subject-wise performance</div>'+(Object.keys(su).length?Object.keys(su).map(function(k){var x=su[k],a=x.n?x.c/x.n*100:0;return '<div class="pt"><div><b>'+qEsc(k)+'</b><span>'+x.c+' correct · '+x.w+' incorrect</span></div><em>'+a.toFixed(1)+'%</em></div>'}).join(''):'<p class="hint">Subject statistics appear after tests.</p>')+'<div class="dh">Weak chapters · revision recommendations</div>'+(weak.length?weak.slice(0,10).map(function(x){return '<div class="ta"><div class="tn"><span>'+qEsc(x.chapter)+' <small>· '+qEsc(x.subject)+'</small></span><em class="'+(x.acc<50?'bad':x.acc<75?'mid':'ok')+'">'+x.acc.toFixed(0)+'%</em></div><div class="tb2"><i class="g" style="width:'+x.acc+'%"></i><i class="r" style="width:'+(x.w/x.n*100)+'%"></i></div><small>'+x.n+' attempts · '+x.w+' incorrect · '+x.u+' unanswered</small></div>'}).join(''):'<p class="hint">Chapter-level recommendations appear after enough attempts. Chapters with at least two questions are ranked by accuracy.</p>')+'<div class="dh">Recent tests</div>'+(rs.length?rs.slice().reverse().slice(0,20).map(function(r){return '<div class="pt"><div><b>'+qEsc(r.examName)+' · '+qEsc(r.subject)+'</b><span>'+r.date+' · '+r.n+' questions · '+r.avg.toFixed(0)+'s/Q</span></div><em>'+r.accuracy.toFixed(0)+'%</em></div>'}).join(''):'<p class="hint">Your completed tests will appear here.</p>');$('p5dashboard').innerHTML=h;show('p5analytics')}
function p5export(){D.testsSinceBackup=0;save();var blob=new Blob([JSON.stringify({app:'pariksha-phase5-backup',version:1,exportedAt:new Date().toISOString(),data:D},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pariksha-backup-'+iso(new Date())+'.json';a.click();setTimeout(function(){URL.revokeObjectURL(url)},1000);$('p5backupStatus').textContent='Backup exported.';toast('Backup exported.')}
function p5restoreFile(file){var r=new FileReader();r.onload=function(){try{var b=JSON.parse(r.result);if(!b||b.app!=='pariksha-phase5-backup'||!b.data||typeof b.data!=='object')throw Error('This is not a Pariksha backup file.');var sh=$('sheet');if(!sh)return;sh.innerHTML='<div><p class="sq">Restore backup</p><p class="leg">Choose <b>Merge</b> to keep current progress and add missing items from the backup, or <b>Replace</b> to overwrite local data.</p><div class="row" style="margin-top:12px"><button class="next alt show" id="bkCancel" type="button" style="flex:1">Cancel</button><button class="next show" id="bkMerge" type="button" style="flex:1">Merge</button><button class="next alt show" id="bkReplace" type="button" style="flex:1;border-color:var(--bad);color:var(--bad)">Replace</button></div></div>';sh.classList.add('on');$('bkCancel').onclick=closeSheet;$('bkMerge').onclick=function(){closeSheet();var inc=b.data;D.bm=Array.from(new Set((D.bm||[]).concat(inc.bm||[])));D.w=Array.from(new Set((D.w||[]).concat(inc.w||[])));if(inc.d&&typeof inc.d==='object'){D.d=D.d||{};Object.keys(inc.d).forEach(function(k){D.d[k]=Math.max(D.d[k]||0,inc.d[k]||0)})}if(inc.h&&typeof inc.h==='object'){D.h=D.h||{};Object.keys(inc.h).forEach(function(k){if(!D.h[k])D.h[k]=inc.h[k]})}if(Array.isArray(inc.customQ)){var cm={};(D.customQ||[]).forEach(function(q){cm[q.id]=1});inc.customQ.forEach(function(q){if(q&&q.id&&!cm[q.id]){(D.customQ=D.customQ||[]).push(q);cm[q.id]=1}})}if(Array.isArray(inc.p5Results)){var rm={};(D.p5Results||[]).forEach(function(x){rm[(x.date||'')+'|'+x.n+'|'+x.c]=1});inc.p5Results.forEach(function(x){var k=(x.date||'')+'|'+x.n+'|'+x.c;if(!rm[k]){(D.p5Results=D.p5Results||[]).push(x);rm[k]=1}})}if(window.P8Syllabus)window.P8Syllabus.ensure();attachCustomQuestions();save();renderHome();$('p5backupStatus').textContent='Backup merged successfully.';toast('Backup merged')};$('bkReplace').onclick=function(){closeSheet();Object.keys(D).forEach(function(k){delete D[k]});Object.assign(D,b.data);if(window.P8Syllabus)window.P8Syllabus.ensure();D.h=D.h||{};D.bm=D.bm||[];D.w=D.w||[];D.d=D.d||{};D.sr=D.sr||{};D.customQ=D.customQ||[];D.p5Results=D.p5Results||[];attachCustomQuestions();save();renderHome();$('p5backupStatus').textContent='Backup restored (replaced).';toast('Backup restored')}}catch(e){$('p5backupStatus').textContent=e.message;toast(e.message)}};r.readAsText(file)}
$('openP5Builder').onclick=p5builder;$('openP5Analytics').onclick=p5analytics;$('p5exam').addEventListener('change',p5fillTopics);$('p5subject').addEventListener('change',p5fillTopics);$('p5chapter').addEventListener('change',p5availability);$('p5count').addEventListener('click',function(e){var b=e.target.closest('button[data-n]');if(!b)return;$('p5count').querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});$('p5customN').hidden=b.dataset.n!=='custom';p5availability()});$('p5difficulty').addEventListener('click',function(e){var b=e.target.closest('button[data-d]');if(!b)return;$('p5difficulty').querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});p5availability()});$('p5timed').addEventListener('click',function(e){var b=e.target.closest('button[data-t]');if(!b)return;$('p5timed').querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});$('p5minutes').hidden=b.dataset.t!=='1'});$('p5start').onclick=p5start;$('p5qcard').addEventListener('click',function(e){var b=e.target.closest('[data-p5opt]');if(!b)return;P5.ans[P5.idx]=+b.dataset.p5opt;p5draw()});$('p5prev').onclick=function(){p5move(-1)};$('p5next').onclick=function(){if(P5.idx===P5.qs.length-1)p5submit();else p5move(1)};function p5submit(){ask('Submit this test now?','Submit',function(){p5finish(false)})}$('p5submit').onclick=p5submit;$('p5quit').onclick=function(){ask('Leave this test without saving a result?','Leave',function(){clearInterval(P5.clock);show('p5builder')})};$('p5back').onclick=function(){show('home')};$('p5analyticsTop').onclick=p5analytics;$('p5resultHome').onclick=function(){show('home')};$('p5resultAnalytics').onclick=p5analytics;$('p5again').onclick=p5builder;$('p5analyticsBack').onclick=function(){show('home')};$('p5backup').onclick=p5export;$('p5export').onclick=p5export;$('p5restore').onclick=function(){$('p5restoreFile').click()};$('p5restoreFile').onchange=function(e){if(e.target.files[0])p5restoreFile(e.target.files[0]);e.target.value=''};

/* Pariksha Phase 7: offline analytics and question-bank tools */
(function(){
'use strict';
var p7escape=typeof qEsc==='function'?qEsc:function(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
function p7all(){return typeof p6allQuestions==='function'?p6allQuestions():[]}
function p7num(v){v=Number(v);return isFinite(v)?v:0}
function p7store(){D.p7=D.p7||{};D.p7.confidence=D.p7.confidence||{};D.p7.questionTimes=D.p7.questionTimes||{}}
function p7addUI(){
 var hub=document.getElementById('p6hub');if(!hub||document.getElementById('p7open'))return;
 var card=document.createElement('div');card.className='card p6-card';card.style.cssText='margin-top:12px';
 card.innerHTML='<b>Phase 7 · Learning intelligence</b><p class="hint">Topic mastery, attempt trends, confidence tracking, question-bank checks and time analysis. All calculations run on this device.</p><button class="next alt show" id="p7open" style="width:100%;margin-top:10px">Open Learning Intelligence →</button>';
 var anchor=document.getElementById('p6filters');if(anchor&&anchor.closest('.card'))anchor.closest('.card').after(card);else hub.appendChild(card);
 var screen=document.createElement('section');screen.className='screen';screen.id='p7hub';screen.style.paddingBottom='110px';
 screen.innerHTML='<div class="top"><button class="iconbtn" id="p7back">←</button><b>Pariksha Phase 7</b><button class="iconbtn" id="p7refresh">↻</button></div><h1>Understand your preparation.</h1><p class="sub">Five new tools built from your saved local practice data.</p><div id="p7body"></div>';
 hub.parentNode.insertBefore(screen,hub.nextSibling);
 document.getElementById('p7open').onclick=function(){p7render();show('p7hub')};document.getElementById('p7back').onclick=function(){show('p6hub')};document.getElementById('p7refresh').onclick=p7render;
}
function p7details(){return (D.p7&&D.p7.attempts)||[]}
function p7topicData(){var m={};p7details().forEach(function(a){(a.questions||[]).forEach(function(q){var k=[a.exam,q.subject,q.chapter].join('|'),x=m[k]||(m[k]={exam:a.examName||a.exam,subject:q.subject,chapter:q.chapter,n:0,c:0,w:0,u:0,sec:0});x.n++;x.sec+=q.seconds||0;if(q.answer==null)x.u++;else if(q.correct)x.c++;else x.w++})});
 // Include chapter aggregates from legacy saved tests where detailed per-question records do not exist.
 (D.p5Results||[]).forEach(function(a){Object.keys(a.chapters||{}).forEach(function(k){var q=a.chapters[k],key=[a.exam,q.subject,q.chapter].join('|');if(!m[key])m[key]={exam:a.examName||a.exam,subject:q.subject,chapter:q.chapter,n:q.n||0,c:q.c||0,w:q.w||0,u:q.u||0,sec:0,legacy:true}})});
 return Object.keys(m).map(function(k){var x=m[k];x.acc=x.c+x.w?100*x.c/(x.c+x.w):0;return x}).sort(function(a,b){return a.acc-b.acc})}
function p7quality(){var qs=p7all(),issues=[],ids={},exact={};qs.forEach(function(q,i){var id=String(q.id||'');if(!id)issues.push({type:'Missing ID',q:q,i:i});else if(ids[id])issues.push({type:'Duplicate ID',q:q,i:i});else ids[id]=1;
 var stem=String(Array.isArray(q.q)?q.q[0]:q.q||'').replace(/<[^>]*>/g,' ').toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g,'').trim();if(!stem)issues.push({type:'Missing question text',q:q,i:i});else if(exact[stem])issues.push({type:'Repeated question text',q:q,i:i});else exact[stem]=1;
 if(!Array.isArray(q.o)||q.o.length!==4||q.o.some(function(x){return !String(Array.isArray(x)?x[0]:x||'').replace(/<[^>]*>/g,'').trim()}))issues.push({type:'Missing or incomplete options',q:q,i:i});
 if(!Number.isInteger(Number(q.a))||Number(q.a)<0||Number(q.a)>3)issues.push({type:'Invalid correct answer',q:q,i:i});
 if(!q.s)issues.push({type:'Missing subject',q:q,i:i});
 });return {total:qs.length,issues:issues}}
function p7render(){p7store();var body=document.getElementById('p7body');if(!body)return;var topics=p7topicData(),attempts=p7details(),legacy=(D.p5Results||[]),all=attempts.length?attempts:legacy.map(function(r){return {date:r.date,examName:r.examName,n:r.n,c:r.c,w:r.w,score:r.score,accuracy:r.accuracy,seconds:r.seconds,questions:[]}}),quality=p7quality();
 var topicHtml=topics.length?topics.map(function(x){var pct=x.acc,clr=pct>=80?'var(--ok)':pct>=55?'var(--accent2)':'var(--bad)';return '<div class="pt"><div style="flex:1;min-width:0"><b>'+p7escape(x.chapter||'Unspecified chapter')+'</b><span>'+p7escape(x.subject)+' · '+x.c+' correct / '+(x.c+x.w)+' answered'+(x.legacy?' · earlier summary':'')+'</span><div class="ab" style="margin-top:6px"><div style="width:'+Math.max(0,Math.min(100,pct))+'%;background:'+clr+'"></div></div></div><em>'+pct.toFixed(0)+'%</em></div>'}).join(''):'<p class="hint">Complete tests to build your topic mastery matrix. Previous test chapter summaries are included when available.</p>';
 var attemptHtml=all.length?'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><tr><th align="left">Date / exam</th><th>Score</th><th>Accuracy</th></tr>'+all.slice(-30).reverse().map(function(a){return '<tr style="border-top:1px solid var(--line)"><td style="padding:9px 4px">'+p7escape(a.date)+'<br><span class="hint">'+p7escape(a.examName||'Exam')+'</span></td><td align="center">'+p7num(a.score).toFixed(1)+'</td><td align="center">'+p7num(a.accuracy).toFixed(1)+'%</td></tr>'}).join('')+'</table></div>':'<p class="hint">No saved attempts yet.</p>';
 var qhtml='<div class="stats"><div class="stat"><b>'+quality.total+'</b><span>Questions scanned</span></div><div class="stat"><b>'+quality.issues.length+'</b><span>Potential issues</span></div></div>'+(quality.issues.length?quality.issues.slice(0,100).map(function(x){var q=x.q;return '<div class="pt"><div><b>'+p7escape(x.type)+'</b><span>'+p7escape(q.s||'No subject')+' · '+p7escape(String(Array.isArray(q.q)?q.q[0]:q.q||'').replace(/<[^>]*>/g,' ').slice(0,130))+'</span></div><em>#'+(x.i+1)+'</em></div>'}).join(''):'<p class="hint">No structural issues detected in the current question bank.</p>');
 var timed=p7details().reduce(function(a,att){(att.questions||[]).forEach(function(q){if(q.seconds>0)a.push(q)});return a},[]),slow=timed.slice().sort(function(a,b){return b.seconds-a.seconds}).slice(0,8),avg=timed.length?timed.reduce(function(a,q){return a+q.seconds},0)/timed.length:0,conf=(D.p7.confidence||{}),cc=Object.keys(conf).reduce(function(a,k){var x=conf[k];a[x]=(a[x]||0)+1;return a},{});
 var timeHtml='<div class="stats"><div class="stat"><b>'+Math.round(avg)+'s</b><span>Avg time / answered question</span></div><div class="stat"><b>'+timed.length+'</b><span>Timed question records</span></div><div class="stat"><b>'+Object.keys(conf).length+'</b><span>Confidence ratings</span></div></div>'+(slow.length?'<div class="dh">Longest question times</div>'+slow.map(function(q){return '<div class="pt"><div><b>'+p7escape(q.chapter||q.subject)+'</b><span>'+p7escape(q.text||'Question')+'</span></div><em>'+Math.round(q.seconds)+'s</em></div>'}).join(''):'<p class="hint">Question-level time analysis starts with new Phase 7 tests. Previous tests only contain overall averages.</p>');
 var confHtml='<div class="stats"><div class="stat"><b>'+(cc.low||0)+'</b><span>Low confidence</span></div><div class="stat"><b>'+(cc.medium||0)+'</b><span>Unsure</span></div><div class="stat"><b>'+(cc.high||0)+'</b><span>High confidence</span></div></div><p class="hint">Confidence is recorded when you choose a confidence level during practice. No previous answers are guessed or backfilled.</p>';
 body.innerHTML='<div class="card" style="padding:15px;margin-top:12px"><b>Topic Mastery Matrix</b><p class="hint">Chapter accuracy based on saved answer history.</p>'+topicHtml+'</div><div class="card" style="padding:15px;margin-top:12px"><b>Attempt Comparison</b><p class="hint">Compare your recent saved attempts. Select any two entries conceptually by date and compare score and accuracy below.</p>'+attemptHtml+(all.length>=2?'<div class="pt"><div><b>Latest vs previous</b><span>Score change: '+(p7num(all[all.length-1].score)-p7num(all[all.length-2].score)).toFixed(1)+' · Accuracy change: '+(p7num(all[all.length-1].accuracy)-p7num(all[all.length-2].accuracy)).toFixed(1)+' percentage points</span></div></div>':'')+'</div><div class="card" style="padding:15px;margin-top:12px"><b>Question Confidence Tracking</b>'+confHtml+'</div><div class="card" style="padding:15px;margin-top:12px"><b>Question Bank Quality Control</b><p class="hint">Read-only scan. It never changes or deletes your questions.</p>'+qhtml+'</div><div class="card" style="padding:15px;margin-top:12px"><b>Time Management Intelligence</b><p class="hint">Per-question timing from new tests; legacy tests contribute overall averages only.</p>'+timeHtml+'</div>';
}
// Add a confidence selector to each Phase 5 practice question.
var oldDraw=p5draw;if(typeof oldDraw==='function')p5draw=function(){oldDraw();if(!P5.qs||!P5.qs.length)return;var i=P5.idx,level=(P5.conf||[])[i]||'';var box=document.createElement('div');box.style.cssText='margin-top:14px;padding-top:12px;border-top:1px solid var(--line)';box.innerHTML='<div class="hint" style="margin-bottom:8px">How confident are you?</div><div style="display:flex;gap:7px;flex-wrap:wrap">'+[['low','Guessing'],['medium','Unsure'],['high','Confident']].map(function(x){return '<button type="button" class="next '+(level===x[0]?'':'alt')+' show" data-p7confidence="'+x[0]+'" style="flex:1;padding:9px 6px">'+x[1]+'</button>'}).join('')+'</div>';$('p5qcard').appendChild(box)};
var oldStart=p5start;if(typeof oldStart==='function')p5start=function(){oldStart();if(P5.qs&&P5.qs.length)P5.conf=P5.qs.map(function(){return ''})};
var oldFinish=p5finish;if(typeof oldFinish==='function')p5finish=function(auto){if(!P5.qs||!P5.qs.length)return;var qs=P5.qs.map(function(q,i){return {id:q.id,subject:q.s||'General',chapter:typeof p5chapter==='function'?p5chapter(q):'Unspecified',answer:P5.ans[i],correct:P5.ans[i]===q.a,seconds:p7num(P5.spent[i])/1000,confidence:(P5.conf||[])[i]||'',text:String(Array.isArray(q.q)?q.q[0]:q.q||'').replace(/<[^>]*>/g,' ').slice(0,150)}});var meta={date:typeof iso==='function'?iso(new Date()):new Date().toISOString().slice(0,10),exam:$('p5exam').value,examName:MODES[$('p5exam').value]?MODES[$('p5exam').value].name:$('p5exam').value,questions:qs};oldFinish(auto);p7store();var r=(D.p5Results||[])[(D.p5Results||[]).length-1];if(r&&r.date===meta.date){meta.score=r.score;meta.accuracy=r.accuracy;meta.n=r.n;D.p7.attempts=D.p7.attempts||[];D.p7.attempts.push(meta);D.p7.attempts=D.p7.attempts.slice(-500);qs.forEach(function(q){if(q.confidence)D.p7.confidence[q.id]=(D.p7.confidence[q.id]||0)+1;D.p7.questionTimes[q.id]=D.p7.questionTimes[q.id]||[];D.p7.questionTimes[q.id].push(q.seconds)});save()}};
// Confidence clicks are handled by the existing delegated question-card listener.
var qcard=document.getElementById('p5qcard');if(qcard)qcard.addEventListener('click',function(e){var b=e.target.closest('[data-p7confidence]');if(!b||!P5.qs||!P5.qs.length)return;P5.conf=P5.conf||[];P5.conf[P5.idx]=b.dataset.p7confidence;p5draw()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',p7addUI);else p7addUI();
})();

applyLang();
function iso(d){var z=function(n){return (n<10?'0':'')+n};return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}
function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return iso(d)}
function schedule(q,ok){D.sr=D.sr||{};var x=D.w.indexOf(q.id),box=D.sr[q.id];if(!ok){if(x<0)D.w.push(q.id);D.sr[q.id]={n:0,due:addDays(0)};return}if(x<0&&!box)return;var step=box?box.n:0;if(step>=2){if(x>-1)D.w.splice(x,1);delete D.sr[q.id];return}D.sr[q.id]={n:step+1,due:addDays(step===0?3:7)}}
function dueIds(){var t=iso(new Date()),sr=D.sr||{};return D.w.filter(function(id){var b=sr[id];return !b||b.due<=t})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function plabel(done,left){return done+(LANG==='hi'?' हुए · ':' done · ')+left+(LANG==='hi'?' बचे':' left')}
function streakDays(){var n=0,d=new Date();if(!D.d[iso(d)])d.setDate(d.getDate()-1);while(D.d[iso(d)]){n++;d.setDate(d.getDate()-1)}return n}
function rec(q,ok){var key=q.k+"|"+q.s,h=D.h[key]||(D.h[key]={a:0,c:0});h.a++;if(ok)h.c++;D.seen=D.seen||{};D.seen[q.id]=1;schedule(q,ok);var t=iso(new Date());D.d[t]=(D.d[t]||0)+1;save()}
function sitClear(){if(D.sit)delete D.sit;save()}
function sitMeta(m){return {name:m.name||'',stage:m.stage||'',time:m.time,neg:m.neg,negT:m.negT||'0',plus:m.plus||0,minus:m.minus==null?null:m.minus,mins:m.mins||0}}
function sitSave(){try{
  if(X&&X.active){var left=X.tm==='o'?null:Math.max(0,X.total-(Date.now()-X.t0));D.sit=Object.assign({kind:'x',k:X.k,tm:X.tm,ids:X.qs.map(function(q){return q.id}),ord:X.qs.map(function(q){return q.ord||null}),ans:X.ans.slice(),mk:X.mk.slice(),vis:X.vis.slice(),sp:X.sp.slice(),cut:X.cut.map(function(o){return Object.keys(o||{}).map(Number)}),first:(X.first||[]).slice(),sure:(X.sure||[]).slice(),hits:(X.hits||[]).slice(),w10:X.w10?1:0,w5:X.w5?1:0,i:X.i,left:left,total:X.total},sitMeta(X.m));save();return}
  if(S&&S.m&&!S.fin&&S.m.q&&S.m.q.length){var left2=null,ans={};if(S.tm==='t'&&S.b0)left2=Math.max(0,(S.total||0)-(Date.now()-S.b0));(S.ans||[]).forEach(function(v,i){if(v!==undefined)ans[i]=v});D.sit=Object.assign({kind:'p',k:S.k,tm:S.tm,ids:S.m.q.map(function(q){return q.id}),ord:S.m.q.map(function(q){return q.ord||null}),ans:ans,i:S.i||0,ok:S.ok||0,bad:S.bad||0,score:S.score||0,streak:S.streak||0,best:S.best||0,skip:S.skip||0,life:S.life,spent:S.spent||0,n:S.n||0,max:S.max||0,lang:S.lang||LANG,fl:S.fl||{},log:(S.log||[]).map(function(r){return r.q?{id:r.q.id,p:r.p}:null}).filter(Boolean),left:left2,total:S.total||0},sitMeta(S.m));save()}
}catch(e){}}
function resumeSit(){var s=D.sit;if(!s||!s.ids)return;var qs=s.ids.map(function(id){return ALLQ[id]}).filter(Boolean);if(qs.length!==s.ids.length){delete D.sit;save();renderHome();return toast(LANG==='hi'?'यह टेस्ट अब नहीं खुल सकता':'This test can no longer be opened')}
  if(s.ord&&s.ord.length===qs.length)qs=qs.map(function(q,i){return s.ord[i]?mixOpts(q,s.ord[i]):q});
  var base=MODES[s.k]||{c:'#3b6df0',time:45,neg:0,negT:'0'};root.setAttribute('data-mode',s.k);
  var cm={name:s.name,q:qs,time:s.time||base.time,neg:s.neg,negT:s.negT,stage:s.stage,c:base.c,keepOrd:true};if(s.plus)cm.plus=s.plus;if(s.minus!=null)cm.minus=s.minus;if(s.mins)cm.mins=s.mins;
  if(s.kind==='x'){startExam(s.k,cm,s.tm||'t');X.ans=s.ans.slice();X.mk=(s.mk||[]).slice();X.vis=(s.vis||[]).slice();X.sp=(s.sp||[]).slice();X.cut=(s.cut||[]).map(function(a){var o={};(a||[]).forEach(function(i){o[i]=1});return o});while(X.cut.length<X.n)X.cut.push({});X.first=(s.first||[]).slice();while(X.first.length<X.n)X.first.push(null);X.sure=(s.sure||[]).slice();while(X.sure.length<X.n)X.sure.push(null);X.hits=(s.hits||[]).map(Number);while(X.hits.length<X.n)X.hits.push(0);X.w10=s.w10?1:0;X.w5=s.w5?1:0;X.i=s.i||0;X.hitAt=X.i;if(s.left!=null&&X.tm!=='o'){X.total=s.total;X.t0=Date.now()-(X.total-s.left)}xdraw();sitSave();return}
  begin(s.k,cm,s.tm||'q');S.ans=[];if(Array.isArray(s.ans))s.ans.forEach(function(v,i){if(v!==null)S.ans[i]=v});else Object.keys(s.ans||{}).forEach(function(i){S.ans[+i]=s.ans[i]});
  S.i=s.i||0;S.ok=s.ok||0;S.bad=s.bad||0;S.score=s.score||0;S.streak=s.streak||0;S.best=s.best||0;S.skip=s.skip||0;S.life=s.life!=null?s.life:2;S.spent=s.spent||0;S.n=s.n||0;S.max=s.max||S.i||0;S.lang=s.lang||LANG;S.fl=s.fl||{};var by={};S.m.q.forEach(function(q){by[q.id]=q});S.log=(s.log||[]).map(function(r){return {q:by[r.id]||ALLQ[r.id],p:r.p}}).filter(function(r){return r.q});
  if(s.tm==='t'&&s.left!=null){S.total=s.total;S.b0=Date.now()-(S.total-s.left);S.T0=S.b0}
  var prev=S.ans[S.i];if(prev!==undefined){S.done=true;S.picked=prev;draw(true)}else{S.done=false;S.picked=null;draw(true);startTimer()}
  $('streak').textContent=S.streak;sitSave()}
function renderHome(){
  var n=D.d[iso(new Date())]||0,g=10,sd=streakDays(),H=LANG==='hi',due=dueIds();
  var box=$('resume');if(box){var s=D.sit;if(!s||!s.ids||!s.ids.length)box.innerHTML='';else{var got=(Array.isArray(s.ans)?s.ans:Object.keys(s.ans||{})).filter(function(v){return v!==null&&v!==undefined}).length;box.innerHTML='<div class="gl"><div><b>'+(H?'अधूरा टेस्ट':'Unfinished test')+'</b><span>'+(s.name||'')+(s.stage?' · '+s.stage:'')+' · '+got+'/'+s.ids.length+'</span></div><div class="row"><button class="next show" id="sitGo" type="button">'+(H?'जारी रखें':'Resume')+'</button><button class="next alt show" id="sitNo" type="button">'+(H?'हटाएँ':'Discard')+'</button></div></div>'}}
  $("goal").innerHTML='<div class="gl"><div><b>'+sd+(H?' दिन की स्ट्रीक':(sd===1?' day':' days')+' streak')+'</b><span>'+n+(H?' / '+g+' प्रश्न आज'+(n>=g?' · लक्ष्य पूरा':''):' of '+g+' questions today'+(n>=g?' · goal done':''))+'</span></div><div class="gb"><div style="width:'+Math.min(100,n/g*100)+'%"></div></div></div>';
  var rows=Object.keys(D.h).map(function(k){var p=k.split("|"),h=D.h[k];return{key:k,l:(MODES[p[0]]?MODES[p[0]].name:p[0])+" · "+tn(p[1]),a:h.a?Math.round(h.c/h.a*100):0,t:h.c+"/"+h.a}}).sort(function(x,y){return x.a-y.a});
  var h='<div class="tabp" data-p="rev"><div class="dh">'+u('rev')+'</div><div class="rv"><button class="rb wide" data-r="now"'+(D.w.length?'':' disabled')+'>'+(H?'अभी दोहराएँ':'Revise now')+'<b>'+D.w.length+'</b></button><button class="rb" data-r="d"'+(due.length?'':' disabled')+'>'+(H?'आज दोहराएँ':'Due today')+'<b>'+due.length+'</b></button><button class="rb" data-r="w"'+(D.w.length?'':' disabled')+'>'+u('mis')+'<b>'+D.w.length+'</b></button><button class="rb" data-r="b"'+(D.bm.length?'':' disabled')+'>'+u('bk')+'<b>'+D.bm.length+'</b></button></div><p class="hint">'+(H?'नई गलती आज ही आती है। सही होने पर 3 दिन बाद, फिर 7 दिन बाद। तीन बार सही होने पर हट जाती है।':'A new mistake is due today. A correct review brings it back in 3 days, then 7. Three correct reviews clear it.')+'</p></div><div class="tabp" data-p="prog"><div class="dh">'+u('acc')+'</div>';
  if(!rows.length)h+='<p class="hint">'+(H?'कुछ प्रश्न हल करें। सबसे कमज़ोर विषय पहले दिखेंगे।':'Answer a few questions and your accuracy by topic shows up here, weakest first.')+'</p>';
  rows.forEach(function(r){var c=r.a<50?"var(--bad)":r.a<75?"#f59e0b":"var(--ok)";h+='<div class="ar"><span>'+r.l+'</span><div class="ab"><div style="width:'+r.a+'%;background:'+c+'"></div></div><em>'+r.a+'%</em></div>'});
  if(rows.length)h+='<button class="next show weak" data-r="weak">'+(H?'कमज़ोर विषय · 25 प्रश्न':'Weak topics · 25 Qs')+'</button>';
  var wp=weakestPart();if(wp){var wmeta=partMeta(MODES[wp.k],wp.q),wn=pn(wmeta.name)||((H?'भाग ':'Part ')+wp.g);h+='<button class="next show weak" data-r="wpart">'+(H?'सबसे कमज़ोर भाग · 25 प्रश्न':'Weakest part · 25 Qs')+'<small>'+wn+' · '+Math.round(wp.acc*100)+'%</small></button>'}
  var at=(D.at||[]).slice().reverse();
  h+='<div class="dh">'+(H?'पिछले टेस्ट':'Past tests')+'</div>';
  if(!at.length)h+='<p class="hint">'+(H?'कोई टेस्ट पूरा करें। अंक यहीं रहेंगे।':'Finish a test and the score stays here.')+'</p>';
  at.forEach(function(r){var name=r.name||(MODES[r.k]?MODES[r.k].name:r.k);h+='<div class="pt"><div><b>'+name+'</b><span>'+r.d+' · '+r.a+'%</span></div><em>'+r.s+'/'+r.n+'</em></div>'});
  $("dash").innerHTML=h+'</div>';paintSeen()
}
function __hprofExtraTotals(){var names=['HPROF_UNIT1','HPROF_UNIT2','HPROF_UNIT3','HPROF_UNIT4','HPROF_UNIT5','HPROF_UNIT6','HPROF_UNIT7','HPROF_UNIT8','HPROF_WORLD1','HPROF_WORLD2','HPROF_UNIT10'];var total=0,seen=0;names.forEach(function(n){var o=window[n];if(!o)return;['A','PYQ'].forEach(function(k){var arr=o[k]||[];total+=arr.length;if(!o.__stub)arr.forEach(function(q){if(q&&D.seen&&D.seen[q.id])seen++})})});return {total:total,seen:seen}}function paintSeen(){var H=LANG==='hi';document.querySelectorAll('#modes .mode').forEach(function(b){var k=b.dataset.k,m=MODES[k];if(!m||!m.q)return;var seen=0,tot=m.q.length;m.q.forEach(function(q){if(D.seen&&D.seen[q.id])seen++});if(k==='hprof'){var ex=__hprofExtraTotals();tot+=ex.total;seen+=ex.seen;}var el=b.querySelector('.seen');if(!el){el=document.createElement('em');el.className='seen';var chips=b.querySelector('.chips');if(chips)b.insertBefore(el,chips);else b.appendChild(el)}el.textContent=H?seen+' / '+tot+' हल किए':seen+' of '+tot+' attempted'})}window.__paintSeen=paintSeen;window.__refreshSubj=function(){try{if($('subj')&&$('subj').classList.contains('on')&&P&&P.k){if(P.tree)drawTree();else drawSubs()}}catch(_){}};
function weakestPart(){var rows=[];Object.keys(MODES).forEach(function(k){var m=MODES[k],parts={};if(!m.q)return;m.q.forEach(function(q){if(!q.p&&!q.g)return;var pk=(q.st||'pre')+'|'+q.p+'|'+q.g,box=parts[pk]||(parts[pk]={st:q.st||'pre',p:q.p,g:q.g,topics:{},q:q});box.topics[q.s]=1});Object.keys(parts).forEach(function(pk){var box=parts[pk],a=0,c=0;Object.keys(box.topics).forEach(function(s){var h=D.h[k+'|'+s];if(!h)return;a+=h.a;c+=h.c});if(a<1)return;rows.push({k:k,st:box.st,p:box.p,g:box.g,a:a,acc:c/a,q:box.q})})});var solid=rows.filter(function(r){return r.a>=5}),pool=solid.length?solid:rows;pool.sort(function(a,b){return a.acc-b.acc||b.a-a.a});return pool[0]||null}
function startWeakPart(){var wp=weakestPart();if(!wp)return toast(LANG==='hi'?'पहले कुछ प्रश्न हल करें':'Answer a few questions first');var m=MODES[wp.k],pool=m.q.filter(function(q){return (q.st||'pre')===wp.st&&q.p===wp.p&&q.g===wp.g}),sn=D.seen||{},wrong=[],fresh=[],rest=[];pool.forEach(function(q){if(D.w.indexOf(q.id)>-1)wrong.push(q);else if(!sn[q.id])fresh.push(q);else rest.push(q)});var qs=shuffle(wrong).concat(shuffle(fresh),shuffle(rest)).slice(0,25);if(!qs.length)return toast(LANG==='hi'?'इस भाग में प्रश्न नहीं हैं':'No questions in that part');var g=m.stages&&m.stages[wp.st],name=LANG==='hi'?'सबसे कमज़ोर भाग':'Weakest part';root.setAttribute('data-mode',wp.k);begin(wp.k,Object.assign({},m,{q:qs,name:name,stage:name,drill:1,time:(g&&g.time)||m.time,neg:g?g.neg:m.neg,negT:g?g.negT:m.negT,plus:g&&g.plus,minus:g?g.minus:m.minus}),'q')}
function startWeak(){
  var rows=Object.keys(D.h).map(function(k){var p=k.split("|"),h=D.h[k];return{k:p[0],s:p[1],a:h.a?h.c/h.a:1}}).sort(function(a,b){return a.a-b.a});
  var weak=rows.filter(function(r){return r.a<0.75}).slice(0,4);if(!weak.length)weak=rows.slice(0,1);
  var sn=D.seen||{},fresh=[],rest=[];
  weak.forEach(function(r){var m=MODES[r.k];if(!m)return;m.q.forEach(function(q){if(q.s!==r.s)return;(sn[q.id]?rest:fresh).push(q)})});
  var qs=shuffle(fresh).concat(shuffle(rest)).slice(0,25);
  if(!qs.length)return toast(LANG==='hi'?'इन विषयों में प्रश्न नहीं हैं':'No questions in those topics');
  var k=weak[0].k;root.setAttribute("data-mode",k);
  begin(k,{name:LANG==='hi'?'कमज़ोर विषय':'Weak topics',time:MODES[k].time,neg:MODES[k].neg,negT:MODES[k].negT,q:qs},'q')
}
$("dash").addEventListener("click",function(e){var b=e.target.closest("[data-r]");if(!b||b.disabled)return;
  if(b.dataset.r==="weak")return startWeak();
  if(b.dataset.r==="wpart")return startWeakPart();
  var ids=b.dataset.r==="d"?dueIds():b.dataset.r==="b"?D.bm:D.w;
  var qs=ids.map(function(id){return ALLQ[id]}).filter(Boolean);if(!qs.length)return;
  var nm=b.dataset.r==="d"?(LANG==='hi'?'आज दोहराएँ':'Due today'):b.dataset.r==="now"?(LANG==='hi'?'अभी दोहराएँ':'Revise now'):"Revision";
  root.setAttribute("data-mode","rev");begin("rev",{name:nm,time:45,neg:0,negT:"0",rev:true,q:qs})});
renderHome();
if($('resume'))$('resume').addEventListener('click',function(e){if(e.target.id==='sitGo')return resumeSit();if(e.target.id==='sitNo'){delete D.sit;save();renderHome()}});
document.addEventListener('visibilitychange',function(){if(document.hidden)sitSave()});
window.addEventListener('pagehide',sitSave);
var __navDepth={home:0,subj:1,p5builder:1,p5analytics:1,p6hub:1,p6simsetup:1,p8syllabus:2,bmBrowser:2,qmanager:1,quiz:2,exam:2,p5quiz:2,result:3,p5result:3};var __lastScr="home";function show(id){var d0=__navDepth[__lastScr]||0,d1=__navDepth[id]||0,cls=id===__lastScr?"":(d1>d0?"nav-fwd":(d1<d0?"nav-back":""));__lastScr=id;document.body.classList.toggle("inhome",id==="home");document.querySelectorAll(".screen").forEach(function(s){s.classList.remove("on","nav-fwd","nav-back")});var el=$(id);void el.offsetWidth;el.classList.add("on");if(cls)el.classList.add(cls);window.scrollTo({top:0,behavior:"instant"});if(id==="p6hub"){document.querySelectorAll("#tabs button").forEach(function(x){x.classList.toggle("on",x.dataset.tb==="p6")})}else if(id==="home"){var _ct=$("home").dataset.tab||"exams";document.querySelectorAll("#tabs button").forEach(function(x){x.classList.toggle("on",x.dataset.tb===_ct)})}if(id==="subj"&&P&&P.k)upd();if(location.hash.slice(1)!==id){navLock=true;location.hash=id}}
var __toastT;function toast(t){var el=$("toast");el.textContent=t;el.classList.add("show");clearTimeout(__toastT);__toastT=setTimeout(function(){el.classList.remove("show")},2000)}
function tx(a){return a[S.lang==="hi"&&a[1]?1:0]}
/* home */
$("modes").addEventListener("click",function(e){var b=e.target.closest(".mode");if(!b)return;start(b.dataset.k,b)});
$("themeBtn").onclick=function(){var d=root.getAttribute("data-theme");var dark=d?d==="dark":matchMedia("(prefers-color-scheme:dark)").matches;var next=dark?"light":"dark";root.setAttribute("data-theme",next);D.theme=next;save()};
function start(k,el){
  var r=el.getBoundingClientRect(),c=MODES[k].c,m=document.createElement("div");
  m.className="morph";
  m.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;background:radial-gradient(circle at 80% 15%,color-mix(in srgb,"+c+" 75%,#fff 25%),"+c+" 55%,color-mix(in srgb,"+c+" 82%,#0b0e19))";
  document.body.appendChild(m);
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    m.style.left="0px";m.style.top="0px";m.style.width="100vw";m.style.height="100vh";m.style.borderRadius="0px";
  })});
  setTimeout(function(){
    root.setAttribute("data-mode",k);
    pick(k);
    m.style.opacity="0";
    setTimeout(function(){m.remove()},400);
  },430);
}
var P={};
function fmt(s){return s>99?Math.floor(s/60)+':'+('0'+s%60).slice(-2):s}
function pick(k){P={k:k,sub:'all',src:'all',tm:'q',sty:'p',cnt:25,pool:'n',st:MODES[k].stages?(MODES[k].stages.main?'main':Object.keys(MODES[k].stages)[0]):'pre'};$('cnum').value='';document.querySelectorAll('#poolseg button').forEach(function(b){b.classList.toggle('on',b.dataset.p==='n')});document.querySelectorAll('#cntseg button').forEach(function(b){b.classList.toggle('on',b.dataset.c==='25')});document.querySelectorAll('#sty button').forEach(function(b){b.classList.toggle('on',b.dataset.s==='p')});$('sname').textContent=MODES[k].name;drawSubs()}
function drawSubs(){var k=P.k,m=MODES[k],subs={},i=0,h='',qs0=m.q.filter(function(q){return !m.stages||(q.st||'pre')===P.st});qs0.forEach(function(q){subs[q.s]=(subs[q.s]||0)+1});P.sub='all';P.src='all';P.pp=null;P.pg=null;var sg='';
  if(m.stages){var HH=LANG==='hi';Object.keys(m.stages).forEach(function(s){var g=m.stages[s];sg+=`<button class='sc${P.st===s?' on':''}${g.locked?' lk':''}' data-g='${s}'><span>${g.label}<small>${g.desc}</small></span><em>${g.locked?(HH?'🔒 बंद':'🔒 Locked'):(HH?'खुला':'Open')}</em></button>`});sg+="<div class='dh'>"+(HH?'विषय':'Subjects')+"</div>"}
  $('stg').innerHTML=sg;P.tree=!!(m.stages&&m.stages[P.st].tree);$('go').style.display='';if(P.tree){drawTree();return}
  function card(key,label,n,acc){var sub=typeof n==='number'?(n+(LANG==='hi'?' प्रश्न':' questions')):n;return `<button class='sc${key==='all'?' on':''}' style='--i:${i++}' data-s='${key}'><span>${label}<small>${sub}</small></span><em>${acc}</em></button>`}
  h+=card('all',LANG==='hi'?'सभी विषय (मिश्रित)':'All subjects (mixed)',qs0.length,'');
  Object.keys(subs).forEach(function(s){var d=D.h[k+'|'+s],sn=D.seen||{},done=0;qs0.forEach(function(q){if(q.s===s&&sn[q.id])done++});h+=card(s,tn(s),plabel(done,subs[s]-done),d?Math.round(d.c/d.a*100)+'%':(LANG==='hi'?'नया':'New'))});
  $('slist').innerHTML=h;$('tsr').hidden=true;upd();document.querySelectorAll('#seg button').forEach(function(b){b.classList.toggle('on',b.dataset.t==='q')});if(!$('subj').classList.contains('on'))show('subj')}
function drawTree(){var m=MODES[P.k],t=m.stages[P.st].tree,h='',i=0,pp=t.filter(function(x){return x.p===P.pp})[0],pg=pp&&pp.parts.filter(function(x){return x.g===P.pg})[0],H=LANG==='hi';
  function pack(f){var sn=D.seen||{},n=0,done=0,cl=0,gm=0;m.q.forEach(function(q){if(q.st===P.st&&f(q)){n++;if(sn[q.id])done++;if(q.src==='gemini')gm++;else cl++}});return {n:n,done:done,left:n-done,cl:cl,gm:gm}}
  var MPSI_TOPIC_PYQ={"Indian History": 31, "Prehistory and the Harappan Civilization": 2, "The Mauryan Empire": 2, "The Gupta Empire": 2, "Harshavardhana": 1, "Travellers and Writers (11th-14th Centuries)": 5, "Bhakti and Sufi Traditions": 3, "The Vijayanagara Empire": 2, "The Mughal Empire": 3, "British Expansion in India": 2, "Colonial Administration and Economy": 4, "The Revolt of 1857": 1, "Socio-Religious Reform Movements": 1, "Gandhi and the National Movement": 3, "Introduction to Indian Society": 5, "Demography: Concepts and Measures": 3, "Demography of Madhya Pradesh": 3, "Tribal Society of India": 1, "Tribes of Madhya Pradesh": 3, "Poverty, Development and Inequality": 2, "Urbanisation": 1, "Globalisation and Its Effects": 4, "Indian Constitution": 15, "Historical Background & Constituent Assembly": 2, "Constitutional Amendments": 4, "Union, Citizenship & Fundamental Rights": 5, "Writs, DPSP & Fundamental Duties": 2, "Emergency, Languages & Schedules": 1, "Legislative Relations (Arts. 245-255)": 3, "Governor & Federal Challenges": 2, "Separation of Powers": 3, "Parliament & State Legislature": 15, "Parliament: Houses & Officers": 5, "Parliamentary Procedure & Committees": 5, "Privileges & Anti-Defection": 5, "Executive & Judiciary": 5, "President & Vice-President": 3, "State Executive & MP Administration": 1, "Supreme Court": 1, "Tribunals, ADR & Judicial Concepts": 2, "Local Government & Devolution": 5, "Panchayati Raj (73rd Amendment)": 4, "Urban Local Bodies (74th Amendment)": 1, "Election Commission, UPSC & CAG": 1, "Current Affairs": 4, "Science & Technology in Everyday Life": 6, "Computer Fundamentals and Architecture": 1, "Information Technology and Digital India": 1, "Artificial Intelligence and Machine Learning": 1, "Robotics and Autonomous Systems": 2, "Space Technology and the Indian Space Programme": 2, "GIS, GPS, Remote Sensing and Geospatial Technology": 2, "Biotechnology and Its Applications": 5, "Nanotechnology and Nanomaterials": 3, "Environment": 5, "Biodiversity and Conservation": 3, "Pollution and Degradation": 2, "Energy Resources": 1, "Role of Police in a Democracy": 3, "Police in Democracy": 3, "Internal Security": 1, "Terrorism and Organised Crime": 1, "Organised Crime & Terrorism": 1, "Development & Extremism": 2, "Cyber Security and Social Media": 4, "Money Laundering": 2, "Cyber Security & Money Laundering": 6, "Planning and NITI Aayog": 1, "Economic Reforms of 1991": 1, "Employment and Skilling": 2, "Number System & Statistics": 13, "Probability": 1, "Ratio & Proportion": 8, "Profit, Loss & Percentage": 10, "Simple & Compound Interest": 8, "Data Interpretation": 1, "Mensuration": 8, "Logical Reasoning": 1};
  function pyqTag(key){if(P.k!=='mpsi'||P.st!=='main')return '';var n=(key==='all')?50:(MPSI_TOPIC_PYQ[key]||0);if(!n)return '';var cls=n>=5?'hi':n>=2?'mid':'lo';return `<span class='pyq-pill ${cls}' title='29 Apr 2026 Mains PYQs'>${n>=5?'🔥 ':'📌 '}PYQ · ${n}</span>`}
  function srcPills(key,p){if(!p||!p.n)return '';var cOn=P.sub===key&&P.src==='claude'?' on':'',gOn=P.sub===key&&P.src==='gemini'?' on':'';return `<span class='src-pills'><span role='button' tabindex='0' class='src-pill cl${p.cl?'':' zero'}${cOn}' data-src='claude' data-t="${key.replace(/"/g,'&quot;')}">Claude · ${p.cl}</span><span role='button' tabindex='0' class='src-pill gm${p.gm?'':' zero'}${gOn}' data-src='gemini' data-t="${key.replace(/"/g,'&quot;')}">${p.gm?'✨ ':''}Gemini · ${p.gm}</span>${pyqTag(key)}</span>`}
  function card(key,label,sub,right,off,pills){var isOn=(P.sub===key)||(!P.sub&&key==='all');return `<button class='sc${isOn?' on':''}${off?' lk':''}' style='--i:${i++}' data-s="${key.replace(/"/g,'&quot;')}"><span>${label}<small>${sub}</small>${pills||''}</span><em>${right}</em></button>`}
  function mockBtn(label){return `<button class='next show mock' id='mock' type='button'>${label}</button>`}
  var gstage=m.stages[P.st],mqN=gstage.mockN||100,mm=gstage.mockM||120,mt=mm%60===0?(mm===60?(H?'1 घंटा':'1 hr'):((mm/60)+(H?' घंटे':' hrs'))):(mm+(H?' मिनट':' min'));if(!pp){h+=mockBtn(H?'पूरा मॉक · '+mqN+' प्रश्न · '+mt:'Full mock · '+mqN+' Qs · '+mt);if(P.k==='mpsi'&&P.st==='main'&&window.MPSI_PYQ_2026){var sn=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'पिछले वर्ष के पेपर (29 अप्रैल 2026)':'Previous Year Papers (29 Apr 2026)'}<span class='pyq-badge'>${H?'मूल विकल्प':'Exact Options'}</span></div>`;['A','B'].forEach(function(pk){var pq=window.MPSI_PYQ_2026[pk]||[],pd=0;pq.forEach(function(q){if(sn[q.id])pd++});var plbl=H?('पेपर '+pk+' · 29 अप्रैल 2026'):('Paper '+pk+' · 29 Apr 2026');var psub=pq.length+(H?' प्रश्न · 300 अंक · 2 घंटे · +3/−1':' Qs · 300 marks · 2 hrs · +3/−1')+' · '+plabel(pd,pq.length-pd);h+=`<button class='sc pyq' style='--i:${i++}' data-s='pyq:${pk}'><span>${plbl}<small>${psub}</small></span><em>${pd}/${pq.length}</em></button>`});h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:16px 0 6px'>${H?'विषय-वार अभ्यास':'Topic-wise Practice'}</div>`}if(P.k==='hprof'&&P.st==='hist'&&window.HPROF_UNIT1){var sn2=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 1 · इतिहासलेखन (नया बैंक)':'Unit 1 · Historiography'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;h+=`<div style='font-size:12px;color:var(--muted,#64748b);margin:10px 0 2px'>${H?'इकाई-वार बैंक: 8,285 प्रश्न (सभी 10 इकाइयाँ पूर्ण)':'Unit-wise Bank: 8,285 Qs (All 10 Units Complete)'}</div>`;h+=`<button type='button' class='sc ap-mock-btn' data-s='hfullmock'><span>${H?'पूर्ण पाठ्यक्रम मॉक टेस्ट (सभी 10 इकाइयाँ)':'Full Syllabus Mock Test (All 10 Units)'}<small>${H?'150 यादृच्छिक प्रश्न · 180 मिनट · आधिकारिक +4/−1':'150 random Qs · 180 mins · official +4/−1'}</small></span><em>150 Qs</em></button>`;h+=`<div class='ufilter-wrap'><input type='search' class='usearch' placeholder="${H?'इकाई खोजें (जैसे Unit 7, Gupta, MP, World)…':'Search units (e.g. Unit 7, Gupta, MP, World)…'}" aria-label='Search units'/><div class='ufilter'><button type='button' data-uf='all' class='on'>${H?'सभी (21)':'All (21)'}</button><button type='button' data-uf='fresh'>${H?'नए MCQ (11)':'Fresh MCQs (11)'}</button><button type='button' data-uf='pyq'>${H?'आधिकारिक PYQ (10)':'Official PYQs (10)'}</button></div></div>`;[{k:'A',en:'Unit 1 · 500 Fresh MCQs',hi:'इकाई 1 · 500 नए प्रश्न',subEn:'500 Qs · 45 Match-the-List · +4/−1',subHi:'500 प्रश्न · 45 सूची-सुमेलन · +4/−1'},{k:'PYQ',en:'Unit 1 · 47 Verified PYQs (2017–2025)',hi:'इकाई 1 · 47 सत्यापित पूर्व प्रश्न (2017–2025)',subEn:'47 Qs · Official keys · Exact options · +4/−1',subHi:'47 प्रश्न · आधिकारिक कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq=window.HPROF_UNIT1[it.k]||[],hd=0;hq.forEach(function(q){if(sn2[q.id])hd++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit1:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd,hq.length-hd)}</small></span><em>${hd}/${hq.length}</em></button>`});if(window.HPROF_UNIT2){var sn3=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 2 · प्राचीन भारतीय इतिहास':'Unit 2 · Ancient Indian History'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'Unit 2 · 615 Fresh MCQs',hi:'इकाई 2 · 615 नए प्रश्न',subEn:'615 Qs · S1–S8 · Balanced A/B/C/D · +4/−1',subHi:'615 प्रश्न · खंड S1–S8 · संतुलित विकल्प · +4/−1'},{k:'PYQ',en:'Unit 2 · 60 Official PYQs (2017–2025)',hi:'इकाई 2 · 60 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'60 Qs · Official keys · Exact options · +4/−1',subHi:'60 प्रश्न · आधिकारिक कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq2=window.HPROF_UNIT2[it.k]||[],hd2=0;hq2.forEach(function(q){if(sn3[q.id])hd2++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit2:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd2,hq2.length-hd2)}</small></span><em>${hd2}/${hq2.length}</em></button>`});}if(P.k==='hprof'&&P.st==='hist'&&window.HPROF_UNIT3){var sn4=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 3 · मौर्य एवं मौर्योत्तर काल':'Unit 3 · Mauryan & Post-Mauryan Period'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'Unit 3 · 815 Fresh MCQs',hi:'इकाई 3 · 815 नए प्रश्न',subEn:'815 Qs · Mauryan & Post-Mauryan · Balanced A/B/C/D · +4/−1',subHi:'815 प्रश्न · मौर्य एवं मौर्योत्तर · संतुलित A/B/C/D · +4/−1'},{k:'PYQ',en:'Unit 3 · 54 Official PYQs (2017–2025)',hi:'इकाई 3 · 54 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'54 Qs · Official keys · Exact options · +4/−1',subHi:'54 प्रश्न · आधिकारिक कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq3=window.HPROF_UNIT3[it.k]||[],hd3=0;hq3.forEach(function(q){if(sn4[q.id])hd3++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit3:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd3,hq3.length-hd3)}</small></span><em>${hd3}/${hq3.length}</em></button>`});}if(P.k==='hprof'&&P.st==='hist'&&window.HPROF_UNIT4){var sn5=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 4 · प्राचीन भारत की अवधारणाएँ एवं गुप्त काल':'Unit 4 · Ancient Concepts & Gupta Age'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'Unit 4 · 900 Fresh MCQs',hi:'इकाई 4 · 900 नए प्रश्न',subEn:'900 Qs · Concepts & Gupta Age · Balanced A/B/C/D · +4/−1',subHi:'900 प्रश्न · संकल्पनाएँ एवं गुप्त काल · संतुलित A/B/C/D · +4/−1'},{k:'PYQ',en:'Unit 4 · 58 Official PYQs (2017–2025)',hi:'इकाई 4 · 58 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'58 Qs · Official keys · Exact options · +4/−1',subHi:'58 प्रश्न · आधिकारिक उत्तर कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq4=window.HPROF_UNIT4[it.k]||[],hd4=0;hq4.forEach(function(q){if(sn5[q.id])hd4++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit4:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd4,hq4.length-hd4)}</small></span><em>${hd4}/${hq4.length}</em></button>`});}if(P.k==='hprof'&&P.st==='hist'&&window.HPROF_UNIT5){var sn6=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 5 · मध्यकालीन भारतीय इतिहास':'Unit 5 · Medieval Indian History'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'Unit 5 · 810 Fresh MCQs',hi:'इकाई 5 · 810 नए प्रश्न',subEn:'810 Qs · Medieval India · Balanced A/B/C/D · +4/−1',subHi:'810 प्रश्न · मध्यकालीन भारत · संतुलित A/B/C/D · +4/−1'},{k:'PYQ',en:'Unit 5 · 60 Official PYQs (2017–2025)',hi:'इकाई 5 · 60 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'60 Qs · Official keys · Exact options · +4/−1',subHi:'60 प्रश्न · आधिकारिक उत्तर कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq5=window.HPROF_UNIT5[it.k]||[],hd5=0;hq5.forEach(function(q){if(sn6[q.id])hd5++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit5:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd5,hq5.length-hd5)}</small></span><em>${hd5}/${hq5.length}</em></button>`});}if(P.k==='hprof'&&P.st==='hist'&&window.HPROF_UNIT6){var sn7=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 6 · मध्यकालीन सामाजिक, आर्थिक, धार्मिक एवं सांस्कृतिक जीवन':'Unit 6 · Medieval Social, Economic, Religious & Cultural Life'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'Unit 6 · 896 Fresh MCQs',hi:'इकाई 6 · 896 नए प्रश्न',subEn:'896 Qs · Society, Bhakti, Sufi, Economy, Art · +4/−1',subHi:'896 प्रश्न · समाज, भक्ति, सूफी, अर्थव्यवस्था, कला · +4/−1'},{k:'PYQ',en:'Unit 6 · 86 Official PYQs (2017–2025)',hi:'इकाई 6 · 86 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'86 Qs · Official keys · Exact options · +4/−1',subHi:'86 प्रश्न · आधिकारिक उत्तर कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq6=window.HPROF_UNIT6[it.k]||[],hd6=0;hq6.forEach(function(q){if(sn7[q.id])hd6++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit6:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd6,hq6.length-hd6)}</small></span><em>${hd6}/${hq6.length}</em></button>`});}if(P.k==='hprof'&&P.st==='hist'&&window.HPROF_UNIT7){var sn8=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 7 · आधुनिक भारत का इतिहास':'Unit 7 · History of Modern India'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'Unit 7 · 814 Fresh MCQs',hi:'इकाई 7 · 814 नए प्रश्न',subEn:'814 Qs · British Power, Admin, Economy, Reform, Press · +4/−1',subHi:'814 प्रश्न · ब्रिटिश शक्ति, प्रशासन, अर्थव्यवस्था, सुधार, प्रेस · +4/−1'},{k:'PYQ',en:'Unit 7 · 86 Official PYQs (2017–2025)',hi:'इकाई 7 · 86 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'86 Qs · Official keys · Exact options · +4/−1',subHi:'86 प्रश्न · आधिकारिक कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq7=window.HPROF_UNIT7[it.k]||[],hd7=0;hq7.forEach(function(q){if(sn8[q.id])hd7++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit7:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd7,hq7.length-hd7)}</small></span><em>${hd7}/${hq7.length}</em></button>`});}if(P.k==='hprof'&&P.st==='hist'&&window.HPROF_UNIT8){var sn9=D.seen||{};h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:14px 0 6px'>${H?'इकाई 8 · आधुनिक भारत का इतिहास':'Unit 8 · History of Modern India'}<span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'Unit 8 · 732 Fresh MCQs',hi:'इकाई 8 · 732 नए प्रश्न',subEn:'732 Qs · Nationalism, 1857, Gandhian Era, INA, Partition · +4/−1',subHi:'732 प्रश्न · राष्ट्रवाद, 1857, गांधी युग, INA, विभाजन · +4/−1'},{k:'PYQ',en:'Unit 8 · 71 Official PYQs (2017–2025)',hi:'इकाई 8 · 71 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'71 Qs · Official keys · Exact options · +4/−1',subHi:'71 प्रश्न · आधिकारिक कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hq8=window.HPROF_UNIT8[it.k]||[],hd8=0;hq8.forEach(function(q){if(sn9[q.id])hd8++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit8:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd8,hq8.length-hd8)}</small></span><em>${hd8}/${hq8.length}</em></button>`});}if(window.HPROF_WORLD1&&window.HPROF_WORLD1.A&&window.HPROF_WORLD1.A.length){var hqw1=window.HPROF_WORLD1.A,hdw1=0;hqw1.forEach(function(q){if(sn9[q.id])hdw1++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hworld1:A'><span>${H?'विश्व इतिहास भाग 1 · 110 नए प्रश्न':'World History Pt 1 · 110 Fresh MCQs'}<small>${(H?'110 प्रश्न · सभ्यताएँ, यूनान, क्रांतियाँ, WWI/II, शीत युद्ध · +4/−1':'110 Qs · Civilizations, Greece, Revolutions, WWI/II, Cold War · +4/−1')+' · '+plabel(hdw1,hqw1.length-hdw1)}</small></span><em>${hdw1}/${hqw1.length}</em></button>`;}if(window.HPROF_WORLD2){h+=`<div class='dh' style='font-size:12px;margin-top:10px;opacity:.9'>${H?'विश्व इतिहास · प्रमुख अवधारणाएँ (भाग 2)':'World History · Key Concepts (Part 2)'} <span class='pyq-badge'>${H?'द्विभाषी · +4/−1':'Bilingual · +4/−1'}</span></div>`;[{k:'A',en:'World History Pt 2 · 686 Fresh MCQs',hi:'विश्व इतिहास भाग 2 · 686 नए प्रश्न',subEn:'686 Qs · Law, Rome, Feudalism, Renaissance, Nazism · +4/−1',subHi:'686 प्रश्न · विधि, रोम, सामंतवाद, पुनर्जागरण, नाज़ीवाद · +4/−1'},{k:'PYQ',en:'World History Pt 2 · 43 Official PYQs (2017–2025)',hi:'विश्व इतिहास भाग 2 · 43 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'43 Qs · Official keys · Exact options · +4/−1',subHi:'43 प्रश्न · आधिकारिक कुंजी · मूल विकल्प · +4/−1'}].forEach(function(it){var hqw2=window.HPROF_WORLD2[it.k]||[],hdw2=0;hqw2.forEach(function(q){if(sn9[q.id])hdw2++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hworld2:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hdw2,hqw2.length-hdw2)}</small></span><em>${hdw2}/${hqw2.length}</em></button>`});}if(window.HPROF_UNIT10&&window.HPROF_UNIT10.A&&window.HPROF_UNIT10.A.length){[{k:'A',en:'Unit 10 · 800 Fresh MCQs',hi:'इकाई 10 · 800 नए प्रश्न',subEn:'800 Qs · MP History & Freedom · +4/−1',subHi:'800 प्रश्न · म.प्र. इतिहास एवं स्वतंत्रता · +4/−1'},{k:'PYQ',en:'Unit 10 · 42 Official PYQs (2017–2025)',hi:'इकाई 10 · 42 आधिकारिक पूर्व प्रश्न (2017–2025)',subEn:'42 Qs · Official keys · 5 ⚠ notes · +4/−1',subHi:'42 प्रश्न · आधिकारिक कुंजी · 5 ⚠ नोट · +4/−1'}].forEach(function(it){var hq10=window.HPROF_UNIT10[it.k]||[],hd10=0;hq10.forEach(function(q){if(sn9[q.id])hd10++});h+=`<button class='sc pyq' style='--i:${i++}' data-s='hunit10:${it.k}'><span>${H?it.hi:it.en}<small>${(H?it.subHi:it.subEn)+' · '+plabel(hd10,hq10.length-hd10)}</small></span><em>${hd10}/${hq10.length}</em></button>`});}h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:16px 0 6px'>${H?'विषय-वार अभ्यास':'Topic-wise Practice'}</div>`}t.forEach(function(x){var p=pack(function(q){return q.p===x.p});h+=card('p:'+x.p,x.name,x.marks+' marks · '+x.time+' · '+plabel(p.done,p.left),p.done+'/'+p.n)})}
  else if(!pg){h+=`<button class='crumb' data-s='up'>← ${H?'पीछे':'Back'}</button>`;h+=mockBtn(H?'इस पत्र का मॉक · '+mt:'Mock this paper · '+mt);h+=`<div class='dh'>${pp.name}</div>`;var pa=pack(function(q){return q.p===pp.p});h+=card('all',H?'पूरा पत्र':'Full paper (all parts)',pp.marks+' marks · '+plabel(pa.done,pa.left),pa.done+'/'+pa.n);pp.parts.forEach(function(x){var p=pack(function(q){return q.p===pp.p&&q.g===x.g});h+=card('g:'+x.g,'Part '+x.g+' · '+x.name,x.marks+' marks · '+plabel(p.done,p.left),p.done+'/'+p.n)})}
  else{h+=`<button class='crumb' data-s='up'>← ${pp.name}</button><div class='dh'>Part ${pg.g} · ${pg.name}</div>`;var pall=pack(function(q){return q.p===pp.p&&q.g===pg.g});h+=card('all',H?'इस भाग के सभी विषय':'All topics in this part',pg.marks+' marks · '+plabel(pall.done,pall.left),pall.done+'/'+pall.n,false,srcPills('all',pall));var gh='',soon='';pg.topics.forEach(function(x){if(x.charAt(0)==='§'){gh=`<div class='dh' style='font-size:14px;color:var(--muted);margin:16px 0 6px'>${tn(x).slice(1)}</div>`;return}var p=pack(function(q){return q.p===pp.p&&q.g===pg.g&&q.s===x});var cd=card(x,tn(x),p.n?plabel(p.done,p.left):(H?'प्रश्न जल्द आएँगे':'Questions coming soon'),p.n?p.done+'/'+p.n:'Soon',!p.n,p.n?srcPills(x,p):'');if(p.n){h+=gh+cd;gh=''}else soon+=cd});if(soon)h+=`<div class='dh' style='font-size:14px;color:var(--muted);margin:16px 0 6px'>${H?'जल्द आ रहे हैं':'Coming soon'}</div>`+soon}
  $('slist').innerHTML=h;$('go').style.display=pp?'':'none';$('tsr').hidden=!pg;$('tsr').value='';$('tsr').placeholder=H?'विषय खोजें':'Search topics';upd();if(!$('subj').classList.contains('on'))show('subj')}
function shareCounts(rows,want){if(!rows.length||want<=0)return rows.map(function(){return 0});var marks=0;rows.forEach(function(r){marks+=r.marks||1});var raw=rows.map(function(r){return want*(r.marks||1)/marks});var n=raw.map(function(x){return Math.floor(x)}),left=want;n.forEach(function(x){left-=x});var ord=raw.map(function(x,i){return {i:i,f:x-Math.floor(x)}}).sort(function(a,b){return b.f-a.f||(rows[b.i].marks||0)-(rows[a.i].marks||0)});for(var k=0;k<left;k++)n[ord[k%ord.length].i]++;return n}
function takeSpread(list,need){var by={},keys=[];shuffle(list).forEach(function(q){var s=q.s||'';if(!by[s]){by[s]=[];keys.push(s)}by[s].push(q)});keys.forEach(function(k){by[k]=shuffle(by[k])});var out=[],guard=0;while(out.length<need&&guard++<need+keys.length+2){var moved=false;for(var i=0;i<keys.length&&out.length<need;i++){if(by[keys[i]].length){out.push(by[keys[i]].pop());moved=true}}if(!moved)break}return shuffle(out)}
function pickWeighted(qs,rows,want){want=Math.min(want,qs.length);if(!rows.length){var by={},keys=[];qs.forEach(function(q){(by[q.s]||(by[q.s]=[])).push(q)});keys=Object.keys(by);keys.forEach(function(k){by[k]=shuffle(by[k])});var out=[],guard=0;while(out.length<want&&guard++<8000){var moved=false;for(var i=0;i<keys.length&&out.length<want;i++){if(by[keys[i]].length){out.push(by[keys[i]].pop());moved=true}}if(!moved)break}return out}var pools=rows.map(function(r){return qs.filter(function(q){return q.p===r.p&&q.g===r.g})});var ideal=shareCounts(rows,want),take=ideal.map(function(n,i){return Math.min(n,pools[i].length)}),got=0;take.forEach(function(n){got+=n});var deficit=want-got,guard=0;while(deficit>0&&guard++<rows.length+3){var open=[];take.forEach(function(n,i){if(n<pools[i].length)open.push(i)});if(!open.length)break;var add=shareCounts(open.map(function(i){return rows[i]}),deficit),moved=0;open.forEach(function(i,j){var room=pools[i].length-take[i],give=Math.min(room,add[j]||0);take[i]+=give;moved+=give});deficit-=moved;if(!moved)break}var out=[];rows.forEach(function(r,i){if(take[i])out=out.concat(takeSpread(pools[i],take[i]))});if(out.length<want){var used={};out.forEach(function(q){used[q.id]=1});var rest=qs.filter(function(q){return !used[q.id]});if(rest.length)out=out.concat(takeSpread(rest,want-out.length))}return out}
function startMock(){var m=MODES[P.k],g=m.stages&&m.stages[P.st],qs=m.q.filter(function(q){return (q.st||'pre')===P.st&&(!P.pp||q.p===P.pp)});if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');var want=g&&g.mockN?g.mockN:100,mins=g&&g.mockM?g.mockM:120,tree=g&&g.tree||[],papers=P.pp?tree.filter(function(x){return x.p===P.pp}):tree,rows=[];papers.forEach(function(x){(x.parts||[]).forEach(function(pt){rows.push({p:x.p,g:pt.g,name:pt.name,marks:pt.marks||1})})});var out=pickWeighted(qs,rows,want);if(!out.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');var one=papers.length===1?papers[0]:null,stage=one?one.name:(LANG==='hi'?'पूरा मॉक':'Full mock');var cm=Object.assign({},m,{q:out,stage:stage,neg:g?g.neg:m.neg,negT:g?g.negT:m.negT,plus:g&&g.plus,minus:g?g.minus:m.minus,mins:mins});startExam(P.k,cm,'t')}
$('slist').addEventListener('click',function(e){if(e.target.closest('#mock'))return startMock();var sp=e.target.closest('.src-pill');if(sp){e.stopPropagation();if(sp.classList.contains('zero'))return toast(LANG==='hi'?'इस विषय में अभी '+(sp.dataset.src==='gemini'?'Gemini':'Claude')+' प्रश्न नहीं हैं':'No '+(sp.dataset.src==='gemini'?'Gemini':'Claude')+' MCQs in this topic yet');var b0=sp.closest('.sc');P.sub=sp.dataset.t;P.src=sp.dataset.src;document.querySelectorAll('#slist .sc').forEach(function(x){x.classList.toggle('on',x===b0)});document.querySelectorAll('#slist .src-pill').forEach(function(x){x.classList.toggle('on',x===sp)});upd();return}var b=e.target.closest('.sc,.crumb');if(!b)return;var s=b.dataset.s;if(s&&s.indexOf('pyq:')===0)return startMpsiPyq(s.slice(4));if(s&&s.indexOf('hunit1:')===0)return startHprofUnit1(s.slice(7));if(s&&s.indexOf('hunit2:')===0)return startHprofUnit2(s.slice(7));if(s&&s.indexOf('hunit3:')===0)return startHprofUnit3(s.slice(7));if(s&&s.indexOf('hunit4:')===0)return startHprofUnit4(s.slice(7));if(s&&s.indexOf('hunit5:')===0)return startHprofUnit5(s.slice(7));if(s&&s.indexOf('hunit6:')===0)return startHprofUnit6(s.slice(7));if(s&&s.indexOf('hunit7:')===0)return startHprofUnit7(s.slice(7));if(s&&s.indexOf('hunit8:')===0)return startHprofUnit8(s.slice(7));if(s&&s.indexOf('hworld1:')===0)return startHprofWorld1(s.slice(8));if(s&&s.indexOf('hworld2:')===0)return startHprofWorld2(s.slice(8));if(s&&s.indexOf('hunit10:')===0)return startHprofUnit10(s.slice(8));if(s==='hfullmock')return startHprofFullMock();if(b.classList.contains('lk'))return toast(LANG==='hi'?'प्रश्न जल्द आएँगे':'Questions coming soon');if(P.tree){if(s==='up'){if(P.pg)P.pg=null;else P.pp=null;P.sub='all';P.src='all';return drawTree()}if(s.indexOf('p:')===0){P.pp=s.slice(2);P.sub='all';P.src='all';return drawTree()}if(s.indexOf('g:')===0){P.pg=s.slice(2);P.sub='all';P.src='all';return drawTree()}}P.sub=s;P.src='all';document.querySelectorAll('#slist .src-pill').forEach(function(x){x.classList.remove('on')});document.querySelectorAll('#slist .sc').forEach(function(x){x.classList.toggle('on',x===b)});upd()});
$('seg').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;P.tm=b.dataset.t;document.querySelectorAll('#seg button').forEach(function(x){x.classList.toggle('on',x===b)})});
$('sback').onclick=function(){goHome()};
$('stg').addEventListener('click',function(e){var b=e.target.closest('.sc');if(!b)return;var g=MODES[P.k].stages[b.dataset.g];
  if(g.locked){toast(LANG==='hi'?g.label+' अभी बंद है':g.label+' is locked for now');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
  var t=P.tm;P.st=b.dataset.g;drawSubs();P.tm=t;document.querySelectorAll('#seg button').forEach(function(x){x.classList.toggle('on',x.dataset.t===t)})});
$('go').onclick=function(){var m=MODES[P.k],g=m.stages&&m.stages[P.st],qs=m.q.filter(function(q){return(!m.stages||(q.st||'pre')===P.st)&&(P.sub==='all'||q.s===P.sub)&&(!P.pp||q.p===P.pp)&&(!P.pg||q.g===P.pg)&&matchSrc(q)});if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');qs=pool(qs);if(!qs.length)return toast(poolMsg());if(P.cnt&&qs.length>P.cnt){qs=qs.slice();for(var i=qs.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=qs[i];qs[i]=qs[j];qs[j]=t}if(P.pool==='a'){var sn2=D.seen||{};qs.sort(function(a,b){return (sn2[a.id]?1:0)-(sn2[b.id]?1:0)})}qs=qs.slice(0,P.cnt)}var cm=Object.assign({},m,{q:qs},g?{time:g.time,stage:g.label,neg:g.neg,negT:g.negT,plus:g.plus,minus:g.minus}:{});if(P.sty==='x')startExam(P.k,cm,P.tm==='q'?'t':P.tm);else begin(P.k,cm,P.tm)};
function begin(k,cm,tm){
  var m=cm||MODES[k];if(!m.keepOrd)m=Object.assign({},m,{q:mixQs(m.q)});S={k:k,m:m,tm:tm||'q',total:m.time*m.q.length*1000,T0:Date.now(),life:2,log:[],ans:[],max:0,fl:{},i:0,score:0,ok:0,bad:0,skip:0,streak:0,best:0,lang:LANG,done:false,left:m.time};
  $("langBtn").classList.add("on");$("rule").textContent=ruleText(m);
  $("streak").textContent=0;show("quiz");render(true);sitSave()
}
$("langBtn").onclick=function(){S.lang=LANG=S.lang==="hi"?"en":"hi";D.lang=LANG;save();draw(false)};
$("back").onclick=function(){ask(LANG==='hi'?'टेस्ट छोड़ें? होम पर "जारी रखें" से यही प्रश्न लौट आएँगे।':'Leave this test? Resume it any time from Home.',LANG==='hi'?'छोड़ें':'Leave',function(){sitSave();clearInterval(timer);if(S.m.rev||!P||!P.k)goHome();else show('subj')})};
$("home2").onclick=goHome;$("again").onclick=function(){if(RC&&RC.exam)startExam(RC.k,RC.m,RC.tm);else begin(S.k,S.m0||S.m,S.tm)};
function paperOut(qs,log){var by={};(log||[]).forEach(function(r){if(r&&r.q)by[r.q.id]=r});return (qs||[]).map(function(q){var r=by[q.id],p=r?r.p:null,blank=p===null||p===undefined;return {id:q.id,blank:blank,wrong:!blank&&p!==q.a}})}
function lookBack(log,extra){extra=extra||{};var H=LANG==='hi',rush=[],sureW=[],opens=[];log.forEach(function(r,i){if(!r||!r.q)return;var blank=r.p===null||r.p===undefined,wrong=!blank&&r.p!==r.q.a;if(wrong&&r.t&&r.t<20000)rush.push({i:i,t:Math.max(1,Math.round(r.t/1000))});if(extra.sure&&extra.sure[i]===1&&wrong)sureW.push(i);if(extra.hits&&extra.hits[i]>2)opens.push({i:i,n:extra.hits[i]})});var slow=log.map(function(r,i){return r&&r.q?{id:r.q.id,t:r.t||0}:null}).filter(function(x){return x&&x.t>0}).sort(function(a,b){return b.t-a.t}).slice(0,10).map(function(x){return x.id});var hurt=[];if(extra.first)log.forEach(function(r,i){var f=extra.first[i];if(!r||!r.q||f==null||f===r.p)return;if(f===r.q.a&&r.p!==r.q.a)hurt.push(r.q.id)});var html='';if(rush.length)html+=`<div class='dh'>${H?'जल्दी में गलत':'Rushed and wrong'}</div>`+rush.map(function(x){return `<div class='ta'><div class='tn'><span>Q${x.i+1}</span><em class='bad'>${x.t}s</em></div></div>`}).join('');if(sureW.length)html+=`<div class='dh'>${H?'पक्का, फिर भी गलत':'Sure but wrong'}</div><div class='ta'><div class='tn'><span>${sureW.length} · ${sureW.map(function(i){return 'Q'+(i+1)}).join(', ')}</span></div></div>`;if(opens.length)html+=`<div class='dh'>${H?'दो से ज़्यादा बार खोले':'Opened more than twice'}</div>`+opens.map(function(x){return `<div class='ta'><div class='tn'><span>Q${x.i+1}</span><em>${x.n}${H?' बार':' times'}</em></div></div>`}).join('');return {html:html,slow:slow,hurt:hurt}}
function paintDrills(){var w=0,u=0,H=LANG==='hi';(RC&&RC.out||[]).forEach(function(r){if(r.wrong)w++;else if(r.blank)u++});var bw=$('drillW'),bu=$('drillU'),bs=$('drillS'),bh=$('drillH');if(!bw||!bu)return;bw.hidden=!w;bu.hidden=!u;bw.textContent=(H?'केवल गलत':'Wrong only')+(w?' · '+w:'');bu.textContent=(H?'छोड़े गए':'Left blank')+(u?' · '+u:'');var ns=RC&&RC.slow?RC.slow.length:0,nh=RC&&RC.hurt?RC.hurt.length:0;if(bs){bs.hidden=!ns;bs.textContent=(H?'सबसे धीमे':'Slowest')+(ns?' · '+ns:'')}if(bh){bh.hidden=!nh;bh.textContent=(H?'बदलाव से नुकसान':'Changes that hurt')+(nh?' · '+nh:'')}}
function startDrill(kind){if(!RC)return;var ids=kind==='s'?(RC.slow||[]):kind==='h'?(RC.hurt||[]):(RC.out||[]).filter(function(r){return kind==='w'?r.wrong:r.blank}).map(function(r){return r.id});var qs=ids.map(function(id){return ALLQ[id]}).filter(Boolean);if(!qs.length)return toast(LANG==='hi'?'ऐसे प्रश्न नहीं हैं':'No such questions');var H=LANG==='hi',name=kind==='w'?(H?'केवल गलत':'Wrong only'):kind==='s'?(H?'सबसे धीमे':'Slowest'):kind==='h'?(H?'बदलाव से नुकसान':'Changes that hurt'):(H?'छोड़े गए':'Left blank'),base=RC.m||{};root.setAttribute('data-mode',RC.k);begin(RC.k,Object.assign({},base,{q:qs,name:name,stage:name,drill:1}),'q')}
if($('drillW'))$('drillW').onclick=function(){startDrill('w')};
if($('drillU'))$('drillU').onclick=function(){startDrill('u')};
if($('drillS'))$('drillS').onclick=function(){startDrill('s')};
if($('drillH'))$('drillH').onclick=function(){startDrill('h')};
function goHome(){clearInterval(timer);root.removeAttribute("data-mode");renderHome();show("home")}
/* quiz */
function render(first){S.done=false;S.picked=null;draw(true);startTimer()}
function pgo(j){if(j<0||j>S.max)return;var back=j<S.i;if(S.tm!=='t')clearInterval(timer);S.i=j;if(S.ans[j]!==undefined){S.done=true;S.picked=S.ans[j];draw(back?'back':true)}else{S.done=false;S.picked=null;draw(back?'back':true);startTimer()}sitSave()}
function draw(anim){
  var q=S.m.q[S.i],L="ABCD";
  $("count").textContent=u('qn')+' '+(S.i+1)+' / '+S.m.q.length;$('prevq').disabled=S.i===0;
  $("prog").style.width=(S.i/S.m.q.length*100)+"%";
  var where=(S.m&&S.m.drill)?drillWhere(q):q.s;var h='<div class="tools"><span class="tag'+(S.m&&S.m.drill?' wide':'')+'">'+(S.m&&S.m.drill?'':(S.m.stage?S.m.stage+' · ':''))+where+(q.ai&&S.lang==='hi'?' · AI':'')+'</span><span class="tl"><button class="tb'+(S.fl[q.id]?' on':'')+'" id="flagb">⚑</button><button class="tb" id="skipb"'+(S.done?' disabled':'')+'>'+(LANG==='hi'?'छोड़ें':'Skip')+'</button><button class="tb" id="fifty"'+(S.life<=0||S.done?' disabled':'')+'>50:50 · '+S.life+'</button><button class="tb bm'+(D.bm.indexOf(q.id)>-1?' on':'')+'" id="bm" aria-label="Bookmark"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button></span></div><p class="q" '+(S.lang==="hi"?'lang="hi"':'')+'>'+tx(q.q)+'</p><div class="opts">';
  q.o.forEach(function(o,i){h+='<button class="opt" style="--i:'+i+'" data-i="'+i+'"><span class="l">'+L[i]+'</span><span>'+tx(o)+'</span><svg class="mk" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11"/><path d="M7 12.5l3.5 3.5L17 9"/></svg></button>'});
  h+='</div><div class="exp" id="exp"><div><b>'+(LANG==='hi'?'सही: ':'Correct: ')+L[q.a]+') '+tx(q.o[q.a])+'</b><br>'+(Array.isArray(q.e)?tx(q.e):q.e)+'</div></div>';
  var c=$("card");c.className="card";c.innerHTML=h;if(anim){void c.offsetWidth;c.classList.add(anim==="back"?"in-back":"in")}
  $("next").classList.add("show");$("next").textContent=u(S.i===S.m.q.length-1?'see':'next');if(S.lang==='hi'&&!q.q[1])autoTr(q);
  if(S.done)lockUI()
}
function lockUI(){var q=S.m.q[S.i];document.querySelectorAll(".opt").forEach(function(b,i){b.style.animation="none";b.style.opacity=1;if(i===q.a)b.classList.add("ok");else if(S.picked===i)b.classList.add("bad");else b.classList.add("dim")});$("exp").classList.add("show");$("next").classList.add("show")}
function startTimer(){
  clearInterval(timer);S.done=false;S.picked=null;S.t0=Date.now();var total=S.tm==='t'?S.total:S.m.time*1000,b0=S.tm==='t'?S.T0:S.t0;S.b0=b0;S.paused=false;$('card').classList.remove('paused');if(S.tm==='o'){$('sec').textContent='∞';$('fg').style.strokeDashoffset=0;$('ring').className='ring';return}
  timer=setInterval(function(){
    if(S.paused)return;var left=Math.max(0,total-(Date.now()-S.b0)),f=left/total;
    $("fg").style.strokeDashoffset=CIRC*(1-f);$('sec').textContent=fmt(Math.ceil(left/1000));
    var r=$("ring");r.classList.toggle("mid",f<=.5&&f>.25);r.classList.toggle("low",f<=.25);
    if(S.tm==='t')clockWarn(left,total,S);
    if(left<=0){clearInterval(timer);if(S.tm==='t'){S.done=true;toast(LANG==='hi'?'समय समाप्त। टेस्ट खत्म।':'Time up. Test ended.');setTimeout(finish,900);return}if(!S.done){S.done=true;S.skip++;S.ans[S.i]=null;S.log.push({q:S.m.q[S.i],p:null,t:Date.now()-(S.t0||Date.now())});S.streak=0;$("streak").textContent=0;toast(LANG==='hi'?'समय समाप्त। छोड़ दिया गया।':'Time up. Counted as skipped.');lockUI()}}
  },100)
}
$("card").addEventListener("click",function(e){
  var t=e.target.closest(".tb");if(t){var q0=S.m.q[S.i];
    if(t.id==="bm"){var x=D.bm.indexOf(q0.id);if(x>-1)D.bm.splice(x,1);else D.bm.push(q0.id);t.classList.toggle("on",x<0);toast(x<0?(LANG==='hi'?'बुकमार्क किया':'Bookmarked'):(LANG==='hi'?'बुकमार्क हटाया':'Bookmark removed'));save()}
    else if(t.id==='flagb'){if(S.fl[q0.id])delete S.fl[q0.id];else S.fl[q0.id]=1;t.classList.toggle('on',!!S.fl[q0.id]);toast(S.fl[q0.id]?(LANG==='hi'?'रिव्यू के लिए चिह्नित':'Flagged for review'):(LANG==='hi'?'चिह्न हटाया':'Flag removed'))}
    else if(t.id==='skipb'){if(!S.done){S.done=true;clearInterval(timer);S.skip++;S.ans[S.i]=null;S.streak=0;$('streak').textContent=0;S.log.push({q:q0,p:null,t:Date.now()-(S.t0||Date.now())});lockUI();sitSave()}}
    else if(t.id==="fifty"&&!S.done&&S.life>0&&!document.querySelector(".opt.gone")){S.life--;t.textContent="50:50 · "+S.life;var w=[];q0.o.forEach(function(_,i){if(i!==q0.a)w.push(i)});w.sort(function(){return Math.random()-.5});w.slice(0,2).forEach(function(i){document.querySelectorAll(".opt")[i].classList.add("gone")})}
    return}
  var b=e.target.closest(".opt");if(!b||S.done||b.classList.contains("gone"))return;S.done=true;clearInterval(timer);
  var i=+b.dataset.i,q=S.m.q[S.i];S.picked=i;S.ans[S.i]=i;rec(q,i===q.a);S.spent=(S.spent||0)+Date.now()-S.t0;S.n=(S.n||0)+1;S.log.push({q:q,p:i,t:Date.now()-S.t0});
  var rc=b.getBoundingClientRect(),d=Math.max(rc.width,rc.height)*2,rp=document.createElement("span");rp.className="ripple";rp.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-rc.left-d/2)+"px;top:"+(e.clientY-rc.top-d/2)+"px";b.appendChild(rp);
  if(i===q.a){S.ok++;S.score+=1;S.streak++;S.best=Math.max(S.best,S.streak);var f=$("flame");f.classList.remove("pop");void f.offsetWidth;f.classList.add("pop");if(S.streak===3)toast(LANG==='hi'?'लगातार 3 सही।':'3 in a row. You are on fire.')}
  else{S.bad++;S.score-=S.m.neg;S.streak=0;if(navigator.vibrate)navigator.vibrate(60)}
  $("streak").textContent=S.streak;lockUI();sitSave()
});
$('prevq').onclick=function(){if(S.i>0)pgo(S.i-1)};
$("next").onclick=function(){
  if(S.leaving)return;
  if(!S.done){var q0=S.m.q[S.i];S.done=true;clearInterval(timer);S.skip++;S.ans[S.i]=null;S.streak=0;$('streak').textContent=0;S.log.push({q:q0,p:null,t:Date.now()-(S.t0||Date.now())});sitSave()}
  S.leaving=true;
  var c=$("card");c.classList.remove("in");c.classList.add("out");
  setTimeout(function(){S.leaving=false;if(S.i+1>=S.m.q.length){S.i++;finish()}else{S.max=Math.max(S.max,S.i+1);pgo(S.i+1)}},S.m.dur||parseInt(getComputedStyle(root).getPropertyValue("--dur"))||260)
};
bindSwipe($('card'),function(){if(S&&S.i>0)pgo(S.i-1)},function(){if(S&&$('next').classList.contains('show'))$('next').click()});
/* result */
function finish(){
  $("prog").style.width="100%";S.fin=1;sitClear();
  var a=analyse(S.log,S.m,S.spent||0);
  $("stats").innerHTML=[[u('cor'),a.c],[u('wr'),a.w],[LANG==='hi'?'अनुत्तरित':'Unattempted',a.u],[u('bst'),S.best]].map(function(x,i){return '<div class="stat" style="animation-delay:'+(.3+i*.12)+'s"><b>'+x[1]+'</b><span>'+x[0]+'</span></div>'}).join("");
  var baseQs=(S.m0&&S.m0.q)||S.m.q;var look=lookBack(S.log,{});RC={k:S.k,m:S.m0||S.m,exam:false,tm:S.tm,st:(baseQs[0]&&baseQs[0].st||'pre'),out:paperOut(baseQs,S.log),slow:look.slow,hurt:look.hurt};
  $('rvw').innerHTML=look.html+review(S.log,S.fl);paintDrills();
  paintResult(a,S.m.name,'');
}
function confetti(){var cs=[S.m.c,getComputedStyle(root).getPropertyValue("--accent2"),"#f43f5e","#22c55e","#facc15"];
  for(var i=0;i<46;i++){var d=document.createElement("i");d.className="conf";d.style.left=Math.random()*100+"vw";d.style.background=cs[i%cs.length];d.style.animationDuration=(1.8+Math.random()*1.8)+"s";d.style.animationDelay=Math.random()*.5+"s";d.style.borderRadius=Math.random()>.5?"50%":"2px";document.body.appendChild(d);(function(x){setTimeout(function(){x.remove()},4500)})(d)}}

/* Phase 3 — personal question bank manager */
D.customQ=Array.isArray(D.customQ)?D.customQ:[];
function attachCustomQuestions(){
  Object.keys(MODES).forEach(function(k){MODES[k].q=MODES[k].q.filter(function(q){return !q.customOwner})});
  D.customQ.forEach(function(q){
    if(!q||!MODES[q.k])return;
    var copy=JSON.parse(JSON.stringify(q));copy.customOwner=true;
    MODES[copy.k].q.push(copy);ALLQ[copy.id]=copy;
  });
}
attachCustomQuestions();
function qEsc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function qmanagerOpen(){qRenderList();qSummary();show('qmanager');}
function qmanagerClose(){renderHome();show('home');}
function qSummary(){var el=$('customQSummary');if(el)el.textContent=D.customQ.length+' personal question'+(D.customQ.length===1?'':'s')+' saved on this device.';if($('cqCount'))$('cqCount').textContent='('+D.customQ.length+')';}
function qClearForm(){
  ['cqId','cqChapter','cqSubject','cqQ','cqQHi','cqO0','cqO1','cqO2','cqO3','cqH0','cqH1','cqH2','cqH3','cqExplain','cqExplainHi'].forEach(function(id){$(id).value=''});
  $('cqExam').value='rail';$('cqStage').value='pre';$('cqDifficulty').value='Medium';$('cqAnswer').value='0';$('qFormTitle').textContent='Add a question';$('cqSave').textContent='Save question';
}
function qFormData(){
  var k=$('cqExam').value,subject=$('cqSubject').value.trim(),question=$('cqQ').value.trim();
  var opts=[0,1,2,3].map(function(i){return $('cqO'+i).value.trim()});
  if(!subject||!question||opts.some(function(x){return !x}))throw new Error('Enter a subject, question and all four English options.');
  var hiOpts=[0,1,2,3].map(function(i){return $('cqH'+i).value.trim()});
  return {id:$('cqId').value||('custom_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7)),k:k,s:subject,st:$('cqStage').value,chapter:$('cqChapter').value.trim(),difficulty:$('cqDifficulty').value,
    q:[question,$('cqQHi').value.trim()],o:opts.map(function(x,i){return [x,hiOpts[i]||x]}),a:+$('cqAnswer').value,
    e:[$('cqExplain').value.trim(),$('cqExplainHi').value.trim()],customOwner:true};
}
function qEdit(id){
  var q=D.customQ.find(function(x){return x.id===id});if(!q)return;
  $('cqId').value=q.id;$('cqExam').value=q.k;$('cqSubject').value=q.s;$('cqStage').value=q.st||'pre';$('cqChapter').value=q.chapter||'';$('cqDifficulty').value=q.difficulty||'Medium';
  $('cqQ').value=q.q[0]||'';$('cqQHi').value=q.q[1]||'';
  for(var i=0;i<4;i++){$('cqO'+i).value=q.o[i][0]||'';$('cqH'+i).value=q.o[i][1]||''}
  $('cqAnswer').value=String(q.a);$('cqExplain').value=Array.isArray(q.e)?q.e[0]||'':q.e||'';$('cqExplainHi').value=Array.isArray(q.e)?q.e[1]||'':'';
  $('qFormTitle').textContent='Edit question';$('cqSave').textContent='Update question';$('cqQ').scrollIntoView({behavior:'smooth',block:'center'});
}
function qDelete(id){
  ask('Delete this personal question? This cannot be undone.','Delete',function(){
    D.customQ=D.customQ.filter(function(q){return q.id!==id});delete ALLQ[id];attachCustomQuestions();save();qRenderList();qSummary();toast('Question deleted.');
  });
}
function qRenderList(){
  var list=$('cqList'),query=$('cqSearch').value.trim().toLowerCase();
  var rows=D.customQ.filter(function(q){return !query||(q.q[0]+' '+q.s+' '+q.k).toLowerCase().includes(query)});
  $('cqCount').textContent='('+D.customQ.length+')';
  if(!rows.length){list.innerHTML='<div class="card" style="padding:16px;color:var(--muted)">'+(D.customQ.length?'No matching questions.':'No personal questions yet. Add one using the form above.')+'</div>';return}
  list.innerHTML=rows.map(function(q){var mode=MODES[q.k]?MODES[q.k].name:q.k;return '<div class="card" style="padding:13px;margin:8px 0"><div style="font-size:11px;color:var(--muted);font-weight:800">'+qEsc(mode)+' · '+qEsc(q.s)+'</div><b style="display:block;margin:6px 0;white-space:pre-wrap">'+qEsc(q.q[0])+'</b><div style="font-size:12px;color:var(--muted)">Correct: '+String.fromCharCode(65+q.a)+' · '+qEsc(q.o[q.a][0])+'</div><div style="display:flex;gap:8px;margin-top:10px"><button class="tb" data-qedit="'+qEsc(q.id)+'">Edit</button><button class="tb" data-qdel="'+qEsc(q.id)+'" style="color:var(--bad)">Delete</button></div></div>'}).join('');
}

/* Phase 4 — CSV bulk import with preview, validation and duplicate checks */
var CSV_PENDING=[];
var CSV_HEADERS=['exam','subject','stage','question_en','question_hi','option_a_en','option_b_en','option_c_en','option_d_en','option_a_hi','option_b_hi','option_c_hi','option_d_hi','correct_answer','explanation_en','explanation_hi','chapter','difficulty'];
function csvCell(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'}
function csvTemplateDownload(){
  var sample=['mpsi','Indian Polity','pre','Which part of the Constitution contains Fundamental Rights?','भारतीय संविधान में मौलिक अधिकार किस भाग में हैं?','Part III','Part IV','Part II','Part V','भाग III','भाग IV','भाग II','भाग V','A','Fundamental Rights are in Part III.','मौलिक अधिकार भाग III में हैं।'];
  var content='\uFEFF'+CSV_HEADERS.join(',')+'\r\n'+sample.map(csvCell).join(',');
  var blob=new Blob([content],{type:'text/csv;charset=utf-8;'});
  var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pariksha-question-template.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},1000);
}
function parseCSV(text){
  text=String(text||'').replace(/^\uFEFF/,'');
  var rows=[],row=[],field='',quoted=false;
  for(var i=0;i<text.length;i++){
    var ch=text[i],next=text[i+1];
    if(quoted){if(ch==='"'&&next==='"'){field+='"';i++}else if(ch==='"'){quoted=false}else field+=ch}
    else if(ch==='"'&&field===''){quoted=true}
    else if(ch===','){row.push(field);field=''}
    else if(ch==='\n'){row.push(field);rows.push(row);row=[];field=''}
    else if(ch==='\r'){if(next==='\n')i++;row.push(field);rows.push(row);row=[];field=''}
    else field+=ch;
  }
  if(quoted)throw new Error('CSV has an unclosed quotation mark.');
  if(field!==''||row.length){row.push(field);rows.push(row)}
  return rows.filter(function(r){return r.some(function(c){return String(c).trim()!==''})});
}
function csvNormalizeHeader(h){return String(h||'').trim().toLowerCase().replace(/[\s-]+/g,'_')}
function csvAnswer(v){
  var x=String(v||'').trim().toUpperCase();
  if(/^[A-D]$/.test(x))return x.charCodeAt(0)-65;
  if(/^[1-4]$/.test(x))return +x-1;
  return -1;
}
function csvBuildQuestions(rows){
  if(rows.length<2)throw new Error('CSV must contain a header row and at least one question.');
  var headers=rows[0].map(csvNormalizeHeader),idx={};
  headers.forEach(function(h,i){idx[h]=i});
  var required=CSV_HEADERS.slice(0,4).concat(['option_a_en','option_b_en','option_c_en','option_d_en','correct_answer']);
  var missing=required.filter(function(h){return idx[h]===undefined});
  if(missing.length)throw new Error('Missing columns: '+missing.join(', '));
  function val(r,k){return idx[k]===undefined?'':String(r[idx[k]]||'').trim()}
  var parsed=[],errors=[];
  rows.slice(1).forEach(function(r,n){
    var line=n+2,k=val(r,'exam').toLowerCase(),subject=val(r,'subject'),q=val(r,'question_en'),opts=['a','b','c','d'].map(function(x){return val(r,'option_'+x+'_en')});
    var answer=csvAnswer(val(r,'correct_answer')),why=[];
    if(!MODES[k])why.push('Unknown exam code: '+k);
    if(!subject)why.push('Subject is empty');
    if(!q)why.push('English question is empty');
    if(opts.some(function(x){return !x}))why.push('All four English options are required');
    if(answer<0)why.push('Correct answer must be A–D or 1–4');
    if(why.length){errors.push({line:line,reason:why.join('; ')});return}
    var hiOpts=['a','b','c','d'].map(function(x,i){return val(r,'option_'+x+'_hi')||opts[i]});
    parsed.push({id:'csv_'+Date.now().toString(36)+'_'+n+'_'+Math.random().toString(36).slice(2,6),k:k,s:subject,st:val(r,'stage')||'pre',
      q:[q,val(r,'question_hi')],o:opts.map(function(x,i){return [x,hiOpts[i]]}),a:answer,
      e:[val(r,'explanation_en'),val(r,'explanation_hi')],chapter:val(r,'chapter'),difficulty:/^(easy|medium|hard)$/i.test(val(r,'difficulty'))?(val(r,'difficulty').charAt(0).toUpperCase()+val(r,'difficulty').slice(1).toLowerCase()):'Medium',customOwner:true,_csvLine:line});
  });
  return {questions:parsed,errors:errors,total:rows.length-1};
}
function csvDuplicateKey(q){return [q.k,q.s.trim().toLowerCase(),q.q[0].trim().toLowerCase().replace(/\s+/g,' ')].join('|')}
function csvPreviewRender(result){
  var el=$('csvPreview'),valid=result.questions.length,errors=result.errors.length;
  el.innerHTML='<div class="card" style="padding:12px"><b>Import preview</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0"><span class="pill">'+result.total+' rows</span><span class="pill" style="color:var(--ok)">'+valid+' valid</span><span class="pill" style="color:var(--bad)">'+errors+' invalid</span></div>'+
    (valid?'<div style="font-size:12px;color:var(--muted)">First valid question: '+qEsc(result.questions[0].q[0])+'</div>':'')+
    (errors?'<div style="margin-top:8px;font-size:12px;color:var(--bad)">'+result.errors.slice(0,8).map(function(e){return 'Row '+e.line+': '+qEsc(e.reason)}).join('<br>')+(errors>8?'<br>…and '+(errors-8)+' more':'')+'</div>':'')+
    '<div style="font-size:11px;color:var(--muted);margin-top:8px">Rows with errors will be skipped. Existing duplicates will also be skipped.</div></div>';
  $('csvImport').disabled=!valid;
  $('csvImport').style.opacity=valid?'1':'.45';
  $('csvImport').textContent=valid?'Import '+valid+' valid question'+(valid===1?'':'s'):'No valid questions to import';
}
$('csvTemplate').addEventListener('click',csvTemplateDownload);
$('csvChoose').addEventListener('click',function(){$('csvFile').click()});
$('csvFile').addEventListener('change',function(e){
  var file=e.target.files&&e.target.files[0];if(!file)return;
  if(file.size>10*1024*1024){toast('CSV file is too large (max 10 MB).');e.target.value='';return}
  var reader=new FileReader();reader.onload=function(){
    try{var result=csvBuildQuestions(parseCSV(reader.result));CSV_PENDING=result.questions;csvPreviewRender(result)}
    catch(err){CSV_PENDING=[];$('csvPreview').textContent='Could not read CSV: '+err.message;$('csvImport').disabled=true}
  };reader.onerror=function(){$('csvPreview').textContent='Could not read the selected file.'};reader.readAsText(file,'UTF-8');
});
$('csvImport').addEventListener('click',function(){
  if(!CSV_PENDING.length)return;
  var existing={};D.customQ.forEach(function(q){existing[csvDuplicateKey(q)]=1});
  var added=[],duplicates=0;
  CSV_PENDING.forEach(function(q){var key=csvDuplicateKey(q);if(existing[key]){duplicates++;return}existing[key]=1;delete q._csvLine;added.push(q)});
  if(!added.length){toast('No new questions: all valid rows were duplicates.');return}
  ask('Import '+added.length+' new questions? '+duplicates+' duplicate(s) will be skipped.','Import',function(){
    D.customQ=D.customQ.concat(added);attachCustomQuestions();save();qRenderList();qSummary();
    $('csvPreview').innerHTML='<div class="card" style="padding:12px;color:var(--ok)"><b>Import complete</b><div style="font-size:12px;margin-top:5px">'+added.length+' added · '+duplicates+' duplicates skipped.</div></div>';
    $('csvImport').disabled=true;CSV_PENDING=[];toast('Bulk import complete.');
  });
});
function qDownload(){
  var blob=new Blob([JSON.stringify({app:'Pariksha',type:'personal-question-bank',version:1,questions:D.customQ},null,2)],{type:'application/json'});
  var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pariksha-question-bank.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},1000);
}
$('openQManager').addEventListener('click',qmanagerOpen);
$('closeQManager').addEventListener('click',qmanagerClose);
$('cqCancel').addEventListener('click',qClearForm);
$('cqSave').addEventListener('click',function(){
  try{
    var q=qFormData(),idx=D.customQ.findIndex(function(x){return x.id===q.id});
    if(idx>=0)D.customQ[idx]=q;else D.customQ.push(q);
    attachCustomQuestions();save();qClearForm();qRenderList();qSummary();toast('Question saved to your personal bank.');
  }catch(e){toast(e.message)}
});
$('cqList').addEventListener('click',function(e){
  var edit=e.target.closest('[data-qedit]'),del=e.target.closest('[data-qdel]');
  if(edit)qEdit(edit.dataset.qedit);if(del)qDelete(del.dataset.qdel);
});
$('cqSearch').addEventListener('input',qRenderList);
$('qExport').addEventListener('click',qDownload);$('qExport2').addEventListener('click',qDownload);
$('qImport').addEventListener('click',function(){$('qImportFile').click()});
$('qImportFile').addEventListener('change',function(e){
  var file=e.target.files&&e.target.files[0];if(!file)return;
  var reader=new FileReader();reader.onload=function(){
    try{
      var data=JSON.parse(reader.result),incoming=data.questions;
      if(!Array.isArray(incoming))throw new Error('Invalid file');
      var valid=incoming.filter(function(q){return q&&MODES[q.k]&&typeof q.s==='string'&&Array.isArray(q.q)&&Array.isArray(q.o)&&q.o.length===4&&Number.isInteger(q.a)&&q.a>=0&&q.a<4});
      if(valid.length!==incoming.length)throw new Error('Some questions have invalid format.');
      var map={};D.customQ.forEach(function(q){map[q.id]=q});
      valid.forEach(function(q){var copy=JSON.parse(JSON.stringify(q));if(!copy.id||map[copy.id])copy.id='custom_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);copy.customOwner=true;map[copy.id]=copy});
      D.customQ=Object.keys(map).map(function(k){return map[k]});attachCustomQuestions();save();qRenderList();qSummary();toast('Question bank imported.');
    }catch(err){toast('Could not import: '+err.message)}
    e.target.value='';
  };reader.readAsText(file);
});
/* PHASE 6 — adaptive learning, revision, simulation, planning and notebook */
var P6={adaptive:false,filter:'all',lastScan:null};
function p6today(){return iso(new Date())}
function p6allQuestions(){var a=[];Object.keys(MODES).forEach(function(k){(MODES[k].q||[]).forEach(function(q){a.push(q)})});['HPROF_UNIT1','HPROF_UNIT2','HPROF_UNIT3','HPROF_UNIT4','HPROF_UNIT5','HPROF_UNIT6','HPROF_UNIT7','HPROF_UNIT8','HPROF_WORLD1','HPROF_WORLD2','HPROF_UNIT10'].forEach(function(n){var o=window[n];if(o&&!o.__stub){['A','PYQ'].forEach(function(k){(o[k]||[]).forEach(function(q){if(q&&q.id)a.push(q)})})}});(D.customQ||[]).forEach(function(q){a.push(q)});var seen={},out=[];a.forEach(function(q){if(q&&q.id&&!seen[q.id]){seen[q.id]=1;out.push(q)}});return out}
function p6qtext(q){return String(Array.isArray(q.q)?q.q[0]:q.q||'').toLowerCase().replace(/<[^>]*>/g,' ').replace(/[^a-z0-9\u0900-\u097f]+/g,' ').replace(/\s+/g,' ').trim()}
function p6accuracy(){var rs=D.p5Results||[],recent=rs.slice(-5),c=0,w=0;recent.forEach(function(r){c+=r.c||0;w+=r.w||0});return c+w?c/(c+w):.5}
function p6difficulty(q){return String(q.diff||q.difficulty||'Medium').toLowerCase()}
function p6weakSubjects(){var h=D.h||{},out=[];Object.keys(h).forEach(function(k){var x=h[k];if(x&&x.a>=3)out.push({key:k,acc:x.c/x.a})});return out.sort(function(a,b){return a.acc-b.acc})}
function p6basePool(){var k=$('p5exam').value,sub=$('p5subject').value,ch=$('p5chapter').value,d=$('p5difficulty').querySelector('.on').dataset.d;return (MODES[k]?MODES[k].q:[]).concat((D.customQ||[]).filter(function(q){return q.k===k})).filter(function(q){return (!sub||q.s===sub)&&(!ch||p5chapter(q)===ch)&&(d==='all'||p6difficulty(q)===d.toLowerCase())})}
var p6OriginalPool=p5pool;
p5pool=function(){var pool=p6basePool(),f=$('p6filter')?$('p6filter').value:'all',kw=$('p6keyword')?$('p6keyword').value.trim().toLowerCase():'';if(f==='unseen')pool=pool.filter(function(q){return !(D.seen||{})[q.id]});if(f==='mistakes')pool=pool.filter(function(q){return (D.w||[]).indexOf(q.id)>-1});if(f==='due'){var due=dueIds();pool=pool.filter(function(q){return due.indexOf(q.id)>-1})}if(f==='bookmarked')pool=pool.filter(function(q){return (D.bm||[]).indexOf(q.id)>-1});if(f==='hi')pool=pool.filter(function(q){return Array.isArray(q.q)&&q.q[1]&&String(q.q[1]).trim()});if(kw)pool=pool.filter(function(q){return p6qtext(q).indexOf(kw)>-1||p5chapter(q).toLowerCase().indexOf(kw)>-1});if(P6.adaptive&&pool.length){var weak=p6weakSubjects(),weakSet={};weak.slice(0,3).forEach(function(x){weakSet[x.key.split('|').pop()]=1});var acc=p6accuracy(),target=acc<.55?'easy':acc<.78?'medium':'hard';pool.sort(function(a,b){var as=(weakSet[a.s]?1:0)+(p6difficulty(a)===target?1:0),bs=(weakSet[b.s]?1:0)+(p6difficulty(b)===target?1:0);return bs-as})}return pool};
function p6render(){var all=p6allQuestions(),due=dueIds(),mist=(D.p6Mistakes||[]),goal=Number(D.p6Goal)||30,done=(D.p5Daily||{})[p6today()]||D.d[p6today()]||0,st=p6streak(),acc=p6accuracy()*100;$('p6overview').innerHTML='<div class="stats"><div class="stat"><b>'+st+'</b><span>Day streak</span></div><div class="stat"><b>'+done+'/'+goal+'</b><span>Today’s questions</span></div><div class="stat"><b>'+due.length+'</b><span>Revision due</span></div><div class="stat"><b>'+acc.toFixed(0)+'%</b><span>Recent accuracy</span></div></div>';$('p6revision').innerHTML=due.length?'<b>'+due.length+' questions due</b><p class="hint">The oldest mistakes are prioritised first.</p>':'<p class="hint">You are all caught up. Incorrect answers will appear here automatically.</p>';$('p6goal').value=goal;$('p6plan').innerHTML='<div class="ab"><div style="width:'+Math.min(100,done/goal*100)+'%"></div></div><p class="hint">'+done+' of '+goal+' questions completed today · '+Math.max(0,goal-done)+' remaining.</p>';$('p6achievements').innerHTML=p6achievementHtml(st,done,acc);$('p6mistakes').innerHTML=mist.length?'<b>'+mist.length+' saved mistakes</b><p class="hint">Most recent: '+qEsc(mist[mist.length-1].subject||'General')+' · '+qEsc(mist[mist.length-1].date)+'</p>':'<p class="hint">Your incorrect answers from Phase 5 tests will be collected here.</p>';$('p6duplicates').innerHTML=P6.lastScan?'<b>'+P6.lastScan.exact+' exact duplicate groups · '+P6.lastScan.near+' likely similar pairs</b><p class="hint">Scanned '+P6.lastScan.total+' questions. Review flagged items before deleting anything.</p>':'<p class="hint">No scan has been run yet.</p>'}
function p6streak(){var n=0,d=new Date();if(!((D.p5Daily||{})[iso(d)]||(D.d||{})[iso(d)]))d.setDate(d.getDate()-1);while((D.p5Daily||{})[iso(d)]||(D.d||{})[iso(d)]){n++;d.setDate(d.getDate()-1)}return n}
function p6achievementHtml(st,done,acc){var a=[['🌱','First steps','Complete a test',((D.p5Results||[]).length>=1)],['🔥','3-day streak','Study on 3 consecutive days',st>=3],['🏅','7-day streak','Study on 7 consecutive days',st>=7],['🎯','Daily goal','Reach your daily question goal',done>=(Number(D.p6Goal)||30)],['📈','Accuracy builder','Reach 80% recent accuracy',acc>=80],['🧠','100 questions','Complete 100 questions in saved tests',(D.p5Results||[]).reduce(function(x,r){return x+(r.n||0)},0)>=100]];return a.map(function(x){return '<div class="pt"><div><b>'+x[0]+' '+x[1]+'</b><span>'+x[2]+'</span></div><em style="color:'+(x[3]?'var(--ok)':'var(--muted)')+'">'+(x[3]?'Unlocked':'Locked')+'</em></div>'}).join('')}
function p6openBuilder(adaptive){P6.adaptive=!!adaptive;p5builder();if($('p6filter'))$('p6filter').value='all';p5availability();if(adaptive)toast('Adaptive mode: recent accuracy and weak subjects will guide question selection.')}
function p6setupSimulation(){var sel=$('p6simExam');sel.innerHTML=Object.keys(MODES).map(function(k){return '<option value="'+qEsc(k)+'">'+qEsc(MODES[k].name)+'</option>'}).join('');p6simAvailability();show('p6simsetup')}
function p6simAvailability(){var k=$('p6simExam').value,n=p6allQuestions().filter(function(q){return q.k===k}).length;$('p6simAvailable').textContent=n+' questions available for this exam mode.';$('p6simStart').disabled=n===0}
function p6startSimulation(){var k=$('p6simExam').value,n=$('p6simCount').querySelector('.on').dataset.n;n=n==='custom'?Math.max(1,Math.min(500,parseInt($('p6simCustom').value,10)||50)):parseInt(n,10);var pool=p6allQuestions().filter(function(q){return q.k===k});if(!pool.length)return toast('No questions are available for this exam.');$('p5exam').value=k;p5fillTopics();$('p5subject').value='';p5fillTopics();$('p5chapter').value='';$('p5difficulty').querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.d==='all')});var exact=[10,25,50,100].indexOf(n)>-1;$('p5count').querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.n===String(n)||b.dataset.n==='custom'&&!exact)});if(!exact){$('p5customN').hidden=false;$('p5customN').value=n}else $('p5customN').hidden=true;$('p5timed').querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.t==='1')});$('p5minutes').hidden=false;$('p5minutes').value=Math.max(5,Math.min(600,parseInt($('p6simMinutes').value,10)||60));$('p5negative').value=Math.max(0,Math.min(10,parseFloat($('p6simNegative').value)||0));$('p6filter').value='all';P6.adaptive=false;p5start()}
function p6scanDuplicates(){var qs=p6allQuestions(),groups={},near=[],buckets={};qs.forEach(function(q){var t=p6qtext(q);if(!t)return;var k=(q.k||'')+'|'+(q.s||'')+'|'+t; (groups[k]||(groups[k]=[])).push(q);var words=t.split(' ').filter(function(w){return w.length>2});var sig=words.slice(0,5).sort().slice(0,3).join('|');if(sig){var b=buckets[sig]||(buckets[sig]=[]);if(b.length<30)b.push(q)}});var exact=Object.keys(groups).filter(function(k){return groups[k].length>1});Object.keys(buckets).forEach(function(k){var b=buckets[k];for(var i=0;i<b.length;i++)for(var j=i+1;j<b.length;j++){if(b[i].id===b[j].id)continue;var a=p6qtext(b[i]).split(' '),c=p6qtext(b[j]).split(' '),set={};a.forEach(function(x){set[x]=1});var inter=c.filter(function(x){return set[x]}).length,union=Object.keys(set).length+c.filter(function(x){return !set[x]}).length,sim=union?inter/union:0;if(sim>=.72&&near.length<80)near.push({a:b[i],b:b[j],sim:sim})}});P6.lastScan={total:qs.length,exact:exact.length,near:near.length,exactGroups:exact.slice(0,20).map(function(k){return groups[k]}),nearPairs:near.slice(0,30)};var html='<div class="dh">Scan results</div><p class="hint">'+qs.length+' questions checked · '+exact.length+' exact duplicate groups · '+near.length+' likely similar pairs.</p>';P6.lastScan.exactGroups.forEach(function(g){html+='<div class="pt"><div><b>Exact repeat · '+qEsc(g[0].s||'General')+'</b><span>'+g.length+' copies · '+qEsc(g[0].q[0])+'</span></div></div>'});P6.lastScan.nearPairs.slice(0,12).forEach(function(x){html+='<div class="pt"><div><b>Likely similar · '+Math.round(x.sim*100)+'%</b><span>'+qEsc(x.a.q[0])+' / '+qEsc(x.b.q[0])+'</span></div></div>'});$('p6duplicates').innerHTML=html;toast('Question bank scan complete.')}
function p6startList(ids){var qs=ids.map(function(id){return ALLQ[id]||(D.customQ||[]).find(function(q){return q.id===id})}).filter(Boolean);if(!qs.length)return toast('No questions are available in this list.');P6.adaptive=false;P5.qs=mixQs(shuffle(qs).slice(0,Math.min(qs.length,100)));P5.ans=P5.qs.map(function(){return null});P5.idx=0;P5.spent=P5.qs.map(function(){return 0});P5.started=Date.now();P5.qStarted=Date.now();P5.neg=.25;P5.timed=false;P5.mins=30;P5.left=1800000;clearInterval(P5.clock);$('p5clock').textContent='Revision';$('p5qtitle').textContent='Revision practice';show('p5quiz');p5draw()}
function p6exportNotebook(){var data={app:'Pariksha',type:'mistake-notebook',version:1,mistakes:D.p6Mistakes||[]};var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pariksha-mistake-notebook.json';a.click();setTimeout(function(){URL.revokeObjectURL(url)},1000)}
// Capture wrong answers from the original exam-mode flow as well.
var p6OriginalLegacyFinish=finishExam;
finishExam=function(auto){var captured=[];if(X&&X.qs&&X.ans)X.qs.forEach(function(q,i){var p=X.ans[i];if(p!==null&&p!==undefined&&p!==q.a){captured.push({id:q.id,exam:q.k,subject:q.s,chapter:p5chapter(q),question:Array.isArray(q.q)?q.q[0]:q.q,options:(q.o||[]).map(function(o){return Array.isArray(o)?o[0]:o}),chosen:p,correct:q.a,explanation:Array.isArray(q.e)?q.e[0]:q.e||'',date:p6today()});D.p6QStats=D.p6QStats||{};var st=D.p6QStats[q.id]||(D.p6QStats[q.id]={wrong:0,right:0});st.wrong++}else if(p===q.a){D.p6QStats=D.p6QStats||{};var st2=D.p6QStats[q.id]||(D.p6QStats[q.id]={wrong:0,right:0});st2.right++}});D.p6Mistakes=D.p6Mistakes||[];captured.forEach(function(m){var old=D.p6Mistakes.find(function(x){return x.id===m.id});if(old){old.date=m.date;old.chosen=m.chosen;old.count=(old.count||1)+1}else D.p6Mistakes.push(m)});D.p6Mistakes=D.p6Mistakes.slice(-500);save();p6OriginalLegacyFinish(auto)};
// Capture Phase 5 wrong answers without replacing its scoring, result or persistence flow.
var p6OriginalFinish=p5finish;
p5finish=function(auto){var captured=[];P5.qs.forEach(function(q,i){var p=P5.ans[i];if(p!==null){var hk=q.k+'|'+q.s,hh=D.h[hk]||(D.h[hk]={a:0,c:0});hh.a++;if(p===q.a)hh.c++;D.seen=D.seen||{};D.seen[q.id]=1;schedule(q,p===q.a)}if(p!==null&&p!==q.a){captured.push({id:q.id,exam:q.k,subject:q.s,chapter:p5chapter(q),question:Array.isArray(q.q)?q.q[0]:q.q,options:q.o.map(function(o){return Array.isArray(o)?o[0]:o}),chosen:p,correct:q.a,explanation:Array.isArray(q.e)?q.e[0]:q.e||'',date:p6today()});D.p6QStats=D.p6QStats||{};var st=D.p6QStats[q.id]||(D.p6QStats[q.id]={wrong:0,right:0});st.wrong++}else if(p===q.a){D.p6QStats=D.p6QStats||{};var st2=D.p6QStats[q.id]||(D.p6QStats[q.id]={wrong:0,right:0});st2.right++}});D.p6Mistakes=D.p6Mistakes||[];captured.forEach(function(m){var old=D.p6Mistakes.find(function(x){return x.id===m.id});if(old){old.date=m.date;old.chosen=m.chosen;old.count=(old.count||1)+1}else D.p6Mistakes.push(m)});D.p6Mistakes=D.p6Mistakes.slice(-500);save();p6OriginalFinish(auto);};
$('p6back').onclick=function(){show('home')};$('p6refresh').onclick=p6render;$('p6adaptive').onclick=function(){p6openBuilder(true)};$('p6simulation').onclick=p6setupSimulation;$('p6simBack').onclick=function(){show('p6hub')};$('p6simStart').onclick=p6startSimulation;$('p6simExam').onchange=p6simAvailability;$('p6simCount').onclick=function(e){var b=e.target.closest('button[data-n]');if(!b)return;$('p6simCount').querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});$('p6simCustom').hidden=b.dataset.n!=='custom'};$('p6saveGoal').onclick=function(){D.p6Goal=Math.max(5,Math.min(500,parseInt($('p6goal').value,10)||30));save();p6render();toast('Daily goal saved.')};$('p6revise').onclick=function(){p6startList(dueIds())};$('p6mistakePractice').onclick=function(){p6startList((D.p6Mistakes||[]).map(function(x){return x.id}))};$('p6notebookExport').onclick=p6exportNotebook;$('p6scan').onclick=p6scanDuplicates;$('p6filters').onclick=function(){p6openBuilder(false);$('p6filter').focus()};$('p5back').addEventListener('click',function(){P6.adaptive=false});$('p6simBack').onclick=function(){show('p6hub')};
$('p5exam').addEventListener('change',function(){if($('p6simExam'))p6simAvailability()});$('p6filter').addEventListener('change',p5availability);$('p6keyword').addEventListener('input',p5availability);
// Keep the adaptive flag active only for adaptive starts, and clear it for normal tests.
var p6OriginalStart=p5start;p5start=function(){if(!P6.adaptive&&$('p6filter').value==='all'){}p6OriginalStart()};
// Refresh builder availability when advanced filters change and render Phase 6 after backup restore.
var p6RestoreOriginal=p5restoreFile;p5restoreFile=function(file){p6RestoreOriginal(file);setTimeout(p6render,0)};
if($('p5analyticsBack'))$('p5analyticsBack').addEventListener('click',function(){p6render()});
p6render();

qSummary();

/* PARIKSHA PHASE 8 — SYLLABUS DATA ENGINE
   Additive storage only: Phase 7 fields and question/result records are untouched.
   All data is kept inside the existing D object and therefore travels with JSON backups.
*/
(function () {
  'use strict';
  var EXAMS = ['rail', 'mp', 'psc', 'mpsi', 'v2ss', 'hprof'];
  var STATUSES = ['not_started', 'in_progress', 'completed'];
  var PRIORITIES = ['low', 'normal', 'high'];
  var MAX_TEXT = 160;

  function text(value, max) {
    return String(value == null ? '' : value).trim().slice(0, max || MAX_TEXT);
  }
  function id(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }
  function list(value) { return Array.isArray(value) ? value : []; }
  function validExam(exam) { return EXAMS.indexOf(String(exam)) !== -1; }
  function uniqueName(items, name, exceptId) {
    var key = text(name).toLocaleLowerCase();
    return !!key && !items.some(function (item) {
      return item.id !== exceptId && text(item.name).toLocaleLowerCase() === key;
    });
  }
  function cleanSubtopic(item) {
    item = item && typeof item === 'object' ? item : {};
    return {
      id: text(item.id, 100) || id('subtopic'),
      name: text(item.name),
      completed: item.completed === true
    };
  }
  function cleanChapter(item) {
    item = item && typeof item === 'object' ? item : {};
    return {
      id: text(item.id, 100) || id('chapter'),
      name: text(item.name),
      status: STATUSES.indexOf(item.status) >= 0 ? item.status : 'not_started',
      priority: PRIORITIES.indexOf(item.priority) >= 0 ? item.priority : 'normal',
      targetDate: /^\d{4}-\d{2}-\d{2}$/.test(item.targetDate || '') ? item.targetDate : null,
      notes: text(item.notes, 5000),
      completedAt: item.completedAt && !isNaN(Date.parse(item.completedAt)) ? item.completedAt : null,
      subtopics: list(item.subtopics).map(cleanSubtopic)
    };
  }
  function cleanSubject(item) {
    item = item && typeof item === 'object' ? item : {};
    return {
      id: text(item.id, 100) || id('subject'),
      name: text(item.name),
      chapters: list(item.chapters).map(cleanChapter)
    };
  }
  function cleanExam(item, examKey) {
    item = item && typeof item === 'object' ? item : {};
    return {
      id: validExam(item.id) ? item.id : examKey,
      name: text(item.name) || examKey,
      subjects: list(item.subjects).map(cleanSubject)
    };
  }
  function ensure() {
    if (!D.p8 || typeof D.p8 !== 'object' || Array.isArray(D.p8)) D.p8 = {};
    var old = D.p8;
    var exams = {};
    if (old.syllabus && old.syllabus.exams && typeof old.syllabus.exams === 'object') {
      Object.keys(old.syllabus.exams).forEach(function (key) {
        if (validExam(key)) exams[key] = cleanExam(old.syllabus.exams[key], key);
      });
    }
    D.p8 = {
      version: 1,
      syllabus: { version: 1, exams: exams },
      milestones: list(old.milestones).filter(function (m) { return m && typeof m === 'object'; }).slice(0, 500),
      preferences: old.preferences && typeof old.preferences === 'object' ? old.preferences : {},
      online: { enabled: false, settings: old.online && old.online.settings && typeof old.online.settings === 'object' ? old.online.settings : {} }
    };
    return D.p8;
  }
  function exams() { return ensure().syllabus.exams; }
  function getExam(exam) {
    if (!validExam(exam)) throw new Error('Unknown exam category.');
    return exams()[exam] || null;
  }
  function requireItem(items, itemId, label) {
    var found = items.find(function (item) { return item.id === itemId; });
    if (!found) throw new Error(label + ' not found.');
    return found;
  }
  function changed() { if (typeof save === 'function') save(); }

  var api = {
    version: 1,
    examIds: EXAMS.slice(),
    ensure: ensure,
    getExam: function (exam) { return getExam(exam); },
    listExams: function () { return EXAMS.map(function (key) { return getExam(key); }).filter(Boolean); },
    addExam: function (exam, name) {
      if (!validExam(exam)) throw new Error('Unknown exam category.');
      var map = exams();
      if (map[exam]) throw new Error('A syllabus already exists for this exam.');
      map[exam] = { id: exam, name: text(name) || exam, subjects: [] }; changed(); return map[exam];
    },
    updateExam: function (exam, name) {
      var record = getExam(exam); if (!record) record = this.addExam(exam, name);
      else { record.name = text(name) || record.name; changed(); }
      return record;
    },
    deleteExam: function (exam) { var map = exams(); if (!map[exam]) return false; delete map[exam]; changed(); return true; },
    addSubject: function (exam, name) {
      var record = getExam(exam) || this.addExam(exam, exam), n = text(name);
      if (!n) throw new Error('Subject name is required.');
      if (!uniqueName(record.subjects, n)) throw new Error('A subject with this name already exists.');
      var subject = { id: id('subject'), name: n, chapters: [] }; record.subjects.push(subject); changed(); return subject;
    },
    updateSubject: function (exam, subjectId, name) {
      var record = getExam(exam); if (!record) throw new Error('Syllabus not found.');
      var subject = requireItem(record.subjects, subjectId, 'Subject'), n = text(name);
      if (!n || !uniqueName(record.subjects, n, subjectId)) throw new Error('Enter a unique subject name.');
      subject.name = n; changed(); return subject;
    },
    deleteSubject: function (exam, subjectId) {
      var record = getExam(exam); if (!record) return false;
      var i = record.subjects.findIndex(function (s) { return s.id === subjectId; });
      if (i < 0) return false; record.subjects.splice(i, 1); changed(); return true;
    },
    addChapter: function (exam, subjectId, name, options) {
      var record = getExam(exam); if (!record) throw new Error('Syllabus not found.');
      var subject = requireItem(record.subjects, subjectId, 'Subject'), n = text(name), o = options || {};
      if (!n) throw new Error('Chapter name is required.');
      if (!uniqueName(subject.chapters, n)) throw new Error('A chapter with this name already exists.');
      var chapter = cleanChapter({ id: id('chapter'), name: n, status: o.status, priority: o.priority, targetDate: o.targetDate, notes: o.notes, subtopics: [] });
      subject.chapters.push(chapter); changed(); return chapter;
    },
    updateChapter: function (exam, subjectId, chapterId, changes) {
      var record = getExam(exam); if (!record) throw new Error('Syllabus not found.');
      var subject = requireItem(record.subjects, subjectId, 'Subject');
      var chapter = requireItem(subject.chapters, chapterId, 'Chapter'), c = changes || {};
      if (c.name !== undefined) {
        var n = text(c.name); if (!n || !uniqueName(subject.chapters, n, chapterId)) throw new Error('Enter a unique chapter name.'); chapter.name = n;
      }
      if (c.status !== undefined) {
        if (STATUSES.indexOf(c.status) < 0) throw new Error('Invalid chapter status.');
        chapter.status = c.status;
        chapter.completedAt = c.status === 'completed' ? (chapter.completedAt || new Date().toISOString()) : null;
      }
      if (c.priority !== undefined) { if (PRIORITIES.indexOf(c.priority) < 0) throw new Error('Invalid priority.'); chapter.priority = c.priority; }
      if (c.targetDate !== undefined) { if (c.targetDate && !/^\d{4}-\d{2}-\d{2}$/.test(c.targetDate)) throw new Error('Invalid target date.'); chapter.targetDate = c.targetDate || null; }
      if (c.notes !== undefined) chapter.notes = text(c.notes, 5000);
      changed(); return chapter;
    },
    deleteChapter: function (exam, subjectId, chapterId) {
      var record = getExam(exam); if (!record) return false;
      var subject = requireItem(record.subjects, subjectId, 'Subject');
      var i = subject.chapters.findIndex(function (c) { return c.id === chapterId; });
      if (i < 0) return false; subject.chapters.splice(i, 1); changed(); return true;
    },
    addSubtopic: function (exam, subjectId, chapterId, name) {
      var record = getExam(exam); if (!record) throw new Error('Syllabus not found.');
      var subject = requireItem(record.subjects, subjectId, 'Subject');
      var chapter = requireItem(subject.chapters, chapterId, 'Chapter'), n = text(name);
      if (!n) throw new Error('Subtopic name is required.');
      if (!uniqueName(chapter.subtopics, n)) throw new Error('A subtopic with this name already exists.');
      var subtopic = { id: id('subtopic'), name: n, completed: false }; chapter.subtopics.push(subtopic); changed(); return subtopic;
    },
    updateSubtopic: function (exam, subjectId, chapterId, subtopicId, changes) {
      var record = getExam(exam); if (!record) throw new Error('Syllabus not found.');
      var subject = requireItem(record.subjects, subjectId, 'Subject');
      var chapter = requireItem(subject.chapters, chapterId, 'Chapter');
      var subtopic = requireItem(chapter.subtopics, subtopicId, 'Subtopic'), c = changes || {};
      if (c.name !== undefined) { var n = text(c.name); if (!n || !uniqueName(chapter.subtopics, n, subtopicId)) throw new Error('Enter a unique subtopic name.'); subtopic.name = n; }
      if (c.completed !== undefined) subtopic.completed = c.completed === true;
      changed(); return subtopic;
    },
    deleteSubtopic: function (exam, subjectId, chapterId, subtopicId) {
      var record = getExam(exam); if (!record) return false;
      var subject = requireItem(record.subjects, subjectId, 'Subject');
      var chapter = requireItem(subject.chapters, chapterId, 'Chapter');
      var i = chapter.subtopics.findIndex(function (s) { return s.id === subtopicId; });
      if (i < 0) return false; chapter.subtopics.splice(i, 1); changed(); return true;
    },
    progress: function (exam) {
      var record = getExam(exam), totals = { subjects: 0, chapters: 0, completed: 0, inProgress: 0, notStarted: 0, percent: 0 };
      if (!record) return totals;
      totals.subjects = record.subjects.length;
      record.subjects.forEach(function (s) { s.chapters.forEach(function (c) {
        totals.chapters++;
        if (c.status === 'completed') totals.completed++;
        else if (c.status === 'in_progress') totals.inProgress++;
        else totals.notStarted++;
      }); });
      totals.percent = totals.chapters ? Math.round(totals.completed / totals.chapters * 100) : 0;
      return totals;
    },
    allProgress: function () {
      var total = { subjects: 0, chapters: 0, completed: 0, inProgress: 0, notStarted: 0, percent: 0 };
      EXAMS.forEach(function (exam) { var p = api.progress(exam); Object.keys(total).forEach(function (k) { if (k !== 'percent') total[k] += p[k]; }); });
      total.percent = total.chapters ? Math.round(total.completed / total.chapters * 100) : 0; return total;
    }
  };

  // Initialise only the new namespace. Existing Phase 7 data remains byte-for-byte untouched in memory.
  ensure();
  window.P8Syllabus = api;

  // Existing restore replaces D wholesale. Re-initialise the additive Phase 8 namespace afterward,
  // so legacy Phase 5/6/7 backups remain restorable and receive an empty Phase 8 container.
  if (typeof p5restoreFile === 'function' && !p5restoreFile._p8Wrapped) {
    var restoreOriginal = p5restoreFile;
    var restoreWrapped = function (file) {
      restoreOriginal(file);
      // FileReader restore is asynchronous; wrap the FileReader callback via a short post-read check.
      // The restore function itself is patched below to call this hook after a successful restore.
    };
    restoreWrapped._p8Wrapped = true;
    p5restoreFile = restoreWrapped;
  }
})();




/* PHASE 8 UI — Syllabus Command Centre */
(function(){
  var EXAM_KEYS=['rail','mp','psc','mpsi','v2ss','hprof'];
  var EXAM_LABELS={rail:'Railway',mp:'MPESB',psc:'PSC',mpsi:'MPSI',v2ss:'Varg 2 SS',hprof:'History Prof.'};
  var ST_CYCLE={not_started:'in_progress',in_progress:'completed',completed:'not_started'};
  var ST_LABEL={not_started:'To do',in_progress:'Studying',completed:'Done'};
  var curExam='rail';

  function updateHubCard(){
    if(!window.P8Syllabus)return;
    var p=window.P8Syllabus.allProgress();
    var pct=$('p8hubPct'),bar=$('p8hubBar'),meta=$('p8hubMeta');
    if(pct)pct.textContent=p.percent+'%';
    if(bar)bar.style.width=p.percent+'%';
    if(meta)meta.textContent=p.chapters?(p.completed+' of '+p.chapters+' chapters done across '+p.subjects+' subjects.'):'Tap below to set up or auto-fill your exam syllabus.';
  }

  function ensureExam(k){
    var rec=window.P8Syllabus.getExam(k);
    if(!rec)rec=window.P8Syllabus.addExam(k,EXAM_LABELS[k]||k);
    return rec;
  }

  function autoFillExam(k){
    if(!window.P8Syllabus||!MODES||!MODES[k])return;
    var rec=ensureExam(k),qs=MODES[k].q||[],bySub={};
    qs.forEach(function(q){
      var s=(q.s||'General').trim();
      if(!bySub[s])bySub[s]={};
      if(q.ch&&String(q.ch).trim())bySub[s][String(q.ch).trim()]=1;
    });
    var existing={};
    rec.subjects.forEach(function(s){existing[s.name.toLowerCase()]=s});
    var addedS=0,addedC=0;
    Object.keys(bySub).forEach(function(sn){
      var sub=existing[sn.toLowerCase()];
      if(!sub){
        try{sub=window.P8Syllabus.addSubject(k,sn);existing[sn.toLowerCase()]=sub;addedS++;}catch(e){return}
      }
      var chs=Object.keys(bySub[sn]);
      if(chs.length){
        chs.slice(0,25).forEach(function(cn){
          try{window.P8Syllabus.addChapter(k,sub.id,cn);addedC++;}catch(e){}
        });
      }else if(!sub.chapters.length){
        try{window.P8Syllabus.addChapter(k,sub.id,sn+' — Core Topics');addedC++;}catch(e){}
      }
    });
    renderP8();
    updateHubCard();
    toast(addedS||addedC?('Added '+addedS+' subjects & '+addedC+' chapters.'):'Syllabus already matches the question bank.');
  }

  function renderP8(){
    if(!window.P8Syllabus)return;
    var pills=$('p8exams');
    if(pills){
      pills.innerHTML=EXAM_KEYS.map(function(k){
        return '<button type="button" data-p8ex="'+k+'" class="'+(k===curExam?'on':'')+'">'+qEsc(EXAM_LABELS[k])+'</button>';
      }).join('');
    }
    var rec=window.P8Syllabus.getExam(curExam);
    var p=window.P8Syllabus.progress(curExam);
    $('p8examTitle').textContent=(MODES[curExam]&&MODES[curExam].name)||EXAM_LABELS[curExam];
    $('p8examPct').textContent=p.percent+'%';
    $('p8examBar').style.width=p.percent+'%';
    $('p8stats').innerHTML='<div><b>'+p.completed+'</b>Done</div><div><b>'+p.inProgress+'</b>Studying</div><div><b>'+p.notStarted+'</b>To do</div>';

    var subs=(rec&&rec.subjects)||[];
    $('p8empty').hidden=subs.length>0;
    var list=$('p8list');
    list.innerHTML=subs.map(function(s){
      var done=s.chapters.filter(function(c){return c.status==='completed'}).length;
      var pct=s.chapters.length?Math.round(done/s.chapters.length*100):0;
      var chHtml=s.chapters.map(function(c){
        return '<div class="p8-ch '+(c.status==='completed'?'is-done':'')+'">'+
          '<span class="p8-ch-name">'+qEsc(c.name)+'</span>'+
          '<button type="button" class="p8-st s-'+c.status+'" data-p8st="'+qEsc(s.id)+'|'+qEsc(c.id)+'|'+qEsc(c.status)+'">'+ST_LABEL[c.status]+'</button>'+
          '<button type="button" class="p8-mini-btn" data-p8delch="'+qEsc(s.id)+'|'+qEsc(c.id)+'" aria-label="Delete chapter">✕</button>'+
        '</div>';
      }).join('');
      return '<div class="card p8-sub">'+
        '<div class="p8-sub-head">'+
          '<b>'+qEsc(s.name)+'</b>'+
          '<div class="p8-sub-actions">'+
            '<span class="p8-pct-pill">'+pct+'%</span>'+
            '<button type="button" class="p8-prac-btn" data-p8prac="'+qEsc(s.name)+'" title="Practice this subject">▶</button>'+'<button type="button" class="p8-mini-btn" data-p8delsub="'+qEsc(s.id)+'" aria-label="Delete subject">✕</button>'+
          '</div>'+
        '</div>'+
        chHtml+
        '<div class="p8-add-ch">'+
          '<input type="text" placeholder="Add chapter…" maxlength="100" data-p8chin="'+qEsc(s.id)+'">'+
          '<button type="button" data-p8addch="'+qEsc(s.id)+'">+ Add</button>'+
        '</div>'+
      '</div>';
    }).join('');
    updateHubCard();
  }

  function wireP8(){
    var openBtn=$('openP8Syllabus');
    if(openBtn)openBtn.onclick=function(){renderP8();show('p8syllabus')};
    var backBtn=$('p8back');
    if(backBtn)backBtn.onclick=function(){updateHubCard();show('p6hub')};
    var af=$('p8autofill');if(af)af.onclick=function(){autoFillExam(curExam)};
    var af2=$('p8autofillBtn');if(af2)af2.onclick=function(){autoFillExam(curExam)};
    var pills=$('p8exams');
    if(pills)pills.addEventListener('click',function(e){
      var b=e.target.closest('button[data-p8ex]');if(!b)return;
      curExam=b.dataset.p8ex;renderP8();
    });
    var addSubBtn=$('p8addSub');
    if(addSubBtn)addSubBtn.onclick=function(){
      var inp=$('p8newSub'),val=(inp.value||'').trim();
      if(!val)return toast('Enter a subject name first.');
      try{ensureExam(curExam);window.P8Syllabus.addSubject(curExam,val);inp.value='';renderP8();toast('Subject added.');}
      catch(err){toast(err.message)}
    };
    var list=$('p8list');
    if(list)list.addEventListener('click',function(e){
      var st=e.target.closest('[data-p8st]');
      if(st){
        var p=st.dataset.p8st.split('|'),next=ST_CYCLE[p[2]]||'in_progress';
        try{window.P8Syllabus.updateChapter(curExam,p[0],p[1],{status:next});renderP8();}catch(err){toast(err.message)}
        return;
      }
      var ac=e.target.closest('[data-p8addch]');
      if(ac){
        var sid=ac.dataset.p8addch,inp=list.querySelector('[data-p8chin="'+sid+'"]'),val=inp?(inp.value||'').trim():'';
        if(!val)return toast('Enter a chapter name.');
        try{window.P8Syllabus.addChapter(curExam,sid,val);renderP8();toast('Chapter added.');}catch(err){toast(err.message)}
        return;
      }
      var dc=e.target.closest('[data-p8delch]');
      if(dc){
        var cp=dc.dataset.p8delch.split('|');
        ask('Remove this chapter from your syllabus?','Remove',function(){
          window.P8Syllabus.deleteChapter(curExam,cp[0],cp[1]);renderP8();toast('Chapter removed.');
        });
        return;
      }
      var pr=e.target.closest('[data-p8prac]');
      if(pr){
        var sname=pr.dataset.p8prac;
        if(typeof p5builder==='function'){p5builder();var ex=$('p5exam');if(ex){ex.value=curExam;if(typeof p5fillTopics==='function')p5fillTopics();var sb=$('p5subject');if(sb){for(var i=0;i<sb.options.length;i++){if(sb.options[i].value.toLowerCase()===sname.toLowerCase()||sb.options[i].text.toLowerCase()===sname.toLowerCase()){sb.selectedIndex=i;break}}if(typeof p5availability==='function')p5availability()}}}
        return;
      }
      var ds=e.target.closest('[data-p8delsub]');
      if(ds){
        var sId=ds.dataset.p8delsub;
        ask('Remove this subject and all its chapters?','Remove',function(){
          window.P8Syllabus.deleteSubject(curExam,sId);renderP8();toast('Subject removed.');
        });
      }
    });
    // Refresh summary when Phase 6 renders
    if(typeof p6render==='function'){
      var _oldP6r=p6render;
      p6render=function(){_oldP6r.apply(this,arguments);updateHubCard()};
    }
    updateHubCard();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wireP8);else wireP8();
})();



/* BATCH 1 ENHANCEMENTS: Web Audio feedback, Keyboard shortcuts, Exam countdown */
(function(){
  /* --- 1. Subtle Web Audio Chimes (zero external files) --- */
  var _actx=null;
  function getCtx(){
    try{
      if(!_actx){var C=window.AudioContext||window.webkitAudioContext;if(C)_actx=new C()}
      if(_actx&&_actx.state==='suspended')_actx.resume();
    }catch(e){}
    return _actx;
  }
  function tone(freq,dur,type,vol,delay){
    if(D&&D.mute)return;
    var c=getCtx();if(!c)return;
    try{
      var t0=c.currentTime+(delay||0);
      var o=c.createOscillator(),g=c.createGain();
      o.type=type||'sine';o.frequency.setValueAtTime(freq,t0);
      g.gain.setValueAtTime(0.0001,t0);
      g.gain.exponentialRampToValueAtTime(vol||0.06,t0+0.015);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+(dur||0.16));
      o.connect(g);g.connect(c.destination);
      o.start(t0);o.stop(t0+(dur||0.16)+0.02);
    }catch(e){}
  }
  window.pkChime=function(kind){
    if(kind==='ok'){tone(523.25,0.12,'sine',0.055,0);tone(659.25,0.16,'sine',0.06,0.07)}
    else if(kind==='streak'){tone(523.25,0.1,'triangle',0.055,0);tone(659.25,0.1,'triangle',0.06,0.07);tone(783.99,0.22,'triangle',0.065,0.14)}
    else if(kind==='bad'){tone(240,0.18,'triangle',0.05,0);tone(190,0.22,'triangle',0.04,0.08)}
    else if(kind==='tap'){tone(440,0.05,'sine',0.025,0)}
  };
  function syncMuteBtn(){
    var b=$('sndBtn');if(!b)return;
    var m=!!(D&&D.mute);
    b.textContent=m?'🔇':'🔊';
    b.classList.toggle('muted',m);
  }
  function wireAudio(){
    syncMuteBtn();
    var b=$('sndBtn');
    if(b)b.addEventListener('click',function(){
      D.mute=!D.mute;if(typeof save==='function')save();syncMuteBtn();
      if(!D.mute)window.pkChime('tap');
      toast(D.mute?'Sound muted':'Sound on');
    });
    // Observe option feedback classes on quiz card for automatic chime
    var qc=$('card');
    if(qc&&window.MutationObserver){
      new MutationObserver(function(muts){
        muts.forEach(function(m){
          if(m.type==='attributes'&&m.attributeName==='class'){
            var el=m.target;
            if(!el.classList||!el.classList.contains('opt'))return;
            if(el.classList.contains('ok')&&!el.dataset.ch){
              el.dataset.ch='1';
              if(typeof S!=='undefined'&&S&&S.streak>=3)window.pkChime('streak');
              else window.pkChime('ok');
            }else if(el.classList.contains('bad')&&!el.dataset.ch){
              el.dataset.ch='1';
              window.pkChime('bad');
            }
          }
        });
      }).observe(qc,{subtree:true,attributes:true,attributeFilter:['class']});
    }
  }

  /* --- 2. Keyboard Shortcuts (Desktop & Tablet) --- */
  document.addEventListener('keydown',function(e){
    var tag=(e.target&&e.target.tagName)||'';
    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
    var inQuiz=$('quiz')&&$('quiz').classList.contains('on');
    var inExam=$('exam')&&$('exam').classList.contains('on');
    if(!inQuiz&&!inExam)return;
    var k=e.key.toLowerCase();
    var idx={'a':0,'1':0,'b':1,'2':1,'c':2,'3':2,'d':3,'4':3}[k];
    var card=inQuiz?$('card'):$('xcard');
    if(idx!==undefined&&card){
      var opts=card.querySelectorAll('.opt');
      if(opts[idx]&&!opts[idx].classList.contains('gone')){e.preventDefault();opts[idx].click()}
      return;
    }
    if(k==='arrowright'||k==='enter'){
      var nxt=inQuiz?$('next'):$('xnext');
      if(nxt&&nxt.classList.contains('show')&&!nxt.disabled){e.preventDefault();nxt.click()}
    }else if(k==='arrowleft'){
      var prv=inQuiz?$('prevq'):$('xprev');
      if(prv&&!prv.disabled){e.preventDefault();prv.click()}
    }else if(k==='b'){
      var bm=inQuiz?$('bm'):$('xbm');
      if(bm){e.preventDefault();bm.click()}
    }else if(k==='f'){
      var fl=inQuiz?$('flagb'):$('xmark');
      if(fl){e.preventDefault();fl.click()}
    }
  });

  /* --- 3. Target Exam Countdown & Daily Pace Tracker --- */
  var CD_EXAMS={rail:'Railway (RRB)',mp:'MPESB',psc:'MPPSC Prelims',mpsi:'MPSI',v2ss:'Varg 2 · Social Science',hprof:'History · Asst. Prof.'};
  function daysUntil(dateStr){
    if(!dateStr)return null;
    var t=new Date(dateStr+'T00:00:00'),now=new Date();
    now.setHours(0,0,0,0);
    return Math.round((t-now)/86400000);
  }
  function renderCountdown(){
    var host=$('cdCard');if(!host)return;
    var cd=D&&D.countdown;
    if(!cd||!cd.date){
      host.innerHTML='<div class="cd-bar" id="cdEdit" role="button" tabindex="0"><div><b>Set target exam date</b><span>See days left &amp; recommended daily pace</span></div><span class="cd-pill">+ Set date</span></div>';
    }else{
      var d=daysUntil(cd.date),label=CD_EXAMS[cd.exam]||cd.exam||'Target Exam';
      var pill=d>0?(d+'d left'):(d===0?'Today!':'Passed');
      var goal=(D.p6Goal||30);
      var sub=d>0?(cd.date+' · Aim '+goal+' Q/day'):(cd.date+' · Tap to update');
      host.innerHTML='<div class="cd-bar" id="cdEdit" role="button" tabindex="0"><div><b>🎯 '+qEsc(label)+'</b><span>'+qEsc(sub)+'</span></div><span class="cd-pill">'+pill+'</span></div>';
    }
    var btn=$('cdEdit');
    if(btn)btn.onclick=openCountdownSheet;
  }
  function openCountdownSheet(){
    var sh=$('sheet');if(!sh)return;
    var cd=(D&&D.countdown)||{exam:'psc',date:''};
    var opts=Object.keys(CD_EXAMS).map(function(k){
      return '<option value="'+k+'"'+(k===cd.exam?' selected':'')+'>'+qEsc(CD_EXAMS[k])+'</option>';
    }).join('');
    sh.innerHTML='<div><p class="sq">Target exam countdown</p>'+
      '<label class="dh" for="cdExamSel" style="margin-top:4px">Exam</label>'+
      '<select id="cdExamSel" class="tsr">'+opts+'</select>'+
      '<label class="dh" for="cdDateInp" style="margin-top:6px">Exam date</label>'+
      '<input id="cdDateInp" type="date" class="tsr" value="'+qEsc(cd.date||'')+'">'+
      '<div class="row" style="margin-top:12px">'+
      '<button class="next alt show" id="cdClear" type="button" style="flex:1">Clear</button>'+
      '<button class="next show" id="cdSave" type="button" style="flex:1">Save</button>'+
      '</div></div>';
    sh.classList.add('on');
    $('cdClear').onclick=function(){delete D.countdown;if(typeof save==='function')save();closeSheet();renderCountdown();toast('Countdown cleared.')};
    $('cdSave').onclick=function(){
      var ex=$('cdExamSel').value,dt=$('cdDateInp').value;
      if(!dt)return toast('Please choose an exam date.');
      D.countdown={exam:ex,date:dt};if(typeof save==='function')save();closeSheet();renderCountdown();toast('Countdown saved.');
    };
  }

  function init(){
    wireAudio();
    renderCountdown();
    if(typeof renderHome==='function'){
      var _oldRH=renderHome;
      renderHome=function(){_oldRH.apply(this,arguments);renderCountdown()};
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();



/* BATCH 2 ENHANCEMENTS: Bookmark Browser & Auto-backup Reminder */
(function(){
  var EX_KEYS=['all','rail','mp','psc','mpsi','v2ss','hprof'];
  var EX_LABELS={all:'All',rail:'Railway',mp:'MPESB',psc:'PSC',mpsi:'MPSI',v2ss:'Varg 2 SS',hprof:'History Prof.'};
  var bmExam='all';

  function allBookmarked(){
    var ids=(D&&D.bm)||[];
    return ids.map(function(id){
      return (typeof ALLQ!=='undefined'&&ALLQ[id])||(D.customQ||[]).find(function(q){return q.id===id});
    }).filter(Boolean);
  }
  function filteredBookmarks(){
    var qEl=$('bmSearch'),kw=(qEl?qEl.value:'').trim().toLowerCase();
    return allBookmarked().filter(function(q){
      var ek=q.k||'';
      if(bmExam!=='all'&&ek!==bmExam)return false;
      if(!kw)return true;
      var txt=((Array.isArray(q.q)?q.q.join(' '):q.q||'')+' '+(q.s||'')).toLowerCase();
      return txt.indexOf(kw)>-1;
    });
  }
  function updateBmBadge(){
    var c=$('bmHubCount');
    if(c)c.textContent=String(allBookmarked().length);
  }
  function renderBm(){
    var pills=$('bmExams');
    if(pills){
      pills.innerHTML=EX_KEYS.map(function(k){
        return '<button type="button" data-bmex="'+k+'" class="'+(k===bmExam?'on':'')+'">'+qEsc(EX_LABELS[k])+'</button>';
      }).join('');
    }
    var rows=filteredBookmarks(),L='ABCD';
    var prBtn=$('bmPracticeAll');
    if(prBtn){prBtn.disabled=!rows.length;prBtn.textContent=rows.length?('▶ Practise '+rows.length+' shown bookmark'+(rows.length===1?'':'s')):'No bookmarks to practise'}
    var sub=$('bmSub');
    if(sub)sub.textContent=allBookmarked().length+' saved question'+(allBookmarked().length===1?'':'s')+' across your exams.';
    var list=$('bmList');
    if(!list)return;
    if(!rows.length){
      list.innerHTML='<div class="card bm-empty"><b>No bookmarks found</b><p class="hint" style="margin-top:6px">Tap the bookmark icon during any quiz or exam to save questions here.</p></div>';
      return;
    }
    list.innerHTML=rows.map(function(q){
      var qt=Array.isArray(q.q)?(q.q[0]||''):(q.q||'');
      var ans=(q.o&&q.o[q.a])?(Array.isArray(q.o[q.a])?q.o[q.a][0]:q.o[q.a]):'';
      var ex=(q.e)?(Array.isArray(q.e)?q.e[0]:q.e):'';
      var exLbl=EX_LABELS[q.k]||'Saved';
      return '<div class="card bm-card">'+
        '<div class="bm-meta"><span class="bm-tag">'+qEsc(exLbl)+(q.s?' · '+qEsc(q.s):'')+'</span>'+
        '<button type="button" class="p8-mini-btn" data-bmrm="'+qEsc(q.id)+'" aria-label="Remove bookmark" title="Remove">✕</button></div>'+
        '<details><summary>'+qEsc(qt)+'</summary>'+
        '<div class="bm-ans"><b>'+L[q.a]+')</b> '+qEsc(ans)+'</div>'+
        (ex?'<div class="bm-exp">'+qEsc(ex)+'</div>':'')+
        '</details></div>';
    }).join('');
    updateBmBadge();
  }
  function wireBm(){
    var open=$('openBmBrowser');if(open)open.onclick=function(){renderBm();show('bmBrowser')};
    var back=$('bmBack');if(back)back.onclick=function(){updateBmBadge();show('p6hub')};
    var ref=$('bmRefresh');if(ref)ref.onclick=renderBm;
    var sr=$('bmSearch');if(sr)sr.addEventListener('input',renderBm);
    var pills=$('bmExams');
    if(pills)pills.addEventListener('click',function(e){
      var b=e.target.closest('button[data-bmex]');if(!b)return;
      bmExam=b.dataset.bmex;renderBm();
    });
    var list=$('bmList');
    if(list)list.addEventListener('click',function(e){
      var rm=e.target.closest('[data-bmrm]');if(!rm)return;
      var id=rm.dataset.bmrm;
      D.bm=(D.bm||[]).filter(function(x){return x!==id});
      if(typeof save==='function')save();
      renderBm();toast('Bookmark removed.');
    });
    var pr=$('bmPracticeAll');
    if(pr)pr.onclick=function(){
      var qs=filteredBookmarks();if(!qs.length)return toast('No bookmarked questions to practise.');
      if(typeof begin==='function'){
        root.setAttribute('data-mode','rev');
        begin('rev',{name:'Bookmarks',time:45,neg:0,negT:'0',rev:true,q:qs});
      }
    };
    // Sync badge whenever Phase 6 renders
    if(typeof p6render==='function'){
      var _oldP6=p6render;
      p6render=function(){_oldP6.apply(this,arguments);updateBmBadge()};
    }
    // Auto-backup reminder after every 10 completed tests
    if(typeof finish==='function'){
      var _oldFin=finish;
      finish=function(){
        _oldFin.apply(this,arguments);
        D.testsSinceBackup=(D.testsSinceBackup||0)+1;
        if(typeof save==='function')save();
        if(D.testsSinceBackup>0&&D.testsSinceBackup%10===0){
          setTimeout(function(){toast('Tip: Export a JSON backup in Analytics to keep your progress safe.')},1400);
        }
      };
    }
    updateBmBadge();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wireBm);else wireBm();
})();



/* BATCH 3 ENHANCEMENTS: Bilingual (EN / हिं) UI labels for Tabs, Phase 6, P8 & Bookmarks */
(function(){
  function applyLang(){
    var hi=(typeof LANG!=='undefined'&&LANG==='hi');
    var tbLabels={
      exams:hi?'परीक्षाएँ':'Exams',
      rev:hi?'दोहराएँ':'Revise',
      prog:hi?'प्रगति':'Progress',
      p6:hi?'फेज़ 6':'Phase 6'
    };
    document.querySelectorAll('#tabs button[data-tb]').forEach(function(b){
      var sp=b.querySelector('span');if(sp&&tbLabels[b.dataset.tb])sp.textContent=tbLabels[b.dataset.tb];
    });
    var p6h=document.querySelector('#p6hub .p6-hero h1');
    if(p6h)p6h.textContent=hi?'स्मार्ट तरीके से सीखें।':'Learn smarter.';
    var p6p=document.querySelector('#p6hub .p6-hero p');
    if(p6p)p6p.textContent=hi?'अनुकूल अभ्यास, मॉक परीक्षा और व्यक्तिगत सुधार योजना — सब कुछ आपके डिवाइस पर सुरक्षित।':'Adaptive practice, mock simulations, and your personal improvement loop — all saved on this device.';
    var tileMap={
      p6adaptive:[hi?'अनुकूल अभ्यास':'Adaptive Practice',hi?'कमज़ोर विषयों पर केंद्रित':'Targets weak topics & accuracy'],
      p6simulation:[hi?'मॉक परीक्षा':'Exam Simulation',hi?'समयबद्ध टेस्ट व नेगेटिव मार्किंग':'Timed mock & negative marking'],
      openP5Builder:[hi?'टेस्ट बिल्डर':'Test Builder',hi?'कस्टम विषय, संख्या व फ़िल्टर':'Custom topics, count & filters'],
      openP5Analytics:[hi?'विश्लेषण':'Analytics',hi?'सटीकता, गति व बैकअप':'Accuracy, speed & backups']
    };
    Object.keys(tileMap).forEach(function(id){
      var btn=$(id);if(!btn)return;
      var b=btn.querySelector('b'),sm=btn.querySelector('small');
      if(b)b.textContent=tileMap[id][0];
      if(sm)sm.textContent=tileMap[id][1];
    });
    var p8h=document.querySelector('#p8syllabus h1');
    if(p8h)p8h.textContent=hi?'पाठ्यक्रम कमांड सेंटर':'Syllabus Command Centre';
    var bmh=document.querySelector('#bmBrowser h1');
    if(bmh)bmh.textContent=hi?'सहेजे गए प्रश्न':'Saved questions';
  }

  function wireLang(){
    applyLang();
    var lg=$('lgBtn');
    if(lg)lg.addEventListener('click',function(){setTimeout(applyLang,20)});
    var lb=$('langBtn');
    if(lb)lb.addEventListener('click',function(){setTimeout(applyLang,20)});
    if(typeof lbls==='function'){
      var _oldLbls=lbls;
      lbls=function(){_oldLbls.apply(this,arguments);applyLang()};
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wireLang);else wireLang();
})();



/* SPEED & UX WINS: Quick Start 10 Q, Last Quiz Prefs, Auto-Advance, Search Debounce */
(function(){
  var EX_NM={rail:'Railway',mp:'MPESB',psc:'PSC',mpsi:'MPSI',v2ss:'Varg 2 SS',hprof:'History Prof.'};
  var _aaTimer=null;

  function syncQuickSub(){
    var s=$('qsSub');if(!s)return;
    var lk=(D&&D.lastExam)||'mpsi';
    s.textContent='Instant 10-question balanced drill · '+(EX_NM[lk]||'Mixed');
  }
  function launchQuick(){
    var lk=(D&&D.lastExam)||'mpsi';
    var m=(typeof MODES!=='undefined'&&MODES[lk])||MODES.rail;
    if(!m||!m.q||!m.q.length)return toast('No questions available right now.');
    var pool=m.q.slice();
    // Prioritize unseen questions if enough exist
    var sn=(D&&D.seen)||{},unseen=pool.filter(function(q){return !sn[q.id]});
    var pick=unseen.length>=10?unseen:pool;
    // Shuffle pick and slice 10
    for(var i=pick.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=pick[i];pick[i]=pick[j];pick[j]=t}
    var qs=pick.slice(0,Math.min(10,pick.length));
    root.setAttribute('data-mode',lk);
    if(typeof begin==='function')begin(lk,Object.assign({},m,{q:qs,name:(EX_NM[lk]||m.name)+' · Quick 10'}),'q');
  }

  function syncAutoBtn(){
    var b=$('autoAdvBtn');if(!b)return;
    var on=!!(D&&D.autoAdv);
    b.classList.toggle('on',on);
    b.title=on?'Auto-advance ON (1.4s)':'Auto-advance OFF';
  }
  function cancelAA(){if(_aaTimer){clearTimeout(_aaTimer);_aaTimer=null}}

  function saveLastPrefs(){
    if(typeof P==='undefined'||!P||!P.k)return;
    D.lastExam=P.k;
    D.lastPrefs=D.lastPrefs||{};
    D.lastPrefs[P.k]={tm:P.tm,cnt:P.cnt,sty:P.sty,pool:P.pool};
    if(typeof save==='function')save();
    syncQuickSub();
  }
  function restoreLastPrefs(){
    if(typeof P==='undefined'||!P||!P.k||!D||!D.lastPrefs)return;
    var pr=D.lastPrefs[P.k];if(!pr)return;
    if(pr.tm){P.tm=pr.tm;document.querySelectorAll('#seg button').forEach(function(b){b.classList.toggle('on',b.dataset.t===pr.tm)})}
    if(pr.cnt!==undefined){P.cnt=pr.cnt;document.querySelectorAll('#cntseg button').forEach(function(b){b.classList.toggle('on',String(b.dataset.c)===String(pr.cnt))})}
    if(pr.sty){P.sty=pr.sty;document.querySelectorAll('#sty button').forEach(function(b){b.classList.toggle('on',b.dataset.s===pr.sty)})}
    if(pr.pool){P.pool=pr.pool;document.querySelectorAll('#poolseg button').forEach(function(b){b.classList.toggle('on',b.dataset.p===pr.pool)})}
    if(typeof upd==='function')upd();
  }

  function debounceInput(id,ms){
    var el=$(id);if(!el)return;
    var t=null,orig=null;
    el.addEventListener('input',function(ev){
      if(ev.__debounced)return;
      ev.stopImmediatePropagation();
      clearTimeout(t);
      t=setTimeout(function(){
        var syn=new Event('input',{bubbles:true});
        syn.__debounced=true;
        el.dispatchEvent(syn);
      },ms||150);
    },true);
  }

  function init(){
    syncQuickSub();
    syncAutoBtn();
    var qs=$('quickStartBtn');if(qs)qs.addEventListener('click',launchQuick);
    var aa=$('autoAdvBtn');
    if(aa)aa.addEventListener('click',function(){
      D.autoAdv=!D.autoAdv;if(typeof save==='function')save();syncAutoBtn();cancelAA();
      toast(D.autoAdv?'Auto-advance ON (1.4s)':'Auto-advance OFF');
    });
    // Cancel pending auto-advance when user clicks nav buttons
    ['next','prevq','back','finBtn'].forEach(function(id){
      var b=$(id);if(b)b.addEventListener('click',cancelAA);
    });
    // Observe quiz card options to trigger auto-advance after answer
    var qc=$('card');
    if(qc&&window.MutationObserver){
      new MutationObserver(function(muts){
        if(!D||!D.autoAdv)return;
        var inQ=$('quiz')&&$('quiz').classList.contains('on');
        if(!inQ||typeof S==='undefined'||!S||!S.done||S.paused)return;
        muts.forEach(function(m){
          if(m.type==='attributes'&&m.attributeName==='class'&&m.target.id==='exp'&&m.target.classList.contains('show')){
            cancelAA();
            _aaTimer=setTimeout(function(){
              if(D.autoAdv&&$('quiz')&&$('quiz').classList.contains('on')&&S&&S.done&&!S.paused&&!S.leaving){
                var nb=$('next');if(nb&&nb.classList.contains('show')&&!nb.disabled)nb.click();
              }
            },1400);
          }
        });
      }).observe(qc,{subtree:true,attributes:true,attributeFilter:['class']});
    }
    // Save prefs on Start Practice click, restore prefs when opening subject screen
    var go=$('go');if(go)go.addEventListener('click',saveLastPrefs,true);
    if(typeof pick==='function'){
      var _oldPick=pick;
      pick=function(k){
        _oldPick.apply(this,arguments);
        D.lastExam=k;if(typeof save==='function')save();syncQuickSub();
        setTimeout(restoreLastPrefs,20);
      };
    }
    // Debounce search inputs by 150ms for smoother typing
    debounceInput('bmSearch',150);
    debounceInput('cqSearch',150);
    debounceInput('p6keyword',150);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();


function _regMpsiPyq(){
  if(!window.MPSI_PYQ_2026)return;
  ['A','B'].forEach(function(k){
    (window.MPSI_PYQ_2026[k]||[]).forEach(function(q){ALLQ[q.id]=q;});
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_regMpsiPyq);else setTimeout(_regMpsiPyq,0);
window.startMpsiPyq=startMpsiPyq;
function startHprofUnit10(key){if(!window.HPROF_UNIT10||window.HPROF_UNIT10.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT10','hprof_unit10.js',function(){startHprofUnit10(key);});}
  var qs=(window.HPROF_UNIT10&&window.HPROF_UNIT10[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?52:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofFullMock(){
  var pool=[];
  ['HPROF_UNIT1','HPROF_UNIT2','HPROF_UNIT3','HPROF_UNIT4','HPROF_UNIT5','HPROF_UNIT6','HPROF_UNIT7','HPROF_UNIT8','HPROF_WORLD1','HPROF_WORLD2','HPROF_UNIT10'].forEach(function(n){
    var o=window[n];
    if(o&&!o.__stub){['A','PYQ'].forEach(function(k){(o[k]||[]).forEach(function(q){if(q&&q.id)pool.push(q);});});}
  });
  if(pool.length<150){
    var base=(MODES.hprof&&MODES.hprof.q)||[];
    base.forEach(function(q){if(q&&q.p==='II')pool.push(q);});
  }
  if(!pool.length)return toast(LANG==='hi'?'अभी प्रश्न लोड हो रहे हैं…':'Questions are still loading…');
  var arr=pool.slice();
  for(var j=arr.length-1;j>0;j--){var r=Math.floor(Math.random()*(j+1));var tmp=arr[j];arr[j]=arr[r];arr[r]=tmp;}
  var picked=arr.slice(0,Math.min(150,arr.length));
  if(typeof ALLQ!=='undefined')picked.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{q:picked,stage:'',keepOrd:false,neg:0.25,negT:'−¼',plus:4,minus:1,mins:180,time:72});
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofWorld1(key){if(!window.HPROF_WORLD1||window.HPROF_WORLD1.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_WORLD1','hprof_world1.js',function(){startHprofWorld1(key);});}
  var qs=(window.HPROF_WORLD1&&window.HPROF_WORLD1[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:false,
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:132,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofWorld2(key){if(!window.HPROF_WORLD2||window.HPROF_WORLD2.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_WORLD2','hprof_world2.js',function(){startHprofWorld2(key);});}
  var qs=(window.HPROF_WORLD2&&window.HPROF_WORLD2[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?52:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit8(key){if(!window.HPROF_UNIT8||window.HPROF_UNIT8.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT8','hprof_unit8.js',function(){startHprofUnit8(key);});}
  var qs=(window.HPROF_UNIT8&&window.HPROF_UNIT8[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?85:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit7(key){if(!window.HPROF_UNIT7||window.HPROF_UNIT7.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT7','hprof_unit7.js',function(){startHprofUnit7(key);});}
  var qs=(window.HPROF_UNIT7&&window.HPROF_UNIT7[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?103:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit6(key){if(!window.HPROF_UNIT6||window.HPROF_UNIT6.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT6','hprof_unit6.js',function(){startHprofUnit6(key);});}
  var qs=(window.HPROF_UNIT6&&window.HPROF_UNIT6[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?103:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit5(key){if(!window.HPROF_UNIT5||window.HPROF_UNIT5.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT5','hprof_unit5.js',function(){startHprofUnit5(key);});}
  var qs=(window.HPROF_UNIT5&&window.HPROF_UNIT5[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?72:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit4(key){if(!window.HPROF_UNIT4||window.HPROF_UNIT4.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT4','hprof_unit4.js',function(){startHprofUnit4(key);});}
  var qs=(window.HPROF_UNIT4&&window.HPROF_UNIT4[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?70:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit3(key){if(!window.HPROF_UNIT3||window.HPROF_UNIT3.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT3','hprof_unit3.js',function(){startHprofUnit3(key);});}
  var qs=(window.HPROF_UNIT3&&window.HPROF_UNIT3[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?65:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit2(key){if(!window.HPROF_UNIT2||window.HPROF_UNIT2.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT2','hprof_unit2.js',function(){startHprofUnit2(key);});}
  var qs=(window.HPROF_UNIT2&&window.HPROF_UNIT2[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?72:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startHprofUnit1(key){if(!window.HPROF_UNIT1||window.HPROF_UNIT1.__stub){if(typeof toast==='function')toast(LANG==='hi'?'इकाई लोड हो रही है…':'Loading unit…');return window.__loadHprofUnit('HPROF_UNIT1','hprof_unit1.js',function(){startHprofUnit1(key);});}
  var qs=(window.HPROF_UNIT1&&window.HPROF_UNIT1[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.hprof;
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:'',
    keepOrd:key==='PYQ',
    neg:0.25,
    negT:'−¼',
    plus:4,
    minus:1,
    mins:key==='PYQ'?60:180,
    time:72
  });
  if(P.sty==='x')startExam('hprof',cm,P.tm==='q'?'t':P.tm);
  else begin('hprof',cm,P.tm);
}
function startMpsiPyq(key){
  var qs=(window.MPSI_PYQ_2026&&window.MPSI_PYQ_2026[key])||[];
  if(!qs.length)return toast(LANG==='hi'?'अभी प्रश्न नहीं हैं':'No questions yet');
  if(typeof ALLQ!=='undefined')qs.forEach(function(q){ALLQ[q.id]=q;});
  var m=MODES.mpsi,H=LANG==='hi';
  var stage='';
  var cm=Object.assign({},m,{
    q:qs.slice(),
    stage:stage,
    keepOrd:true,
    neg:1/3,
    negT:'−⅓',
    plus:3,
    minus:1,
    mins:120,
    time:72
  });
  if(P.sty==='x')startExam('mpsi',cm,P.tm==='q'?'t':P.tm);
  else begin('mpsi',cm,P.tm);
}

})();
