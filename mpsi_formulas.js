/* Pariksha — MPSI Mains Paper 2 Part B: Formula & Trap Vault + Active Recall Flashcards (v102)
 * 100% offline, searchable reference handbook + 64 Active Recall Flip Flashcards from all 4 Volumes (15 pages):
 * - Mode 1: 📖 Formula & Trap Vault (32 Master Cards, live search, ★ Weak bookmarks, ⚠ Traps Only)
 * - Mode 2: 🃏 Active Recall Flashcards (64 Flip Cards, Got It / Revise Again mastery tracking, deck filters, shuffle)
 * Public API: window.ParikshaFormulas = { open, openFlashcards, close, openTopic, getVolumes, getAllCards, getFlashcards, getWeakIds }
 * Zero backdrop-filter blur, zero body MutationObserver loops.
 */
(function(){
  'use strict';

  var VOLUMES = [
  {
    "id": "vol1",
    "num": 1,
    "shortEn": "Vol 1 · Arithmetic",
    "shortHi": "भाग 1 · अंकगणित",
    "titleEn": "Number System, Arithmetic Core & Commercial Maths",
    "titleHi": "संख्या पद्धति, अंकगणित एवं वाणिज्यिक गणित",
    "share": "~14–16 Qs (42–48 M)",
    "color": "#2563eb",
    "cards": [
      {
        "id": "v1_divisibility",
        "ch": "Ch 1.1",
        "topicTags": [
          "number",
          "divisibility",
          "prime",
          "arithmetic",
          "factors"
        ],
        "kind": "table",
        "titleEn": "Divisibility Rules (2 to 19) & Prime Testing",
        "titleHi": "विभाज्यता नियम (2 से 19) एवं अभाज्य जाँच",
        "bullets": [
          "Unique Prime Factorisation: N = p₁ᵃ × p₂ᵇ × p₃ᶜ …",
          "Prime Test: Check divisibility of n by all primes p ≤ √n.",
          "Every prime > 3 is of form 6k ± 1 (converse not always true, e.g. 25 = 6(4)+1)."
        ],
        "table": {
          "headers": [
            "Divisor",
            "Exact Rule",
            "Fast Exam Shortcut / Trap"
          ],
          "rows": [
            [
              "2, 4, 8, 16",
              "Last 1, 2, 3, or 4 digits ÷ 2ᵏ.",
              "For 8: if 100s digit is odd, add 4 to last 2 digits & check ÷8."
            ],
            [
              "3 and 9",
              "Sum of digits ÷ 3 or 9.",
              "Cast out 9s while summing for instant digital root."
            ],
            [
              "7",
              "Double last digit & subtract from rest.",
              "For 6+ digits: alternating 3-digit block sum (same for 7, 11, 13)."
            ],
            [
              "11",
              "|(Odd-place sum) − (Even-place sum)| = 0 or 11k.",
              "Classic MPESB missing-digit trap: check BOTH 0 and ±11 cases."
            ],
            [
              "13",
              "Add 4 × last digit to remaining number.",
              "7 × 11 × 13 = 1001 ⇒ any abcabc is always ÷ by 7, 11, 13."
            ],
            [
              "17 / 19",
              "17: Rest − 5×last. 19: Rest + 2×last.",
              "Composite rules: split into coprime factors (72 = 8×9; 88 = 8×11)."
            ]
          ]
        }
      },
      {
        "id": "v1_factors_hcflcm",
        "ch": "Ch 1.2",
        "topicTags": [
          "factors",
          "trailing zeroes",
          "unit digit",
          "cyclicity",
          "hcf",
          "lcm",
          "legendre"
        ],
        "kind": "formula",
        "titleEn": "Factors, Trailing Zeroes, Unit Digit Cyclicity & HCF–LCM",
        "titleHi": "गुणनखंड, शून्यों की संख्या, इकाई अंक एवं म.स.–ल.स.",
        "bullets": [
          "Total Factors: τ(N) = (a+1)(b+1)(c+1) | Odd Factors: drop power of 2 | Even Factors: a(b+1)(c+1)",
          "Sum of Factors: σ(N) = ∏[(pᵢᵃ⁺¹ − 1)/(pᵢ − 1)] | Product of Factors: N^(τ(N)/2)",
          "Ways to write N as product of 2 factors: τ(N)/2 (non-square) or (τ(N)+1)/2 (perfect square).",
          "Highest power of prime p in n! (Legendre): Eₚ(n!) = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + … (Trailing zeroes: use p = 5).",
          "Unit Digit Cyclicity (n ≥ 1): {0,1,5,6} → period 1; {4,9} → period 2 (4ᵒᵈᵈ→4, 4ᵉᵛᵉⁿ→6; 9ᵒᵈᵈ→9, 9ᵉᵛᵉⁿ→1); {2,3,7,8} → period 4 (divide exp by 4; rem 0 → power 4).",
          "HCF(a,b) × LCM(a,b) = a × b (strictly for 2 numbers only!).",
          "Fractions: HCF = HCF(Num)/LCM(Den) | LCM = LCM(Num)/HCF(Den).",
          "Same remainder r: k·LCM(a,b,c) + r | Constant diff d = a−r: k·LCM − d."
        ]
      },
      {
        "id": "v1_remainders",
        "ch": "Ch 1.3",
        "topicTags": [
          "remainder",
          "fermat",
          "euler",
          "wilson",
          "cyclic",
          "142857",
          "base"
        ],
        "kind": "shortcut",
        "titleEn": "Remainder Theorems, 142857 Cyclic Family & Base Conversion",
        "titleHi": "शेषफल प्रमेय, 142857 चक्रीय संख्या एवं आधार परिवर्तन",
        "bullets": [
          "Modular Arithmetic & Negative Remainders: 19 ≡ −1 (mod 20) ⇒ 19⁹⁹ ≡ −1 ≡ 19 (mod 20).",
          "Fermat's Little Theorem: If p is prime & gcd(a,p) = 1, then aᵖ⁻¹ ≡ 1 (mod p).",
          "Euler's Totient Theorem: If gcd(a,n) = 1, then a^φ(n) ≡ 1 (mod n), where φ(n) = n·∏(1 − 1/pᵢ).",
          "Wilson's Theorem: For any prime p, (p − 1)! ≡ −1 (mod p).",
          "Base Conversion: Base b → Decimal: ∑ dᵢ·bⁱ | Decimal → Base b: repeated ÷ b, read remainders bottom-up."
        ],
        "trap": "MPESB 2026 Direct Hit — Cyclic 142857 (1/7 = 0.142857…): Multiplying 142857 by 1,2,3,4,5,6 gives cyclic permutations (digit sum = 27); ×7 = 999999."
      },
      {
        "id": "v1_series",
        "ch": "Ch 1.4",
        "topicTags": [
          "ap",
          "gp",
          "progression",
          "series",
          "sum",
          "squares",
          "cubes"
        ],
        "kind": "formula",
        "titleEn": "Progressions (AP, GP) & Standard Sums",
        "titleHi": "समांतर व गुणोत्तर श्रेणी एवं मानक योग",
        "bullets": [
          "AP: Tₙ = a + (n−1)d | Sₙ = (n/2)[2a + (n−1)d] = (n/2)(a + l) | Middle term = Average.",
          "GP: Tₙ = a·rⁿ⁻¹ | Sₙ = a(rⁿ − 1)/(r − 1) | Infinite GP (|r| < 1): S∞ = a/(1 − r).",
          "Special Sums: ∑n = n(n+1)/2 | ∑n² = n(n+1)(2n+1)/6 | ∑n³ = [n(n+1)/2]².",
          "First n odd numbers sum = n² | First n even numbers sum = n(n+1)."
        ]
      },
      {
        "id": "v1_ratio_alligation",
        "ch": "Ch 2",
        "topicTags": [
          "ratio",
          "proportion",
          "partnership",
          "mixture",
          "alligation",
          "replacement"
        ],
        "kind": "trap",
        "titleEn": "Ratio, Partnership, Mixtures & Alligation Sign-Check Trap",
        "titleHi": "अनुपात, साझेदारी, मिश्रण एवं एलिगेशन ट्रैप",
        "bullets": [
          "Proportion (a:b :: c:d ⇒ ad = bc): Mean prop = √(ab) | Third prop = b²/a | Fourth prop = bc/a.",
          "Componendo & Dividendo: a/b = c/d ⇒ (a+b)/(a−b) = (c+d)/(c−d).",
          "Merging Ratios: A:B = 2:3 & B:C = 4:5 ⇒ equalise bridge B via LCM(3,4)=12 ⇒ 8:12:15.",
          "Partnership: Profit Share ∝ Capital × Time. Deduct fixed salary/commission first before splitting residual.",
          "Alligation Cross: Mixing Cheaper (C) & Dearer (D) for Mean (M) ⇒ Qty(C) : Qty(D) = (D − M) : (M − C).",
          "Repeated Replacement: Pure Left = V(1 − x/V)ⁿ. Varying removals: V(1 − x₁/V)(1 − x₂/V)(1 − x₃/V)."
        ],
        "trap": "ALLIGATION SIGN-CHECK TRAP: Alligation ALWAYS yields the ratio of the DENOMINATORS of the averaged quantity! Averaging speed (km/hr) → ratio of TIMES; averaging Profit% (P/CP) → ratio of COST PRICES; averaging marks/student → ratio of STUDENTS."
      },
      {
        "id": "v1_time_work",
        "ch": "Ch 3.1",
        "topicTags": [
          "time and work",
          "pipes",
          "cisterns",
          "mdh",
          "wages",
          "efficiency"
        ],
        "kind": "shortcut",
        "titleEn": "Time & Work, MDH Rule & Pipes–Cisterns",
        "titleHi": "समय एवं कार्य, MDH नियम तथा नल–टंकी",
        "bullets": [
          "Chain / MDH Rule: (M₁ × D₁ × H₁ × E₁)/W₁ = (M₂ × D₂ × H₂ × E₂)/W₂.",
          "LCM Work Method: Take Total Work = LCM(days); Efficiency = Work/Days. Never use fractions!",
          "Two Workers Together: T = ab/(a+b). If A takes T+x and B takes T+y alone, then T = √(xy).",
          "Wages: Divided strictly in proportion to work done (if same duration, ratio of efficiencies)."
        ],
        "trap": "Pipes & Cisterns Alternate-Hour Trap: Emptying pipe has negative efficiency. Stop 1 cycle BEFORE full so the filling pipe finishes on its own turn!"
      },
      {
        "id": "v1_tsd",
        "ch": "Ch 3.2",
        "topicTags": [
          "tsd",
          "speed",
          "distance",
          "trains",
          "boats",
          "streams",
          "circular",
          "relative"
        ],
        "kind": "table",
        "titleEn": "Time, Speed & Distance (TSD) Master Table",
        "titleHi": "समय, चाल एवं दूरी मास्टर तालिका",
        "table": {
          "headers": [
            "Scenario",
            "Exact Formula / Shortcut",
            "Unit / Trap Alert"
          ],
          "rows": [
            [
              "Unit Conversion",
              "1 km/h = 5/18 m/s | 1 m/s = 18/5 km/h",
              "Convert BEFORE multiplying."
            ],
            [
              "Average Speed",
              "Equal dist: 2v₁v₂/(v₁+v₂) | Equal time: (v₁+v₂)/2",
              "Always Total Dist / Total Time."
            ],
            [
              "Late / Early Arrival",
              "D = [v₁v₂ / |v₁−v₂|] × Δt (Δt in hrs)",
              "Late+Early: add Δt; Both Late: subtract."
            ],
            [
              "Trains",
              "Pole: L₁/v | Platform: (L₁+L₂)/v | 2 Trains: (L₁+L₂)/v_rel",
              "Same dir: |v₁−v₂|; Opposite: v₁+v₂."
            ],
            [
              "Boats & Streams",
              "D = B+S, U = B−S ⇒ B=(D+U)/2, S=(D−U)/2",
              "Round trip time T = 2Bd/(B²−S²)."
            ],
            [
              "Circular Tracks",
              "1st meet: L/v_rel | Start: LCM(L/v₁, L/v₂)",
              "Distinct meet pts (reduced a:b): Opp a+b; Same |a−b|."
            ],
            [
              "Meeting After Cross",
              "After cross A takes t₁, B takes t₂ ⇒ vA/vB = √(t₂/t₁)",
              "Meeting time before cross = √(t₁t₂)."
            ]
          ]
        }
      },
      {
        "id": "v1_frac_pct",
        "ch": "Ch 4.1",
        "topicTags": [
          "percentage",
          "fraction",
          "conversion",
          "speed",
          "di",
          "table"
        ],
        "kind": "table",
        "titleEn": "High-Speed Fraction ↔ Percentage Table (25 Anchors)",
        "titleHi": "हाई-स्पीड भिन्न ↔ प्रतिशत तालिका",
        "table": {
          "headers": [
            "Frac → %",
            "Frac → %",
            "Frac → %",
            "Frac → %",
            "Frac → %"
          ],
          "rows": [
            [
              "1/2 = 50%",
              "1/6 = 16.67%",
              "1/11 = 9.09%",
              "1/16 = 6.25%",
              "3/8 = 37.5%"
            ],
            [
              "1/3 = 33.33%",
              "1/7 = 14.28%",
              "1/12 = 8.33%",
              "1/18 = 5.56%",
              "5/8 = 62.5%"
            ],
            [
              "1/4 = 25%",
              "1/8 = 12.5%",
              "1/13 = 7.69%",
              "1/20 = 5%",
              "7/8 = 87.5%"
            ],
            [
              "1/5 = 20%",
              "1/9 = 11.11%",
              "1/14 = 7.14%",
              "1/24 = 4.17%",
              "4/7 = 57.14%"
            ],
            [
              "2/3 = 66.67%",
              "1/10 = 10%",
              "1/15 = 6.67%",
              "1/25 = 4%",
              "5/6 = 83.33%"
            ]
          ]
        }
      },
      {
        "id": "v1_profit_loss",
        "ch": "Ch 4.2",
        "topicTags": [
          "profit",
          "loss",
          "discount",
          "markup",
          "cp",
          "mp",
          "sp",
          "shopkeeper",
          "successive"
        ],
        "kind": "formula",
        "titleEn": "Successive %, Profit–Loss, CP/MP Bridge & Discount",
        "titleHi": "क्रमिक प्रतिशत, लाभ–हानि, CP/MP सूत्र एवं बट्टा",
        "bullets": [
          "Successive Change: Net % = x + y + (xy)/100 (negative sign for decrease/discount).",
          "Constant Product Rule (Price × Qty = Exp): Price ↑ by +a/b ⇒ reduce Qty by −a/(a+b).",
          "CP–MP–SP Bridge: CP / MP = (100 − D%) / (100 + P%) — single most powerful Profit–Loss identity!",
          "Dishonest Shopkeeper (false wt w for true W at CP): Profit % = [(W − w)/w] × 100.",
          "Equivalent Single Discount: D = d₁ + d₂ − (d₁d₂)/100 | 'Buy x get y free' ⇒ D% = [y/(x+y)] × 100."
        ],
        "trap": "Same SP Trap: Two items sold at identical SP, one at +x% profit & one at −x% loss ⇒ ALWAYS a net LOSS of x²/100 %!"
      },
      {
        "id": "v1_sici",
        "ch": "Ch 4.3",
        "topicTags": [
          "si",
          "ci",
          "simple interest",
          "compound interest",
          "installment",
          "pascal",
          "difference"
        ],
        "kind": "pattern",
        "titleEn": "SI, CI, 2/3-Yr Difference, Tree Multipliers & Solved Benchmarks",
        "titleHi": "साधारण व चक्रवृद्धि ब्याज, अंतर, किस्तें एवं हल पैटर्न",
        "bullets": [
          "SI = PRT/100; A = P(1 + RT/100). Sum becomes n times in T yrs ⇒ RT = (n − 1) × 100.",
          "CI: A = P(1 + R/100)ⁿ | Half-yearly: R/2, 2n | Quarterly: R/4, 4n.",
          "CI − SI Difference: 2 yrs: D₂ = P(R/100)² | 3 yrs: D₃ = P(R/100)² × (300 + R)/100.",
          "CI Tree Multipliers (Pascal): 2 yrs → 2:1 | 3 yrs → 3:3:1 | 4 yrs → 4:6:4:1.",
          "Equal Annual Installment (X): CI: P = X/(1+r) + X/(1+r)² + … + X/(1+r)ⁿ | SI: Debt = nX + (XR/100)[0+1+…+(n−1)]."
        ],
        "pattern": "Benchmark A: 3-yr CI−SI at 10% = ₹93 ⇒ P(0.01)(3.1) = 0.031P = 93 ⇒ P = ₹3,000 (<15 sec).\nBenchmark B: 20% discount + 20% profit ⇒ CP/MP = 80/120 = 2/3 ⇒ Markup = (3−2)/2 = 50%."
      }
    ]
  },
  {
    "id": "vol2",
    "num": 2,
    "shortEn": "Vol 2 · P&C / Stats",
    "shortHi": "भाग 2 · प्रायिकता व सांख्यिकी",
    "titleEn": "Probability, Permutations–Combinations & Statistics",
    "titleHi": "क्रमचय–संचय, प्रायिकता एवं सांख्यिकी",
    "share": "~10–12 Qs (30–36 M)",
    "color": "#7c3aed",
    "cards": [
      {
        "id": "v2_pnc_core",
        "ch": "Ch 1.1",
        "topicTags": [
          "permutation",
          "combination",
          "pnc",
          "counting",
          "circular",
          "subsets"
        ],
        "kind": "formula",
        "titleEn": "Fundamental Rules, Permutations & Combinations",
        "titleHi": "क्रमचय एवं संचय के मूल नियम",
        "bullets": [
          "AND = Multiply (m × n) | OR = Add (m + n). Order matters → Permutation; Order doesn't → Combination.",
          "Permutations: ⁿPᵣ = n!/(n−r)! | With repetition: nʳ | Alike objects (p,q,r): n!/(p!·q!·r!).",
          "Circular Permutations: (n−1)! (table/people) | (n−1)!/2 (necklace/garland, flip identical).",
          "Combinations: ⁿCᵣ = n!/[r!(n−r)!] | ⁿCᵣ = ⁿCₙ₋ᵣ | ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ | ∑ ⁿCᵣ = 2ⁿ.",
          "Non-empty subsets: 2ⁿ − 1 | Selection from alike (p of A, q of B, r distinct): (p+1)(q+1)·2ʳ − 1."
        ]
      },
      {
        "id": "v2_pnc_archetypes",
        "ch": "Ch 1.2",
        "topicTags": [
          "string method",
          "gap method",
          "stars and bars",
          "derangement",
          "diagonals",
          "handshakes",
          "grid"
        ],
        "kind": "table",
        "titleEn": "Classic MPESB Counting Archetypes (Stars & Bars, Derangements)",
        "titleHi": "प्रमुख MPESB गणना पैटर्न (स्टार्स एंड बार्स, डिरेंजमेंट)",
        "table": {
          "headers": [
            "Archetype",
            "Exact Formula / Method",
            "Quick Check"
          ],
          "rows": [
            [
              "Always Together (String)",
              "Tie k objects as 1 block ⇒ arrange (n−k+1) × internal k!",
              "(n−k+1)! × k!"
            ],
            [
              "Never Together (Gap)",
              "Arrange m others (m!) → (m+1) gaps → place k in ᵐ⁺¹Pₖ",
              "Valid for k ≥ 2!"
            ],
            [
              "Stars & Bars (Identical)",
              "n identical into r distinct: Zero ok: ⁿ⁺ʳ⁻¹Cᵣ₋₁ | Each ≥1: ⁿ⁻¹Cᵣ₋₁",
              "Non-neg vs positive int."
            ],
            [
              "Derangement (Dₙ)",
              "No item in original place: n![1 − 1/1! + 1/2! − … + (−1)ⁿ/n!]",
              "D₂=1, D₃=2, D₄=9, D₅=44"
            ],
            [
              "Geometric Counting",
              "Lines: ⁿC₂−ᵐC₂+1 | Triangles: ⁿC₃−ᵐC₃ | Diagonals: n(n−3)/2",
              "Handshakes: n(n−1)/2; Grid m×n rects: ᵐ⁺¹C₂·ⁿ⁺¹C₂"
            ]
          ]
        }
      },
      {
        "id": "v2_prob_laws",
        "ch": "Ch 2.1–2.2",
        "topicTags": [
          "probability",
          "bayes",
          "binomial",
          "conditional",
          "independent",
          "odds"
        ],
        "kind": "formula",
        "titleEn": "Probability Laws, Bayes' Theorem & Binomial Distribution",
        "titleHi": "प्रायिकता नियम, बेज़ प्रमेय एवं द्विपद बंटन",
        "bullets": [
          "Classical: P(E) = n(E)/n(S), P(Ē) = 1 − P(E) | Addition: P(A∪B) = P(A)+P(B)−P(A∩B).",
          "Three Events: P(A∪B∪C) = ∑P(A) − ∑P(A∩B) + P(A∩B∩C).",
          "Conditional: P(A|B) = P(A∩B)/P(B) | Independence iff P(A∩B) = P(A)·P(B) (NOT same as mutually exclusive!).",
          "At Least One: P(≥1) = 1 − P(none) = 1 − P(Ā)P(B̄)P(C̄) (for independent events).",
          "Odds: In favour a:b ⇒ P(E) = a/(a+b) | Against b:a ⇒ P(E) = a/(a+b).",
          "Bayes' Theorem: P(Eₖ|A) = [P(Eₖ)·P(A|Eₖ)] / [∑ P(Eᵢ)·P(A|Eᵢ)].",
          "Binomial (n, p, q=1−p): P(X=r) = ⁿCᵣ pʳ qⁿ⁻ʳ | Mean μ = np | Var σ² = npq | SD σ = √(npq)."
        ]
      },
      {
        "id": "v2_sample_space",
        "ch": "Ch 2.3",
        "topicTags": [
          "dice",
          "coins",
          "cards",
          "deck",
          "leap year",
          "sample space",
          "probability"
        ],
        "kind": "table",
        "titleEn": "Standard Sample Space Instant Lookup (Dice, Coins, Cards, Year)",
        "titleHi": "मानक प्रतिदर्श समष्टि तालिका (पासा, सिक्का, ताश, वर्ष)",
        "table": {
          "headers": [
            "Experiment",
            "n(S)",
            "Key Exam Distributions & Traps"
          ],
          "rows": [
            [
              "2 Dice Thrown",
              "36",
              "Sum 2..12 counts: 1,2,3,4,5,6,5,4,3,2,1 (peak sum 7 = 6/36 = 1/6). Doublets = 6/36."
            ],
            [
              "3 Coins Tossed",
              "8",
              "0H:1, 1H:3, 2H:3, 3H:1. For n coins: Pascal row ⁿCᵣ / 2ⁿ."
            ],
            [
              "52-Card Deck",
              "52",
              "4 suits (13 each): 26 Red, 26 Black. 12 Face cards (J,Q,K × 4); 4 Aces (NOT face cards!)."
            ],
            [
              "Leap / Non-Leap Yr",
              "7",
              "Non-leap (365=52w+1d): P(53 Sun)=1/7. Leap (366=52w+2d): P(53 Sun)=2/7."
            ]
          ]
        }
      },
      {
        "id": "v2_central_tendency",
        "ch": "Ch 3.1",
        "topicTags": [
          "mean",
          "median",
          "mode",
          "gm",
          "hm",
          "statistics",
          "central tendency",
          "empirical"
        ],
        "kind": "table",
        "titleEn": "Central Tendency: Mean, Median, Mode, GM & HM",
        "titleHi": "केंद्रीय प्रवृत्ति की माप: माध्य, माध्यिका एवं बहुलक",
        "table": {
          "headers": [
            "Measure",
            "Exact Formula",
            "Key Property / Exam Rule"
          ],
          "rows": [
            [
              "Arithmetic Mean (x̄)",
              "(∑xᵢ)/n | Grouped: (∑fᵢxᵢ)/N | Step-dev: A + h(∑fᵢuᵢ)/N",
              "∑(xᵢ − x̄) = 0 ALWAYS. Sensitive to outliers."
            ],
            [
              "Combined Mean",
              "x̄₁₂ = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)",
              "Extendable directly to k groups."
            ],
            [
              "GM & HM",
              "GM = (x₁…xₙ)^(1/n) | HM = n / ∑(1/xᵢ)",
              "AM ≥ GM ≥ HM; for 2 numbers: GM² = AM × HM."
            ],
            [
              "Median (M)",
              "Sort first! Continuous: L + [(N/2 − cf)/f] × h",
              "Unaffected by extreme outliers; convert inclusive→exclusive first!"
            ],
            [
              "Mode (Z)",
              "Continuous: L + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h",
              "Empirical Relation: Mode = 3·Median − 2·Mean."
            ]
          ]
        }
      },
      {
        "id": "v2_dispersion",
        "ch": "Ch 4.1",
        "topicTags": [
          "variance",
          "sd",
          "standard deviation",
          "range",
          "iqr",
          "qd",
          "md",
          "cv",
          "bessel"
        ],
        "kind": "formula",
        "titleEn": "Measures of Dispersion: Range, IQR, QD, Variance, SD & CV",
        "titleHi": "अपकिरण की माप: परास, प्रसरण, मानक विचलन एवं CV",
        "bullets": [
          "Range = Max − Min | Coeff of Range = (Max − Min)/(Max + Min).",
          "IQR = Q₃ − Q₁ | Quartile Deviation (QD) = (Q₃ − Q₁)/2 | Mean Deviation = (1/N)∑fᵢ|xᵢ − A|.",
          "Population Variance (σ²): (1/n)∑(xᵢ − x̄)² = [(1/n)∑xᵢ²] − x̄² (fastest computational form!).",
          "Sample Variance (s²): Divide by (n − 1) — Bessel's correction (check 'population' vs 'sample'!).",
          "Standard Deviation σ = √(σ²) | Coeff of Variation CV = (σ/x̄) × 100% (lower CV = more consistent!).",
          "First n Natural Numbers (1..n): Mean = (n+1)/2 | Variance = (n² − 1)/12 | SD = √[(n² − 1)/12]."
        ]
      },
      {
        "id": "v2_origin_scale",
        "ch": "Ch 4.2",
        "topicTags": [
          "origin",
          "scale",
          "trap",
          "variance",
          "sd",
          "mean",
          "combined variance",
          "statistics"
        ],
        "kind": "trap",
        "titleEn": "Change of Origin & Scale (y = ax + b) — #1 MPESB Stats Trap!",
        "titleHi": "मूल एवं पैमाने का परिवर्तन (y = ax + b) — #1 MPESB ट्रैप",
        "table": {
          "headers": [
            "Statistic",
            "New Value for y = ax + b",
            "Exam Memory Rule"
          ],
          "rows": [
            [
              "Mean, Median, Mode, Q₁, Q₃",
              "a·(Old) + b",
              "Affected by BOTH origin (+b) & scale (×a)."
            ],
            [
              "Range, QD, MD, SD (σ)",
              "|a|·(Old)",
              "UNAFFECTED by origin (+b); scales by |a| (always +ve!)."
            ],
            [
              "Variance (σ²)",
              "a²·(Old Variance)",
              "UNAFFECTED by origin (+b); scales by a²!"
            ],
            [
              "Combined Variance (σ₁₂²)",
              "[n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²)]/(n₁+n₂)",
              "Where d₁ = x̄₁ − x̄₁₂, d₂ = x̄₂ − x̄₁₂."
            ]
          ]
        },
        "trap": "Adding/subtracting any constant (+b) does ZERO to Range, QD, MD, SD, or Variance! Multiplying by negative a (−3) makes SD scale by |−3| = +3 and Variance by (−3)² = 9."
      },
      {
        "id": "v2_normal_corr_reg",
        "ch": "Ch 4.3",
        "topicTags": [
          "normal",
          "skewness",
          "poisson",
          "expectation",
          "correlation",
          "spearman",
          "regression",
          "bayes"
        ],
        "kind": "pattern",
        "titleEn": "Normal Curve, Poisson, Correlation, Regression & Solved Benchmarks",
        "titleHi": "सामान्य बंटन, पॉइसन, सहसंबंध, प्रतिगमन एवं हल पैटर्न",
        "bullets": [
          "Skewness: Symmetrical: Mean=Med=Mode | Right (+): Mean > Med > Mode | Left (−): Mean < Med < Mode.",
          "Normal 68–95–99.7 Rule: μ±1σ = 68.27%, μ±2σ = 95.45%, μ±3σ = 99.73%. Approx: QD ≈ (2/3)σ, MD ≈ (4/5)σ.",
          "Expectation: E(X) = ∑xᵢP(xᵢ), Var(X) = E(X²)−[E(X)]² | Poisson (λ=np): P(X=r) = e⁻λ·λʳ/r! (Mean=Var=λ).",
          "Karl Pearson r = Cov(X,Y)/(σₓσᵧ), −1 ≤ r ≤ +1. Independent of origin & positive scale (flips sign if scales differ in sign).",
          "Spearman Rank ρ = 1 − [6∑dᵢ²]/[n(n²−1)].",
          "Regression Lines: Intersect at (x̄, ȳ) | r = ±√(bᵧₓ·bₓᵧ) | bᵧₓ = r(σᵧ/σₓ) | If one coeff > 1, other MUST be < 1."
        ],
        "pattern": "Benchmark A (Origin/Scale): Var = 16, each ×(−3) then +5 ⇒ New SD = |−3|×4 = 12; New Var = 9×16 = 144.\nBenchmark B (Bayes): Bag I (3R,2B), Bag II (2R,4B), 1 Red drawn ⇒ P(I|R) = (3/5)/(3/5 + 1/3) = 9/14."
      }
    ]
  },
  {
    "id": "vol3",
    "num": 3,
    "shortEn": "Vol 3 · Mensur & Alg",
    "shortHi": "भाग 3 · क्षेत्रमिति व बीजगणित",
    "titleEn": "Mensuration (2D & 3D), Geometry & Algebra Toolkit",
    "titleHi": "क्षेत्रमिति (2D व 3D), ज्यामिति एवं बीजगणित",
    "share": "~8–10 Qs (24–30 M)",
    "color": "#059669",
    "cards": [
      {
        "id": "v3_triangles",
        "ch": "Ch 1.1",
        "topicTags": [
          "triangle",
          "mensuration",
          "2d",
          "heron",
          "equilateral",
          "inradius",
          "circumradius",
          "pythagorean",
          "triplets"
        ],
        "kind": "table",
        "titleEn": "2D Triangles (All 4 Types, r & R, Pythagorean Triplets)",
        "titleHi": "2D त्रिभुज (4 प्रकार, अंतः/परित्रिज्या एवं त्रिक)",
        "table": {
          "headers": [
            "Triangle",
            "Area, Height & Perimeter",
            "Inradius (r) & Circumradius (R)"
          ],
          "rows": [
            [
              "General (Scalene)",
              "½bh | ½ab·sinC | Heron: √[s(s−a)(s−b)(s−c)]",
              "r = Δ/s | R = abc/(4Δ)"
            ],
            [
              "Equilateral (a)",
              "h = (√3/2)a | A = (√3/4)a² = h²/√3 | P = 3a",
              "r = a/(2√3) = h/3 | R = a/√3 = 2h/3 (R:r = 2:1)"
            ],
            [
              "Right (p, b, h)",
              "p²+b²=h² | A = ½pb | Alt to hyp d = pb/h",
              "r = (p+b−h)/2 | R = h/2 (midpoint of hyp)"
            ],
            [
              "Isosceles (a,a,b)",
              "h = ½√(4a²−b²) | A = (b/4)√(4a²−b²)",
              "Triplets: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (20,21,29)"
            ]
          ]
        }
      },
      {
        "id": "v3_quads_polygons",
        "ch": "Ch 1.2",
        "topicTags": [
          "square",
          "rectangle",
          "rhombus",
          "trapezium",
          "parallelogram",
          "polygon",
          "hexagon",
          "path",
          "border"
        ],
        "kind": "table",
        "titleEn": "Quadrilaterals, Regular Polygons & Path Area Shortcuts",
        "titleHi": "चतुर्भुज, समबहुभुज एवं पथ क्षेत्रफल शॉर्टकट",
        "table": {
          "headers": [
            "Figure",
            "Area & Diagonals",
            "Perimeter / Special Rule"
          ],
          "rows": [
            [
              "Square (a)",
              "A = a² = d²/2 | d = a√2",
              "P = 4a; Inscribed r = a/2; Circum R = a/√2."
            ],
            [
              "Rectangle (l×b)",
              "A = lb | d = √(l²+b²)",
              "P = 2(l+b). Max area for fixed P is a Square."
            ],
            [
              "Parallelogram",
              "A = b×h = ab·sinθ",
              "d₁² + d₂² = 2(a² + b²)."
            ],
            [
              "Rhombus (a)",
              "A = ½d₁d₂ | 4a² = d₁² + d₂²",
              "Diagonals bisect at 90°."
            ],
            [
              "Trapezium",
              "A = ½(a+b)×h",
              "Mid-segment = (a+b)/2."
            ],
            [
              "Cyclic Quad",
              "Brahmagupta: √[(s−a)(s−b)(s−c)(s−d)]",
              "Opposite angles sum to 180°."
            ],
            [
              "Regular n-gon",
              "Hexagon: (3√3/2)a² | Octagon: 2(1+√2)a²",
              "Sum int angles = (n−2)×180°; Each ext = 360°/n."
            ]
          ]
        },
        "bullets": [
          "Path / Border Area (width w around l×b): Outside = 2w(l+b+2w) | Inside = 2w(l+b−2w) | Crossroads = w(l+b−w)."
        ]
      },
      {
        "id": "v3_circles",
        "ch": "Ch 1.3",
        "topicTags": [
          "circle",
          "semicircle",
          "sector",
          "segment",
          "annulus",
          "ring",
          "wheel",
          "tangent"
        ],
        "kind": "formula",
        "titleEn": "Circles, Semicircle Trap, Sectors, Annulus & Wheels",
        "titleHi": "वृत्त, अर्धवृत्त ट्रैप, त्रिज्यखंड, वलय एवं पहिया",
        "bullets": [
          "Circle (π ≈ 22/7): r=7 ⇒ C=44, A=154 | r=14 ⇒ C=88, A=616 | r=3.5 ⇒ C=22, A=38.5.",
          "Sector (θ°): Arc l = (θ/360)2πr | Area = (θ/360)πr² = ½lr | Perimeter = l + 2r.",
          "Segment: Area = Area(Sector) − Area(Triangle) = (θ/360)πr² − ½r²sinθ.",
          "Annulus / Ring (R, r): Area = π(R² − r²) = π(R+r)(R−r).",
          "Wheel Revolutions: Distance = N × 2πr | 3 Equal Tangent Circles gap area = r²(√3 − π/2) ≈ 0.161r²."
        ],
        "trap": "Semicircle Perimeter Trap: Perimeter = (π + 2)r = (36/7)r — NEVER forget to add the diameter 2r!"
      },
      {
        "id": "v3_3d_solids",
        "ch": "Ch 2.1",
        "topicTags": [
          "3d",
          "cube",
          "cuboid",
          "cylinder",
          "cone",
          "frustum",
          "sphere",
          "hemisphere",
          "prism",
          "pyramid",
          "volume"
        ],
        "kind": "table",
        "titleEn": "3D Mensuration Master Table (Solids, Frustum, Prism, Pyramid)",
        "titleHi": "3D क्षेत्रमिति मास्टर तालिका (ठोस, छिन्नक, प्रिज्म, पिरामिड)",
        "table": {
          "headers": [
            "3D Solid",
            "Volume (V)",
            "CSA / LSA",
            "TSA"
          ],
          "rows": [
            [
              "Cube (a)",
              "a³",
              "4a² (d = a√3)",
              "6a²"
            ],
            [
              "Cuboid (l,b,h)",
              "l·b·h",
              "2h(l+b) (4 walls)",
              "2(lb+bh+hl) | d=√(l²+b²+h²)"
            ],
            [
              "Cylinder (r,h)",
              "πr²h",
              "2πrh",
              "2πr(r+h)"
            ],
            [
              "Hollow Cyl",
              "π(R²−r²)h",
              "2π(R+r)h",
              "2π(R+r)(h+R−r)"
            ],
            [
              "Cone (r,h,l)",
              "(1/3)πr²h",
              "πrl (l=√(r²+h²))",
              "πr(r+l)"
            ],
            [
              "Frustum (R,r,h)",
              "(1/3)πh(R²+r²+Rr)",
              "π(R+r)l, l=√[h²+(R−r)²]",
              "π(R+r)l + πR² + πr²"
            ],
            [
              "Sphere (r)",
              "(4/3)πr³",
              "4πr²",
              "4πr²"
            ],
            [
              "Hemisphere (r)",
              "(2/3)πr³",
              "2πr²",
              "3πr² (flat base!)"
            ],
            [
              "Right Prism",
              "Base Area × h",
              "Base Perim × h",
              "LSA + 2·Base Area"
            ],
            [
              "Right Pyramid",
              "(1/3)·Base Area × h",
              "½·Base Perim × lₛ",
              "LSA + Base Area"
            ]
          ]
        }
      },
      {
        "id": "v3_3d_shortcuts",
        "ch": "Ch 2.2",
        "topicTags": [
          "scaling",
          "melting",
          "recasting",
          "pipe flow",
          "painted cube",
          "1:2:3",
          "3d"
        ],
        "kind": "shortcut",
        "titleEn": "3D Shortcuts: Scaling, Recasting, Pipe Flow & Painted Cube",
        "titleHi": "3D शॉर्टकट: स्केलिंग, गलाना, पाइप प्रवाह एवं रंगा घन",
        "bullets": [
          "Same Base & Height (h = r): V(Cone) : V(Hemisphere) : V(Cylinder) = 1 : 2 : 3.",
          "Scaling Law (linear × k): Perimeter × k | Surface Area × k² | Volume × k³.",
          "Melting / Recasting: Total Volume ALWAYS conserved (V_old = N × V_new); Surface Area is NOT.",
          "Pipe Flow Rate: Volume in time t = Cross-section Area × Speed × t (1 m³ = 1000 L; 1000 cm³ = 1 L).",
          "Painted Cube (n³ small cubes): 3-face = 8 (corners) | 2-face = 12(n−2) (edges) | 1-face = 6(n−2)² (faces) | 0-face = (n−2)³."
        ]
      },
      {
        "id": "v3_algebra",
        "ch": "Ch 3.1–3.2",
        "topicTags": [
          "algebra",
          "identities",
          "reciprocal",
          "quadratic",
          "linear",
          "logarithm",
          "coordinate",
          "slope"
        ],
        "kind": "pattern",
        "titleEn": "Algebra, Reciprocals, Quadratics, Logs, Coordinate & Benchmarks",
        "titleHi": "बीजगणित, द्विघात समीकरण, लघुगणक, निर्देशांक एवं हल पैटर्न",
        "bullets": [
          "(a±b)² = a²±2ab+b² | (a+b)²−(a−b)² = 4ab | a³±b³ = (a±b)(a²∓ab+b²).",
          "a³+b³+c³−3abc = ½(a+b+c)[(a−b)²+(b−c)²+(c−a)²] ⇒ If a+b+c=0 OR a=b=c, then a³+b³+c³ = 3abc!",
          "Reciprocal: x+1/x = k ⇒ x²+1/x² = k²−2, x³+1/x³ = k³−3k | x−1/x = k ⇒ x²+1/x² = k²+2, x³−1/x³ = k³+3k.",
          "Quadratic ax²+bx+c=0: α+β = −b/a, αβ = c/a, D = b²−4ac (>0 real distinct, =0 equal, <0 complex).",
          "2 Lines (a₁x+b₁y=c₁): Unique a₁/a₂ ≠ b₁/b₂ | Parallel (No sol) a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Infinite: all equal.",
          "Logs: log(mn)=log m+log n, log(m/n)=log m−log n, log(mᵏ)=k·log m, log_b(a) = log a / log b.",
          "Coordinate: Dist = √[(x₂−x₁)²+(y₂−y₁)²] | Slope m = (y₂−y₁)/(x₂−x₁) (∥: m₁=m₂; ⊥: m₁m₂=−1) | Δ Area = ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|."
        ],
        "pattern": "Benchmark A (Painted Cube 4×4×4, n=4): 1-face = 6(4−2)² = 24; Unpainted = (4−2)³ = 8.\nBenchmark B (Recasting): Sphere r=6 into Cones r=3, h=4 ⇒ N = [(4/3)π·216]/[(1/3)π·9·4] = 24 cones."
      }
    ]
  },
  {
    "id": "vol4",
    "num": 4,
    "shortEn": "Vol 4 · DI & Reas",
    "shortHi": "भाग 4 · DI व तर्कशक्ति",
    "titleEn": "Data Interpretation, Data Sufficiency & Logical Reasoning",
    "titleHi": "डेटा व्याख्या (DI), डेटा पर्याप्तता (DS) एवं तर्कशक्ति",
    "share": "~14–16 Qs (42–48 M)",
    "color": "#d97706",
    "cards": [
      {
        "id": "v4_di_toolkit",
        "ch": "Ch 1.1",
        "topicTags": [
          "di",
          "data interpretation",
          "pie chart",
          "cagr",
          "percentage",
          "fraction"
        ],
        "kind": "shortcut",
        "titleEn": "High-Speed DI Calculation Toolkit & Pie Chart Anchors",
        "titleHi": "हाई-स्पीड DI गणना टूलकिट एवं पाई चार्ट मान",
        "bullets": [
          "Base-100 / Split %: 10% (shift 1), 1% (shift 2), 5% (half of 10%). E.g. 17.5% of 840 = 84+42+21 = 147.",
          "Fraction Compare (No Division): Cross-multiply ad vs bc (or check if numerator % growth > denominator % growth).",
          "Pie Chart (360° = 100%): 1% = 3.6° | 10% = 36° | 12.5% = 45° | 15% = 54° | 20% = 72° | 25% = 90° | 30% = 108°.",
          "CAGR = (Final/Initial)^(1/n) − 1 | Simple Avg Annual Growth = [(Final−Initial)/Initial] × (100/n)."
        ],
        "trap": "% Change vs % Points Trap: Rising from 20% to 25% is +5 percentage-points, but a +25% relative increase ((25−20)/20 × 100)!"
      },
      {
        "id": "v4_di_antitrap",
        "ch": "Ch 1.2",
        "topicTags": [
          "di",
          "table",
          "stacked bar",
          "double pie",
          "caselet",
          "venn",
          "trap"
        ],
        "kind": "table",
        "titleEn": "Chart-Specific DI Anti-Trap Checklist",
        "titleHi": "चार्ट-विशिष्ट DI एंटी-ट्रैप चेकलिस्ट",
        "table": {
          "headers": [
            "DI Format",
            "Check in First 10 Seconds",
            "Classic MPESB Trap"
          ],
          "rows": [
            [
              "Tables / Missing DI",
              "Row/col totals, units (Lakhs/Cr), footnotes.",
              "Missing cell = avg × count − known cells."
            ],
            [
              "Stacked Bar / Line",
              "Does Y-axis start at 0? Cumulative vs incremental.",
              "Reading top of stacked bar instead of subtracting base!"
            ],
            [
              "Double Pie Charts",
              "Total base of Pie 1 vs Total base of Pie 2.",
              "Comparing % slices directly without scaling by totals!"
            ],
            [
              "Caselet (Paragraph)",
              "Convert prose into 2×2 table or 3-circle Venn.",
              "'Only A' vs 'A' (Total A = Only A + intersections)."
            ]
          ]
        }
      },
      {
        "id": "v4_ds_discipline",
        "ch": "Ch 1.3",
        "topicTags": [
          "ds",
          "data sufficiency",
          "elimination",
          "statements",
          "trap"
        ],
        "kind": "trap",
        "titleEn": "The 4-Step Data Sufficiency (DS) Strict Elimination Protocol",
        "titleHi": "डेटा पर्याप्तता (DS) का 4-चरणीय नियम",
        "bullets": [
          "Step 1: Evaluate Statement I completely ALONE (cover Stmt II). Does it yield ONE unique answer?",
          "Step 2: Wipe memory clean; evaluate Statement II completely ALONE.",
          "Step 3: Combine I + II ONLY if NEITHER works alone.",
          "Step 4a: On Yes/No Qs, a definite 'NO' IS sufficient (insufficient = sometimes Yes, sometimes No).",
          "Step 4b: Never assume positive integers unless stated (check 0, negative, fractions: x²=9 ⇒ x=±3 is NOT unique!).",
          "Step 4c: Never solve full arithmetic if you can prove uniqueness!"
        ],
        "trap": "NEVER carry over information from Statement I while testing Statement II alone!"
      },
      {
        "id": "v4_syllogism_cr",
        "ch": "Ch 2.1",
        "topicTags": [
          "syllogism",
          "only a few",
          "either or",
          "critical reasoning",
          "assumption",
          "conclusion",
          "course of action"
        ],
        "kind": "table",
        "titleEn": "Syllogisms Validity Table, Either–Or & Critical Reasoning",
        "titleHi": "न्याय निगमन (Syllogism), या–तो नियम एवं तार्किक निष्कर्ष",
        "table": {
          "headers": [
            "Statement",
            "Meaning",
            "Guaranteed Valid & Possibility Rules"
          ],
          "rows": [
            [
              "All A are B (A)",
              "A ⊆ B",
              "Valid: Some B are A; Some A are B. Invalid: All B are A (only possibility)."
            ],
            [
              "No A is B (E)",
              "A ∩ B = ∅",
              "Valid: No B is A; Some A are not B. Zero overlap."
            ],
            [
              "Some A are B (I)",
              "A ∩ B ≠ ∅",
              "Valid: Some B are A. Note: 'All A are B' is STILL a valid possibility!"
            ],
            [
              "Some A are not B (O)",
              "A − B ≠ ∅",
              "No direct converse! 'Some B are not A' does NOT follow."
            ],
            [
              "Only A are B",
              "All B are A",
              "B CANNOT intersect with ANY third set C!"
            ],
            [
              "Only a few A are B",
              "Some A are B + Some not",
              "'All A are B' is FALSE; 'All B are A' is a valid possibility."
            ]
          ]
        },
        "bullets": [
          "Either–Or Conditions: Both conclusions individually doubtful + same Subject & Predicate + valid pair: (Some + No) or (Some + Some Not) or (All + Some Not). NEVER (All + No)!",
          "Critical Reasoning: Assumption (reject 'only/always/all/never') | Conclusion (100% from text, zero outside GK) | Strong Argument (facts/proportional) | Course of Action (practical, doesn't create worse problem)."
        ]
      },
      {
        "id": "v4_clocks",
        "ch": "Ch 3.1",
        "topicTags": [
          "clock",
          "angle",
          "mirror",
          "water image",
          "overlap",
          "right angle"
        ],
        "kind": "formula",
        "titleEn": "Clocks: Exact Angle, Overlap, Mirror & Water Image",
        "titleHi": "घड़ी: कोण, अतिव्यापन, दर्पण एवं जल प्रतिबिंब",
        "bullets": [
          "Speeds: Minute hand = 6°/min | Hour hand = 0.5°/min | Relative = 5.5°/min = (11/2)°/min.",
          "Angle at H:M: θ = |30H − 5.5M| (Reflex = 360° − θ; take smaller unless reflex asked).",
          "Time for angle θ° between H & H+1: M = (2/11) × (30H ± θ).",
          "Overlap (0°): Every 65 5/11 min (11× in 12h; 22× in 24h) | Opposite (180°): 11× in 12h | Right Angle (90°): 22× in 12h (44× in 24h).",
          "Mirror Image: Subtract from 11:60 (or 23:60 for 12:xx) | Water Image: Subtract from 18:30 (or 17:90)."
        ]
      },
      {
        "id": "v4_calendars",
        "ch": "Ch 3.2",
        "topicTags": [
          "calendar",
          "leap year",
          "odd days",
          "century",
          "repetition",
          "1947"
        ],
        "kind": "shortcut",
        "titleEn": "Calendars: Leap Year, Century Odd Days & Repetition",
        "titleHi": "कैलेंडर: लीप वर्ष, शताब्दी विषम दिन एवं पुनरावृत्ति",
        "bullets": [
          "Leap Year: Non-century ÷ 4; Century MUST be ÷ 400 (1900 = NOT leap; 2000 = Leap).",
          "Odd Days (Rem ÷ 7): Ordinary yr (365) = 1 | Leap yr (366) = 2.",
          "Century Odd Days: 100 yrs = 5 (Fri) | 200 yrs = 3 (Wed) | 300 yrs = 1 (Mon) | 400 yrs = 0 (Sun).",
          "Calendar Repetition (Year ÷ 4): Rem 0 (Leap) → +28 yrs | Rem 1 → +6 yrs | Rem 2 or 3 → +11 yrs (check across non-leap century like 1900)."
        ],
        "trap": "Last day of a century can ONLY be Sun, Mon, Wed, or Fri — NEVER Tue, Thu, or Sat!"
      },
      {
        "id": "v4_dir_blood_seat",
        "ch": "Ch 3.3",
        "topicTags": [
          "direction",
          "shadow",
          "blood relation",
          "seating",
          "ranking",
          "overlap"
        ],
        "kind": "shortcut",
        "titleEn": "Directions, Morning/Evening Shadows, Blood Relations & Seating",
        "titleHi": "दिशा, परछाईं, रक्त संबंध, बैठक व्यवस्था एवं क्रम",
        "bullets": [
          "Directions: R = 90° CW, L = 90° ACW. Cancel opposite turns (L+R=0) & distances (N−S, E−W) before √(Δx²+Δy²).",
          "Shadows: Morning (Sun East → Shadow West): Facing N → Left, Facing S → Right. Evening (Sun West → Shadow East): Facing N → Right, Facing S → Left.",
          "Blood Relations: Male (+), Female (−), Couple (⇔), Siblings (—). NEVER assume gender from a person's name!",
          "Circular Seating: Facing Centre ⇒ Right = Anticlockwise, Left = Clockwise. Facing Outside ⇒ reverses!",
          "Ranking: Total = L + R − 1 | Overlap (L + R > Total): Between = (L + R) − Total − 2."
        ]
      },
      {
        "id": "v4_series_dice_fig",
        "ch": "Ch 4",
        "topicTags": [
          "number series",
          "ejoty",
          "coding",
          "inequalities",
          "dice",
          "counting figures",
          "clock",
          "calendar"
        ],
        "kind": "pattern",
        "titleEn": "Number Series, EJOTY, Inequalities, Dice, Figure Counting & Benchmarks",
        "titleHi": "श्रृंखला, कोडिंग, असमानता, पासा, आकृति गणना एवं हल पैटर्न",
        "bullets": [
          "Number Series 5-Sec Diagnostic: (1) 1st/2nd diffs; (2) ×n ± k or n²±n / n³±n; (3) Alternating twin series; (4) Primes or Fibonacci.",
          "Alphabet (EJOTY): E=5, J=10, O=15, T=20, Y=25. Opposite letter pairs ALWAYS sum to 27 (A+Z=27, M+N=27).",
          "Coded Inequalities: Priority > beats ≥ beats = (and < beats ≤ beats =). Opposite signs ⇒ No definite relation (check Either–Or for all 3: >, <, =).",
          "Dice Rules: Standard (opp sum = 7) | 1 Common Face: go clockwise from common face → aligned are opposite | 2 Common Faces: remaining 2 are opposite | Net: alternate in straight line = opposite.",
          "Counting Figures: Triangle (k base parts, h horizontal cuts) = h·k(k+1)/2 | Square diagonals (k parts at centre) = 2k | Squares in n×n = ∑i²; in m×n = mn+(m−1)(n−1)+…."
        ],
        "pattern": "Benchmark A (Clock 3:40): |30(3) − 5.5(40)| = |90 − 220| = 130°.\nBenchmark B (15 Aug 1947): 1946 = 1600(0)+300(1)+46(11L+35O=57≡1) ⇒ 2 odd days; Jan–Aug 15 = 31 ≡ 3 odd days; Total = 5 ⇒ Friday!"
      }
    ]
  }
];
  var FLASHCARDS = [
  {
    "id": "fc_v1_01",
    "vol": "vol1",
    "ch": "Ch 1.1",
    "tag": "Formula",
    "q": "What is the form of every prime > 3, and how do you test if n is prime?",
    "a": "Every prime > 3 is 6k ± 1 (converse not always true, e.g. 25). To test n, check divisibility by all primes p ≤ √n."
  },
  {
    "id": "fc_v1_02",
    "vol": "vol1",
    "ch": "Ch 1.1",
    "tag": "Trap",
    "q": "Fast divisibility shortcut for 8, 11, and 7·11·13 (abcabc)?",
    "a": "• 8: If 100s digit is odd, add 4 to last 2 digits & check ÷8.\n• 11: |(Odd-place sum) − (Even-place sum)| = 0 or ±11k (check BOTH!).\n• 7×11×13 = 1001 ⇒ any abcabc is ALWAYS ÷ by 7, 11, 13."
  },
  {
    "id": "fc_v1_03",
    "vol": "vol1",
    "ch": "Ch 1.2",
    "tag": "Formula",
    "q": "For N = p₁ᵃ·p₂ᵇ·p₃ᶜ, give Total Factors τ(N), Odd Factors, Even Factors, and Trailing Zeroes in n!",
    "a": "• Total: (a+1)(b+1)(c+1) | Odd: drop power of 2 | Even: a(b+1)(c+1).\n• Trailing zeroes in n! (Legendre): ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …"
  },
  {
    "id": "fc_v1_04",
    "vol": "vol1",
    "ch": "Ch 1.2",
    "tag": "Shortcut",
    "q": "Unit Digit Cyclicity periods for {0,1,5,6}, {4,9}, and {2,3,7,8}?",
    "a": "• {0,1,5,6}: Period 1 (unchanged).\n• {4,9}: Period 2 (4ᵒᵈᵈ→4, 4ᵉᵛᵉⁿ→6; 9ᵒᵈᵈ→9, 9ᵉᵛᵉⁿ→1).\n• {2,3,7,8}: Period 4 (divide exponent by 4; rem 0 ⇒ power 4)."
  },
  {
    "id": "fc_v1_05",
    "vol": "vol1",
    "ch": "Ch 1.2",
    "tag": "Formula",
    "q": "HCF & LCM of Fractions, and 'Same Remainder r' vs 'Constant Diff d'?",
    "a": "• HCF = HCF(Num)/LCM(Den) | LCM = LCM(Num)/HCF(Den).\n• Same rem r: k·LCM + r | Constant diff d = a−r: k·LCM − d."
  },
  {
    "id": "fc_v1_06",
    "vol": "vol1",
    "ch": "Ch 1.3",
    "tag": "Formula",
    "q": "State Fermat's Little, Euler's Totient, and Wilson's Remainder Theorems.",
    "a": "• Fermat (p prime): aᵖ⁻¹ ≡ 1 (mod p).\n• Euler (gcd=1): a^φ(n) ≡ 1 (mod n), φ(n)=n∏(1−1/pᵢ).\n• Wilson (p prime): (p−1)! ≡ −1 (mod p)."
  },
  {
    "id": "fc_v1_07",
    "vol": "vol1",
    "ch": "Ch 1.3",
    "tag": "Trap",
    "q": "Why is 142857 (1/7) a special MPESB 2026 cyclic number?",
    "a": "Multiplying 142857 by 1, 2, 3, 4, 5, 6 gives cyclic permutations (digit sum = 27); multiplying by 7 gives 999999!"
  },
  {
    "id": "fc_v1_08",
    "vol": "vol1",
    "ch": "Ch 1.4",
    "tag": "Formula",
    "q": "Special Sums: ∑n, ∑n², ∑n³, first n odds, first n evens, and Infinite GP?",
    "a": "• ∑n = n(n+1)/2 | ∑n² = n(n+1)(2n+1)/6 | ∑n³ = [n(n+1)/2]².\n• First n odds = n² | First n evens = n(n+1) | S∞ = a/(1−r) for |r|<1."
  },
  {
    "id": "fc_v1_09",
    "vol": "vol1",
    "ch": "Ch 2",
    "tag": "Trap",
    "q": "ALLIGATION SIGN-CHECK TRAP: What ratio does Alligation ALWAYS yield?",
    "a": "The ratio of the DENOMINATORS of the averaged quantities!\nSpeed (km/hr) → ratio of TIMES; Profit% (P/CP) → ratio of COST PRICES; Marks/student → ratio of STUDENTS."
  },
  {
    "id": "fc_v1_10",
    "vol": "vol1",
    "ch": "Ch 2",
    "tag": "Formula",
    "q": "Repeated Replacement formula (removing x from V, n times)?",
    "a": "Pure Left = V × (1 − x/V)ⁿ.\nFor varying removals x₁, x₂, x₃: V(1 − x₁/V)(1 − x₂/V)(1 − x₃/V)."
  },
  {
    "id": "fc_v1_11",
    "vol": "vol1",
    "ch": "Ch 3.1",
    "tag": "Shortcut",
    "q": "Time & Work: If A takes T+x and B takes T+y alone, what is T? Plus Pipes alternate-hour trap?",
    "a": "• T = √(xy).\n• Pipes Alternate-Hour Trap: Stop 1 cycle BEFORE full so the filling pipe finishes on its own turn (emptying pipe = negative efficiency)."
  },
  {
    "id": "fc_v1_12",
    "vol": "vol1",
    "ch": "Ch 3.2",
    "tag": "Formula",
    "q": "TSD: km/h ↔ m/s, Average Speed (equal dist), and Late/Early Arrival distance?",
    "a": "• 1 km/h = 5/18 m/s | 1 m/s = 18/5 km/h.\n• Equal dist Avg Speed = 2v₁v₂/(v₁+v₂).\n• Late/Early: D = [v₁v₂/|v₁−v₂|] × Δt (Late+Early: add Δt; Both Late: subtract)."
  },
  {
    "id": "fc_v1_13",
    "vol": "vol1",
    "ch": "Ch 3.2",
    "tag": "Shortcut",
    "q": "TSD: Boats round-trip time, Circular track distinct meet points, and Meeting After Crossing?",
    "a": "• Boats round-trip: T = 2Bd/(B²−S²).\n• Circular track (reduced a:b): Opposite = a+b pts; Same = |a−b| pts.\n• After crossing (t₁, t₂): vA/vB = √(t₂/t₁); meeting time = √(t₁t₂)."
  },
  {
    "id": "fc_v1_14",
    "vol": "vol1",
    "ch": "Ch 4.1",
    "tag": "Shortcut",
    "q": "Instant % values for 1/7, 1/8, 1/12, 1/16, 3/8, 4/7, and 5/6?",
    "a": "1/7 = 14.28% | 1/8 = 12.5% | 1/12 = 8.33% | 1/16 = 6.25% | 3/8 = 37.5% | 4/7 = 57.14% | 5/6 = 83.33%."
  },
  {
    "id": "fc_v1_15",
    "vol": "vol1",
    "ch": "Ch 4.2",
    "tag": "Shortcut",
    "q": "Constant Product Rule & 'Buy x Get y Free' Discount %?",
    "a": "• Price ↑ by +a/b ⇒ reduce Qty by −a/(a+b) to keep Expenditure constant.\n• Buy x get y free ⇒ Discount % = [y/(x+y)] × 100."
  },
  {
    "id": "fc_v1_16",
    "vol": "vol1",
    "ch": "Ch 4.2",
    "tag": "Formula",
    "q": "What is the CP–MP–SP Bridge (single most powerful Profit–Loss identity)?",
    "a": "CP / MP = (100 − D%) / (100 + P%).\nExample: 20% disc + 20% profit ⇒ CP/MP = 80/120 = 2/3 ⇒ Markup = 50%."
  },
  {
    "id": "fc_v1_17",
    "vol": "vol1",
    "ch": "Ch 4.2",
    "tag": "Trap",
    "q": "Same SP Trap (+x% profit on one, −x% loss on other) & Dishonest Shopkeeper formula?",
    "a": "• Same SP Trap: ALWAYS a net LOSS = x²/100 %.\n• Dishonest Shopkeeper (false wt w for true W at CP): Profit % = [(W − w)/w] × 100."
  },
  {
    "id": "fc_v1_18",
    "vol": "vol1",
    "ch": "Ch 4.3",
    "tag": "Formula",
    "q": "2-Year and 3-Year (CI − SI) Difference formulas + CI Tree Multipliers?",
    "a": "• 2 yrs: D₂ = P(R/100)² | 3 yrs: D₃ = P(R/100)² × (300 + R)/100.\n• CI Tree Multipliers (Pascal): 2y → 2:1 | 3y → 3:3:1 | 4y → 4:6:4:1."
  },
  {
    "id": "fc_v2_01",
    "vol": "vol2",
    "ch": "Ch 1.1",
    "tag": "Formula",
    "q": "Circular Permutations (table vs necklace) & Non-empty Subsets?",
    "a": "• Table (distinct CW/ACW): (n − 1)! | Necklace/Garland (flip same): (n − 1)!/2.\n• Non-empty subsets: 2ⁿ − 1 | From alike (p, q, r distinct): (p+1)(q+1)·2ʳ − 1."
  },
  {
    "id": "fc_v2_02",
    "vol": "vol2",
    "ch": "Ch 1.2",
    "tag": "Shortcut",
    "q": "Always Together (String Method) vs Never Together (Gap Method)?",
    "a": "• String: Tie k as 1 block ⇒ (n−k+1)! × k!.\n• Gap: Arrange m others (m!) → creates (m+1) gaps → place k in ᵐ⁺¹Pₖ (valid for k ≥ 2!)."
  },
  {
    "id": "fc_v2_03",
    "vol": "vol2",
    "ch": "Ch 1.2",
    "tag": "Formula",
    "q": "Stars & Bars: Distribute n identical items into r distinct boxes (zero allowed vs ≥1 each)?",
    "a": "• Zero allowed (non-negative): ⁿ⁺ʳ⁻¹Cᵣ₋₁.\n• Each box ≥ 1 (positive integers): ⁿ⁻¹Cᵣ₋₁."
  },
  {
    "id": "fc_v2_04",
    "vol": "vol2",
    "ch": "Ch 1.2",
    "tag": "Shortcut",
    "q": "Memorize Derangement values D₂, D₃, D₄, and D₅!",
    "a": "D₂ = 1 | D₃ = 2 | D₄ = 9 | D₅ = 44.\nFormula: Dₙ = n![1 − 1/1! + 1/2! − … + (−1)ⁿ/n!]."
  },
  {
    "id": "fc_v2_05",
    "vol": "vol2",
    "ch": "Ch 1.2",
    "tag": "Formula",
    "q": "Diagonals of n-gon, Handshakes, and Rectangles in an m×n Grid?",
    "a": "• Diagonals = n(n−3)/2 | Handshakes = n(n−1)/2.\n• Rectangles in m×n grid = ᵐ⁺¹C₂ × ⁿ⁺¹C₂.\n• Lines (m collinear): ⁿC₂ − ᵐC₂ + 1 | Triangles: ⁿC₃ − ᵐC₃."
  },
  {
    "id": "fc_v2_06",
    "vol": "vol2",
    "ch": "Ch 2.1",
    "tag": "Trap",
    "q": "Independence vs Mutually Exclusive, and P(at least one succeeds)?",
    "a": "• Independent iff P(A∩B) = P(A)·P(B) | Mutually Exclusive means P(A∩B) = 0 (NOT the same!).\n• P(at least one) = 1 − P(none) = 1 − P(Ā)·P(B̄)·P(C̄)."
  },
  {
    "id": "fc_v2_07",
    "vol": "vol2",
    "ch": "Ch 2.2",
    "tag": "Formula",
    "q": "Bayes' Theorem and Binomial Distribution (P(X=r), Mean, Variance, SD)?",
    "a": "• Bayes: P(Eₖ|A) = [P(Eₖ)·P(A|Eₖ)] / [∑ P(Eᵢ)·P(A|Eᵢ)].\n• Binomial: P(X=r) = ⁿCᵣ pʳ qⁿ⁻ʳ | Mean = np | Var = npq | SD = √(npq)."
  },
  {
    "id": "fc_v2_08",
    "vol": "vol2",
    "ch": "Ch 2.3",
    "tag": "Trap",
    "q": "2 Dice peak sum, 52-Card Face Cards Trap, and P(53 Sundays) in Leap vs Non-Leap year?",
    "a": "• 2 Dice: Sum 7 is peak (6/36 = 1/6); Doublets = 6/36.\n• 52 Cards: 12 Face cards (J,Q,K × 4); 4 Aces are NOT face cards!\n• 53 Sundays: Non-leap = 1/7 | Leap = 2/7."
  },
  {
    "id": "fc_v2_09",
    "vol": "vol2",
    "ch": "Ch 3.1",
    "tag": "Formula",
    "q": "Empirical Relation (Mean, Median, Mode) & AM–GM–HM relation?",
    "a": "• Mode = 3·Median − 2·Mean.\n• AM ≥ GM ≥ HM; for 2 numbers: GM² = AM × HM.\n• Sum of deviations from Mean ∑(xᵢ − x̄) = 0 ALWAYS."
  },
  {
    "id": "fc_v2_10",
    "vol": "vol2",
    "ch": "Ch 3.1",
    "tag": "Formula",
    "q": "Continuous Grouped Median & Mode formulas (plus class-interval trap)?",
    "a": "• Median = L + [(N/2 − cf)/f] × h | Mode = L + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.\n• Trap: Always convert inclusive classes to exclusive first!"
  },
  {
    "id": "fc_v2_11",
    "vol": "vol2",
    "ch": "Ch 4.1",
    "tag": "Trap",
    "q": "Population Variance vs Sample Variance (Bessel's correction) & Coefficient of Variation (CV)?",
    "a": "• Population σ² = [(1/n)∑xᵢ²] − x̄² (divide by n).\n• Sample s²: divide by (n − 1)!\n• CV = (σ/x̄) × 100% — LOWER CV means MORE consistent."
  },
  {
    "id": "fc_v2_12",
    "vol": "vol2",
    "ch": "Ch 4.1",
    "tag": "Shortcut",
    "q": "Mean, Variance, and SD of first n natural numbers (1, 2, …, n)?",
    "a": "Mean = (n + 1)/2 | Variance = (n² − 1)/12 | SD = √[(n² − 1)/12]."
  },
  {
    "id": "fc_v2_13",
    "vol": "vol2",
    "ch": "Ch 4.2",
    "tag": "Trap",
    "q": "#1 MPESB STATS TRAP: If y = ax + b, how do Mean, SD, and Variance change?",
    "a": "• Mean/Median/Mode/Q₁/Q₃: a·(Old) + b (both origin & scale).\n• Range/QD/MD/SD: |a|·(Old) (NO origin effect, always +ve!).\n• Variance: a²·(Old Variance) (NO origin effect!)."
  },
  {
    "id": "fc_v2_14",
    "vol": "vol2",
    "ch": "Ch 4.2",
    "tag": "Formula",
    "q": "Combined Variance (σ₁₂²) formula for two groups?",
    "a": "σ₁₂² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)] / (n₁ + n₂), where d₁ = x̄₁ − x̄₁₂ and d₂ = x̄₂ − x̄₁₂."
  },
  {
    "id": "fc_v2_15",
    "vol": "vol2",
    "ch": "Ch 4.3",
    "tag": "Formula",
    "q": "Normal Curve 68–95–99.7 Rule, QD/MD approximations, & Skewness order?",
    "a": "• μ±1σ: 68.27% | μ±2σ: 95.45% | μ±3σ: 99.73% | QD ≈ (2/3)σ, MD ≈ (4/5)σ.\n• Right (+ve) Skew: Mean > Med > Mode | Left (−ve) Skew: Mean < Med < Mode."
  },
  {
    "id": "fc_v2_16",
    "vol": "vol2",
    "ch": "Ch 4.3",
    "tag": "Formula",
    "q": "Poisson Distribution, Spearman Rank ρ, and Regression Lines key identities?",
    "a": "• Poisson (Mean=Var=λ): P(X=r) = e⁻λ·λʳ/r! | Spearman ρ = 1 − [6∑dᵢ²]/[n(n²−1)].\n• Regression: intersect at (x̄,ȳ); r = ±√(bᵧₓ·bₓᵧ); if one coeff > 1, other MUST be < 1."
  },
  {
    "id": "fc_v3_01",
    "vol": "vol3",
    "ch": "Ch 1.1",
    "tag": "Formula",
    "q": "Equilateral Triangle (side a): Height, Area, Inradius r, Circumradius R?",
    "a": "h = (√3/2)a | Area = (√3/4)a² = h²/√3 | r = a/(2√3) = h/3 | R = a/√3 = 2h/3 (R : r = 2 : 1)."
  },
  {
    "id": "fc_v3_02",
    "vol": "vol3",
    "ch": "Ch 1.1",
    "tag": "Shortcut",
    "q": "Right Triangle (p,b,h): r, R, altitude to hypotenuse, & 6 Pythagorean Triplets?",
    "a": "• r = (p+b−h)/2 | R = h/2 | Altitude d = pb/h.\n• Triplets: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (20,21,29)."
  },
  {
    "id": "fc_v3_03",
    "vol": "vol3",
    "ch": "Ch 1.2",
    "tag": "Formula",
    "q": "Rhombus, Trapezium, Regular Hexagon, and Regular n-gon interior/exterior angles?",
    "a": "• Rhombus: A = ½d₁d₂, 4a² = d₁²+d₂² | Trapezium: ½(a+b)h.\n• Regular Hexagon: (3√3/2)a² | Int angle sum = (n−2)×180°; Each ext = 360°/n."
  },
  {
    "id": "fc_v3_04",
    "vol": "vol3",
    "ch": "Ch 1.2",
    "tag": "Shortcut",
    "q": "Path / Border Area (width w) around rectangle l×b: Outside, Inside, Crossroads?",
    "a": "• Outside: 2w(l + b + 2w) | Inside: 2w(l + b − 2w) | Crossroads: w(l + b − w)."
  },
  {
    "id": "fc_v3_05",
    "vol": "vol3",
    "ch": "Ch 1.3",
    "tag": "Shortcut",
    "q": "Instant Circle values (π = 22/7) for r = 3.5, 7, and 14?",
    "a": "• r = 3.5 ⇒ C = 22, A = 38.5\n• r = 7 ⇒ C = 44, A = 154\n• r = 14 ⇒ C = 88, A = 616."
  },
  {
    "id": "fc_v3_06",
    "vol": "vol3",
    "ch": "Ch 1.3",
    "tag": "Trap",
    "q": "Semicircle Perimeter Trap & 3 Equal Tangent Circles enclosed gap area?",
    "a": "• Semicircle Perimeter = (π + 2)r = (36/7)r (NEVER forget the diameter 2r!).\n• 3 Equal Tangent Circles gap = r²(√3 − π/2) ≈ 0.161r²."
  },
  {
    "id": "fc_v3_07",
    "vol": "vol3",
    "ch": "Ch 1.3",
    "tag": "Formula",
    "q": "Sector (θ°), Segment, Annulus (Ring), and Wheel Revolutions?",
    "a": "• Sector: l = (θ/360)2πr, A = ½lr, P = l + 2r.\n• Segment: A(Sector) − ½r²sinθ | Annulus: π(R²−r²) | Wheel: Dist = N × 2πr."
  },
  {
    "id": "fc_v3_08",
    "vol": "vol3",
    "ch": "Ch 2.1",
    "tag": "Formula",
    "q": "Frustum of a Cone (R, r, h): Volume, Slant Height l, CSA, and TSA?",
    "a": "• V = (1/3)πh(R² + r² + Rr) | l = √[h² + (R − r)²].\n• CSA = π(R + r)l | TSA = π(R + r)l + πR² + πr²."
  },
  {
    "id": "fc_v3_09",
    "vol": "vol3",
    "ch": "Ch 2.1",
    "tag": "Trap",
    "q": "Hemisphere CSA vs TSA Trap, and Right Prism vs Right Pyramid Volume?",
    "a": "• Hemisphere: V = (2/3)πr³, CSA = 2πr², TSA = 3πr² (includes flat circular base!).\n• Prism: V = Base Area × h | Pyramid: V = (1/3) × Base Area × h."
  },
  {
    "id": "fc_v3_10",
    "vol": "vol3",
    "ch": "Ch 2.2",
    "tag": "Shortcut",
    "q": "Same Base & Height (h=r) Volume Ratio of Cone : Hemisphere : Cylinder?",
    "a": "V(Cone) : V(Hemisphere) : V(Cylinder) = 1 : 2 : 3!"
  },
  {
    "id": "fc_v3_11",
    "vol": "vol3",
    "ch": "Ch 2.2",
    "tag": "Shortcut",
    "q": "3D Scaling Law (linear × k), Melting/Recasting rule, and Pipe Flow units?",
    "a": "• Scaling: Perimeter × k | Surface Area × k² | Volume × k³.\n• Recasting: Volume ALWAYS conserved (V_old = N·V_new); SA NOT conserved.\n• Pipe Flow: Area × Speed × t (1 m³ = 1000 L; 1000 cm³ = 1 L)."
  },
  {
    "id": "fc_v3_12",
    "vol": "vol3",
    "ch": "Ch 2.2",
    "tag": "Formula",
    "q": "Painted Cube cut into n³ small cubes: 3-face, 2-face, 1-face, and 0-face counts?",
    "a": "• 3-face (corners) = 8\n• 2-face (edges) = 12(n − 2)\n• 1-face (faces) = 6(n − 2)²\n• 0-face (unpainted) = (n − 2)³."
  },
  {
    "id": "fc_v3_13",
    "vol": "vol3",
    "ch": "Ch 3.1",
    "tag": "Formula",
    "q": "When does a³ + b³ + c³ = 3abc? Plus Reciprocal Shortcuts for x ± 1/x = k?",
    "a": "• a³+b³+c³ = 3abc iff a+b+c = 0 OR a = b = c.\n• x+1/x = k ⇒ x²+1/x² = k²−2, x³+1/x³ = k³−3k.\n• x−1/x = k ⇒ x²+1/x² = k²+2, x³−1/x³ = k³+3k."
  },
  {
    "id": "fc_v3_14",
    "vol": "vol3",
    "ch": "Ch 3.2",
    "tag": "Formula",
    "q": "Quadratic roots sum/product & 2 Linear Equations (Unique, Parallel, Infinite)?",
    "a": "• Quadratic: α+β = −b/a, αβ = c/a, D = b²−4ac.\n• 2 Lines: Unique a₁/a₂ ≠ b₁/b₂ | Parallel (No sol) a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Infinite: all equal."
  },
  {
    "id": "fc_v3_15",
    "vol": "vol3",
    "ch": "Ch 3.2",
    "tag": "Formula",
    "q": "Log base change, Coordinate Slope (Parallel vs Perp), and Triangle Area?",
    "a": "• log_b(a) = log a / log b.\n• Parallel: m₁ = m₂ | Perpendicular: m₁m₂ = −1.\n• Δ Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|."
  },
  {
    "id": "fc_v4_01",
    "vol": "vol4",
    "ch": "Ch 1.1",
    "tag": "Trap",
    "q": "% Change vs % Points Trap: What is the change from 20% to 25%?",
    "a": "It is a +5 percentage-point rise, but a +25% relative increase ((25−20)/20 × 100). Never confuse the two!"
  },
  {
    "id": "fc_v4_02",
    "vol": "vol4",
    "ch": "Ch 1.1",
    "tag": "Shortcut",
    "q": "Pie Chart Degree Anchors: 1%, 10%, 12.5%, 15%, 20%, 25%, 30%?",
    "a": "1% = 3.6° | 10% = 36° | 12.5% = 45° | 15% = 54° | 20% = 72° | 25% = 90° | 30% = 108°."
  },
  {
    "id": "fc_v4_03",
    "vol": "vol4",
    "ch": "Ch 1.2",
    "tag": "Trap",
    "q": "Classic MPESB Traps in Stacked Bar Charts & Double Pie Charts?",
    "a": "• Stacked Bar: Don't read top of segment as its value — subtract the base!\n• Double Pie: Never compare % slices directly without scaling by each pie's total base!"
  },
  {
    "id": "fc_v4_04",
    "vol": "vol4",
    "ch": "Ch 1.3",
    "tag": "Trap",
    "q": "Data Sufficiency (DS): Is a definite 'NO' sufficient? What about x² = 9?",
    "a": "• Definite 'NO' IS SUFFICIENT (insufficient = sometimes Yes, sometimes No).\n• x² = 9 ⇒ x = ±3 is NOT unique unless positive is stated!\n• Never mix Statement I into Statement II when testing II alone."
  },
  {
    "id": "fc_v4_05",
    "vol": "vol4",
    "ch": "Ch 2.1",
    "tag": "Trap",
    "q": "Syllogisms: Exact meaning of 'Only A are B' and 'Only a few A are B'?",
    "a": "• 'Only A are B' = All B are A, AND B cannot intersect any third set C!\n• 'Only a few A are B' = Some A are B + Some A are NOT B ('All A are B' is FALSE; 'All B are A' is a valid possibility)."
  },
  {
    "id": "fc_v4_06",
    "vol": "vol4",
    "ch": "Ch 2.1",
    "tag": "Trap",
    "q": "Complementary ('Either–Or') valid pairs in Syllogisms — which pair is NEVER Either–Or?",
    "a": "Valid pairs (both doubtful, same Subj & Pred): (Some + No), (Some + Some Not), (All + Some Not).\nNEVER apply Either–Or to (All + No)!"
  },
  {
    "id": "fc_v4_07",
    "vol": "vol4",
    "ch": "Ch 3.1",
    "tag": "Formula",
    "q": "Clock Angle at H:M, Time for angle θ°, and Exact Overlap Period?",
    "a": "• Angle θ = |30H − 5.5M| (Reflex = 360° − θ).\n• Time: M = (2/11)(30H ± θ).\n• Overlap every 65 5/11 minutes."
  },
  {
    "id": "fc_v4_08",
    "vol": "vol4",
    "ch": "Ch 3.1",
    "tag": "Shortcut",
    "q": "Clock 12h/24h counts (0°, 180°, 90°) + Mirror & Water Image shortcuts?",
    "a": "• 0° & 180°: 11× in 12h (22× in 24h) | 90°: 22× in 12h (44× in 24h).\n• Mirror: subtract from 11:60 (or 23:60) | Water: subtract from 18:30 (or 17:90)."
  },
  {
    "id": "fc_v4_09",
    "vol": "vol4",
    "ch": "Ch 3.2",
    "tag": "Trap",
    "q": "Century Odd Days (100, 200, 300, 400 yrs) & which days can NEVER end a century?",
    "a": "• 100y=5 (Fri) | 200y=3 (Wed) | 300y=1 (Mon) | 400y=0 (Sun).\n• Last day of a century can NEVER be Tue, Thu, or Sat! (Also 1900 = NOT leap; 2000 = Leap)."
  },
  {
    "id": "fc_v4_10",
    "vol": "vol4",
    "ch": "Ch 3.2",
    "tag": "Shortcut",
    "q": "Calendar Repetition Shortcut (divide year by 4)?",
    "a": "• Rem 0 (Leap): +28 yrs | Rem 1: +6 yrs | Rem 2 or 3: +11 yrs.\n(Check carefully across non-leap century boundaries like 1900.)"
  },
  {
    "id": "fc_v4_11",
    "vol": "vol4",
    "ch": "Ch 3.3",
    "tag": "Shortcut",
    "q": "Morning vs Evening Shadow Rule (Facing North vs Facing South)?",
    "a": "• Morning (Sun East → Shadow West): Facing N ⇒ shadow LEFT; Facing S ⇒ shadow RIGHT.\n• Evening (Sun West → Shadow East): Facing N ⇒ shadow RIGHT; Facing S ⇒ shadow LEFT."
  },
  {
    "id": "fc_v4_12",
    "vol": "vol4",
    "ch": "Ch 3.3",
    "tag": "Shortcut",
    "q": "Circular Seating (Facing Centre) Right/Left & Ranking Overlap Formula?",
    "a": "• Facing Centre: Right = Anticlockwise, Left = Clockwise (Facing Outside reverses).\n• Ranking: Total = L + R − 1 | Overlap (L+R > Total): Between = (L + R) − Total − 2."
  },
  {
    "id": "fc_v4_13",
    "vol": "vol4",
    "ch": "Ch 4",
    "tag": "Shortcut",
    "q": "EJOTY positions & Opposite Letter Pair Sum?",
    "a": "E=5, J=10, O=15, T=20, Y=25.\nOpposite letter pairs ALWAYS sum to 27 (A+Z = 1+26 = 27; M+N = 13+14 = 27)."
  },
  {
    "id": "fc_v4_14",
    "vol": "vol4",
    "ch": "Ch 4",
    "tag": "Shortcut",
    "q": "Coded Inequalities priority order & Dice 1-Common vs 2-Common Face rules?",
    "a": "• Inequalities: > beats ≥ beats = (opposite signs ⇒ no definite relation; Either–Or needs >, <, =).\n• Dice: 1 Common → go CW from common face (aligned = opposite); 2 Common → remaining 2 are opposite."
  },
  {
    "id": "fc_v4_15",
    "vol": "vol4",
    "ch": "Ch 4",
    "tag": "Formula",
    "q": "Counting Figures: Triangles (k base parts, h cuts), Square with diagonals (k parts), & m×n Grid Squares?",
    "a": "• Triangle: h × k(k+1)/2 | Square with diagonals: 2k triangles.\n• Squares in n×n = ∑i² | In m×n = m·n + (m−1)(n−1) + … until 1."
  }
];

  var SPRINT_QS = [{"id": "sp01", "vol": "vol1", "q": "1/7 in percentage (nearest 2 decimals)?", "o": ["12.5%", "14.28%", "16.67%", "11.11%"], "a": 1, "e": "1/7 = 14.28% (and 4/7 = 57.14%)."}, {"id": "sp02", "vol": "vol1", "q": "5/6 in percentage?", "o": ["83.33%", "87.5%", "66.67%", "75%"], "a": 0, "e": "5/6 = 83.33% (7/8 = 87.5%)."}, {"id": "sp03", "vol": "vol1", "q": "Any 6-digit number of form abcabc is ALWAYS divisible by:", "o": ["3, 7, 17", "7, 11, 13", "9, 11, 13", "7, 13, 19"], "a": 1, "e": "7 × 11 × 13 = 1001, so abcabc = abc × 1001."}, {"id": "sp04", "vol": "vol1", "q": "142857 × 7 equals:", "o": ["999999", "1000000", "987654", "999998"], "a": 0, "e": "1/7 cyclic family: 142857 × 7 = 999999 (tested in MPESB 2026!)."}, {"id": "sp05", "vol": "vol1", "q": "Number of trailing zeroes in 100! is:", "o": ["20", "24", "25", "22"], "a": 1, "e": "Legendre: ⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24."}, {"id": "sp06", "vol": "vol1", "q": "Alligation on two Speeds (km/hr) yields the ratio of:", "o": ["Distances", "Times", "Speeds", "Accelerations"], "a": 1, "e": "Alligation ALWAYS yields the ratio of the denominators (km/hr → Times)."}, {"id": "sp07", "vol": "vol1", "q": "Two items sold at SAME SP: one at +20% profit, one at −20% loss. Net result?", "o": ["No profit no loss", "4% profit", "4% loss", "2% loss"], "a": 2, "e": "Same SP Trap: ALWAYS net loss = x²/100 % = 400/100 = 4% loss."}, {"id": "sp08", "vol": "vol1", "q": "20% discount still yields 20% profit. Markup % over CP is:", "o": ["40%", "44%", "50%", "60%"], "a": 2, "e": "CP/MP = (100−20)/(100+20) = 80/120 = 2/3 ⇒ Markup = 1/2 = 50%."}, {"id": "sp09", "vol": "vol1", "q": "CI Tree Multipliers (Pascal) for 3 years are:", "o": ["3 : 2 : 1", "3 : 3 : 1", "1 : 3 : 1", "4 : 3 : 1"], "a": 1, "e": "2 yrs: 2:1 | 3 yrs: 3:3:1 | 4 yrs: 4:6:4:1."}, {"id": "sp10", "vol": "vol1", "q": "1 km/h equals how many m/s?", "o": ["18/5", "5/18", "5/12", "10/36"], "a": 1, "e": "1 km/h = 5/18 m/s (convert BEFORE multiplying)."}, {"id": "sp11", "vol": "vol1", "q": "Price rises by +25% (+1/4). Reduce Qty by what % to keep Expenditure fixed?", "o": ["25%", "20%", "16.67%", "33.33%"], "a": 1, "e": "Constant Product Rule: +a/b ⇒ −a/(a+b) = −1/5 = −20%."}, {"id": "sp12", "vol": "vol2", "q": "Derangement value D₄ (4 letters, none in right envelope)?", "o": ["6", "9", "12", "44"], "a": 1, "e": "Memorize: D₂=1, D₃=2, D₄=9, D₅=44."}, {"id": "sp13", "vol": "vol2", "q": "In a standard 52-card deck, how many Face Cards are there?", "o": ["16", "12", "13", "4"], "a": 1, "e": "12 Face cards (J, Q, K × 4). Aces are NOT face cards!"}, {"id": "sp14", "vol": "vol2", "q": "Probability of 53 Sundays in a LEAP year is:", "o": ["1/7", "2/7", "3/7", "53/366"], "a": 1, "e": "Leap year = 52 weeks + 2 odd days ⇒ P(53 Sundays) = 2/7."}, {"id": "sp15", "vol": "vol2", "q": "When 2 dice are thrown, which sum has the highest probability?", "o": ["6", "7", "8", "9"], "a": 1, "e": "Sum 7 peaks at 6/36 = 1/6."}, {"id": "sp16", "vol": "vol2", "q": "Empirical relation between Mean, Median, and Mode is:", "o": ["Mode = 2 Median − 3 Mean", "Mode = 3 Median − 2 Mean", "Mean = 3 Median − 2 Mode", "Median = 3 Mode − 2 Mean"], "a": 1, "e": "Mode = 3·Median − 2·Mean."}, {"id": "sp17", "vol": "vol2", "q": "Variance is 16. Each observation is multiplied by −3 and +5 added. New SD = ?", "o": ["−12", "17", "12", "144"], "a": 2, "e": "Origin (+5) does NOTHING; SD scales by |−3| = 3 ⇒ 3 × √16 = 12."}, {"id": "sp18", "vol": "vol2", "q": "Same setup (Var = 16, y = −3x + 5). New Variance = ?", "o": ["144", "−144", "149", "48"], "a": 0, "e": "Variance scales by a² = (−3)² = 9 ⇒ 9 × 16 = 144 (origin ignored)."}, {"id": "sp19", "vol": "vol2", "q": "Variance of first n natural numbers (1, 2, …, n) is:", "o": ["(n² + 1)/12", "(n² − 1)/12", "n(n+1)/12", "(n − 1)²/12"], "a": 1, "e": "First n natural numbers: Mean=(n+1)/2, Variance=(n²−1)/12."}, {"id": "sp20", "vol": "vol2", "q": "In a Normal distribution, what % of data lies within μ ± 2σ?", "o": ["68.27%", "95.45%", "99.73%", "90.0%"], "a": 1, "e": "68–95–99.7 rule: ±1σ = 68.27%, ±2σ = 95.45%, ±3σ = 99.73%."}, {"id": "sp21", "vol": "vol2", "q": "For Sample Variance (Bessel's correction), we divide ∑(xᵢ − x̄)² by:", "o": ["n", "n − 1", "n + 1", "n − 2"], "a": 1, "e": "Population divides by n; Sample divides by (n − 1)."}, {"id": "sp22", "vol": "vol3", "q": "For an Equilateral Triangle, ratio of Circumradius (R) to Inradius (r) is:", "o": ["√3 : 1", "2 : 1", "3 : 1", "√2 : 1"], "a": 1, "e": "R = 2h/3, r = h/3 ⇒ R : r = 2 : 1."}, {"id": "sp23", "vol": "vol3", "q": "Perimeter of a Semicircle of radius r (using π = 22/7) is:", "o": ["(22/7)r", "(36/7)r", "(44/7)r", "(11/7)r"], "a": 1, "e": "Trap: Perimeter = πr + 2r = (22/7 + 2)r = (36/7)r!"}, {"id": "sp24", "vol": "vol3", "q": "Instant Circle Area for radius r = 14 cm (π = 22/7)?", "o": ["154 cm²", "308 cm²", "616 cm²", "440 cm²"], "a": 2, "e": "r=7 ⇒ A=154; r=14 (2×) ⇒ A = 4 × 154 = 616 cm²."}, {"id": "sp25", "vol": "vol3", "q": "Total Surface Area (TSA) of a solid Hemisphere of radius r is:", "o": ["2πr²", "3πr²", "4πr²", "(2/3)πr²"], "a": 1, "e": "CSA = 2πr², plus flat circular base πr² ⇒ TSA = 3πr²!"}, {"id": "sp26", "vol": "vol3", "q": "Same base & height (h = r): V(Cone) : V(Hemisphere) : V(Cylinder) = ?", "o": ["1 : 2 : 3", "1 : 3 : 2", "2 : 1 : 3", "1 : 2 : 4"], "a": 0, "e": "Golden 3D Ratio: Cone : Hemisphere : Cylinder = 1 : 2 : 3."}, {"id": "sp27", "vol": "vol3", "q": "If every linear dimension of a solid triples (k = 3), Volume scales by:", "o": ["3×", "9×", "27×", "18×"], "a": 2, "e": "Scaling Law: Perimeter ×k, SA ×k², Volume ×k³ = 3³ = 27×."}, {"id": "sp28", "vol": "vol3", "q": "A 4×4×4 painted cube is cut into 64 unit cubes. How many have 0 faces painted?", "o": ["4", "8", "16", "24"], "a": 1, "e": "Unpainted = (n−2)³ = (4−2)³ = 8 (1-face = 6(n−2)² = 24)."}, {"id": "sp29", "vol": "vol3", "q": "1 cubic metre (1 m³) equals how many Litres?", "o": ["100 L", "1000 L", "10,000 L", "10 L"], "a": 1, "e": "Pipe Flow units: 1 m³ = 1000 L; 1000 cm³ = 1 L."}, {"id": "sp30", "vol": "vol3", "q": "If x + 1/x = 5, then x² + 1/x² equals:", "o": ["25", "27", "23", "20"], "a": 2, "e": "Reciprocal shortcut: x² + 1/x² = k² − 2 = 25 − 2 = 23."}, {"id": "sp31", "vol": "vol3", "q": "Two lines with slopes m₁ and m₂ are perpendicular iff:", "o": ["m₁ = m₂", "m₁ + m₂ = 0", "m₁·m₂ = −1", "m₁·m₂ = 1"], "a": 2, "e": "Parallel: m₁ = m₂; Perpendicular: m₁·m₂ = −1."}, {"id": "sp32", "vol": "vol4", "q": "Rising from 20% to 25% is what relative % increase?", "o": ["+5%", "+20%", "+25%", "+12.5%"], "a": 2, "e": "+5 percentage points, but (25−20)/20 × 100 = +25% relative increase!"}, {"id": "sp33", "vol": "vol4", "q": "In a Pie Chart, 15% corresponds to how many degrees?", "o": ["36°", "45°", "54°", "72°"], "a": 2, "e": "1% = 3.6° ⇒ 15% = 15 × 3.6° = 54°."}, {"id": "sp34", "vol": "vol4", "q": "In Data Sufficiency (Yes/No Q), a definite 'NO' from Statement I alone is:", "o": ["Insufficient", "Sufficient", "Needs Statement II", "Ambiguous"], "a": 1, "e": "A definite 'NO' IS sufficient! Only 'sometimes Yes, sometimes No' is insufficient."}, {"id": "sp35", "vol": "vol4", "q": "Which pair can NEVER form a Syllogism 'Either–Or' complementary pair?", "o": ["Some + No", "Some + Some Not", "All + Some Not", "All + No"], "a": 3, "e": "NEVER apply Either–Or to (All + No)!"}, {"id": "sp36", "vol": "vol4", "q": "Exact angle between clock hands at 3:40 is:", "o": ["120°", "130°", "140°", "110°"], "a": 1, "e": "|30(3) − 5.5(40)| = |90 − 220| = 130°."}, {"id": "sp37", "vol": "vol4", "q": "To find Mirror Image of a clock time (not 12:xx), subtract from:", "o": ["12:00", "11:60", "18:30", "11:30"], "a": 1, "e": "Mirror: subtract from 11:60 (23:60 for 12:xx). Water: 18:30."}, {"id": "sp38", "vol": "vol4", "q": "Which day can NEVER be the last day of a century?", "o": ["Friday", "Wednesday", "Tuesday", "Monday"], "a": 2, "e": "Century odd days: 5(Fri), 3(Wed), 1(Mon), 0(Sun) — NEVER Tue, Thu, Sat!"}, {"id": "sp39", "vol": "vol4", "q": "A Leap Year calendar (Rem 0 when ÷4) repeats after how many years?", "o": ["+6 yrs", "+11 yrs", "+28 yrs", "+12 yrs"], "a": 2, "e": "Rem 0 (Leap): +28 yrs | Rem 1: +6 yrs | Rem 2 or 3: +11 yrs."}, {"id": "sp40", "vol": "vol4", "q": "In Alphabet Reverse Coding (EJOTY), opposite letter pairs ALWAYS sum to:", "o": ["26", "27", "25", "28"], "a": 1, "e": "A+Z = 1+26 = 27; M+N = 13+14 = 27."}];
  var SPRINT_BEST_KEY = 'pk1_sprint_best';
  var WEAK_KEY = 'pk1_weak_formulas';
  var FC_MASTER_KEY = 'pk1_fc_mastered';
  var ov = null;
  var st = {
    open: false,
    mode: 'vault',    // 'vault' | 'cards'
    vol: 'vol1',      // 'vol1'..'vol4' | 'all' | 'weak'
    trapsOnly: false,
    query: '',
    highlightId: null,
    ctxMatchLabel: null,
    // Flashcards state
    fcFilter: 'all',  // 'all' | 'vol1'..'vol4' | 'due' | 'traps'
    fcDeck: [],
    fcIdx: 0,
    fcFlipped: false,
    fcSessGot: 0,
    fcSessRev: 0,
    spFilter: 'all',
    spRunning: false,
    spDone: false,
    spLeft: 60,
    spTimer: null,
    spDeck: [],
    spIdx: 0,
    spRight: 0,
    spWrong: 0,
    spStreak: 0,
    spPicked: null,
    spMissed: [],
    trType: 'frac',
    trQ: null,
    trPicked: null,
    trRight: 0,
    trWrong: 0,
    trStreak: 0
  };

  function loadPK(){
    try{ return JSON.parse(localStorage.getItem('pk1') || '{}') || {}; }catch(_){ return {}; }
  }
  function loadArr(key){
    try{
      var a = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(a) ? a : [];
    }catch(_){ return []; }
  }
  function saveArr(key, arr){
    try{ localStorage.setItem(key, JSON.stringify(arr)); }catch(_){}
  }
  function loadWeak(){ return loadArr(WEAK_KEY); }
  function toggleWeak(id){
    var arr = loadWeak();
    var idx = arr.indexOf(id);
    if(idx === -1) arr.push(id); else arr.splice(idx, 1);
    saveArr(WEAK_KEY, arr);
    return idx === -1;
  }
  function loadMastered(){ return loadArr(FC_MASTER_KEY); }
  function setMastered(id, yes){
    var arr = loadMastered();
    var idx = arr.indexOf(id);
    if(yes && idx === -1) arr.push(id);
    if(!yes && idx !== -1) arr.splice(idx, 1);
    saveArr(FC_MASTER_KEY, arr);
  }
  function shuffle(a){
    var r = a.slice();
    for(var i = r.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = r[i]; r[i] = r[j]; r[j] = tmp;
    }
    return r;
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

  function getAllCards(){
    var out = [];
    VOLUMES.forEach(function(v){
      v.cards.forEach(function(c){ out.push({ vol: v, card: c }); });
    });
    return out;
  }

  function buildFcDeck(filter, doShuffle){
    var mastered = loadMastered();
    var list = FLASHCARDS.filter(function(c){
      if(filter === 'due') return mastered.indexOf(c.id) === -1;
      if(filter === 'traps') return c.tag === 'Trap';
      if(filter && filter.indexOf('vol') === 0) return c.vol === filter;
      return true;
    });
    st.fcDeck = doShuffle ? shuffle(list) : list.slice();
    st.fcIdx = 0;
    st.fcFlipped = false;
    st.fcSessGot = 0;
    st.fcSessRev = 0;
  }

  function injectStyles(){
    if(document.getElementById('fvStyles')) return;
    var css = document.createElement('style');
    css.id = 'fvStyles';
    css.textContent = [
      '.fv-btn-launch{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 15px;margin:0 0 12px;border-radius:14px;border:1.5px solid #0ea5e9;background:linear-gradient(135deg,rgba(14,165,233,.13),rgba(37,99,235,.09));color:var(--fg,#0f172a);cursor:pointer;text-align:left;font-family:inherit}',
      '.fv-btn-launch strong{display:block;font-size:14px;font-weight:800;line-height:1.25}',
      '.fv-btn-launch small{display:block;font-size:11.5px;color:var(--muted,#475569);margin-top:2px}',
      '.fv-badge{flex-shrink:0;padding:5px 10px;border-radius:999px;background:#0284c7;color:#fff;font-size:11.5px;font-weight:800;white-space:nowrap}',
      '#fvOv{position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,.72);display:none;align-items:flex-end;justify-content:center}',
      '#fvOv.on{display:flex}',
      '.fv-sheet{width:100%;max-width:760px;height:94dvh;max-height:94dvh;background:var(--bg,#f8fafc);color:var(--fg,#0f172a);border-radius:18px 18px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -8px 30px rgba(0,0,0,.28)}',
      '@media(min-width:720px){#fvOv{align-items:center;padding:16px}.fv-sheet{height:90dvh;border-radius:18px}}',
      '.fv-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 14px;border-bottom:1px solid var(--bd,#e2e8f0);background:var(--card,#fff)}',
      '.fv-hd h3{margin:0;font-size:15px;font-weight:800;line-height:1.2}',
      '.fv-hd-sub{font-size:11px;color:var(--muted,#64748b);margin-top:2px}',
      '.fv-hd-act{display:flex;align-items:center;gap:6px}',
      '.fv-ib{padding:6px 10px;border-radius:9px;border:1px solid var(--bd,#cbd5e1);background:var(--bg,#f1f5f9);color:var(--fg,#0f172a);font-size:12px;font-weight:700;cursor:pointer;font-family:inherit}',
      '.fv-modebar{display:flex;gap:6px;padding:8px 14px 0;background:var(--card,#fff)}',
      '.fv-mbtn{flex:1;padding:8px 10px;border-radius:10px;border:1.5px solid var(--bd,#cbd5e1);background:var(--bg,#f8fafc);color:var(--fg,#334155);font-size:12.5px;font-weight:800;cursor:pointer;font-family:inherit}',
      '.fv-mbtn.on{background:#0284c7;border-color:#0284c7;color:#fff}',
      '.fv-mbtn.fc-on{background:#7c3aed;border-color:#7c3aed;color:#fff}',
      '.fv-ctrl{padding:9px 14px 8px;background:var(--card,#fff);border-bottom:1px solid var(--bd,#e2e8f0);display:flex;flex-direction:column;gap:8px}',
      '.fv-search-wrap{position:relative;display:flex;align-items:center}',
      '.fv-search{width:100%;padding:9px 34px 9px 34px;border-radius:11px;border:1.5px solid var(--bd,#cbd5e1);background:var(--bg,#f8fafc);color:var(--fg,#0f172a);font-size:13.5px;font-family:inherit;outline:none}',
      '.fv-search:focus{border-color:#0284c7}',
      '.fv-sicon{position:absolute;left:11px;font-size:14px;opacity:.65;pointer-events:none}',
      '.fv-sclr{position:absolute;right:8px;border:none;background:transparent;color:var(--muted,#64748b);font-size:16px;font-weight:800;cursor:pointer;padding:2px 6px;display:none}',
      '.fv-sclr.on{display:block}',
      '.fv-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}',
      '.fv-tabs::-webkit-scrollbar{display:none}',
      '.fv-tab{flex-shrink:0;padding:6px 11px;border-radius:999px;border:1px solid var(--bd,#cbd5e1);background:var(--bg,#f1f5f9);color:var(--fg,#334155);font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;white-space:nowrap}',
      '.fv-tab.on{background:#0284c7;border-color:#0284c7;color:#fff}',
      '.fv-tab.fc-tab-on{background:#7c3aed;border-color:#7c3aed;color:#fff}',
      '.fv-tab.trap-on{background:#dc2626;border-color:#dc2626;color:#fff}',
      '.fv-tab.weak-on{background:#d97706;border-color:#d97706;color:#fff}',
      '.fv-body{flex:1;overflow-y:auto;padding:12px 14px 22px;-webkit-overflow-scrolling:touch}',
      '.fv-vol-banner{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:12px;margin-bottom:10px;border-left:4px solid #0284c7;background:var(--card,#fff);border-top:1px solid var(--bd,#e2e8f0);border-right:1px solid var(--bd,#e2e8f0);border-bottom:1px solid var(--bd,#e2e8f0)}',
      '.fv-vol-banner strong{display:block;font-size:13.5px;font-weight:800}',
      '.fv-vol-banner small{display:block;font-size:11.5px;color:var(--muted,#64748b);margin-top:2px}',
      '.fv-share{font-size:11px;font-weight:800;padding:4px 8px;border-radius:999px;background:rgba(2,132,199,.12);color:#0284c7;white-space:nowrap}',
      '.fv-card{background:var(--card,#fff);border:1px solid var(--bd,#e2e8f0);border-radius:13px;padding:12px 13px;margin-bottom:11px}',
      '.fv-card.hl{border-color:#0284c7;box-shadow:0 0 0 2px rgba(2,132,199,.25)}',
      '.fv-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px}',
      '.fv-card-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px}',
      '.fv-ch{font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:6px;background:var(--bg,#f1f5f9);color:var(--muted,#475569)}',
      '.fv-kind{font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:6px;text-transform:uppercase;letter-spacing:.3px}',
      '.fv-k-formula{background:rgba(37,99,235,.13);color:#1d4ed8}',
      '.fv-k-shortcut{background:rgba(5,150,105,.13);color:#047857}',
      '.fv-k-trap{background:rgba(220,38,38,.13);color:#b91c1c}',
      '.fv-k-table{background:rgba(124,58,237,.13);color:#6d28d9}',
      '.fv-k-pattern{background:rgba(217,119,6,.15);color:#b45309}',
      '.fv-card-title{margin:0;font-size:14px;font-weight:800;line-height:1.3}',
      '.fv-star{flex-shrink:0;border:1px solid var(--bd,#cbd5e1);background:var(--bg,#f8fafc);color:var(--muted,#64748b);border-radius:9px;padding:4px 8px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit}',
      '.fv-star.on{background:rgba(245,158,11,.16);border-color:#f59e0b;color:#b45309}',
      '.fv-ul{margin:0;padding-left:17px;font-size:12.8px;line-height:1.52}',
      '.fv-ul li{margin-bottom:5px}',
      '.fv-tbl-wrap{overflow-x:auto;margin:6px 0 4px;border-radius:9px;border:1px solid var(--bd,#e2e8f0)}',
      '.fv-tbl{width:100%;border-collapse:collapse;font-size:12px;line-height:1.4}',
      '.fv-tbl th{background:var(--bg,#f1f5f9);color:var(--fg,#0f172a);font-weight:800;text-align:left;padding:6px 8px;border-bottom:1px solid var(--bd,#e2e8f0);white-space:nowrap}',
      '.fv-tbl td{padding:6px 8px;border-bottom:1px solid var(--bd,#e2e8f0);vertical-align:top}',
      '.fv-tbl tr:last-child td{border-bottom:none}',
      '.fv-trap-box{margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(220,38,38,.09);border-left:3.5px solid #dc2626;font-size:12.3px;line-height:1.45;color:var(--fg,#1e293b)}',
      '.fv-trap-box b{color:#dc2626}',
      '.fv-pat-box{margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(217,119,6,.10);border-left:3.5px solid #d97706;font-size:12.2px;line-height:1.48;white-space:pre-line;color:var(--fg,#1e293b)}',
      '.fv-pat-box b{color:#b45309}',
      '.fv-empty{text-align:center;padding:34px 16px;color:var(--muted,#64748b);font-size:13.5px}',
      /* Flashcards styles */
      '.fc-wrap{display:flex;flex-direction:column;gap:12px;max-width:560px;margin:4px auto 0}',
      '.fc-prog-row{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:var(--muted,#64748b)}',
      '.fc-bar{height:7px;border-radius:999px;background:var(--bd,#e2e8f0);overflow:hidden}',
      '.fc-bar-fill{height:100%;background:linear-gradient(90deg,#7c3aed,#0284c7);transition:width .2s ease}',
      '.fc-stage{background:var(--card,#fff);border:2px solid var(--bd,#cbd5e1);border-radius:16px;padding:18px 16px;min-height:240px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;box-shadow:0 4px 16px rgba(15,23,42,.06)}',
      '.fc-stage.flipped{border-color:#7c3aed;background:linear-gradient(180deg,var(--card,#fff),rgba(124,58,237,.04))}',
      '.fc-q{font-size:16px;font-weight:800;line-height:1.45;margin:14px 0}',
      '.fc-ans{margin-top:12px;padding:12px 13px;border-radius:12px;background:rgba(124,58,237,.08);border-left:4px solid #7c3aed;font-size:13.5px;line-height:1.58;white-space:pre-line;font-weight:600}',
      '.fc-tap-hint{text-align:center;font-size:12px;font-weight:700;color:#7c3aed;padding-top:10px}',
      '.fc-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.fc-btn{padding:12px 14px;border-radius:12px;border:none;font-size:13.5px;font-weight:800;cursor:pointer;font-family:inherit}',
      '.fc-btn-rev{background:rgba(220,38,38,.12);color:#b91c1c;border:1.5px solid rgba(220,38,38,.35)}',
      '.fc-btn-got{background:#059669;color:#fff}',
      '.fc-btn-flip{grid-column:1 / -1;background:#7c3aed;color:#fff}',
      '.fc-util{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:2px}',
      '.fc-done{text-align:center;padding:24px 16px;background:var(--card,#fff);border:1px solid var(--bd,#e2e8f0);border-radius:16px}',
      '.fc-done h4{margin:0 0 6px;font-size:17px;font-weight:800}',
      '.fc-done p{margin:0 0 14px;font-size:13px;color:var(--muted,#64748b)}',
      '.fv-mbtn.tr-on{background:#059669;border-color:#059669;color:#fff}',
      '.fv-tab.tr-tab-on{background:#059669;border-color:#059669;color:#fff}',
      '.fv-mbtn.sp-on{background:#dc2626;border-color:#dc2626;color:#fff}',
      '.sp-hud{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}',
      '.sp-stat{background:var(--card,#fff);border:1px solid var(--bd,#e2e8f0);border-radius:11px;padding:7px 6px;text-align:center}',
      '.sp-stat b{display:block;font-size:16px;font-weight:900;line-height:1.15}',
      '.sp-stat small{font-size:10px;font-weight:700;color:var(--muted,#64748b);text-transform:uppercase}',
      '.sp-stat.warn b{color:#dc2626}',
      '.sp-card{background:var(--card,#fff);border:1.5px solid var(--bd,#cbd5e1);border-radius:15px;padding:15px 14px}',
      '.sp-q{font-size:15.5px;font-weight:800;line-height:1.4;margin:8px 0 12px}',
      '.sp-opts{display:grid;grid-template-columns:1fr;gap:8px}',
      '.sp-opt{display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:11px 12px;border-radius:11px;border:1.5px solid var(--bd,#cbd5e1);background:var(--bg,#f8fafc);color:var(--fg,#0f172a);font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit}',
      '.sp-opt.ok{background:rgba(5,150,105,.16);border-color:#059669;color:#065f46}',
      '.sp-opt.bad{background:rgba(220,38,38,.14);border-color:#dc2626;color:#991b1b}',
      '.sp-exp{margin-top:10px;padding:8px 10px;border-radius:9px;background:rgba(217,119,6,.12);border-left:3.5px solid #d97706;font-size:12.3px;font-weight:700;line-height:1.4}',
      '.sp-miss-list{text-align:left;margin:12px 0;display:flex;flex-direction:column;gap:7px;max-height:220px;overflow-y:auto}',
      '.sp-miss-item{padding:8px 10px;border-radius:9px;background:var(--bg,#f8fafc);border:1px solid var(--bd,#e2e8f0);font-size:12px;line-height:1.4}',
      '.fv-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-top:1px solid var(--bd,#e2e8f0);background:var(--card,#fff);font-size:11.5px;color:var(--muted,#64748b)}',
      '.fv-qhint-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:999px;border:1.5px solid #0284c7;background:rgba(2,132,199,.12);color:#0284c7;font-size:11.5px;font-weight:800;cursor:pointer;font-family:inherit;white-space:nowrap}',
      '.fv-ctx-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;margin-bottom:10px;border-radius:10px;background:rgba(2,132,199,.11);border:1px solid rgba(2,132,199,.35);font-size:12px;font-weight:700;color:#0369a1}',
      '.fv-ctx-bar button{border:none;background:#0284c7;color:#fff;padding:4px 9px;border-radius:7px;font-size:11px;font-weight:800;cursor:pointer;font-family:inherit;white-space:nowrap}',
      '.fv-pri{padding:8px 15px;border-radius:10px;border:none;background:#0284c7;color:#fff;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit}'
    ].join('\n');
    document.head.appendChild(css);
  }

  function ensureOverlay(){
    if(ov) return ov;
    injectStyles();
    ov = document.createElement('div');
    ov.id = 'fvOv';
    ov.innerHTML = '<div class="fv-sheet" role="dialog" aria-modal="true">'
      + '<div class="fv-hd">'
      +   '<div><h3 id="fvTitle"></h3><div class="fv-hd-sub" id="fvSub"></div></div>'
      +   '<div class="fv-hd-act">'
      +     '<button type="button" class="fv-ib" id="fvLangBtn"></button>'
      +     '<button type="button" class="fv-ib" id="fvCloseBtn">✕</button>'
      +   '</div>'
      + '</div>'
      + '<div class="fv-modebar">'
      +   '<button type="button" class="fv-mbtn" id="fvModeVault"></button>'
      +   '<button type="button" class="fv-mbtn" id="fvModeCards"></button>'
      +   '<button type="button" class="fv-mbtn" id="fvModeSprint"></button>'
      +   '<button type="button" class="fv-mbtn" id="fvModeTrain"></button>'
      + '</div>'
      + '<div class="fv-ctrl">'
      +   '<div class="fv-search-wrap" id="fvSearchWrap">'
      +     '<span class="fv-sicon">🔍</span>'
      +     '<input type="search" id="fvSearch" class="fv-search" autocomplete="off" />'
      +     '<button type="button" id="fvSearchClr" class="fv-sclr" aria-label="Clear">×</button>'
      +   '</div>'
      +   '<div class="fv-tabs" id="fvTabs"></div>'
      + '</div>'
      + '<div class="fv-body" id="fvBody"></div>'
      + '<div class="fv-ft">'
      +   '<span id="fvCount"></span>'
      +   '<button type="button" class="fv-pri" id="fvDoneBtn"></button>'
      + '</div>'
      + '</div>';
    document.body.appendChild(ov);

    ov.addEventListener('click', function(e){ if(e.target === ov) closeVault(); });
    ov.querySelector('#fvCloseBtn').addEventListener('click', closeVault);
    ov.querySelector('#fvDoneBtn').addEventListener('click', closeVault);
    ov.querySelector('#fvLangBtn').addEventListener('click', function(){
      var lg = document.getElementById('lgBtn');
      if(lg) lg.click();
      setTimeout(render, 30);
    });
    ov.querySelector('#fvModeVault').addEventListener('click', function(){
      stopSprintTimer();
      st.mode = 'vault';
      render();
    });
    ov.querySelector('#fvModeTrain').addEventListener('click', function(){
      stopSprintTimer();
      st.mode = 'train';
      if(!st.trQ) st.trQ = genTrainerQ(st.trType);
      render();
    });
    ov.querySelector('#fvModeSprint').addEventListener('click', function(){
      stopSprintTimer();
      st.mode = 'sprint';
      st.spRunning = false;
      st.spDone = false;
      render();
    });
    ov.querySelector('#fvModeCards').addEventListener('click', function(){
      stopSprintTimer();
      st.mode = 'cards';
      if(!st.fcDeck.length) buildFcDeck(st.fcFilter, true);
      render();
    });
    var inp = ov.querySelector('#fvSearch');
    var clr = ov.querySelector('#fvSearchClr');
    inp.addEventListener('input', function(){
      st.query = inp.value || '';
      clr.classList.toggle('on', st.query.length > 0);
      renderBody();
    });
    clr.addEventListener('click', function(){
      st.query = '';
      inp.value = '';
      clr.classList.remove('on');
      inp.focus();
      renderBody();
    });
    return ov;
  }

  function cardMatchesQuery(vol, card, q){
    if(!q) return true;
    var needle = q.toLowerCase().trim();
    if(!needle) return true;
    var hay = [
      vol.titleEn, vol.titleHi, card.ch, card.titleEn, card.titleHi,
      (card.topicTags || []).join(' '),
      (card.bullets || []).join(' '),
      card.trap || '',
      card.pattern || ''
    ];
    if(card.table){
      hay.push((card.table.headers || []).join(' '));
      (card.table.rows || []).forEach(function(r){ hay.push(r.join(' ')); });
    }
    var joined = hay.join(' ').toLowerCase();
    var parts = needle.split(/\s+/).filter(Boolean);
    for(var i = 0; i < parts.length; i++){
      if(joined.indexOf(parts[i]) === -1) return false;
    }
    return true;
  }

  function kindLabel(k){
    var map = {
      formula: [t('Formula', 'सूत्र'), 'fv-k-formula'],
      shortcut: [t('Shortcut', 'शॉर्टकट'), 'fv-k-shortcut'],
      trap: [t('Exam Trap', 'एग्ज़ाम ट्रैप'), 'fv-k-trap'],
      table: [t('Master Table', 'तालिका'), 'fv-k-table'],
      pattern: [t('Solved Pattern', 'हल पैटर्न'), 'fv-k-pattern']
    };
    return map[k] || [k, 'fv-k-formula'];
  }

  function renderCardHtml(vol, c, weakSet){
    var kl = kindLabel(c.kind);
    var starred = weakSet.indexOf(c.id) !== -1;
    var hl = st.highlightId === c.id ? ' hl' : '';
    var html = '<div class="fv-card'+hl+'" id="fv_card_'+esc(c.id)+'">'
      + '<div class="fv-card-top">'
      +   '<div>'
      +     '<div class="fv-card-meta">'
      +       '<span class="fv-ch">Vol '+vol.num+' · '+esc(c.ch)+'</span>'
      +       '<span class="fv-kind '+kl[1]+'">'+esc(kl[0])+'</span>'
      +     '</div>'
      +     '<h4 class="fv-card-title">'+esc(t(c.titleEn, c.titleHi))+'</h4>'
      +   '</div>'
      +   '<button type="button" class="fv-star'+(starred?' on':'')+'" data-star="'+esc(c.id)+'">'
      +     (starred ? '★ ' + esc(t('Weak','कमज़ोर')) : '☆ ' + esc(t('Mark','मार्क')))
      +   '</button>'
      + '</div>';

    if(c.table && c.table.rows){
      html += '<div class="fv-tbl-wrap"><table class="fv-tbl"><thead><tr>'
        + c.table.headers.map(function(h){ return '<th>'+esc(h)+'</th>'; }).join('')
        + '</tr></thead><tbody>'
        + c.table.rows.map(function(row){
            return '<tr>'+row.map(function(cell, ci){
              return ci === 0 ? '<td><b>'+esc(cell)+'</b></td>' : '<td>'+esc(cell)+'</td>';
            }).join('')+'</tr>';
          }).join('')
        + '</tbody></table></div>';
    }
    if(c.bullets && c.bullets.length){
      html += '<ul class="fv-ul">'
        + c.bullets.map(function(b){ return '<li>'+esc(b)+'</li>'; }).join('')
        + '</ul>';
    }
    if(c.trap){
      html += '<div class="fv-trap-box"><b>⚠ '+esc(t('TRAP ALERT: ','ट्रैप अलर्ट: '))+'</b>'+esc(c.trap)+'</div>';
    }
    if(c.pattern){
      html += '<div class="fv-pat-box"><b>✓ '+esc(t('SOLVED BENCHMARK:\n','हल उदाहरण:\n'))+'</b>'+esc(c.pattern)+'</div>';
    }
    html += '</div>';
    return html;
  }

  function renderTabs(){
    var tabsEl = ov.querySelector('#fvTabs');
    var btns = [];
    if(st.mode === 'train'){
      var trList = [
        ['frac', t('% Frac ↔ %', '% भिन्न ↔ %')],
        ['clock', t('🕒 Clock Angle/Mirror', '🕒 घड़ी कोण/दर्पण')],
        ['stats', t('📊 Origin–Scale Trap', '📊 मूल–पैमाना ट्रैप')],
        ['cal', t('📅 Calendar', '📅 कैलेंडर')]
      ];
      trList.forEach(function(item){
        btns.push('<button type="button" class="fv-tab'+(st.trType===item[0]?' tr-tab-on':'')+'" data-trt="'+item[0]+'">'+esc(item[1])+'</button>');
      });
      tabsEl.innerHTML = btns.join('');
      tabsEl.querySelectorAll('[data-trt]').forEach(function(b){
        b.addEventListener('click', function(){
          st.trType = b.getAttribute('data-trt');
          st.trQ = genTrainerQ(st.trType);
          st.trPicked = null;
          renderTabs();
          renderBody();
        });
      });
      return;
    }
    if(st.mode === 'sprint'){
      btns.push('<button type="button" class="fv-tab'+(st.spFilter==='all'?' trap-on':'')+'" data-spf="all">'+esc(t('All 40 Qs','सभी 40 प्रश्न'))+'</button>');
      VOLUMES.forEach(function(v){
        btns.push('<button type="button" class="fv-tab'+(st.spFilter===v.id?' trap-on':'')+'" data-spf="'+v.id+'">'+esc(t(v.shortEn, v.shortHi))+'</button>');
      });
      tabsEl.innerHTML = btns.join('');
      tabsEl.querySelectorAll('[data-spf]').forEach(function(b){
        b.addEventListener('click', function(){
          stopSprintTimer();
          st.spFilter = b.getAttribute('data-spf');
          st.spRunning = false;
          st.spDone = false;
          renderTabs();
          renderBody();
        });
      });
      return;
    }
    if(st.mode === 'cards'){
      var mastered = loadMastered();
      var dueN = FLASHCARDS.filter(function(c){ return mastered.indexOf(c.id) === -1; }).length;
      var trapN = FLASHCARDS.filter(function(c){ return c.tag === 'Trap'; }).length;
      btns.push('<button type="button" class="fv-tab'+(st.fcFilter==='all'?' fc-tab-on':'')+'" data-fcf="all">'+esc(t('All','सभी'))+' ('+FLASHCARDS.length+')</button>');
      btns.push('<button type="button" class="fv-tab'+(st.fcFilter==='due'?' weak-on':'')+'" data-fcf="due">🔁 '+esc(t('Due','बाकी'))+' ('+dueN+')</button>');
      btns.push('<button type="button" class="fv-tab'+(st.fcFilter==='traps'?' trap-on':'')+'" data-fcf="traps">⚠ '+esc(t('Traps','ट्रैप'))+' ('+trapN+')</button>');
      VOLUMES.forEach(function(v){
        btns.push('<button type="button" class="fv-tab'+(st.fcFilter===v.id?' fc-tab-on':'')+'" data-fcf="'+v.id+'">'+esc(t(v.shortEn, v.shortHi))+'</button>');
      });
      tabsEl.innerHTML = btns.join('');
      tabsEl.querySelectorAll('[data-fcf]').forEach(function(b){
        b.addEventListener('click', function(){
          st.fcFilter = b.getAttribute('data-fcf');
          buildFcDeck(st.fcFilter, true);
          renderTabs();
          renderBody();
        });
      });
      return;
    }

    var weakCount = loadWeak().length;
    VOLUMES.forEach(function(v){
      btns.push('<button type="button" class="fv-tab'+(st.vol===v.id?' on':'')+'" data-vol="'+v.id+'">'+esc(t(v.shortEn, v.shortHi))+'</button>');
    });
    btns.push('<button type="button" class="fv-tab'+(st.vol==='all'?' on':'')+'" data-vol="all">'+esc(t('All 4 Vols','सभी 4 भाग'))+'</button>');
    btns.push('<button type="button" class="fv-tab'+(st.vol==='weak'?' weak-on':'')+'" data-vol="weak">★ '+esc(t('Weak','कमज़ोर'))+' ('+weakCount+')</button>');
    btns.push('<button type="button" class="fv-tab'+(st.trapsOnly?' trap-on':'')+'" id="fvTrapToggle">⚠ '+esc(t('Traps Only','केवल ट्रैप'))+'</button>');
    tabsEl.innerHTML = btns.join('');

    tabsEl.querySelectorAll('[data-vol]').forEach(function(b){
      b.addEventListener('click', function(){
        st.vol = b.getAttribute('data-vol');
        st.highlightId = null;
        renderTabs();
        renderBody();
      });
    });
    tabsEl.querySelector('#fvTrapToggle').addEventListener('click', function(){
      st.trapsOnly = !st.trapsOnly;
      renderTabs();
      renderBody();
    });
  }

  function renderFlashcardsBody(body, countEl){
    var mastered = loadMastered();
    var mCount = mastered.length;
    countEl.textContent = t(
      'Mastered: ' + mCount + '/' + FLASHCARDS.length + ' · Session ✓' + st.fcSessGot + ' 🔁' + st.fcSessRev,
      'याद हुए: ' + mCount + '/' + FLASHCARDS.length + ' · सत्र ✓' + st.fcSessGot + ' 🔁' + st.fcSessRev
    );

    if(!st.fcDeck.length){
      body.innerHTML = '<div class="fc-wrap"><div class="fc-done">'
        + '<h4>🎉 '+esc(t('All Cards Mastered in This Deck!','इस डेक के सभी कार्ड याद हो गए!'))+'</h4>'
        + '<p>'+esc(t('Switch to "All" to review everything or reset mastery to practice fresh.','दोबारा अभ्यास के लिए "सभी" चुनें या प्रोग्रेस रीसेट करें।'))+'</p>'
        + '<div class="fc-util">'
        +   '<button type="button" class="fv-pri" id="fcAllBtn">'+esc(t('Practice All 64 Cards','सभी 64 कार्ड अभ्यास करें'))+'</button>'
        +   '<button type="button" class="fv-ib" id="fcResetBtn">'+esc(t('Reset Mastery','प्रोग्रेस रीसेट करें'))+'</button>'
        + '</div></div></div>';
      body.querySelector('#fcAllBtn').addEventListener('click', function(){
        st.fcFilter = 'all';
        buildFcDeck('all', true);
        renderTabs();
        renderBody();
      });
      body.querySelector('#fcResetBtn').addEventListener('click', function(){
        saveArr(FC_MASTER_KEY, []);
        buildFcDeck(st.fcFilter, true);
        renderTabs();
        renderBody();
      });
      return;
    }

    if(st.fcIdx >= st.fcDeck.length){
      body.innerHTML = '<div class="fc-wrap"><div class="fc-done">'
        + '<h4>🏆 '+esc(t('Flashcard Session Complete!','फ्लैशकार्ड सत्र पूरा हुआ!'))+'</h4>'
        + '<p>'+esc(t('Got It: '+st.fcSessGot+' · Revise Again: '+st.fcSessRev+' · Total Mastered: '+mCount+'/'+FLASHCARDS.length, 'याद हुए: '+st.fcSessGot+' · दोबारा पढ़ें: '+st.fcSessRev+' · कुल याद: '+mCount+'/'+FLASHCARDS.length))+'</p>'
        + '<div class="fc-util">'
        +   '<button type="button" class="fv-pri" id="fcDueBtn">🔁 '+esc(t('Revise Due Cards','बाकी कार्ड दोहराएँ'))+'</button>'
        +   '<button type="button" class="fv-ib" id="fcShufBtn">🔀 '+esc(t('Shuffle Deck','डेक शफल करें'))+'</button>'
        + '</div></div></div>';
      body.querySelector('#fcDueBtn').addEventListener('click', function(){
        st.fcFilter = 'due';
        buildFcDeck('due', true);
        renderTabs();
        renderBody();
      });
      body.querySelector('#fcShufBtn').addEventListener('click', function(){
        buildFcDeck(st.fcFilter, true);
        renderTabs();
        renderBody();
      });
      return;
    }

    var card = st.fcDeck[st.fcIdx];
    var pct = Math.round(((st.fcIdx) / st.fcDeck.length) * 100);
    var volNum = card.vol.replace('vol','');
    var tagCls = card.tag === 'Trap' ? 'fv-k-trap' : (card.tag === 'Shortcut' ? 'fv-k-shortcut' : 'fv-k-formula');
    var isMast = mastered.indexOf(card.id) !== -1;

    body.innerHTML = '<div class="fc-wrap">'
      + '<div class="fc-prog-row">'
      +   '<span>'+esc(t('Card '+(st.fcIdx+1)+' of '+st.fcDeck.length, 'कार्ड '+(st.fcIdx+1)+' / '+st.fcDeck.length))+'</span>'
      +   '<span>'+(isMast ? '✓ '+esc(t('Mastered','याद है')) : '● '+esc(t('Learning','अभ्यास में')))+'</span>'
      + '</div>'
      + '<div class="fc-bar"><div class="fc-bar-fill" style="width:'+pct+'%"></div></div>'
      + '<div class="fc-stage'+(st.fcFlipped?' flipped':'')+'" id="fcStage">'
      +   '<div>'
      +     '<div class="fv-card-meta">'
      +       '<span class="fv-ch">Vol '+volNum+' · '+esc(card.ch)+'</span>'
      +       '<span class="fv-kind '+tagCls+'">'+esc(card.tag)+'</span>'
      +     '</div>'
      +     '<div class="fc-q">'+esc(card.q)+'</div>'
      +     (st.fcFlipped ? '<div class="fc-ans">'+esc(card.a)+'</div>' : '')
      +   '</div>'
      +   (!st.fcFlipped ? '<div class="fc-tap-hint">👆 '+esc(t('Tap card to reveal formula / shortcut','सूत्र देखने के लिए कार्ड पर टैप करें'))+'</div>' : '')
      + '</div>'
      + '<div class="fc-actions">'
      +   (!st.fcFlipped
            ? '<button type="button" class="fc-btn fc-btn-flip" id="fcFlipBtn">'+esc(t('Show Answer','उत्तर देखें'))+'</button>'
            : '<button type="button" class="fc-btn fc-btn-rev" id="fcRevBtn">🔁 '+esc(t('Revise Again','दोबारा पढ़ें'))+'</button>'
              + '<button type="button" class="fc-btn fc-btn-got" id="fcGotBtn">✓ '+esc(t('Got It!','याद हो गया!'))+'</button>')
      + '</div>'
      + '<div class="fc-util">'
      +   '<button type="button" class="fv-ib" id="fcShufNow">🔀 '+esc(t('Shuffle','शफल'))+'</button>'
      +   '<button type="button" class="fv-ib" id="fcResetNow">↺ '+esc(t('Reset Mastery','रीसेट'))+'</button>'
      + '</div>'
      + '</div>';

    body.querySelector('#fcStage').addEventListener('click', function(){
      st.fcFlipped = !st.fcFlipped;
      renderBody();
    });
    var flipBtn = body.querySelector('#fcFlipBtn');
    if(flipBtn) flipBtn.addEventListener('click', function(){ st.fcFlipped = true; renderBody(); });
    var revBtn = body.querySelector('#fcRevBtn');
    if(revBtn) revBtn.addEventListener('click', function(){
      setMastered(card.id, false);
      st.fcSessRev++;
      // Re-queue this card at end of current session if not already repeated twice
      if(st.fcDeck.length < 100) st.fcDeck.push(card);
      st.fcIdx++;
      st.fcFlipped = false;
      renderTabs();
      renderBody();
    });
    var gotBtn = body.querySelector('#fcGotBtn');
    if(gotBtn) gotBtn.addEventListener('click', function(){
      setMastered(card.id, true);
      st.fcSessGot++;
      st.fcIdx++;
      st.fcFlipped = false;
      renderTabs();
      renderBody();
    });
    body.querySelector('#fcShufNow').addEventListener('click', function(){
      buildFcDeck(st.fcFilter, true);
      renderBody();
    });
    body.querySelector('#fcResetNow').addEventListener('click', function(){
      saveArr(FC_MASTER_KEY, []);
      buildFcDeck(st.fcFilter, true);
      renderTabs();
      renderBody();
    });
  }


  function getSprintBest(){
    try{ return Number(localStorage.getItem(SPRINT_BEST_KEY) || 0) || 0; }catch(_){ return 0; }
  }
  function saveSprintBest(score){
    try{
      if(score > getSprintBest()) localStorage.setItem(SPRINT_BEST_KEY, String(score));
    }catch(_){}
  }
  function stopSprintTimer(){
    if(st.spTimer){ clearInterval(st.spTimer); st.spTimer = null; }
  }
  function startSprint(){
    stopSprintTimer();
    var pool = SPRINT_QS.filter(function(q){
      return st.spFilter === 'all' ? true : q.vol === st.spFilter;
    });
    st.spDeck = shuffle(pool);
    st.spIdx = 0;
    st.spRight = 0;
    st.spWrong = 0;
    st.spStreak = 0;
    st.spPicked = null;
    st.spMissed = [];
    st.spLeft = 60;
    st.spRunning = true;
    st.spDone = false;
    renderBody();
    st.spTimer = setInterval(function(){
      if(!st.open || st.mode !== 'sprint' || !st.spRunning){ stopSprintTimer(); return; }
      st.spLeft--;
      var tEl = ov && ov.querySelector('#spTimeVal');
      if(tEl){
        tEl.textContent = st.spLeft + 's';
        if(st.spLeft <= 10 && tEl.parentNode) tEl.parentNode.classList.add('warn');
      }
      if(st.spLeft <= 0){
        finishSprint();
      }
    }, 1000);
  }
  function finishSprint(){
    stopSprintTimer();
    st.spRunning = false;
    st.spDone = true;
    var net = (st.spRight * 3) - st.spWrong;
    saveSprintBest(net);
    renderBody();
  }

  function renderSprintBody(body, countEl){
    var best = getSprintBest();
    var net = (st.spRight * 3) - st.spWrong;
    countEl.textContent = t(
      'MPESB +3/−1 Rapid Drill · Best Score: ' + best,
      'MPESB +3/−1 रैपिड ड्रिल · बेस्ट स्कोर: ' + best
    );

    if(!st.spRunning && !st.spDone){
      var poolLen = SPRINT_QS.filter(function(q){ return st.spFilter === 'all' ? true : q.vol === st.spFilter; }).length;
      body.innerHTML = '<div class="fc-wrap"><div class="fc-done">'
        + '<h4>⚡ '+esc(t('60-Second Formula & Trap Sprint','60-सेकंड सूत्र एवं ट्रैप स्प्रिंट'))+'</h4>'
        + '<p>'+esc(t('Build <10-second no-calculator reflex on MPESB Paper 2 Part B formulas & traps. +3 right, −1 wrong · '+poolLen+' questions in selected pool · Best: '+best, 'बिना कैलकुलेटर <10 सेकंड रिफ्लेक्स बनाएं। सही +3, गलत −1 · '+poolLen+' प्रश्न · बेस्ट: '+best))+'</p>'
        + '<button type="button" class="fc-btn" style="background:#dc2626;color:#fff;width:100%" id="spStartBtn">⚡ '+esc(t('Start 60-Sec Sprint','60-सेकंड स्प्रिंट शुरू करें'))+'</button>'
        + '</div></div>';
      body.querySelector('#spStartBtn').addEventListener('click', startSprint);
      return;
    }

    if(st.spDone){
      var total = st.spRight + st.spWrong;
      var acc = total ? Math.round((st.spRight / total) * 100) : 0;
      var missHtml = st.spMissed.length
        ? '<div class="sp-miss-list">' + st.spMissed.map(function(m){
            return '<div class="sp-miss-item"><b>'+esc(m.q)+'</b><br><span style="color:#059669;font-weight:800">✓ '+esc(m.ans)+'</span> — '+esc(m.e)+'</div>';
          }).join('') + '</div>'
        : '<p style="color:#059669;font-weight:800">'+esc(t('Zero mistakes — razor-sharp accuracy!','शून्य गलती — शानदार सटीकता!'))+'</p>';
      body.innerHTML = '<div class="fc-wrap"><div class="fc-done">'
        + '<h4>🏁 '+esc(t('Sprint Complete!','स्प्रिंट पूरा हुआ!'))+'</h4>'
        + '<div class="sp-hud">'
        +   '<div class="sp-stat"><b>'+(net>=0?'+':'')+net+'</b><small>'+esc(t('Net +3/−1','नेट स्कोर'))+'</small></div>'
        +   '<div class="sp-stat"><b>'+st.spRight+'/'+total+'</b><small>'+esc(t('Correct','सही'))+'</small></div>'
        +   '<div class="sp-stat"><b>'+acc+'%</b><small>'+esc(t('Accuracy','सटीकता'))+'</small></div>'
        +   '<div class="sp-stat"><b>🏆 '+best+'</b><small>'+esc(t('Best','बेस्ट'))+'</small></div>'
        + '</div>'
        + missHtml
        + '<div class="fc-util">'
        +   '<button type="button" class="fc-btn" style="background:#dc2626;color:#fff" id="spAgainBtn">⚡ '+esc(t('Play Again','फिर से खेलें'))+'</button>'
        + '</div></div></div>';
      body.querySelector('#spAgainBtn').addEventListener('click', startSprint);
      return;
    }

    if(st.spIdx >= st.spDeck.length){
      st.spDeck = shuffle(st.spDeck);
      st.spIdx = 0;
    }
    var q = st.spDeck[st.spIdx];
    var volNum = q.vol.replace('vol','');
    body.innerHTML = '<div class="fc-wrap">'
      + '<div class="sp-hud">'
      +   '<div class="sp-stat'+(st.spLeft<=10?' warn':'')+'"><b id="spTimeVal">'+st.spLeft+'s</b><small>'+esc(t('Time','समय'))+'</small></div>'
      +   '<div class="sp-stat"><b>'+(net>=0?'+':'')+net+'</b><small>'+esc(t('Score','स्कोर'))+'</small></div>'
      +   '<div class="sp-stat"><b>🔥 '+st.spStreak+'</b><small>'+esc(t('Streak','स्ट्रीक'))+'</small></div>'
      +   '<div class="sp-stat"><b>✓'+st.spRight+' ✗'+st.spWrong+'</b><small>'+esc(t('Hits','सही/गलत'))+'</small></div>'
      + '</div>'
      + '<div class="sp-card">'
      +   '<div class="fv-card-meta"><span class="fv-ch">Vol '+volNum+'</span><span class="fv-kind fv-k-trap">⚡ Rapid-Fire</span></div>'
      +   '<div class="sp-q">'+esc(q.q)+'</div>'
      +   '<div class="sp-opts">'
      +     q.o.map(function(opt, idx){
              var cls = 'sp-opt';
              if(st.spPicked !== null){
                if(idx === q.a) cls += ' ok';
                else if(idx === st.spPicked) cls += ' bad';
              }
              return '<button type="button" class="'+cls+'" data-spi="'+idx+'"'+(st.spPicked!==null?' disabled':'')+'><b>'+(['A','B','C','D'][idx])+'.</b><span>'+esc(opt)+'</span></button>';
            }).join('')
      +   '</div>'
      +   (st.spPicked !== null ? '<div class="sp-exp">'+esc(q.e)+'</div>' : '')
      + '</div>'
      + '<div class="fc-util"><button type="button" class="fv-ib" id="spEndNow">⏹ '+esc(t('Finish Early','जल्दी समाप्त'))+'</button></div>'
      + '</div>';

    body.querySelector('#spEndNow').addEventListener('click', finishSprint);
    body.querySelectorAll('[data-spi]').forEach(function(btn){
      btn.addEventListener('click', function(){
        if(st.spPicked !== null || !st.spRunning) return;
        var pick = Number(btn.getAttribute('data-spi'));
        st.spPicked = pick;
        var ok = (pick === q.a);
        if(ok){
          st.spRight++;
          st.spStreak++;
        } else {
          st.spWrong++;
          st.spStreak = 0;
          st.spMissed.push({ q: q.q, ans: q.o[q.a], e: q.e });
        }
        renderBody();
        setTimeout(function(){
          if(!st.spRunning) return;
          st.spIdx++;
          st.spPicked = null;
          renderBody();
        }, ok ? 320 : 1150);
      });
    });
  }


  var FRAC_TABLE = [
    ['1/2','50%'],['1/3','33.33%'],['1/4','25%'],['1/5','20%'],['2/3','66.67%'],
    ['1/6','16.67%'],['1/7','14.28%'],['1/8','12.5%'],['1/9','11.11%'],['1/10','10%'],
    ['1/11','9.09%'],['1/12','8.33%'],['1/13','7.69%'],['1/14','7.14%'],['1/15','6.67%'],
    ['1/16','6.25%'],['1/18','5.56%'],['1/20','5%'],['1/24','4.17%'],['1/25','4%'],
    ['3/8','37.5%'],['5/8','62.5%'],['7/8','87.5%'],['4/7','57.14%'],['5/6','83.33%']
  ];

  function randInt(min, max){ return min + Math.floor(Math.random() * (max - min + 1)); }
  function pickRand(arr){ return arr[Math.floor(Math.random() * arr.length)]; }

  function genTrainerQ(type){
    if(type === 'frac'){
      var idx = Math.floor(Math.random() * FRAC_TABLE.length);
      var item = FRAC_TABLE[idx];
      var askPct = Math.random() < 0.5;
      var pool = shuffle(FRAC_TABLE.filter(function(_, i){ return i !== idx; })).slice(0, 3);
      var rawOpts = [askPct ? item[1] : item[0]].concat(pool.map(function(x){ return askPct ? x[1] : x[0]; }));
      var opts = shuffle(rawOpts);
      var ans = opts.indexOf(askPct ? item[1] : item[0]);
      return {
        badge: 'Vol 1 · Fraction ↔ %',
        q: askPct
          ? 'Convert fraction  ' + item[0] + '  to percentage:'
          : 'Which fraction equals  ' + item[1] + ' ?',
        o: opts,
        a: ans,
        e: item[0] + ' = ' + item[1] + ' (Handbook Ch 4.1 Speed Table).'
      };
    }

    if(type === 'clock'){
      if(Math.random() < 0.55){
        var H = randInt(1, 11);
        var M = pickRand([10, 15, 20, 25, 30, 35, 40, 45, 50]);
        var raw = Math.abs(30 * H - 5.5 * M);
        var ang = raw > 180 ? 360 - raw : raw;
        var fmt = function(v){ return (Math.round(v * 10) / 10) + '°'; };
        var dSet = {};
        dSet[fmt(ang)] = 1;
        var cands = [ang + 10, Math.abs(ang - 10), ang + 15, Math.abs(ang - 15), ang + 5, Math.abs(ang - 5), 360 - ang];
        var dList = [];
        cands.forEach(function(v){
          var s = fmt(v);
          if(v > 0 && v < 360 && !dSet[s] && dList.length < 3){ dSet[s] = 1; dList.push(s); }
        });
        var opts = shuffle([fmt(ang)].concat(dList));
        return {
          badge: 'Vol 4 · Clock Angle',
          q: 'Find the smaller angle between clock hands at  ' + H + ':' + (M < 10 ? '0' + M : M) + ':',
          o: opts,
          a: opts.indexOf(fmt(ang)),
          e: 'θ = |30(' + H + ') − 5.5(' + M + ')| = |' + (30*H) + ' − ' + (5.5*M) + '| = ' + fmt(raw) + (raw > 180 ? ' ⇒ smaller = 360° − ' + fmt(raw) + ' = ' + fmt(ang) : '') + '.'
        };
      } else {
        var H2 = randInt(1, 11);
        var M2 = pickRand([10, 15, 20, 25, 35, 40, 45, 50]);
        var mH = 11 - H2;
        if(mH === 0) mH = 12;
        var mM = 60 - M2;
        var pad = function(n){ return n < 10 ? '0' + n : String(n); };
        var ansStr = mH + ':' + pad(mM);
        var wrong1 = (12 - H2) + ':' + pad(mM);
        var wrong2 = mH + ':' + pad(M2);
        var wrong3 = ((mH % 12) + 1) + ':' + pad(60 - M2);
        var dMap = {}; dMap[ansStr] = 1;
        var wArr = [];
        [wrong1, wrong2, wrong3, (mH === 1 ? 12 : mH - 1) + ':' + pad(mM)].forEach(function(w){
          if(!dMap[w] && wArr.length < 3){ dMap[w] = 1; wArr.push(w); }
        });
        var opts2 = shuffle([ansStr].concat(wArr));
        return {
          badge: 'Vol 4 · Clock Mirror',
          q: 'Mirror Image of clock time  ' + H2 + ':' + pad(M2) + '  is:',
          o: opts2,
          a: opts2.indexOf(ansStr),
          e: 'Mirror shortcut: 11:60 − ' + H2 + ':' + pad(M2) + ' = ' + ansStr + '.'
        };
      }
    }

    if(type === 'stats'){
      var a = pickRand([-4, -3, -2, 2, 3, 4]);
      var b = pickRand([-10, -5, 5, 7, 10, 12]);
      var bStr = b >= 0 ? ('+ ' + b) : ('− ' + Math.abs(b));
      var mode = pickRand(['sd', 'var', 'mean']);
      if(mode === 'sd'){
        var oldSd = pickRand([4, 5, 6, 8, 10]);
        var ans = Math.abs(a) * oldSd;
        var w1 = a * oldSd;
        var w2 = ans + b;
        var w3 = a * a * oldSd;
        var dM = {}; dM[String(ans)] = 1;
        var ws = [];
        [w1, w2, w3, oldSd + Math.abs(b), ans + 4].forEach(function(x){
          var s = String(x);
          if(!dM[s] && ws.length < 3){ dM[s] = 1; ws.push(s); }
        });
        var opts = shuffle([String(ans)].concat(ws));
        return {
          badge: 'Vol 2 · Origin–Scale Trap',
          q: 'SD of a dataset is ' + oldSd + '. Every value x is transformed to y = (' + a + ')x ' + bStr + '. New SD = ?',
          o: opts,
          a: opts.indexOf(String(ans)),
          e: 'Origin (' + bStr + ') has ZERO effect on SD! New SD = |' + a + '| × ' + oldSd + ' = ' + ans + ' (always +ve).'
        };
      } else if(mode === 'var'){
        var oldV = pickRand([4, 9, 10, 16, 25]);
        var ansV = a * a * oldV;
        var wv1 = Math.abs(a) * oldV;
        var wv2 = ansV + b;
        var wv3 = -ansV;
        var dM2 = {}; dM2[String(ansV)] = 1;
        var ws2 = [];
        [wv1, wv2, wv3, oldV + Math.abs(b), ansV + 10].forEach(function(x){
          var s = String(x);
          if(!dM2[s] && ws2.length < 3){ dM2[s] = 1; ws2.push(s); }
        });
        var optsV = shuffle([String(ansV)].concat(ws2));
        return {
          badge: 'Vol 2 · Origin–Scale Trap',
          q: 'Variance of a dataset is ' + oldV + '. Every value x becomes y = (' + a + ')x ' + bStr + '. New Variance = ?',
          o: optsV,
          a: optsV.indexOf(String(ansV)),
          e: 'Origin (' + bStr + ') does NOTHING to Variance! New Var = (' + a + ')² × ' + oldV + ' = ' + (a*a) + ' × ' + oldV + ' = ' + ansV + '.'
        };
      } else {
        var oldM = pickRand([10, 12, 15, 20, 25]);
        var ansM = a * oldM + b;
        var wm1 = a * oldM;
        var wm2 = Math.abs(a) * oldM + b;
        var wm3 = a * oldM - b;
        var dM3 = {}; dM3[String(ansM)] = 1;
        var ws3 = [];
        [wm1, wm2, wm3, oldM + b, ansM + 5].forEach(function(x){
          var s = String(x);
          if(!dM3[s] && ws3.length < 3){ dM3[s] = 1; ws3.push(s); }
        });
        var optsM = shuffle([String(ansM)].concat(ws3));
        return {
          badge: 'Vol 2 · Origin–Scale Mean',
          q: 'Mean of a dataset is ' + oldM + '. Every value x becomes y = (' + a + ')x ' + bStr + '. New Mean = ?',
          o: optsM,
          a: optsM.indexOf(String(ansM)),
          e: 'Mean is affected by BOTH scale & origin: (' + a + ')(' + oldM + ') ' + bStr + ' = ' + ansM + '.'
        };
      }
    }

    // Calendar repetition & day-of-week trainer
    if(Math.random() < 0.6){
      var yr = randInt(2004, 2055);
      var rem = yr % 4;
      var add = rem === 0 ? 28 : (rem === 1 ? 6 : 11);
      var ansY = yr + add;
      var others = [yr + 6, yr + 11, yr + 28, yr + 5, yr + 12].filter(function(y){ return y !== ansY; });
      var uniq = [];
      others.forEach(function(y){ if(uniq.indexOf(y) === -1 && uniq.length < 3) uniq.push(y); });
      var optsY = shuffle([String(ansY)].concat(uniq.map(String)));
      return {
        badge: 'Vol 4 · Calendar Repeat',
        q: 'The calendar of the year ' + yr + ' will repeat exactly in:',
        o: optsY,
        a: optsY.indexOf(String(ansY)),
        e: yr + ' ÷ 4 gives remainder ' + rem + ' ⇒ add +' + add + ' yrs ⇒ ' + ansY + ' (Rem 0→+28, 1→+6, 2/3→+11).'
      };
    } else {
      var days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      var yr2 = pickRand([1947, 1950, 2000, 2024, 2025, 2026, 2027]);
      var mo = randInt(0, 11);
      var dy = randInt(1, 28);
      var dow = new Date(Date.UTC(yr2, mo, dy)).getUTCDay();
      var ansD = days[dow];
      var wD = shuffle(days.filter(function(d){ return d !== ansD; })).slice(0, 3);
      var optsD = shuffle([ansD].concat(wD));
      return {
        badge: 'Vol 4 · Calendar Day',
        q: 'What day of the week falls on  ' + dy + ' ' + months[mo] + ' ' + yr2 + ' ?',
        o: optsD,
        a: optsD.indexOf(ansD),
        e: dy + ' ' + months[mo] + ' ' + yr2 + ' is a ' + ansD + ' (use Century Odd Days 1600/2000=0, 1900=1 + year odd days).'
      };
    }
  }

  function renderTrainBody(body, countEl){
    if(!st.trQ) st.trQ = genTrainerQ(st.trType);
    var q = st.trQ;
    var total = st.trRight + st.trWrong;
    var acc = total ? Math.round((st.trRight / total) * 100) : 0;
    countEl.textContent = t(
      'Infinite Offline Trainer · ✓' + st.trRight + ' ✗' + st.trWrong + ' (' + acc + '%)',
      'अनलिमिटेड ऑफलाइन ट्रेनर · ✓' + st.trRight + ' ✗' + st.trWrong + ' (' + acc + '%)'
    );

    body.innerHTML = '<div class="fc-wrap">'
      + '<div class="sp-hud">'
      +   '<div class="sp-stat"><b>✓ '+st.trRight+'</b><small>'+esc(t('Right','सही'))+'</small></div>'
      +   '<div class="sp-stat"><b>✗ '+st.trWrong+'</b><small>'+esc(t('Wrong','गलत'))+'</small></div>'
      +   '<div class="sp-stat"><b>'+acc+'%</b><small>'+esc(t('Accuracy','सटीकता'))+'</small></div>'
      +   '<div class="sp-stat"><b>🔥 '+st.trStreak+'</b><small>'+esc(t('Streak','स्ट्रीक'))+'</small></div>'
      + '</div>'
      + '<div class="sp-card">'
      +   '<div class="fv-card-meta"><span class="fv-ch">'+esc(q.badge)+'</span><span class="fv-kind fv-k-shortcut">🎯 Live Generator</span></div>'
      +   '<div class="sp-q">'+esc(q.q)+'</div>'
      +   '<div class="sp-opts">'
      +     q.o.map(function(opt, idx){
              var cls = 'sp-opt';
              if(st.trPicked !== null){
                if(idx === q.a) cls += ' ok';
                else if(idx === st.trPicked) cls += ' bad';
              }
              return '<button type="button" class="'+cls+'" data-tri="'+idx+'"'+(st.trPicked!==null?' disabled':'')+'><b>'+(['A','B','C','D'][idx])+'.</b><span>'+esc(opt)+'</span></button>';
            }).join('')
      +   '</div>'
      +   (st.trPicked !== null ? '<div class="sp-exp">'+esc(q.e)+'</div>' : '')
      + '</div>'
      + '<div class="fc-util">'
      +   '<button type="button" class="fc-btn" style="background:#059669;color:#fff;width:100%" id="trNextBtn">'+(st.trPicked!==null ? esc(t('Next Random Problem →','अगला प्रश्न →')) : esc(t('Skip / New Problem ↻','नया प्रश्न ↻')))+'</button>'
      + '</div>'
      + '</div>';

    body.querySelectorAll('[data-tri]').forEach(function(btn){
      btn.addEventListener('click', function(){
        if(st.trPicked !== null) return;
        st.trPicked = Number(btn.getAttribute('data-tri'));
        if(st.trPicked === q.a){ st.trRight++; st.trStreak++; }
        else { st.trWrong++; st.trStreak = 0; }
        renderBody();
      });
    });
    body.querySelector('#trNextBtn').addEventListener('click', function(){
      st.trQ = genTrainerQ(st.trType);
      st.trPicked = null;
      renderBody();
    });
  }

  function renderBody(){
    var body = ov.querySelector('#fvBody');
    var countEl = ov.querySelector('#fvCount');
    if(st.mode === 'cards'){
      renderFlashcardsBody(body, countEl);
      return;
    }
    if(st.mode === 'sprint'){
      renderSprintBody(body, countEl);
      return;
    }
    if(st.mode === 'train'){
      renderTrainBody(body, countEl);
      return;
    }

    var weakArr = loadWeak();
    var searching = st.query.trim().length > 0;
    var volsToScan = (searching || st.vol === 'all' || st.vol === 'weak')
      ? VOLUMES
      : VOLUMES.filter(function(v){ return v.id === st.vol; });

    var html = [];
    if(st.ctxMatchLabel && st.highlightId){
      html.push('<div class="fv-ctx-bar">'
        + '<span>🎯 ' + esc(t('Matched formula card for your active question!', 'आपके वर्तमान प्रश्न से जुड़ा सूत्र कार्ड!')) + '</span>'
        + '<button type="button" id="fvCtxClear">' + esc(t('Browse All', 'सभी देखें')) + '</button>'
        + '</div>');
    }
    var totalShown = 0;

    volsToScan.forEach(function(v){
      var matched = v.cards.filter(function(c){
        if(st.vol === 'weak' && weakArr.indexOf(c.id) === -1) return false;
        if(st.trapsOnly && !c.trap && c.kind !== 'trap') return false;
        return cardMatchesQuery(v, c, st.query);
      });
      if(!matched.length) return;
      html.push('<div class="fv-vol-banner" style="border-left-color:'+v.color+'">'
        + '<div><strong>'+esc(t('Vol '+v.num+': '+v.titleEn, 'भाग '+v.num+': '+v.titleHi))+'</strong>'
        + '<small>'+matched.length+' '+esc(t('reference cards','रेफरेंस कार्ड'))+'</small></div>'
        + '<span class="fv-share">'+esc(v.share)+'</span>'
        + '</div>');
      matched.forEach(function(c){
        html.push(renderCardHtml(v, c, weakArr));
        totalShown++;
      });
    });

    if(!totalShown){
      var msg = st.vol === 'weak'
        ? t('No weak formulas starred yet. Tap "☆ Mark" on any card to save it for quick revision!', 'अभी कोई कमज़ोर सूत्र मार्क नहीं किया गया है। किसी भी कार्ड पर "☆ मार्क" दबाएँ।')
        : t('No matching formulas found. Try keywords like frustum, bayes, clock, alligation, or variance.', 'कोई सूत्र नहीं मिला। frustum, bayes, clock, alligation या variance खोजें।');
      body.innerHTML = '<div class="fv-empty">'+esc(msg)+'</div>';
    } else {
      body.innerHTML = html.join('');
      var ctxClr = body.querySelector('#fvCtxClear');
      if(ctxClr) ctxClr.addEventListener('click', function(){
        st.ctxMatchLabel = null;
        st.highlightId = null;
        st.vol = 'all';
        renderTabs();
        renderBody();
      });
      body.querySelectorAll('[data-star]').forEach(function(btn){
        btn.addEventListener('click', function(){
          toggleWeak(btn.getAttribute('data-star'));
          renderTabs();
          renderBody();
        });
      });
    }

    var totalAll = getAllCards().length;
    countEl.textContent = t(
      'Showing ' + totalShown + ' of ' + totalAll + ' cards · 100% Offline',
      totalShown + ' / ' + totalAll + ' कार्ड · 100% ऑफलाइन'
    );
  }

  function render(){
    if(!ov) return;
    var isCards = st.mode === 'cards';
    var isSprint = st.mode === 'sprint';
    var isTrain = st.mode === 'train';
    ov.querySelector('#fvTitle').textContent = isTrain
      ? t('🎯 Mini Speed Trainers (Infinite)', '🎯 मिनी स्पीड ट्रेनर्स (अनलिमिटेड)')
      : isSprint
      ? t('⚡ 60-Sec Formula & Trap Sprint', '⚡ 60-सेकंड सूत्र एवं ट्रैप स्प्रिंट')
      : isCards
      ? t('🃏 Formula Flashcards — Active Recall', '🃏 सूत्र फ्लैशकार्ड्स — एक्टिव रिकॉल')
      : t('📐 Paper 2 Part B — Formula & Trap Vault', '📐 पेपर 2 भाग B — सूत्र एवं ट्रैप वॉल्ट');
    ov.querySelector('#fvSub').textContent = isTrain
      ? t('Live Randomized Drills · Frac↔%, Clocks, Origin–Scale & Calendars', 'लाइव रैंडम अभ्यास · भिन्न↔%, घड़ी, सांख्यिकी एवं कैलेंडर')
      : isSprint
      ? t('40 Rapid-Fire MPESB Questions · +3/−1 Reflex Drill', '40 रैपिड-फायर MPESB प्रश्न · +3/−1 रिफ्लेक्स ड्रिल')
      : isCards
      ? t('64 High-Yield MPESB Cards · Tap to Flip · Track Mastery', '64 महत्वपूर्ण MPESB कार्ड · टैप कर उत्तर देखें')
      : t('15-Page MPESB Mains Handbook · No-Calculator Shortcuts', '15-पेज MPESB मेंस हैंडबुक · बिना कैलकुलेटर शॉर्टकट');
    ov.querySelector('#fvLangBtn').textContent = isHi() ? 'EN' : 'हिं';
    ov.querySelector('#fvSearch').placeholder = t('Search formula, table, or trap (e.g. frustum, bayes, clock, ci)...', 'सूत्र, तालिका या ट्रैप खोजें (जैसे frustum, bayes, clock, ci)...');
    ov.querySelector('#fvDoneBtn').textContent = t('Done', 'बंद करें');

    var mv = ov.querySelector('#fvModeVault');
    var mc = ov.querySelector('#fvModeCards');
    var ms = ov.querySelector('#fvModeSprint');
    var mt = ov.querySelector('#fvModeTrain');
    mv.textContent = t('📖 Vault', '📖 वॉल्ट');
    mc.textContent = t('🃏 Cards', '🃏 कार्ड्स');
    ms.textContent = t('⚡ Sprint', '⚡ स्प्रिंट');
    mt.textContent = t('🎯 Trainers', '🎯 ट्रेनर्स');
    mv.className = 'fv-mbtn' + (!isCards && !isSprint && !isTrain ? ' on' : '');
    mc.className = 'fv-mbtn' + (isCards ? ' fc-on' : '');
    ms.className = 'fv-mbtn' + (isSprint ? ' sp-on' : '');
    mt.className = 'fv-mbtn' + (isTrain ? ' tr-on' : '');
    ov.querySelector('#fvSearchWrap').style.display = (isCards || isSprint || isTrain) ? 'none' : 'flex';

    renderTabs();
    renderBody();
  }

  function openVault(opts){
    opts = opts || {};
    ensureOverlay();
    st.mode = opts.mode || 'vault';
    if(opts.vol) st.vol = opts.vol;
    if(typeof opts.query === 'string'){
      st.query = opts.query;
      ov.querySelector('#fvSearch').value = st.query;
      ov.querySelector('#fvSearchClr').classList.toggle('on', st.query.length > 0);
    }
    if(st.mode === 'cards'){
      st.fcFilter = opts.fcFilter || st.fcFilter || 'all';
      buildFcDeck(st.fcFilter, true);
    }
    st.highlightId = opts.cardId || null;
    st.open = true;
    ov.classList.add('on');
    render();
    if(st.mode === 'vault' && st.highlightId){
      setTimeout(function(){
        var el = document.getElementById('fv_card_' + st.highlightId);
        if(el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }

  function openFlashcards(vol){
    openVault({ mode: 'cards', fcFilter: vol || 'all' });
  }
  function openSprint(vol){
    st.spFilter = vol || 'all';
    st.spRunning = false;
    st.spDone = false;
    openVault({ mode: 'sprint' });
  }
  function openTrainers(type){
    st.trType = type || 'frac';
    st.trQ = genTrainerQ(st.trType);
    st.trPicked = null;
    openVault({ mode: 'train' });
  }

  function closeVault(){
    stopSprintTimer();
    st.spRunning = false;
    st.open = false;
    if(ov) ov.classList.remove('on');
  }

  function openTopic(keyword){
    openVault({ mode: 'vault', vol: 'all', query: keyword || '' });
  }


  // Smart contextual matcher: maps active quiz / Arena question text -> exact Formula Card(s)
  var CTX_RULES = [
    { cardId: 'v1_divisibility', vol: 'vol1', re: /divisib|prime|coprime|digital root|1001|abcabc|विभाज|अभाज्य/i },
    { cardId: 'v1_factors_hcflcm', vol: 'vol1', re: /\bhcf\b|\blcm\b|\bgcd\b|trailing zero|unit digit|cyclicity|total factor|sum of factor|legendre|गुणनखंड|इकाई अंक|ल\.स\.|म\.स\./i },
    { cardId: 'v1_remainders', vol: 'vol1', re: /remainder|fermat|euler|totient|wilson|142857|modulo|\bmod\b|base conversion|शेषफल/i },
    { cardId: 'v1_series', vol: 'vol1', re: /arithmetic progression|geometric progression|\bap\b|\bgp\b|sum of first|natural number.*sum|समांतर श्रेणी|गुणोत्तर/i },
    { cardId: 'v1_ratio_alligation', vol: 'vol1', re: /alligation|mixture|replacement|partnership|proportion|componendo|अनुपात|मिश्रण|साझेदारी/i },
    { cardId: 'v1_time_work', vol: 'vol1', re: /time.*work|pipe|cistern|tank|tap|efficiency|\bmdh\b|wages|कार्य|नल|टंकी/i },
    { cardId: 'v1_tsd', vol: 'vol1', re: /speed|distance|train|platform|boat|stream|downstream|upstream|circular track|km\/h|m\/s|चाल|दूरी|रेलगाड़ी|नाव|धारा/i },
    { cardId: 'v1_frac_pct', vol: 'vol1', re: /fraction.*percent|14\.28|16\.67|11\.11|8\.33|6\.25|37\.5|62\.5|83\.33|भिन्न/i },
    { cardId: 'v1_profit_loss', vol: 'vol1', re: /profit|loss|discount|marked price|cost price|selling price|markup|shopkeeper|false weight|successive|लाभ|हानि|बट्टा|अंकित मूल्य|क्रय मूल्य/i },
    { cardId: 'v1_sici', vol: 'vol1', re: /compound interest|simple interest|\bci\b|\bsi\b|installment|per annum|compounded|चक्रवृद्धि|साधारण ब्याज|किस्त/i },
    { cardId: 'v2_pnc_archetypes', vol: 'vol2', re: /derangement|stars and bars|never together|always together|diagonal|handshake|collinear|grid.*rect/i },
    { cardId: 'v2_pnc_core', vol: 'vol2', re: /permutation|combination|arrange|committee|circular|necklace|subset|क्रमचय|संचय/i },
    { cardId: 'v2_sample_space', vol: 'vol2', re: /52[\s-]?card|face card|2 dice|two dice|3 coins|three coins|53 sundays|doublet|ताश|सिक्का/i },
    { cardId: 'v2_prob_laws', vol: 'vol2', re: /probability|bayes|binomial|conditional|independent|mutually exclusive|odds|प्रायिकता/i },
    { cardId: 'v2_origin_scale', vol: 'vol2', re: /origin|scale|each (observation|number|value).*(multipl|add|increas|decreas)|combined variance|y\s*=\s*ax/i },
    { cardId: 'v2_normal_corr_reg', vol: 'vol2', re: /normal|skew|68|95|99\.7|poisson|expectation|pearson|spearman|correlation|regression|सहसंबंध|प्रतिगमन/i },
    { cardId: 'v2_dispersion', vol: 'vol2', re: /variance|standard deviation|\bsd\b|coefficient of variation|\bcv\b|\biqr\b|quartile|mean deviation|bessel|प्रसरण|मानक विचलन|परास/i },
    { cardId: 'v2_central_tendency', vol: 'vol2', re: /\bmean\b|median|mode|geometric mean|harmonic mean|combined mean|माध्य|माध्यिका|बहुलक/i },
    { cardId: 'v3_3d_shortcuts', vol: 'vol3', re: /painted cube|melting|recast|scaling|pipe flow|1000\s*l|same base.*height/i },
    { cardId: 'v3_3d_solids', vol: 'vol3', re: /frustum|cylinder|cone|sphere|hemisphere|cuboid|cube|prism|pyramid|curved surface|total surface|volume|बेलन|शंकु|गोला|अर्धगोला|घन|घनाभ|छिन्नक|आयतन/i },
    { cardId: 'v3_circles', vol: 'vol3', re: /circle|semicircle|sector|segment|annulus|concentric|wheel|revolution|circumference|वृत्त|अर्धवृत्त|परिधि/i },
    { cardId: 'v3_quads_polygons', vol: 'vol3', re: /rhombus|trapezium|parallelogram|rectangle|square|hexagon|octagon|polygon|cyclic quad|path|border|चतुर्भुज|समचतुर्भुज|आयत|वर्ग|बहुभुज/i },
    { cardId: 'v3_triangles', vol: 'vol3', re: /triangle|heron|equilateral|isosceles|inradius|circumradius|pythagor|triplet|hypotenuse|त्रिभुज/i },
    { cardId: 'v3_algebra', vol: 'vol3', re: /quadratic|discriminant|logarithm|\blog\b|coordinate|slope|reciprocal|x\s*\+\s*1\/x|3abc|द्विघात|लघुगणक|निर्देशांक/i },
    { cardId: 'v4_ds_discipline', vol: 'vol4', re: /data sufficiency|statement i|statement ii|alone is sufficient|कथन I|पर्याप्त/i },
    { cardId: 'v4_di_antitrap', vol: 'vol4', re: /stacked bar|double pie|caselet|venn|missing di|bar chart|line graph/i },
    { cardId: 'v4_di_toolkit', vol: 'vol4', re: /pie chart|3\.6|percentage point|\bcagr\b|data interpretation|पाई चार्ट|डेटा व्याख्या/i },
    { cardId: 'v4_syllogism_cr', vol: 'vol4', re: /syllogism|only a few|either[\s-]or|assumption|conclusion|course of action|strong argument|निष्कर्ष|पूर्वधारणा/i },
    { cardId: 'v4_clocks', vol: 'vol4', re: /clock|minute hand|hour hand|mirror image|water image|coincide|reflex angle|घड़ी|सुई|दर्पण/i },
    { cardId: 'v4_calendars', vol: 'vol4', re: /calendar|leap year|odd day|century|15 aug|day of the week|कैलेंडर|लीप वर्ष/i },
    { cardId: 'v4_dir_blood_seat', vol: 'vol4', re: /shadow|facing north|facing south|blood relation|seating|circular table|ranking|overlap|दिशा|परछाई|रक्त संबंध|बैठक/i },
    { cardId: 'v4_series_dice_fig', vol: 'vol4', re: /number series|ejoty|coding|decoding|inequalit|dice|unfolded|counting figure|श्रृंखला|पासा|आकृति/i }
  ];

  function matchCardForText(text){
    var s = String(text || '');
    if(!s.trim()) return null;
    for(var i = 0; i < CTX_RULES.length; i++){
      if(CTX_RULES[i].re.test(s)) return CTX_RULES[i];
    }
    return null;
  }

  function openContextHint(questionText){
    var hit = matchCardForText(questionText);
    if(hit){
      st.ctxMatchLabel = hit.cardId;
      openVault({ mode: 'vault', vol: hit.vol, cardId: hit.cardId, query: '' });
    } else {
      st.ctxMatchLabel = null;
      openVault({ mode: 'vault', vol: 'vol1', query: '' });
    }
  }

  function maybeInjectInSubj(){
    var subj = document.getElementById('subj');
    if(!subj || !subj.classList.contains('on')) return;
    var hdr = subj.querySelector('#stitle') || subj.querySelector('h2') || subj.querySelector('.top');
    var txt = (subj.textContent || '');
    var isMpsi = /MPSI|Sub[\s-]?Inspector|SI\s+Mains/i.test(hdr ? hdr.textContent : txt);
    var old = document.getElementById('fvLaunchBtn');
    if(!isMpsi){ if(old) old.remove(); return; }
    injectStyles();
    var mastN = loadMastered().length;
    var subEn = 'Vault (32) · Cards (64) · ⚡ 60s Sprint (Best ' + getSprintBest() + ') · 🎯 4 Live Trainers';
    var subHi = 'वॉल्ट (32) · कार्ड्स (64) · ⚡ स्प्रिंट (बेस्ट ' + getSprintBest() + ') · 🎯 4 लाइव ट्रेनर्स';
    if(old){
      old.querySelector('strong').textContent = t('📐 Paper 2 Part B — Formula Vault & Flashcards', '📐 पेपर 2 भाग B — सूत्र वॉल्ट एवं फ्लैशकार्ड्स');
      old.querySelector('small').textContent = t(subEn, subHi);
      return;
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'fvLaunchBtn';
    btn.className = 'fv-btn-launch';
    btn.innerHTML = '<div><strong>'+esc(t('📐 Paper 2 Part B — Formula Vault & Flashcards', '📐 पेपर 2 भाग B — सूत्र वॉल्ट एवं फ्लैशकार्ड्स'))+'</strong>'
      + '<small>'+esc(t(subEn, subHi))+'</small></div>'
      + '<span class="fv-badge">'+esc(t('Open →','खोलें →'))+'</span>';
    btn.addEventListener('click', function(){ openVault({ mode: 'vault' }); });
    var syBtn = document.getElementById('syLaunchBtn');
    var list = subj.querySelector('#scs') || subj.querySelector('.scs') || subj.children[1];
    if(syBtn && syBtn.parentNode){
      syBtn.parentNode.insertBefore(btn, syBtn.nextSibling);
    } else if(list && list.parentNode){
      list.parentNode.insertBefore(btn, list);
    } else {
      subj.appendChild(btn);
    }
  }

  function maybeInjectInQuiz(){
    var quiz = document.getElementById('quiz');
    if(!quiz || !quiz.classList.contains('on')) return;
    var ruleEl = document.getElementById('rule');
    if(!ruleEl || !ruleEl.parentNode) return;
    injectStyles();
    var btn = document.getElementById('fvQuizHintBtn');
    if(!btn){
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'fvQuizHintBtn';
      btn.className = 'fv-qhint-btn';
      btn.addEventListener('click', function(){
        var qEl = document.getElementById('qtext') || quiz.querySelector('.qtext,.qt,h3') || quiz;
        openContextHint(qEl ? qEl.textContent : '');
      });
      ruleEl.parentNode.appendChild(btn);
    }
    btn.textContent = t('📐 Formula', '📐 सूत्र');
  }

  function init(){
    injectStyles();
    var subj = document.getElementById('subj');
    if(subj){
      new MutationObserver(maybeInjectInSubj).observe(subj, { attributes: true, attributeFilter: ['class'] });
      maybeInjectInSubj();
    }
    var quizEl = document.getElementById('quiz');
    if(quizEl){
      new MutationObserver(maybeInjectInQuiz).observe(quizEl, { attributes: true, attributeFilter: ['class'] });
      maybeInjectInQuiz();
    }
    new MutationObserver(function(){ maybeInjectInSubj(); maybeInjectInQuiz(); if(st.open) render(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  window.ParikshaFormulas = {
    open: openVault,
    openFlashcards: openFlashcards,
    openSprint: openSprint,
    openTrainers: openTrainers,
    close: closeVault,
    openTopic: openTopic,
    openContextHint: openContextHint,
    matchCardForText: matchCardForText,
    getVolumes: function(){ return VOLUMES; },
    getAllCards: getAllCards,
    getFlashcards: function(){ return FLASHCARDS; },
    getWeakIds: loadWeak
  };

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(init, 300); });
  else setTimeout(init, 300);
})();
