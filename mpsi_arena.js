/* Pariksha MPSI Mains Arena (v85):
 * 1. Paper II Part B "No-Calculator Speed Lab" — live randomized Maths/Stats/Prob/Mensuration/DI
 *    with inline SVG Pie & Bar charts, 35s per-question speed timer, step-by-step shortcuts
 * 2. On-Screen Rough-Work Scratchpad — smooth touch/pointer drawing pad (usable inside Speed Lab & globally)
 * 3. 60-Second Blitz Mode — fast +3/-1 sprint, combo streaks, offline personal-best leaderboard
 * 4. "Trap-Buster" Confusing-Pairs Quiz — 28 high-yield EN+HI exam lookalike traps
 * Offline-first, EN+HI bilingual, dark/light theme synced.
 */
(function(){
  'use strict';

  var BLITZ_KEY = 'pariksha_blitz_v1';

  function loadJSON(k, fb){
    try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }catch(_){ return fb; }
  }
  function saveJSON(k, v){
    try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){}
  }
  function isHi(){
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
  function randInt(a, b){ return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(a){
    var r = a.slice();
    for(var i = r.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = r[i]; r[i] = r[j]; r[j] = tmp;
    }
    return r;
  }
  function todayIso(){
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }
  function uniqueOpts(ans, candidates, fmt){
    var set = {}; set[String(ans)] = 1;
    var opts = [ans];
    candidates.forEach(function(c){
      if(opts.length < 4 && !set[String(c)]){ set[String(c)] = 1; opts.push(c); }
    });
    var bump = 1;
    while(opts.length < 4){
      var fb = typeof ans === 'number' ? +(ans + bump).toFixed(2) : String(ans) + ' ' + bump;
      bump++;
      if(!set[String(fb)]){ set[String(fb)] = 1; opts.push(fb); }
    }
    var shuf = shuffle(opts);
    var aIdx = shuf.indexOf(ans);
    return { opts: shuf.map(function(v){ return fmt ? fmt(v) : String(v); }), a: aIdx };
  }

  // ---------- Inline SVG Chart Generators (DI) ----------
  function makePieSVG(items){
    var cx = 90, cy = 90, r = 70;
    var total = items.reduce(function(s, x){ return s + x.v; }, 0);
    var colors = ['#3b6df0', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    var angle = -Math.PI / 2;
    var paths = '';
    items.forEach(function(it, i){
      var slice = (it.v / total) * Math.PI * 2;
      var x1 = cx + r * Math.cos(angle);
      var y1 = cy + r * Math.sin(angle);
      var x2 = cx + r * Math.cos(angle + slice);
      var y2 = cy + r * Math.sin(angle + slice);
      var large = slice > Math.PI ? 1 : 0;
      paths += '<path d="M'+cx+' '+cy+' L'+x1.toFixed(1)+' '+y1.toFixed(1)+' A'+r+' '+r+' 0 '+large+' 1 '+x2.toFixed(1)+' '+y2.toFixed(1)+' Z" fill="'+colors[i%colors.length]+'" stroke="#fff" stroke-width="1.5"/>';
      var mid = angle + slice / 2;
      var lx = cx + (r * 0.62) * Math.cos(mid);
      var ly = cy + (r * 0.62) * Math.sin(mid);
      paths += '<text x="'+lx.toFixed(1)+'" y="'+ly.toFixed(1)+'" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="11" font-weight="700">'+it.v+'%</text>';
      angle += slice;
    });
    var legend = items.map(function(it, i){
      return '<div style="display:flex;align-items:center;gap:6px;font-size:12px"><span style="width:10px;height:10px;border-radius:3px;background:'+colors[i%colors.length]+';display:inline-block"></span><b>'+esc(it.l)+'</b>: '+it.v+'%</div>';
    }).join('');
    return '<div style="display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;margin:10px 0">'
      + '<svg viewBox="0 0 180 180" width="165" height="165" aria-label="Pie chart">'+paths+'</svg>'
      + '<div style="display:flex;flex-direction:column;gap:5px">'+legend+'</div></div>';
  }

  function makeBarSVG(items, unit){
    var maxV = Math.max.apply(null, items.map(function(x){ return x.v; }));
    var colors = ['#3b6df0', '#10b981', '#f59e0b', '#8b5cf6'];
    var w = 300, h = 155, barW = 42, gap = 22, startX = 36, baseY = 128, maxH = 98;
    var bars = '<line x1="26" y1="'+baseY+'" x2="288" y2="'+baseY+'" stroke="#94a3b8" stroke-width="1.2"/>';
    items.forEach(function(it, i){
      var bh = Math.round((it.v / maxV) * maxH);
      var x = startX + i * (barW + gap);
      var y = baseY - bh;
      bars += '<rect x="'+x+'" y="'+y+'" width="'+barW+'" height="'+bh+'" rx="5" fill="'+colors[i%colors.length]+'"/>';
      bars += '<text x="'+(x+barW/2)+'" y="'+(y-6)+'" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">'+it.v+(unit||'')+'</text>';
      bars += '<text x="'+(x+barW/2)+'" y="'+(baseY+15)+'" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">'+esc(it.l)+'</text>';
    });
    return '<div style="display:flex;justify-content:center;margin:10px 0"><svg viewBox="0 0 '+w+' '+h+'" style="width:100%;max-width:340px;height:auto" aria-label="Bar chart">'+bars+'</svg></div>';
  }

  // ---------- Paper II Part B Live Randomized Generators ----------
  function genSpeedQ(){
    var types = ['pct', 'cisi2', 'stats', 'pie', 'bar', 'prob', 'train', 'clock', 'profit', 'work'];
    var kind = pick(types);

    if(kind === 'pct'){
      var pcts = [[12.5,'1/8'],[16.67,'1/6'],[20,'1/5'],[25,'1/4'],[33.33,'1/3'],[37.5,'3/8'],[40,'2/5'],[62.5,'5/8']];
      var p = pick(pcts);
      var baseMap = { '1/8':8, '1/6':6, '1/5':5, '1/4':4, '1/3':3, '3/8':8, '2/5':5, '5/8':8 };
      var mult = baseMap[p[1]] * randInt(12, 48);
      var num = Number(p[1].split('/')[0]), den = Number(p[1].split('/')[1]);
      var ans = (mult / den) * num;
      var uo = uniqueOpts(ans, [ans + randInt(6, 18), Math.max(1, ans - randInt(6, 18)), ans + num * 5]);
      return {
        cat: 'Percentage', catHi: 'प्रतिशत',
        qEn: 'Without a calculator: Find ' + p[0] + '% of ' + mult + '.',
        qHi: 'बिना कैलकुलेटर ज्ञात करें: ' + mult + ' का ' + p[0] + '% कितना होगा?',
        opts: uo.opts, a: uo.a,
        expEn: 'Shortcut: ' + p[0] + '% = ' + p[1] + '. So (' + mult + ' ÷ ' + den + ') × ' + num + ' = ' + (mult/den) + ' × ' + num + ' = ' + ans + '.',
        expHi: 'शॉर्टकट: ' + p[0] + '% = ' + p[1] + '। अतः (' + mult + ' ÷ ' + den + ') × ' + num + ' = ' + ans + '।'
      };
    }

    if(kind === 'cisi2'){
      var P = pick([2000, 4000, 5000, 8000, 10000, 12000, 15000, 20000]);
      var R = pick([5, 10, 12, 15, 20]);
      var ans = P * (R / 100) * (R / 100);
      var uo = uniqueOpts(ans, [ans * 2, ans / 2, ans + R * 5, P * R / 100], function(v){ return '₹' + v; });
      return {
        cat: 'CI − SI (2 Yrs)', catHi: 'CI − SI (2 वर्ष)',
        qEn: 'Difference between Compound Interest and Simple Interest on ₹' + P + ' at ' + R + '% p.a. for 2 years?',
        qHi: '₹' + P + ' पर ' + R + '% वार्षिक दर से 2 वर्ष के चक्रवृद्धि व साधारण ब्याज का अंतर?',
        opts: uo.opts, a: uo.a,
        expEn: 'Shortcut: 2-yr CI − SI = P × (R/100)² = ' + P + ' × (' + R + '/100)² = ₹' + ans + '.',
        expHi: 'शॉर्टकट: 2 वर्ष का CI − SI = P × (R/100)² = ₹' + ans + '।'
      };
    }

    if(kind === 'stats'){
      var mean = randInt(18, 42);
      var median = mean + pick([-4, -3, -2, 2, 3, 4, 5]);
      var mode = 3 * median - 2 * mean;
      var uo = uniqueOpts(mode, [2 * median - mean, 3 * mean - 2 * median, mode + 4, mode - 3]);
      return {
        cat: 'Statistics', catHi: 'सांख्यिकी',
        qEn: 'If Mean = ' + mean + ' and Median = ' + median + ', find the empirical Mode.',
        qHi: 'यदि माध्य = ' + mean + ' और माध्यिका = ' + median + ' है, तो बहुलक (Mode) ज्ञात करें।',
        opts: uo.opts, a: uo.a,
        expEn: 'Empirical formula: Mode = 3·Median − 2·Mean = 3(' + median + ') − 2(' + mean + ') = ' + (3*median) + ' − ' + (2*mean) + ' = ' + mode + '.',
        expHi: 'सूत्र: बहुलक = 3·माध्यिका − 2·माध्य = ' + (3*median) + ' − ' + (2*mean) + ' = ' + mode + '।'
      };
    }

    if(kind === 'pie'){
      var vals = pick([
        [35, 25, 20, 20],
        [40, 25, 15, 20],
        [30, 25, 25, 20],
        [45, 20, 20, 15]
      ]);
      var labels = ['Food', 'Rent', 'Edu', 'Save'];
      var items = vals.map(function(v, i){ return { l: labels[i], v: v }; });
      var ti = randInt(0, 3);
      var ans = +(vals[ti] * 3.6).toFixed(1);
      var uo = uniqueOpts(ans, [+(vals[ti] * 3).toFixed(1), +(ans + 18).toFixed(1), +(ans - 18).toFixed(1)], function(v){ return v + '°'; });
      return {
        cat: 'DI · Pie Chart', catHi: 'DI · पाई चार्ट',
        svg: makePieSVG(items),
        qEn: 'What is the central angle of the sector "' + labels[ti] + '" (' + vals[ti] + '%)?',
        qHi: '"' + labels[ti] + '" (' + vals[ti] + '%) त्रिज्यखंड का केंद्रीय कोण कितने डिग्री है?',
        opts: uo.opts, a: uo.a,
        expEn: 'Shortcut: 1% = 3.6°. So ' + vals[ti] + '% × 3.6° = ' + ans + '°.',
        expHi: 'शॉर्टकट: 1% = 3.6°। अतः ' + vals[ti] + '% × 3.6° = ' + ans + '°।'
      };
    }

    if(kind === 'bar'){
      var items = [
        { l: '2022', v: randInt(40, 90) },
        { l: '2023', v: randInt(50, 110) },
        { l: '2024', v: randInt(60, 120) },
        { l: '2025', v: randInt(70, 130) }
      ];
      var askDiff = Math.random() < 0.5;
      if(askDiff){
        var diff = Math.abs(items[3].v - items[0].v);
        var uo = uniqueOpts(diff, [diff + 10, Math.max(2, diff - 10), Math.abs(items[2].v - items[1].v), items[3].v + items[0].v]);
        return {
          cat: 'DI · Bar Graph', catHi: 'DI · दंड आरेख',
          svg: makeBarSVG(items, ''),
          qEn: 'Find the absolute difference between 2025 and 2022 values.',
          qHi: 'वर्ष 2025 और 2022 के मानों का अंतर ज्ञात करें।',
          opts: uo.opts, a: uo.a,
          expEn: 'Read directly: |' + items[3].v + ' − ' + items[0].v + '| = ' + diff + '.',
          expHi: 'सीधा अंतर: |' + items[3].v + ' − ' + items[0].v + '| = ' + diff + '।'
        };
      } else {
        var sum = items[0].v + items[1].v + items[2].v + items[3].v;
        var avg = +(sum / 4).toFixed(2);
        var uo2 = uniqueOpts(avg, [+(avg + 5).toFixed(2), +(avg - 5).toFixed(2), +(avg + 2.5).toFixed(2)]);
        return {
          cat: 'DI · Bar Graph', catHi: 'DI · दंड आरेख',
          svg: makeBarSVG(items, ''),
          qEn: 'What is the average value across all 4 years?',
          qHi: 'सभी 4 वर्षों का औसत मान क्या है?',
          opts: uo2.opts, a: uo2.a,
          expEn: 'Sum = ' + items.map(function(x){return x.v;}).join(' + ') + ' = ' + sum + '. Average = ' + sum + ' ÷ 4 = ' + avg + '.',
          expHi: 'योग = ' + sum + '। औसत = ' + sum + ' ÷ 4 = ' + avg + '।'
        };
      }
    }

    if(kind === 'prob'){
      var qSet = pick([
        { qEn: 'Two fair dice are thrown. Probability that the sum is 7?', qHi: 'दो पासे फेंकने पर योग 7 आने की प्रायिकता?', ans: '1/6', c: ['1/12','5/36','1/9'], eEn: 'Favourable = (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 out of 36 → 1/6.', eHi: 'अनुकूल परिणाम = 6/36 = 1/6।' },
        { qEn: 'Three fair coins are tossed. Probability of getting EXACTLY 2 heads?', qHi: 'तीन सिक्के उछालने पर ठीक 2 चित (Head) आने की प्रायिकता?', ans: '3/8', c: ['1/4','1/2','1/8'], eEn: 'Total = 8. Favourable = HHT, HTH, THH = 3 → 3/8.', eHi: 'कुल = 8। अनुकूल = HHT, HTH, THH = 3 → 3/8।' },
        { qEn: 'One card is drawn from a 52-card deck. Probability it is a Face Card (J/Q/K)?', qHi: '52 ताश के पत्तों में से एक फेस कार्ड (J/Q/K) निकलने की प्रायिकता?', ans: '3/13', c: ['1/13','4/13','1/4'], eEn: 'Face cards = 12 out of 52 → 12/52 = 3/13.', eHi: 'फेस कार्ड = 12/52 = 3/13।' },
        { qEn: 'A bag has 4 red and 6 blue balls. Probability of drawing a red ball?', qHi: 'एक थैले में 4 लाल व 6 नीली गेंदें हैं। लाल गेंद निकलने की प्रायिकता?', ans: '2/5', c: ['3/5','1/5','2/3'], eEn: '4 / (4+6) = 4/10 = 2/5.', eHi: '4/10 = 2/5।' }
      ]);
      var uo = uniqueOpts(qSet.ans, qSet.c);
      return { cat: 'Probability', catHi: 'प्रायिकता', qEn: qSet.qEn, qHi: qSet.qHi, opts: uo.opts, a: uo.a, expEn: qSet.eEn, expHi: qSet.eHi };
    }

    if(kind === 'train'){
      var spKmh = pick([36, 54, 72, 90, 108]);
      var ms = spKmh * 5 / 18;
      var secs = pick([8, 10, 12, 15]);
      var len = ms * secs;
      var uo = uniqueOpts(len, [len + 30, Math.max(40, len - 30), spKmh * secs], function(v){ return v + ' m'; });
      return {
        cat: 'Speed & Train', catHi: 'चाल व ट्रेन',
        qEn: 'A train running at ' + spKmh + ' km/h crosses a pole in ' + secs + ' seconds. Length of the train?',
        qHi: spKmh + ' किमी/घंटा की चाल से चलती ट्रेन एक खंभे को ' + secs + ' सेकंड में पार करती है। लंबाई?',
        opts: uo.opts, a: uo.a,
        expEn: 'Convert: ' + spKmh + ' × 5/18 = ' + ms + ' m/s. Length = ' + ms + ' × ' + secs + ' = ' + len + ' m.',
        expHi: 'बदलें: ' + spKmh + ' × 5/18 = ' + ms + ' मी/से। लंबाई = ' + ms + ' × ' + secs + ' = ' + len + ' मी।'
      };
    }

    if(kind === 'clock'){
      var H = randInt(1, 11);
      var M = pick([10, 20, 30, 40, 50]);
      var ang = Math.abs(30 * H - 5.5 * M);
      if(ang > 180) ang = 360 - ang;
      var uo = uniqueOpts(ang, [ang + 15, Math.abs(ang - 15), ang + 30], function(v){ return v + '°'; });
      return {
        cat: 'Clock Angle', catHi: 'घड़ी कोण',
        qEn: 'Find the smaller angle between hour and minute hands at ' + H + ':' + M + '.',
        qHi: H + ':' + M + ' बजे घंटे और मिनट की सुई के बीच छोटा कोण ज्ञात करें।',
        opts: uo.opts, a: uo.a,
        expEn: 'Formula: |30H − 5.5M| = |' + (30*H) + ' − ' + (5.5*M) + '| = ' + Math.abs(30*H - 5.5*M) + '° → smaller angle = ' + ang + '°.',
        expHi: 'सूत्र: |30H − 5.5M| = |' + (30*H) + ' − ' + (5.5*M) + '| → छोटा कोण = ' + ang + '°।'
      };
    }

    if(kind === 'profit'){
      var x = pick([10, 20, 25, 30]);
      var ans = -(x * x) / 100;
      var uo = uniqueOpts(ans + '% loss', [ans + '% gain', (x/2) + '% loss', 'No change']);
      return {
        cat: 'Profit / %', catHi: 'लाभ / प्रतिशत',
        qEn: 'A price is increased by ' + x + '% and then decreased by ' + x + '%. Net change?',
        qHi: 'किसी मूल्य में पहले ' + x + '% वृद्धि और फिर ' + x + '% कमी की जाए। शुद्ध परिवर्तन?',
        opts: uo.opts, a: uo.a,
        expEn: 'Shortcut: Always a loss of x²/100 % = ' + x + '²/100 = ' + Math.abs(ans) + '% loss.',
        expHi: 'शॉर्टकट: हमेशा x²/100 % की हानि = ' + Math.abs(ans) + '% हानि।'
      };
    }

    // work
    var pairs = [[10,15,6],[12,24,8],[20,30,12],[15,30,10],[12,36,9],[18,36,12]];
    var pw = pick(pairs);
    var uoW = uniqueOpts(pw[2], [pw[2]+2, Math.max(2, pw[2]-2), Math.round((pw[0]+pw[1])/2)], function(v){ return v + ' days'; });
    return {
      cat: 'Work & Time', catHi: 'कार्य व समय',
      qEn: 'A finishes a job in ' + pw[0] + ' days, B in ' + pw[1] + ' days. Working together?',
      qHi: 'A किसी कार्य को ' + pw[0] + ' दिन में और B ' + pw[1] + ' दिन में करता है। दोनों मिलकर?',
      opts: uoW.opts, a: uoW.a,
      expEn: 'Shortcut: (A×B)/(A+B) = (' + pw[0] + '×' + pw[1] + ')/' + (pw[0]+pw[1]) + ' = ' + pw[2] + ' days.',
      expHi: 'शॉर्टकट: (A×B)/(A+B) = ' + pw[2] + ' दिन।'
    };
  }

  // ---------- Trap-Buster: 24 High-Yield Confusing Pairs (EN + HI) ----------
  var TRAPS = [
    { qEn: 'Which Article empowers HIGH COURTS to issue writs (for FR + legal rights)?', qHi: 'उच्च न्यायालय को रिट जारी करने की शक्ति किस अनुच्छेद में है?', opts: ['Article 32','Article 226','Article 131','Article 136'], a: 1, eEn: 'TRAP: Art. 32 = Supreme Court (FR only). Art. 226 = High Court (FR + other legal rights).', eHi: 'ट्रैप: अनु. 32 = सुप्रीम कोर्ट (केवल मौलिक अधिकार)। अनु. 226 = हाईकोर्ट (मौलिक + अन्य विधिक अधिकार)।' },
    { qEn: 'What does Section 482 of the NEW BNSS (2023) deal with?', qHi: 'नए BNSS (2023) की धारा 482 किससे संबंधित है?', opts: ['HC inherent quashing power','Anticipatory Bail (old CrPC 438)','Regular Bail (old CrPC 439)','Zero FIR'], a: 1, eEn: 'TRAP: Old CrPC 482 was HC quashing (now BNSS 528!). New BNSS 482 is Anticipatory Bail (old CrPC 438).', eHi: 'ट्रैप: पुरानी CrPC 482 (क्वैशिंग) अब BNSS 528 है। नई BNSS 482 अग्रिम जमानत (पुरानी 438) है।' },
    { qEn: 'Which Act introduced DYARCHY in the provinces (later abolished in 1935)?', qHi: 'किस अधिनियम ने प्रांतों में द्वैध शासन (Dyarchy) लागू किया?', opts: ['Act of 1909','Act of 1919','Act of 1935','Act of 1861'], a: 1, eEn: 'TRAP: 1909 = Separate electorates · 1919 = Provincial dyarchy · 1935 = Provincial autonomy.', eHi: 'ट्रैप: 1909 = पृथक निर्वाचन · 1919 = प्रांतीय द्वैध शासन · 1935 = प्रांतीय स्वायत्तता।' },
    { qEn: 'Which instrument measures atmospheric HUMIDITY (NOT liquid density)?', qHi: 'वायुमंडलीय आर्द्रता (न कि द्रव घनत्व) कौन-सा यंत्र मापता है?', opts: ['Hydrometer','Hygrometer','Barometer','Anemometer'], a: 1, eEn: 'TRAP: HyGRometer = water vapour/humidity (G for Gas). HyDRometer = liquid density (D for Density).', eHi: 'ट्रैप: हाइग्रोमीटर = आर्द्रता। हाइड्रोमीटर = द्रव का घनत्व।' },
    { qEn: 'Which writ asks "By what authority" a person holds a public office?', qHi: '"किस अधिकार से" कोई व्यक्ति लोक पद पर है — यह कौन-सी रिट पूछती है?', opts: ['Mandamus','Quo Warranto','Prohibition','Certiorari'], a: 1, eEn: 'TRAP: Mandamus = "We command". Quo Warranto = "By what authority".', eHi: 'ट्रैप: परमादेश = "हम आदेश देते हैं"। अधिकार पृच्छा = "किस अधिकार से"।' },
    { qEn: 'Which Article created the constitutional National Commission for BACKWARD Classes (NCBC)?', qHi: 'संवैधानिक राष्ट्रीय पिछड़ा वर्ग आयोग (NCBC) किस अनुच्छेद में है?', opts: ['Article 338','Article 338A','Article 338B','Article 340'], a: 2, eEn: 'TRAP: 338 = NCSC · 338A (89th) = NCST · 338B (102nd) = NCBC.', eHi: 'ट्रैप: 338 = SC · 338A (89वाँ) = ST · 338B (102वाँ) = OBC।' },
    { qEn: 'Who became the FIRST Governor-General of INDIA (not Bengal)?', qHi: 'भारत के पहले गवर्नर-जनरल (केवल बंगाल के नहीं) कौन थे?', opts: ['Warren Hastings','Lord William Bentinck','Lord Canning','Robert Clive'], a: 1, eEn: 'TRAP: Bengal = Hastings (1773) · India = Bentinck (1833) · Viceroy = Canning (1858).', eHi: 'ट्रैप: बंगाल = हेस्टिंग्स · भारत = बेंटिंक · वायसराय = कैनिंग।' },
    { qEn: 'Which Amendment replaced "Internal Disturbance" with "Armed Rebellion" in Art. 352?', qHi: 'किस संशोधन ने "आंतरिक अशांति" को "सशस्त्र विद्रोह" से बदला?', opts: ['42nd (1976)','44th (1978)','52nd (1985)','24th (1971)'], a: 1, eEn: 'TRAP: 42nd added Socialist/Secular/FD. 44th fixed Emergency safeguards & moved Property to 300A.', eHi: 'ट्रैप: 42वें ने समाजवाद/पंथनिरपेक्ष जोड़ा। 44वें ने आपातकाल सुरक्षा व संपत्ति अधिकार (300A) बदला।' },
    { qEn: 'Which writ is issued by a higher court to a lower court AFTER the judgment to quash it?', qHi: 'निर्णय के बाद निचली अदालत के आदेश को रद्द करने वाली रिट?', opts: ['Prohibition','Certiorari','Habeas Corpus','Mandamus'], a: 1, eEn: 'TRAP: Prohibition = while pending (prevents). Certiorari = after decision (quashes).', eHi: 'ट्रैप: प्रतिषेध = कार्यवाही के दौरान। उत्प्रेषण = निर्णय के बाद रद्द करने हेतु।' },
    { qEn: 'Which Article gives the GOVERNOR power to issue an Ordinance?', qHi: 'राज्यपाल की अध्यादेश जारी करने की शक्ति किस अनुच्छेद में है?', opts: ['Article 123','Article 213','Article 161','Article 200'], a: 1, eEn: 'TRAP: President = 123 (flip digits → 213 for Governor!). Pardoning: 72 vs 161.', eHi: 'ट्रैप: राष्ट्रपति = 123 (अंक पलटें → 213 राज्यपाल)। क्षमादान: 72 बनाम 161।' },
    { qEn: 'Which Article provides the Inter-State COUNCIL (not River Water Disputes)?', qHi: 'अंतर्राज्यीय परिषद (न कि नदी जल विवाद) किस अनुच्छेद में है?', opts: ['Article 262','Article 263','Article 280','Article 312'], a: 1, eEn: 'TRAP: 262 = Water Disputes. 263 = Inter-State Council.', eHi: 'ट्रैप: 262 = नदी जल विवाद। 263 = अंतर्राज्यीय परिषद।' },
    { qEn: 'Which State is NOT in the 6th Schedule of the Constitution?', qHi: 'निम्न में से कौन-सा राज्य छठी अनुसूची में शामिल नहीं है?', opts: ['Assam','Meghalaya','Manipur','Mizoram'], a: 2, eEn: 'TRAP: AMTM = Assam, Meghalaya, Tripura, Mizoram. Manipur is NOT included.', eHi: 'ट्रैप: AMTM (असम, मेघालय, त्रिपुरा, मिज़ोरम) — मणिपुर नहीं है।' },
    { qEn: 'Which chemical is BAKING Soda (not Washing Soda)?', qHi: 'बेकिंग सोडा (खाने का सोडा) का रासायनिक नाम?', opts: ['Sodium Carbonate','Sodium Bicarbonate','Sodium Hydroxide','Calcium Carbonate'], a: 1, eEn: 'TRAP: Baking = Bi-carbonate (NaHCO₃). Washing = Carbonate (Na₂CO₃·10H₂O).', eHi: 'ट्रैप: बेकिंग = बाइकार्बोनेट (NaHCO₃)। धोने का सोडा = कार्बोनेट।' },
    { qEn: 'Which plant tissue transports WATER (not food)?', qHi: 'पौधों में जल (न कि भोजन) का परिवहन कौन-सा ऊतक करता है?', opts: ['Phloem','Xylem','Cambium','Parenchyma'], a: 1, eEn: 'TRAP: Xylem = Water (upward). Phloem = Food (Ph-loem = Ph-ood).', eHi: 'ट्रैप: जाइलम = जल। फ्लोएम = भोजन।' },
    { qEn: 'Which gas is NOT one of the 8 pollutants in India’s NAQI?', qHi: 'भारत के 8-प्रदूषक NAQI में कौन-सी गैस शामिल नहीं है?', opts: ['Ozone (O₃)','Ammonia (NH₃)','Carbon Dioxide (CO₂)','Lead (Pb)'], a: 2, eEn: 'TRAP: CO₂ and CH₄ are greenhouse gases — NOT in NAQI (PM10, PM2.5, NO₂, SO₂, CO, O₃, NH₃, Pb).', eHi: 'ट्रैप: CO₂ और CH₄ ग्रीनहाउस गैसें हैं, NAQI में शामिल नहीं।' },
    { qEn: 'Which BNS section replaced IPC 124A (Sedition)?', qHi: 'IPC 124A (राजद्रोह) के स्थान पर BNS की कौन-सी धारा है?', opts: ['BNS 103','BNS 111','BNS 152','BNS 318'], a: 2, eEn: 'TRAP: BNS 103 = Murder · 111 = Organised Crime · 152 = Sovereignty · 318 = Cheating.', eHi: 'ट्रैप: 103 = हत्या · 111 = संगठित अपराध · 152 = संप्रभुता · 318 = छल।' },
    { qEn: 'Which subjects count belongs to the 12th Schedule (Municipalities)?', qHi: '12वीं अनुसूची (नगरपालिकाओं) में कितने विषय हैं?', opts: ['29 subjects','18 subjects','22 subjects','14 subjects'], a: 1, eEn: 'TRAP: 11th (Panchayats, 73rd) = 29 subjects. 12th (Municipalities, 74th) = 18 subjects.', eHi: 'ट्रैप: 11वीं (पंचायत) = 29 विषय। 12वीं (नगरपालिका) = 18 विषय।' },
    { qEn: 'Which cell division produces gametes (haploid cells)?', qHi: 'युग्मक (अगुणित कोशिकाएँ) किस कोशिका विभाजन से बनते हैं?', opts: ['Mitosis','Meiosis','Binary fission','Budding'], a: 1, eEn: 'TRAP: Mitosis = identical diploid growth cells. Meiosis = 4 haploid gametes.', eHi: 'ट्रैप: समसूत्री = समान द्विगुणित। अर्धसूत्री (Meiosis) = अगुणित युग्मक।' },
    { qEn: 'Which reserve is the fraction banks hold in CASH with RBI (not in liquid securities themselves)?', qHi: 'बैंकों को RBI के पास नकद रूप में कौन-सा अनुपात रखना होता है?', opts: ['SLR','CRR','Repo Rate','MSF'], a: 1, eEn: 'TRAP: CRR = Cash with RBI (no interest). SLR = cash/gold/G-secs held by the bank itself.', eHi: 'ट्रैप: CRR = RBI के पास नकद। SLR = बैंक के स्वयं के पास तरल परिसंपत्ति।' },
    { qEn: 'Which Amendment gave 10% EWS reservation (not OBC constitutional status)?', qHi: '10% EWS आरक्षण किस संशोधन से जोड़ा गया?', opts: ['101st Amendment','102nd Amendment','103rd Amendment','104th Amendment'], a: 2, eEn: 'TRAP: 101=GST · 102=NCBC (338B) · 103=EWS (15(6)/16(6)) · 104=2030/Anglo-Indian · 105=SEBC list · 106=Women.', eHi: 'ट्रैप: 101=GST · 102=NCBC · 103=EWS · 104=SC/ST 2030 · 105=राज्य सूची · 106=महिला आरक्षण।' },
    { qEn: 'Who was the FIRST permanent President of the Constituent Assembly (11 Dec 1946)?', qHi: 'संविधान सभा के पहले स्थायी अध्यक्ष (11 दिसंबर 1946) कौन थे?', opts: ['Sachchidananda Sinha','Rajendra Prasad','B. R. Ambedkar','B. N. Rau'], a: 1, eEn: 'TRAP: Sinha = Temporary (9 Dec). Prasad = Permanent (11 Dec). Rau = Adviser. Ambedkar = Drafting Chair.', eHi: 'ट्रैप: सिन्हा = अस्थायी। प्रसाद = स्थायी। राव = सलाहकार। अम्बेडकर = प्रारूप अध्यक्ष।' },
    { qEn: 'Which waterfall near Jabalpur is famous for marble rocks on the Narmada?', qHi: 'जबलपुर के पास नर्मदा पर संगमरमर चट्टानों के लिए प्रसिद्ध जलप्रपात?', opts: ['Chachai Falls','Dhuandhar Falls','Keoti Falls','Patalpani Falls'], a: 1, eEn: 'TRAP: Dhuandhar = Narmada (Jabalpur). Chachai = Bihad river (Rewa).', eHi: 'ट्रैप: धुआँधार = नर्मदा (जबलपुर)। चचाई = बीहड़ नदी (रीवा)।' },
    { qEn: 'Who coined the term "ECOSYSTEM" (1935) vs "ECOLOGY" (1866)?', qHi: '"इकोसिस्टम" (1935) शब्द किसने दिया (न कि "इकोलॉजी")?', opts: ['Ernst Haeckel','A. G. Tansley','Ramdeo Misra','Salim Ali'], a: 1, eEn: 'TRAP: Haeckel = Ecology (1866). Tansley = Ecosystem (1935). Ramdeo Misra = Indian Ecology.', eHi: 'ट्रैप: हेकेल = इकोलॉजी। टेन्सले = इकोसिस्टम। रामदेव मिश्र = भारतीय पारिस्थितिकी।' },
    { qEn: 'Who is the FIRST Indian to win an individual Olympic gold medal?', qHi: 'व्यक्तिगत ओलंपिक स्वर्ण पदक जीतने वाले पहले भारतीय कौन हैं?', opts: ['Neeraj Chopra','Abhinav Bindra','K. D. Jadhav','Milkha Singh'], a: 1, eEn: 'TRAP: Abhinav Bindra = First individual gold (2008 Shooting). Neeraj Chopra = First track-and-field gold (2020/21).', eHi: 'ट्रैप: अभिनव बिंद्रा = प्रथम व्यक्तिगत स्वर्ण (2008)। नीरज चोपड़ा = एथलेटिक्स में प्रथम स्वर्ण।' }
  ];

  // ---------- Styles ----------
  function injectStyles(){
    if(document.getElementById('maStyles')) return;
    var css = ''
      + '.ma-strip{margin:12px 0 16px;padding:14px;border-radius:16px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,rgba(255,255,255,.85))}'
      + '.ma-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}'
      + '.ma-hd h3{margin:0;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#64748b);font-weight:700}'
      + '.ma-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'
      + '@media(max-width:600px){.ma-grid{grid-template-columns:1fr}}'
      + '.ma-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.25));background:var(--bg2,var(--card,#fff));color:var(--text,#0f172a);cursor:pointer;text-align:left;font:inherit;transition:transform .12s,border-color .12s}'
      + '.ma-tile:hover{transform:translateY(-1px);border-color:#3b6df0}'
      + '.ma-badge{position:absolute;top:10px;right:10px;font-size:10px;font-weight:800;padding:2px 7px;border-radius:999px;background:rgba(139,92,246,.14);color:#7c3aed}'
      + '.ma-ico{font-size:19px}'
      + '.ma-t{font-size:13.5px;font-weight:800}'
      + '.ma-s{font-size:11.5px;color:var(--muted,#64748b);line-height:1.3}'
      // Overlay
      + '.ma-ov{position:fixed;inset:0;z-index:9690;display:none;flex-direction:column;background:var(--bg,#f8fafc);color:var(--text,#0f172a)}'
      + '.ma-ov.open{display:flex}'
      + '.ma-top{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff)}'
      + '.ma-chip{padding:4px 10px;border-radius:999px;font:800 13px ui-monospace,monospace;background:rgba(59,109,240,.13);color:#3b6df0}'
      + '.ma-chip.hot{background:rgba(239,68,68,.14);color:#dc2626}'
      + '.ma-btn{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:var(--text,#0f172a);padding:7px 12px;border-radius:10px;font:700 12.5px system-ui,sans-serif;cursor:pointer}'
      + '.ma-btn.pri{background:#3b6df0;border-color:#3b6df0;color:#fff}'
      + '.ma-body{flex:1;overflow-y:auto;padding:14px;max-width:740px;width:100%;margin:0 auto;box-sizing:border-box}'
      + '.ma-card{padding:16px;border-radius:16px;border:1px solid var(--line,rgba(125,135,160,.25));background:var(--card,#fff);box-shadow:0 6px 20px rgba(15,23,42,.05)}'
      + '.ma-q{font-size:16.5px;font-weight:800;line-height:1.4;margin:8px 0 12px}'
      + '.ma-opt{width:100%;text-align:left;padding:12px 14px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.3));background:var(--bg,#f8fafc);color:var(--text,#0f172a);font:600 14px/1.35 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;display:flex;gap:10px;align-items:flex-start}'
      + '.ma-opt.ok{background:rgba(22,163,74,.14);border-color:#16a34a;color:#15803d}'
      + '.ma-opt.bad{background:rgba(220,38,38,.14);border-color:#dc2626;color:#dc2626}'
      + '.ma-exp{margin-top:10px;padding:10px 12px;border-radius:11px;background:rgba(59,109,240,.08);font-size:13px;line-height:1.45}'
      + '.ma-foot{padding:10px 14px calc(10px + env(safe-area-inset-bottom,0));border-top:1px solid var(--line,rgba(125,135,160,.22));background:var(--card,#fff);display:flex;justify-content:space-between;align-items:center;gap:8px}'
      // Global Floating Pad Button & Scratchpad Drawer
      + '.ma-pad-fab{position:fixed;bottom:136px;right:14px;z-index:9745;width:44px;height:44px;border-radius:999px;border:1px solid rgba(15,23,42,.2);background:var(--card,#fff);color:var(--text,#0f172a);font-size:19px;box-shadow:0 6px 18px rgba(0,0,0,.16);cursor:pointer;display:flex;align-items:center;justify-content:center}'
      + '.ma-pad-ov{position:fixed;inset:0;z-index:9890;display:none;background:rgba(15,23,42,.38);align-items:flex-end;justify-content:center}'
      + '.ma-pad-ov.open{display:flex}'
      + '.ma-pad-box{width:100%;max-width:740px;height:52vh;min-height:300px;background:#fff;color:#0f172a;border-radius:18px 18px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -12px 36px rgba(0,0,0,.28)}'
      + '.ma-pad-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#f1f5f9;border-bottom:1px solid #cbd5e1}'
      + '.ma-col{width:22px;height:22px;border-radius:999px;border:2px solid #cbd5e1;cursor:pointer}'
      + '.ma-col.on{border-color:#0f172a;transform:scale(1.12)}'
      + '.ma-canvas-wrap{flex:1;position:relative;background-image:linear-gradient(rgba(148,163,184,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.18) 1px,transparent 1px);background-size:22px 22px;touch-action:none}'
      + '.ma-canvas{width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}'
      + '.ma-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}'
      + '.ma-kpi{padding:11px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--bg,#f8fafc);text-align:center}'
      + '.ma-kpi small{display:block;font-size:11px;color:var(--muted,#64748b);font-weight:700}'
      + '.ma-kpi strong{font-size:20px;display:block;margin-top:2px}';
    var st = document.createElement('style');
    st.id = 'maStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  // ---------- Scratchpad Canvas ----------
  var padOv = null, padCtx = null, padColor = '#0f172a', padDrawing = false, padLast = null;

  function ensurePad(){
    if(padOv) return;
    injectStyles();
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'maPadFab';
    fab.className = 'ma-pad-fab';
    fab.title = t('Rough-Work Scratchpad','रफ़-वर्क स्क्रैचपैड');
    fab.textContent = '✏️';
    fab.addEventListener('click', openPad);
    document.body.appendChild(fab);

    padOv = document.createElement('div');
    padOv.id = 'maPadOv';
    padOv.className = 'ma-pad-ov';
    padOv.innerHTML = ''
      + '<div class="ma-pad-box">'
      +   '<div class="ma-pad-bar">'
      +     '<b style="font-size:13px;flex:1" id="maPadTitle">Rough-Work Scratchpad</b>'
      +     '<button type="button" class="ma-col on" data-c="#0f172a" style="background:#0f172a"></button>'
      +     '<button type="button" class="ma-col" data-c="#2563eb" style="background:#2563eb"></button>'
      +     '<button type="button" class="ma-col" data-c="#dc2626" style="background:#dc2626"></button>'
      +     '<button type="button" class="ma-btn" id="maPadClear" style="padding:5px 10px">Clear</button>'
      +     '<button type="button" class="ma-btn" id="maPadClose" style="padding:5px 10px">✕</button>'
      +   '</div>'
      +   '<div class="ma-canvas-wrap"><canvas class="ma-canvas" id="maCanvas"></canvas></div>'
      + '</div>';
    document.body.appendChild(padOv);
    padOv.addEventListener('click', function(e){ if(e.target === padOv) closePad(); });
    padOv.querySelector('#maPadClose').addEventListener('click', closePad);
    padOv.querySelector('#maPadClear').addEventListener('click', clearPad);
    padOv.querySelectorAll('.ma-col').forEach(function(b){
      b.addEventListener('click', function(){
        padColor = b.getAttribute('data-c');
        padOv.querySelectorAll('.ma-col').forEach(function(x){ x.classList.toggle('on', x === b); });
      });
    });

    var cv = padOv.querySelector('#maCanvas');
    padCtx = cv.getContext('2d');
    function pt(e){
      var r = cv.getBoundingClientRect();
      var s = e.touches ? e.touches[0] : e;
      return { x: s.clientX - r.left, y: s.clientY - r.top };
    }
    function start(e){ padDrawing = true; padLast = pt(e); e.preventDefault(); }
    function move(e){
      if(!padDrawing || !padLast) return;
      var p = pt(e);
      padCtx.strokeStyle = padColor;
      padCtx.lineWidth = 2.6;
      padCtx.lineCap = 'round';
      padCtx.lineJoin = 'round';
      padCtx.beginPath();
      padCtx.moveTo(padLast.x, padLast.y);
      padCtx.lineTo(p.x, p.y);
      padCtx.stroke();
      padLast = p;
      e.preventDefault();
    }
    function end(){ padDrawing = false; padLast = null; }
    cv.addEventListener('mousedown', start); cv.addEventListener('mousemove', move); window.addEventListener('mouseup', end);
    cv.addEventListener('touchstart', start, { passive: false }); cv.addEventListener('touchmove', move, { passive: false }); cv.addEventListener('touchend', end);
  }
  function resizePad(){
    var cv = padOv && padOv.querySelector('#maCanvas');
    if(!cv) return;
    var r = cv.parentElement.getBoundingClientRect();
    var dpr = window.devicePixelRatio || 1;
    cv.width = Math.max(1, Math.round(r.width * dpr));
    cv.height = Math.max(1, Math.round(r.height * dpr));
    padCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function openPad(){
    ensurePad();
    padOv.querySelector('#maPadTitle').textContent = t('Rough-Work Scratchpad','रफ़-वर्क स्क्रैचपैड');
    padOv.classList.add('open');
    setTimeout(resizePad, 40);
  }
  function closePad(){ if(padOv) padOv.classList.remove('open'); }
  function clearPad(){
    var cv = padOv && padOv.querySelector('#maCanvas');
    if(!cv || !padCtx) return;
    padCtx.clearRect(0, 0, cv.width, cv.height);
  }

  // ---------- Blitz Question Pool ----------
  function buildBlitzPool(){
    var pool = [];
    TRAPS.forEach(function(tr){
      pool.push({ qEn: tr.qEn, qHi: tr.qHi, opts: tr.opts.map(function(o){return [o,o];}), a: tr.a, cat: 'Trap' });
    });
    var mpyq = window.MPSI_PYQ_2026;
    if(mpyq){
      ['A','B'].forEach(function(k){
        (mpyq[k]||[]).forEach(function(r){
          if(!r || !Array.isArray(r.o) || r.o.length < 2) return;
          var aIdx = Array.isArray(r.a) ? Number(r.a[0]) : Number(r.a);
          if(isNaN(aIdx)) return;
          pool.push({
            qEn: Array.isArray(r.q) ? r.q[0] : r.q,
            qHi: Array.isArray(r.q) ? (r.q[1]||r.q[0]) : r.q,
            opts: r.o.map(function(o){ return Array.isArray(o) ? [o[0], o[1]||o[0]] : [o,o]; }),
            a: aIdx, cat: 'PYQ'
          });
        });
      });
    }
    var reg = window.__pReg;
    if(reg && reg.MODES && reg.MODES.mpsi && Array.isArray(reg.MODES.mpsi.q)){
      reg.MODES.mpsi.q.slice(0, 200).forEach(function(r){
        if(!r || !Array.isArray(r.o) || r.o.length < 2) return;
        var aIdx = Array.isArray(r.a) ? Number(r.a[0]) : Number(r.a);
        if(isNaN(aIdx)) return;
        pool.push({
          qEn: Array.isArray(r.q) ? r.q[0] : r.q,
          qHi: Array.isArray(r.q) ? (r.q[1]||r.q[0]) : r.q,
          opts: r.o.map(function(o){ return Array.isArray(o) ? [o[0], o[1]||o[0]] : [o,o]; }),
          a: aIdx, cat: 'MPSI'
        });
      });
    }
    return shuffle(pool);
  }

  // ---------- Arena Overlay (Speed Lab / Blitz / Trap-Buster) ----------
  var st = { mode: '', q: null, picked: null, timer: null, secs: 35, score: 0, right: 0, wrong: 0, combo: 0, bestCombo: 0, pool: [], idx: 0, done: false };
  var ov = null;

  function ensureOverlay(){
    if(ov) return;
    injectStyles();
    ov = document.createElement('div');
    ov.id = 'maOverlay';
    ov.className = 'ma-ov';
    ov.innerHTML = ''
      + '<div class="ma-top">'
      +   '<b style="font-size:14px;flex:1" id="maTitle">Arena</b>'
      +   '<span class="ma-chip" id="maTimer">35s</span>'
      +   '<button type="button" class="ma-btn" id="maOpenPad" title="Scratchpad">✏️</button>'
      +   '<button type="button" class="ma-btn" id="maClose">✕</button>'
      + '</div>'
      + '<div class="ma-body" id="maBody"></div>'
      + '<div class="ma-foot" id="maFoot"></div>';
    document.body.appendChild(ov);
    ov.querySelector('#maClose').addEventListener('click', closeArena);
    ov.querySelector('#maOpenPad').addEventListener('click', openPad);
  }

  function openArena(mode){
    ensureOverlay();
    clearInterval(st.timer);
    st.mode = mode; st.score = 0; st.right = 0; st.wrong = 0; st.combo = 0; st.bestCombo = 0; st.picked = null; st.done = false; st.idx = 0;
    if(mode === 'speed'){
      st.q = genSpeedQ(); st.secs = 35; startTimer();
    } else if(mode === 'blitz'){
      st.pool = buildBlitzPool(); st.q = st.pool[0]; st.secs = 60; startTimer();
    } else {
      st.pool = shuffle(TRAPS); st.q = st.pool[0]; st.secs = 0;
    }
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }
  function closeArena(){
    clearInterval(st.timer);
    if(ov) ov.classList.remove('open');
    document.body.style.overflow = '';
    updateBadges();
  }

  function startTimer(){
    clearInterval(st.timer);
    updateTimerChip();
    st.timer = setInterval(function(){
      if(st.done || !ov || !ov.classList.contains('open')) return;
      if(st.mode === 'speed' && st.picked !== null) return;
      st.secs -= 1;
      updateTimerChip();
      if(st.secs <= 0){
        if(st.mode === 'blitz'){
          clearInterval(st.timer);
          st.done = true;
          saveBlitzScore(st.score, st.right, st.wrong, st.bestCombo);
          render();
        } else if(st.mode === 'speed'){
          st.picked = -1; // time up
          st.wrong += 1;
          render();
        }
      }
    }, 1000);
  }
  function updateTimerChip(){
    var el = ov && ov.querySelector('#maTimer');
    if(!el) return;
    if(st.mode === 'trap'){ el.style.display = 'none'; return; }
    el.style.display = 'inline-block';
    el.textContent = Math.max(0, st.secs) + 's';
    el.classList.toggle('hot', st.secs <= 10);
  }

  function saveBlitzScore(score, right, wrong, combo){
    var data = loadJSON(BLITZ_KEY, { best: [] });
    data.best = Array.isArray(data.best) ? data.best : [];
    data.best.push({ score: score, right: right, wrong: wrong, combo: combo, date: todayIso() });
    data.best.sort(function(a, b){ return b.score - a.score; });
    data.best = data.best.slice(0, 5);
    saveJSON(BLITZ_KEY, data);
  }

  function render(){
    if(!ov) return;
    var titleEl = ov.querySelector('#maTitle');
    var body = ov.querySelector('#maBody');
    var foot = ov.querySelector('#maFoot');
    updateTimerChip();

    if(st.mode === 'speed'){
      titleEl.textContent = t('Speed Lab (No Calculator)','स्पीड लैब (बिना कैलकुलेटर)');
      var q = st.q;
      var html = '<div class="ma-card">'
        + '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted,#64748b);font-weight:700">'
        +   '<span>'+esc(t(q.cat, q.catHi))+'</span>'
        +   '<span>✓ '+st.right+' · ✗ '+st.wrong+'</span>'
        + '</div>'
        + (q.svg || '')
        + '<p class="ma-q">'+esc(t(q.qEn, q.qHi))+'</p>'
        + q.opts.map(function(o, i){
            var cls = 'ma-opt';
            if(st.picked !== null){
              if(i === q.a) cls += ' ok';
              else if(i === st.picked) cls += ' bad';
            }
            return '<button type="button" class="'+cls+'" data-opt="'+i+'"'+(st.picked!==null?' disabled':'')+'><b>'+(['A','B','C','D'][i])+'.</b><span>'+esc(o)+'</span></button>';
          }).join('')
        + (st.picked !== null ? '<div class="ma-exp">'+(st.picked===-1?('<b>'+esc(t('Time up! ','समय समाप्त! '))+'</b>'):'')+esc(t(q.expEn, q.expHi))+'</div>' : '')
        + '</div>';
      body.innerHTML = html;
      foot.innerHTML = '<button type="button" class="ma-btn" id="maPadFoot">✏️ '+esc(t('Rough Pad','रफ़ पैड'))+'</button>'
        + '<button type="button" class="ma-btn pri" id="maNext">'+esc(t('New Random Q →','नया सवाल →'))+'</button>';
      body.querySelectorAll('[data-opt]').forEach(function(b){
        b.addEventListener('click', function(){
          if(st.picked !== null) return;
          st.picked = Number(b.getAttribute('data-opt'));
          if(st.picked === q.a) st.right++; else st.wrong++;
          render();
        });
      });
      foot.querySelector('#maPadFoot').addEventListener('click', openPad);
      foot.querySelector('#maNext').addEventListener('click', function(){
        st.q = genSpeedQ(); st.picked = null; st.secs = 35; startTimer(); render();
      });
      return;
    }

    if(st.mode === 'blitz'){
      titleEl.textContent = t('60-Second Blitz','60-सेकंड ब्लिट्ज़');
      if(st.done){
        var bd = loadJSON(BLITZ_KEY, { best: [] });
        var rows = (bd.best||[]).map(function(r, i){
          return '<div style="display:flex;justify-content:space-between;padding:7px 10px;border-radius:8px;background:var(--bg,#f8fafc);margin-bottom:5px;font-size:13px"><b>#'+(i+1)+' · '+r.score+' pts</b><span>✓'+r.right+' ✗'+r.wrong+' · 🔥'+r.combo+'</span></div>';
        }).join('');
        body.innerHTML = '<div class="ma-card" style="text-align:center">'
          + '<div style="font-size:36px">⚡</div>'
          + '<h2 style="margin:4px 0">'+st.score+' '+esc(t('points','अंक'))+'</h2>'
          + '<div class="ma-kpis">'
          +   '<div class="ma-kpi"><small>'+esc(t('Right','सही'))+'</small><strong style="color:#16a34a">'+st.right+'</strong></div>'
          +   '<div class="ma-kpi"><small>'+esc(t('Wrong','गलत'))+'</small><strong style="color:#dc2626">'+st.wrong+'</strong></div>'
          +   '<div class="ma-kpi"><small>'+esc(t('Best Combo','सर्वश्रेष्ठ कॉम्बो'))+'</small><strong>🔥'+st.bestCombo+'</strong></div>'
          + '</div>'
          + '<div style="text-align:left;margin-top:12px"><div style="font-size:12px;font-weight:800;margin-bottom:6px;color:var(--muted,#64748b)">'+esc(t('Personal Best Leaderboard','व्यक्तिगत सर्वश्रेष्ठ स्कोर'))+'</div>'+rows+'</div>'
          + '</div>';
        foot.innerHTML = '<button type="button" class="ma-btn" id="maBack">'+esc(t('Close','बंद करें'))+'</button>'
          + '<button type="button" class="ma-btn pri" id="maRetry">↻ '+esc(t('Play Again','फिर खेलें'))+'</button>';
        foot.querySelector('#maBack').addEventListener('click', closeArena);
        foot.querySelector('#maRetry').addEventListener('click', function(){ openArena('blitz'); });
        return;
      }
      var bq = st.q;
      body.innerHTML = '<div class="ma-card">'
        + '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:6px">'
        +   '<span style="color:#3b6df0">'+esc(t('Score: ','स्कोर: '))+st.score+'</span>'
        +   '<span>'+(st.combo >= 2 ? '🔥 '+st.combo+'x combo' : ('✓'+st.right+' ✗'+st.wrong))+'</span>'
        + '</div>'
        + '<p class="ma-q">'+esc(t(bq.qEn, bq.qHi))+'</p>'
        + bq.opts.map(function(o, i){
            return '<button type="button" class="ma-opt" data-bopt="'+i+'"><b>'+(['A','B','C','D'][i])+'.</b><span>'+esc(t(o[0], o[1]))+'</span></button>';
          }).join('')
        + '</div>';
      foot.innerHTML = '<span style="font-size:12px;color:var(--muted,#64748b)">+3 / −1</span>'
        + '<button type="button" class="ma-btn" id="maStop">'+esc(t('Finish','समाप्त'))+'</button>';
      body.querySelectorAll('[data-bopt]').forEach(function(b){
        b.addEventListener('click', function(){
          var p = Number(b.getAttribute('data-bopt'));
          if(p === bq.a){
            st.right++; st.combo++; if(st.combo > st.bestCombo) st.bestCombo = st.combo;
            st.score += 3 + (st.combo >= 3 ? 1 : 0);
            b.classList.add('ok');
          } else {
            st.wrong++; st.combo = 0; st.score -= 1;
            b.classList.add('bad');
          }
          setTimeout(function(){
            if(st.done) return;
            st.idx = (st.idx + 1) % st.pool.length;
            st.q = st.pool[st.idx];
            render();
          }, 180);
        });
      });
      foot.querySelector('#maStop').addEventListener('click', function(){
        clearInterval(st.timer); st.done = true; saveBlitzScore(st.score, st.right, st.wrong, st.bestCombo); render();
      });
      return;
    }

    // Trap-Buster mode
    titleEl.textContent = t('Trap-Buster (Confusing Pairs)','ट्रैप-बस्टर (भ्रमित करने वाले जोड़े)');
    var tr = st.q;
    body.innerHTML = '<div class="ma-card">'
      + '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted,#64748b);font-weight:700">'
      +   '<span>🪤 '+(st.idx+1)+' / '+st.pool.length+'</span>'
      +   '<span>✓ '+st.right+' · ✗ '+st.wrong+'</span>'
      + '</div>'
      + '<p class="ma-q">'+esc(t(tr.qEn, tr.qHi))+'</p>'
      + tr.opts.map(function(o, i){
          var cls = 'ma-opt';
          if(st.picked !== null){
            if(i === tr.a) cls += ' ok';
            else if(i === st.picked) cls += ' bad';
          }
          return '<button type="button" class="'+cls+'" data-topt="'+i+'"'+(st.picked!==null?' disabled':'')+'><b>'+(['A','B','C','D'][i])+'.</b><span>'+esc(o)+'</span></button>';
        }).join('')
      + (st.picked !== null ? '<div class="ma-exp">'+esc(t(tr.eEn, tr.eHi))+'</div>' : '')
      + '</div>';
    foot.innerHTML = '<button type="button" class="ma-btn" id="maTPrev">← '+esc(t('Prev','पिछला'))+'</button>'
      + '<button type="button" class="ma-btn pri" id="maTNext">'+esc(t('Next Trap →','अगला ट्रैप →'))+'</button>';
    body.querySelectorAll('[data-topt]').forEach(function(b){
      b.addEventListener('click', function(){
        if(st.picked !== null) return;
        st.picked = Number(b.getAttribute('data-topt'));
        if(st.picked === tr.a) st.right++; else st.wrong++;
        render();
      });
    });
    foot.querySelector('#maTPrev').addEventListener('click', function(){
      st.idx = (st.idx - 1 + st.pool.length) % st.pool.length; st.q = st.pool[st.idx]; st.picked = null; render();
    });
    foot.querySelector('#maTNext').addEventListener('click', function(){
      st.idx = (st.idx + 1) % st.pool.length; st.q = st.pool[st.idx]; st.picked = null; render();
    });
  }

  // ---------- Home Strip ----------
  function updateBadges(){
    var bEl = document.getElementById('maBestBlitz');
    if(bEl){
      var bd = loadJSON(BLITZ_KEY, { best: [] });
      var top = bd.best && bd.best[0] ? bd.best[0].score : null;
      bEl.textContent = top !== null ? ('Best ' + top) : '60s';
    }
  }

  function injectLauncher(){
    injectStyles();
    ensurePad();
    if(document.getElementById('maStrip')) return;
    var home = document.getElementById('home');
    if(!home) return;
    var strip = document.createElement('section');
    strip.id = 'maStrip';
    strip.className = 'ma-strip';
    strip.innerHTML = ''
      + '<div class="ma-hd"><h3>MPSI Mains Arena</h3></div>'
      + '<div class="ma-grid">'
      +   '<button type="button" class="ma-tile" data-ma="speed">'
      +     '<span class="ma-badge">Live SVG</span>'
      +     '<span class="ma-ico">🧮</span>'
      +     '<span class="ma-t">Speed Lab (Part B)</span>'
      +     '<span class="ma-s">Randomized Maths, Stats, DI &amp; 35s timer</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="blitz">'
      +     '<span class="ma-badge" id="maBestBlitz">60s</span>'
      +     '<span class="ma-ico">⚡</span>'
      +     '<span class="ma-t">60-Second Blitz</span>'
      +     '<span class="ma-s">Combo streak +3/−1 high-score sprint</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="trap">'
      +     '<span class="ma-badge">24 traps</span>'
      +     '<span class="ma-ico">🪤</span>'
      +     '<span class="ma-t">Trap-Buster Quiz</span>'
      +     '<span class="ma-s">Confusing pairs &amp; exam lookalikes</span>'
      +   '</button>'
      + '</div>';
    var anchor = document.getElementById('lmStrip') || document.getElementById('modes');
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(strip, anchor);
    else home.appendChild(strip);
    strip.querySelectorAll('[data-ma]').forEach(function(btn){
      btn.addEventListener('click', function(){ openArena(btn.getAttribute('data-ma')); });
    });
    updateBadges();
  }

  window.ParikshaArena = { open: openArena, close: closeArena, openPad: openPad };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(injectLauncher, 240); });
  } else {
    setTimeout(injectLauncher, 240);
  }
  window.addEventListener('load', function(){ setTimeout(function(){ injectLauncher(); updateBadges(); }, 380); });
})();
