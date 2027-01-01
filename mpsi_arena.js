/* Pariksha MPSI Mains Arena (v89 — 100% Bilingual + 6 High-Yield Tools):
 * 1. Paper II Part B "No-Calculator Speed Lab" — 14 live randomized Maths/Stats/Prob/Mensuration/DI/HCF-LCM/Ratio/Avg
 *    with inline bilingual SVG Pie & Bar charts, 35s timer, step-by-step bilingual shortcuts & bilingual options
 * 2. 60-Second Blitz Mode — fast +3/-1 sprint, combo streaks, offline personal-best leaderboard
 * 3. "Trap-Buster" Confusing-Pairs Quiz — 32 high-yield EN+HI exam lookalike traps (fully bilingual options!)
 * 4. Mains Mock Timer & −1/3 Calculator — 2-hr Paper I/II / 30m sectional countdown + live net-score calculator
 * 5. BNS / BNSS / BSA Quick Converter — searchable IPC→BNS, CrPC→BNSS, IEA→BSA table + Quiz Me mode
 * 6. Chronology & Timeline Orderer — interactive tap-to-order History/Polity/MP events with instant year reveal
 * + Global On-Screen Rough-Work Scratchpad (bilingual).
 * Offline-first, 100% EN+HI bilingual with live language toggle & MutationObserver sync, dark/light theme synced.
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
    // 1. Authoritative app_core.js flag
    var htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if(htmlLang === 'hi') return true;
    if(htmlLang === 'en'){
      var btn = document.getElementById('lgBtn');
      if(btn && (btn.textContent || '').trim().toUpperCase() === 'EN') return true;
      return false;
    }
    var btn2 = document.getElementById('lgBtn');
    if(btn2 && (btn2.textContent || '').trim().toUpperCase() === 'EN') return true;
    var pk = loadJSON('pk1', {});
    return !!(pk && pk.lang === 'hi');
  }
  function toggleGlobalLang(){
    var lgBtn = document.getElementById('lgBtn');
    if(lgBtn){
      lgBtn.click();
    } else {
      var next = isHi() ? 'en' : 'hi';
      document.documentElement.lang = next;
      var pk = loadJSON('pk1', {});
      pk.lang = next;
      saveJSON('pk1', pk);
    }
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
  function gcd(a, b){ while(b){ var t0 = b; b = a % b; a = t0; } return a; }

  // Creates shuffled bilingual options: returns { opts: [en...], optsHi: [hi...], a: index }
  function uniqueOpts(ans, candidates, fmtEn, fmtHi){
    var set = {}; set[String(ans)] = 1;
    var raw = [ans];
    candidates.forEach(function(c){
      if(raw.length < 4 && !set[String(c)]){ set[String(c)] = 1; raw.push(c); }
    });
    var bump = 1;
    while(raw.length < 4){
      var fb = typeof ans === 'number' ? +(ans + bump).toFixed(2) : String(ans) + ' ' + bump;
      bump++;
      if(!set[String(fb)]){ set[String(fb)] = 1; raw.push(fb); }
    }
    var shuf = shuffle(raw);
    var aIdx = shuf.indexOf(ans);
    return {
      opts: shuf.map(function(v){ return fmtEn ? fmtEn(v) : String(v); }),
      optsHi: shuf.map(function(v){ return fmtHi ? fmtHi(v) : (fmtEn ? fmtEn(v) : String(v)); }),
      a: aIdx
    };
  }
  function uniquePairOpts(ansPair, candPairs){
    var set = {}; set[ansPair[0]] = 1;
    var raw = [ansPair];
    candPairs.forEach(function(c){
      if(raw.length < 4 && !set[c[0]]){ set[c[0]] = 1; raw.push(c); }
    });
    var shuf = shuffle(raw);
    var aIdx = -1;
    for(var i = 0; i < shuf.length; i++){ if(shuf[i][0] === ansPair[0]){ aIdx = i; break; } }
    return {
      opts: shuf.map(function(p){ return p[0]; }),
      optsHi: shuf.map(function(p){ return p[1] || p[0]; }),
      a: aIdx
    };
  }

  // ---------- Inline Bilingual SVG Chart Generators (DI) ----------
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
      var lbl = t(it.l, it.lHi || it.l);
      return '<div style="display:flex;align-items:center;gap:6px;font-size:12px"><span style="width:10px;height:10px;border-radius:3px;background:'+colors[i%colors.length]+';display:inline-block"></span><b>'+esc(lbl)+'</b>: '+it.v+'%</div>';
    }).join('');
    return '<div style="display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;margin:10px 0">'
      + '<svg viewBox="0 0 180 180" width="165" height="165" aria-label="'+esc(t('Pie chart','पाई चार्ट'))+'">'+paths+'</svg>'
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
      bars += '<text x="'+(x+barW/2)+'" y="'+(baseY+15)+'" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">'+esc(t(it.l, it.lHi || it.l))+'</text>';
    });
    return '<div style="display:flex;justify-content:center;margin:10px 0"><svg viewBox="0 0 '+w+' '+h+'" style="width:100%;max-width:340px;height:auto" aria-label="'+esc(t('Bar chart','दंड आरेख'))+'">'+bars+'</svg></div>';
  }

  function makeLineSVG(items, unit){
    var maxV = Math.max.apply(null, items.map(function(x){ return x.v; }));
    var minV = Math.min.apply(null, items.map(function(x){ return x.v; }));
    var pad = Math.max(10, Math.round((maxV - minV) * 0.25));
    var lo = Math.max(0, minV - pad), hi = maxV + pad;
    var w = 310, h = 160, x0 = 36, x1 = 286, y0 = 24, y1 = 126;
    var step = (x1 - x0) / Math.max(1, items.length - 1);
    var pts = items.map(function(it, i){
      var x = x0 + i * step;
      var y = y1 - ((it.v - lo) / Math.max(1, hi - lo)) * (y1 - y0);
      return { x: x, y: y, l: it.l, lHi: it.lHi, v: it.v };
    });
    var poly = pts.map(function(p){ return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    var dots = pts.map(function(p){
      return '<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="4.5" fill="#3b6df0" stroke="#fff" stroke-width="1.5"/>'
        + '<text x="'+p.x.toFixed(1)+'" y="'+(p.y-9).toFixed(1)+'" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">'+p.v+(unit||'')+'</text>'
        + '<text x="'+p.x.toFixed(1)+'" y="'+(y1+18)+'" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">'+esc(t(p.l, p.lHi||p.l))+'</text>';
    }).join('');
    return '<div style="display:flex;justify-content:center;margin:10px 0"><svg viewBox="0 0 '+w+' '+h+'" style="width:100%;max-width:340px;height:auto" aria-label="'+esc(t('Line chart','रेखा आरेख'))+'">'
      + '<line x1="26" y1="'+y1+'" x2="294" y2="'+y1+'" stroke="#94a3b8" stroke-width="1.2"/>'
      + '<polyline fill="none" stroke="#3b6df0" stroke-width="2.6" stroke-linejoin="round" points="'+poly+'"/>'
      + dots + '</svg></div>';
  }

  function makeTableHTML(headers, headersHi, rows){
    var ths = headers.map(function(h, i){
      return '<th style="padding:7px 8px;border:1px solid rgba(148,163,184,.35);background:rgba(59,109,240,.10);font-size:12px">'+esc(t(h, headersHi[i]||h))+'</th>';
    }).join('');
    var trs = rows.map(function(r){
      return '<tr>' + r.map(function(cell){
        var txt = Array.isArray(cell) ? t(cell[0], cell[1]) : cell;
        return '<td style="padding:7px 8px;border:1px solid rgba(148,163,184,.28);text-align:center;font-size:12.5px;font-weight:600">'+esc(txt)+'</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div style="overflow-x:auto;margin:10px 0"><table style="width:100%;border-collapse:collapse;border-radius:10px;overflow:hidden"><thead><tr>'+ths+'</tr></thead><tbody>'+trs+'</tbody></table></div>';
  }

  // ---------- Paper II Part B Live Randomized Generators (16 Types, 100% Bilingual) ----------
  function genSpeedQ(){
    var types = ['pct', 'cisi2', 'stats', 'pie', 'bar', 'line', 'table', 'prob', 'train', 'clock', 'profit', 'work', 'ratio', 'avg', 'hcflcm', 'mens'];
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
        kind: kind, cat: 'Percentage', catHi: 'प्रतिशत',
        qEn: 'Without a calculator: Find ' + p[0] + '% of ' + mult + '.',
        qHi: 'बिना कैलकुलेटर ज्ञात करें: ' + mult + ' का ' + p[0] + '% कितना होगा?',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Shortcut: ' + p[0] + '% = ' + p[1] + '. So (' + mult + ' ÷ ' + den + ') × ' + num + ' = ' + (mult/den) + ' × ' + num + ' = ' + ans + '.',
        expHi: 'शॉर्टकट: ' + p[0] + '% = ' + p[1] + '। अतः (' + mult + ' ÷ ' + den + ') × ' + num + ' = ' + (mult/den) + ' × ' + num + ' = ' + ans + '।'
      };
    }

    if(kind === 'cisi2'){
      var P = pick([2000, 4000, 5000, 8000, 10000, 12000, 15000, 20000]);
      var R = pick([5, 10, 12, 15, 20]);
      var ans = P * (R / 100) * (R / 100);
      var uo = uniqueOpts(ans, [ans * 2, ans / 2, ans + R * 5, P * R / 100], function(v){ return '₹' + v; });
      return {
        kind: kind, cat: 'CI − SI (2 Yrs)', catHi: 'चक्रवृद्धि − साधारण ब्याज (2 वर्ष)',
        qEn: 'Difference between Compound Interest and Simple Interest on ₹' + P + ' at ' + R + '% p.a. for 2 years?',
        qHi: '₹' + P + ' पर ' + R + '% वार्षिक दर से 2 वर्ष के चक्रवृद्धि व साधारण ब्याज का अंतर?',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Shortcut: 2-yr CI − SI = P × (R/100)² = ' + P + ' × (' + R + '/100)² = ₹' + ans + '.',
        expHi: 'शॉर्टकट: 2 वर्ष का CI − SI = P × (R/100)² = ' + P + ' × (' + R + '/100)² = ₹' + ans + '।'
      };
    }

    if(kind === 'stats'){
      var mean = randInt(18, 42);
      var median = mean + pick([-4, -3, -2, 2, 3, 4, 5]);
      var mode = 3 * median - 2 * mean;
      var uo = uniqueOpts(mode, [2 * median - mean, 3 * mean - 2 * median, mode + 4, mode - 3]);
      return {
        kind: kind, cat: 'Statistics', catHi: 'सांख्यिकी',
        qEn: 'If Mean = ' + mean + ' and Median = ' + median + ', find the empirical Mode.',
        qHi: 'यदि माध्य = ' + mean + ' और माध्यिका = ' + median + ' है, तो बहुलक (Mode) ज्ञात करें।',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Empirical formula: Mode = 3·Median − 2·Mean = 3(' + median + ') − 2(' + mean + ') = ' + (3*median) + ' − ' + (2*mean) + ' = ' + mode + '.',
        expHi: 'आनुभविक सूत्र: बहुलक = 3·माध्यिका − 2·माध्य = 3(' + median + ') − 2(' + mean + ') = ' + (3*median) + ' − ' + (2*mean) + ' = ' + mode + '।'
      };
    }

    if(kind === 'pie'){
      var vals = pick([
        [35, 25, 20, 20],
        [40, 25, 15, 20],
        [30, 25, 25, 20],
        [45, 20, 20, 15]
      ]);
      var labels = [['Food','भोजन'], ['Rent','किराया'], ['Edu','शिक्षा'], ['Save','बचत']];
      var items = vals.map(function(v, i){ return { l: labels[i][0], lHi: labels[i][1], v: v }; });
      var ti = randInt(0, 3);
      var ans = +(vals[ti] * 3.6).toFixed(1);
      var uo = uniqueOpts(ans, [+(vals[ti] * 3).toFixed(1), +(ans + 18).toFixed(1), +(ans - 18).toFixed(1)], function(v){ return v + '°'; });
      return {
        kind: kind, cat: 'DI · Pie Chart', catHi: 'DI · पाई चार्ट',
        pieItems: items,
        qEn: 'What is the central angle of the sector "' + labels[ti][0] + '" (' + vals[ti] + '%)?',
        qHi: '"' + labels[ti][1] + '" (' + vals[ti] + '%) त्रिज्यखंड का केंद्रीय कोण कितने डिग्री है?',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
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
          kind: kind, cat: 'DI · Bar Graph', catHi: 'DI · दंड आरेख',
          barItems: items,
          qEn: 'Find the absolute difference between 2025 and 2022 values.',
          qHi: 'वर्ष 2025 और 2022 के मानों का अंतर ज्ञात करें।',
          opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
          expEn: 'Read directly: |' + items[3].v + ' − ' + items[0].v + '| = ' + diff + '.',
          expHi: 'सीधा अंतर: |' + items[3].v + ' − ' + items[0].v + '| = ' + diff + '।'
        };
      } else {
        var sum = items[0].v + items[1].v + items[2].v + items[3].v;
        var avg = +(sum / 4).toFixed(2);
        var uo2 = uniqueOpts(avg, [+(avg + 5).toFixed(2), +(avg - 5).toFixed(2), +(avg + 2.5).toFixed(2)]);
        return {
          kind: kind, cat: 'DI · Bar Graph', catHi: 'DI · दंड आरेख',
          barItems: items,
          qEn: 'What is the average value across all 4 years?',
          qHi: 'सभी 4 वर्षों का औसत मान क्या है?',
          opts: uo2.opts, optsHi: uo2.optsHi, a: uo2.a,
          expEn: 'Sum = ' + items.map(function(x){return x.v;}).join(' + ') + ' = ' + sum + '. Average = ' + sum + ' ÷ 4 = ' + avg + '.',
          expHi: 'योग = ' + items.map(function(x){return x.v;}).join(' + ') + ' = ' + sum + '। औसत = ' + sum + ' ÷ 4 = ' + avg + '।'
        };
      }
    }

    if(kind === 'prob'){
      var qSet = pick([
        { qEn: 'Two fair dice are thrown. Probability that the sum is 7?', qHi: 'दो पासे फेंकने पर योग 7 आने की प्रायिकता?', ans: '1/6', c: ['1/12','5/36','1/9'], eEn: 'Favourable = (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 out of 36 → 1/6.', eHi: 'अनुकूल परिणाम = 6/36 = 1/6।' },
        { qEn: 'Three fair coins are tossed. Probability of getting EXACTLY 2 heads?', qHi: 'तीन सिक्के उछालने पर ठीक 2 चित (Head) आने की प्रायिकता?', ans: '3/8', c: ['1/4','1/2','1/8'], eEn: 'Total = 8. Favourable = HHT, HTH, THH = 3 → 3/8.', eHi: 'कुल = 8। अनुकूल = HHT, HTH, THH = 3 → 3/8।' },
        { qEn: 'One card is drawn from a 52-card deck. Probability it is a Face Card (J/Q/K)?', qHi: '52 ताश के पत्तों में से एक फेस कार्ड (J/Q/K) निकलने की प्रायिकता?', ans: '3/13', c: ['1/13','4/13','1/4'], eEn: 'Face cards = 12 out of 52 → 12/52 = 3/13.', eHi: 'फेस कार्ड = 12/52 = 3/13।' },
        { qEn: 'A bag has 4 red and 6 blue balls. Probability of drawing a red ball?', qHi: 'एक थैले में 4 लाल व 6 नीली गेंदें हैं। लाल गेंद निकलने की प्रायिकता?', ans: '2/5', c: ['3/5','1/5','2/3'], eEn: '4 / (4+6) = 4/10 = 2/5.', eHi: '4 / (4+6) = 4/10 = 2/5।' }
      ]);
      var uo = uniqueOpts(qSet.ans, qSet.c);
      return { kind: kind, cat: 'Probability', catHi: 'प्रायिकता', qEn: qSet.qEn, qHi: qSet.qHi, opts: uo.opts, optsHi: uo.optsHi, a: uo.a, expEn: qSet.eEn, expHi: qSet.eHi };
    }

    if(kind === 'train'){
      var spKmh = pick([36, 54, 72, 90, 108]);
      var ms = spKmh * 5 / 18;
      var secs = pick([8, 10, 12, 15]);
      var len = ms * secs;
      var uo = uniqueOpts(len, [len + 30, Math.max(40, len - 30), spKmh * secs], function(v){ return v + ' m'; }, function(v){ return v + ' मी'; });
      return {
        kind: kind, cat: 'Speed & Train', catHi: 'चाल व ट्रेन',
        qEn: 'A train running at ' + spKmh + ' km/h crosses a pole in ' + secs + ' seconds. Length of the train?',
        qHi: spKmh + ' किमी/घंटा की चाल से चलती ट्रेन एक खंभे को ' + secs + ' सेकंड में पार करती है। ट्रेन की लंबाई?',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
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
        kind: kind, cat: 'Clock Angle', catHi: 'घड़ी कोण',
        qEn: 'Find the smaller angle between hour and minute hands at ' + H + ':' + M + '.',
        qHi: H + ':' + M + ' बजे घंटे और मिनट की सुई के बीच छोटा कोण ज्ञात करें।',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Formula: |30H − 5.5M| = |' + (30*H) + ' − ' + (5.5*M) + '| = ' + Math.abs(30*H - 5.5*M) + '° → smaller angle = ' + ang + '°.',
        expHi: 'सूत्र: |30H − 5.5M| = |' + (30*H) + ' − ' + (5.5*M) + '| → छोटा कोण = ' + ang + '°।'
      };
    }

    if(kind === 'profit'){
      var x = pick([10, 20, 25, 30]);
      var loss = (x * x) / 100;
      var uo = uniquePairOpts(
        [loss + '% loss', loss + '% हानि'],
        [[loss + '% gain', loss + '% लाभ'], [(x/2) + '% loss', (x/2) + '% हानि'], ['No change', 'कोई परिवर्तन नहीं']]
      );
      return {
        kind: kind, cat: 'Profit / %', catHi: 'लाभ / प्रतिशत',
        qEn: 'A price is increased by ' + x + '% and then decreased by ' + x + '%. Net change?',
        qHi: 'किसी मूल्य में पहले ' + x + '% वृद्धि और फिर ' + x + '% कमी की जाए। शुद्ध परिवर्तन?',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Shortcut: Always a loss of x²/100 % = ' + x + '²/100 = ' + loss + '% loss.',
        expHi: 'शॉर्टकट: हमेशा x²/100 % की हानि = ' + x + '²/100 = ' + loss + '% हानि।'
      };
    }

    if(kind === 'ratio'){
      var a = pick([2, 3, 4, 5]), b = pick([3, 5, 7]);
      if(a === b) b += 2;
      var k = randInt(4, 15) * 10;
      var total = (a + b) * k;
      var ans = b * k;
      var uo = uniqueOpts(ans, [a * k, Math.abs(b - a) * k, ans + k], function(v){ return '₹' + v; });
      return {
        kind: kind, cat: 'Ratio & Proportion', catHi: 'अनुपात व समानुपात',
        qEn: 'Divide ₹' + total + ' between A and B in the ratio ' + a + ':' + b + '. Find B’s share.',
        qHi: '₹' + total + ' को A और B में ' + a + ':' + b + ' के अनुपात में बाँटें। B का हिस्सा ज्ञात करें।',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: '1 part = ' + total + ' ÷ (' + a + '+' + b + ') = ₹' + k + '. So B = ' + b + ' × ₹' + k + ' = ₹' + ans + '.',
        expHi: '1 भाग = ' + total + ' ÷ (' + a + '+' + b + ') = ₹' + k + '। अतः B = ' + b + ' × ₹' + k + ' = ₹' + ans + '।'
      };
    }

    if(kind === 'avg'){
      var n = pick([5, 6, 7]);
      var oldAvg = randInt(16, 28);
      var newAvg = oldAvg + pick([1, 2, 3]);
      var added = newAvg * (n + 1) - oldAvg * n;
      var uo = uniqueOpts(added, [added - 4, added + 4, oldAvg + newAvg]);
      return {
        kind: kind, cat: 'Average', catHi: 'औसत',
        qEn: 'The average of ' + n + ' numbers is ' + oldAvg + '. When one new number is added, the average becomes ' + newAvg + '. Find the new number.',
        qHi: n + ' संख्याओं का औसत ' + oldAvg + ' है। एक नई संख्या जोड़ने पर औसत ' + newAvg + ' हो जाता है। नई संख्या ज्ञात करें।',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Shortcut: New = Old avg + (n+1)×increase = ' + oldAvg + ' + ' + (n+1) + '×' + (newAvg-oldAvg) + ' = ' + added + '.',
        expHi: 'शॉर्टकट: नई संख्या = पुराना औसत + (n+1)×वृद्धि = ' + oldAvg + ' + ' + (n+1) + '×' + (newAvg-oldAvg) + ' = ' + added + '।'
      };
    }

    if(kind === 'hcflcm'){
      var h = pick([4, 6, 8, 9, 12]);
      var x1 = pick([2, 3, 5]), y1 = pick([3, 4, 5, 7]);
      while(gcd(x1, y1) !== 1){ y1 += 1; }
      var n1 = h * x1, n2 = h * y1;
      var lcm = h * x1 * y1;
      var uo = uniqueOpts(lcm, [lcm / 2, n1 * n2, h * (x1 + y1)]);
      return {
        kind: kind, cat: 'HCF & LCM', catHi: 'म.स. व ल.स.',
        qEn: 'Find the LCM of ' + n1 + ' and ' + n2 + ' (their HCF is ' + h + ').',
        qHi: n1 + ' और ' + n2 + ' का ल.स. (LCM) ज्ञात करें (इनका म.स. ' + h + ' है)।',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Rule: Product = HCF × LCM ⇒ LCM = (' + n1 + ' × ' + n2 + ') ÷ ' + h + ' = ' + lcm + '.',
        expHi: 'सूत्र: गुणनफल = म.स. × ल.स. ⇒ ल.स. = (' + n1 + ' × ' + n2 + ') ÷ ' + h + ' = ' + lcm + '।'
      };
    }

    if(kind === 'mens'){
      var r = pick([7, 14]);
      var ht = pick([6, 9, 12, 15]);
      // Volume of Cylinder = pi * r^2 * h with pi = 22/7
      var vol = (22 / 7) * r * r * ht;
      var uo = uniqueOpts(vol, [Math.round(vol / 3), vol + 154, Math.max(154, vol - 154)], function(v){ return v + ' cm³'; }, function(v){ return v + ' सेमी³'; });
      return {
        kind: kind, cat: 'Mensuration', catHi: 'क्षेत्रमिति',
        qEn: 'Volume of a cylinder with radius ' + r + ' cm and height ' + ht + ' cm? (π = 22/7)',
        qHi: 'त्रिज्या ' + r + ' सेमी और ऊँचाई ' + ht + ' सेमी वाले बेलन का आयतन ज्ञात करें। (π = 22/7)',
        opts: uo.opts, optsHi: uo.optsHi, a: uo.a,
        expEn: 'Shortcut: V = πr²h = (22/7) × ' + r + ' × ' + r + ' × ' + ht + ' = ' + vol + ' cm³.',
        expHi: 'शॉर्टकट: V = πr²h = (22/7) × ' + r + ' × ' + r + ' × ' + ht + ' = ' + vol + ' सेमी³।'
      };
    }

    if(kind === 'line'){
      var lItems = [
        { l: 'Q1', lHi: 'Q1', v: randInt(40, 80) },
        { l: 'Q2', lHi: 'Q2', v: randInt(50, 95) },
        { l: 'Q3', lHi: 'Q3', v: randInt(60, 110) },
        { l: 'Q4', lHi: 'Q4', v: randInt(70, 130) }
      ];
      var base = lItems[0].v, end = lItems[3].v;
      var diff = end - base;
      var uoL = uniqueOpts(diff, [diff + 10, diff - 10, Math.abs(lItems[2].v - lItems[1].v), end + base]);
      return {
        kind: 'line', cat: 'DI · Line Chart', catHi: 'DI · रेखा आरेख',
        lineItems: lItems,
        qEn: 'What is the net change (Q4 − Q1) in production shown on the line chart?',
        qHi: 'रेखा आरेख में Q4 से Q1 के बीच शुद्ध परिवर्तन (Q4 − Q1) कितना है?',
        opts: uoL.opts, optsHi: uoL.optsHi, a: uoL.a,
        expEn: 'Read endpoints directly: Q4 (' + end + ') − Q1 (' + base + ') = ' + diff + '.',
        expHi: 'सीधा अंतर: Q4 (' + end + ') − Q1 (' + base + ') = ' + diff + '।'
      };
    }

    if(kind === 'table'){
      var rows = [
        [['North','उत्तर'], randInt(20, 45), randInt(25, 50)],
        [['South','दक्षिण'], randInt(15, 40), randInt(20, 45)],
        [['West','पश्चिम'], randInt(25, 50), randInt(20, 50)]
      ];
      var tA = rows[0][1] + rows[1][1] + rows[2][1];
      var tB = rows[0][2] + rows[1][2] + rows[2][2];
      var ansT = tA + tB;
      var uoT = uniqueOpts(ansT, [ansT + 15, Math.max(20, ansT - 15), tA, tB]);
      return {
        kind: 'table', cat: 'DI · Table', catHi: 'DI · तालिका',
        tbl: { h: ['Zone','2024','2025'], hHi: ['क्षेत्र','2024','2025'], r: rows },
        qEn: 'What is the combined total across all 3 zones for BOTH 2024 and 2025?',
        qHi: 'तीनों क्षेत्रों का 2024 और 2025 दोनों वर्षों का कुल योग कितना है?',
        opts: uoT.opts, optsHi: uoT.optsHi, a: uoT.a,
        expEn: '2024 total = ' + tA + ', 2025 total = ' + tB + ' ⇒ Combined = ' + tA + ' + ' + tB + ' = ' + ansT + '.',
        expHi: '2024 योग = ' + tA + ', 2025 योग = ' + tB + ' ⇒ कुल योग = ' + tA + ' + ' + tB + ' = ' + ansT + '।'
      };
    }

    // work
    var pairs = [[10,15,6],[12,24,8],[20,30,12],[15,30,10],[12,36,9],[18,36,12]];
    var pw = pick(pairs);
    var uoW = uniqueOpts(pw[2], [pw[2]+2, Math.max(2, pw[2]-2), Math.round((pw[0]+pw[1])/2)], function(v){ return v + ' days'; }, function(v){ return v + ' दिन'; });
    return {
      kind: 'work', cat: 'Work & Time', catHi: 'कार्य व समय',
      qEn: 'A finishes a job in ' + pw[0] + ' days, B in ' + pw[1] + ' days. Working together?',
      qHi: 'A किसी कार्य को ' + pw[0] + ' दिन में और B ' + pw[1] + ' दिन में करता है। दोनों मिलकर?',
      opts: uoW.opts, optsHi: uoW.optsHi, a: uoW.a,
      expEn: 'Shortcut: (A×B)/(A+B) = (' + pw[0] + '×' + pw[1] + ')/' + (pw[0]+pw[1]) + ' = ' + pw[2] + ' days.',
      expHi: 'शॉर्टकट: (A×B)/(A+B) = (' + pw[0] + '×' + pw[1] + ')/' + (pw[0]+pw[1]) + ' = ' + pw[2] + ' दिन।'
    };
  }

  // ---------- Trap-Buster: 32 High-Yield Confusing Pairs (100% Bilingual Options!) ----------
  var TRAPS = [
    { qEn: 'Which Article empowers HIGH COURTS to issue writs (for FR + legal rights)?', qHi: 'उच्च न्यायालय को रिट जारी करने की शक्ति किस अनुच्छेद में है?', opts: ['Article 32','Article 226','Article 131','Article 136'], optsHi: ['अनुच्छेद 32','अनुच्छेद 226','अनुच्छेद 131','अनुच्छेद 136'], a: 1, eEn: 'TRAP: Art. 32 = Supreme Court (FR only). Art. 226 = High Court (FR + other legal rights).', eHi: 'ट्रैप: अनु. 32 = सुप्रीम कोर्ट (केवल मौलिक अधिकार)। अनु. 226 = हाईकोर्ट (मौलिक + अन्य विधिक अधिकार)।' },
    { qEn: 'What does Section 482 of the NEW BNSS (2023) deal with?', qHi: 'नए BNSS (2023) की धारा 482 किससे संबंधित है?', opts: ['HC inherent quashing power','Anticipatory Bail (old CrPC 438)','Regular Bail (old CrPC 439)','Zero FIR'], optsHi: ['HC की अंतर्निहित शक्ति','अग्रिम जमानत (पुरानी CrPC 438)','नियमित जमानत (पुरानी CrPC 439)','जीरो FIR'], a: 1, eEn: 'TRAP: Old CrPC 482 was HC quashing (now BNSS 528!). New BNSS 482 is Anticipatory Bail (old CrPC 438).', eHi: 'ट्रैप: पुरानी CrPC 482 (क्वैशिंग) अब BNSS 528 है। नई BNSS 482 अग्रिम जमानत (पुरानी 438) है।' },
    { qEn: 'Which Act introduced DYARCHY in the provinces (later abolished in 1935)?', qHi: 'किस अधिनियम ने प्रांतों में द्वैध शासन (Dyarchy) लागू किया?', opts: ['Act of 1909','Act of 1919','Act of 1935','Act of 1861'], optsHi: ['अधिनियम 1909','अधिनियम 1919','अधिनियम 1935','अधिनियम 1861'], a: 1, eEn: 'TRAP: 1909 = Separate electorates · 1919 = Provincial dyarchy · 1935 = Provincial autonomy.', eHi: 'ट्रैप: 1909 = पृथक निर्वाचन · 1919 = प्रांतीय द्वैध शासन · 1935 = प्रांतीय स्वायत्तता।' },
    { qEn: 'Which instrument measures atmospheric HUMIDITY (NOT liquid density)?', qHi: 'वायुमंडलीय आर्द्रता (न कि द्रव घनत्व) कौन-सा यंत्र मापता है?', opts: ['Hydrometer','Hygrometer','Barometer','Anemometer'], optsHi: ['हाइड्रोमीटर','हाइग्रोमीटर','बैरोमीटर','एनीमोमीटर'], a: 1, eEn: 'TRAP: HyGRometer = humidity (G for Gas). HyDRometer = liquid density (D for Density).', eHi: 'ट्रैप: हाइग्रोमीटर = आर्द्रता। हाइड्रोमीटर = द्रव का घनत्व।' },
    { qEn: 'Which writ asks "By what authority" a person holds a public office?', qHi: '"किस अधिकार से" कोई व्यक्ति लोक पद पर है — यह कौन-सी रिट पूछती है?', opts: ['Mandamus','Quo Warranto','Prohibition','Certiorari'], optsHi: ['परमादेश (Mandamus)','अधिकार पृच्छा (Quo Warranto)','प्रतिषेध (Prohibition)','उत्प्रेषण (Certiorari)'], a: 1, eEn: 'TRAP: Mandamus = "We command". Quo Warranto = "By what authority".', eHi: 'ट्रैप: परमादेश = "हम आदेश देते हैं"। अधिकार पृच्छा = "किस अधिकार से"।' },
    { qEn: 'Which Article created the constitutional National Commission for BACKWARD Classes (NCBC)?', qHi: 'संवैधानिक राष्ट्रीय पिछड़ा वर्ग आयोग (NCBC) किस अनुच्छेद में है?', opts: ['Article 338','Article 338A','Article 338B','Article 340'], optsHi: ['अनुच्छेद 338','अनुच्छेद 338A','अनुच्छेद 338B','अनुच्छेद 340'], a: 2, eEn: 'TRAP: 338 = NCSC · 338A (89th) = NCST · 338B (102nd) = NCBC.', eHi: 'ट्रैप: 338 = SC · 338A (89वाँ) = ST · 338B (102वाँ) = OBC।' },
    { qEn: 'Who became the FIRST Governor-General of INDIA (not Bengal)?', qHi: 'भारत के पहले गवर्नर-जनरल (केवल बंगाल के नहीं) कौन थे?', opts: ['Warren Hastings','Lord William Bentinck','Lord Canning','Robert Clive'], optsHi: ['वॉरेन हेस्टिंग्स','लॉर्ड विलियम बेंटिंक','लॉर्ड कैनिंग','रॉबर्ट क्लाइव'], a: 1, eEn: 'TRAP: Bengal = Hastings (1773) · India = Bentinck (1833) · Viceroy = Canning (1858).', eHi: 'ट्रैप: बंगाल = हेस्टिंग्स · भारत = बेंटिंक · वायसराय = कैनिंग।' },
    { qEn: 'Which Amendment replaced "Internal Disturbance" with "Armed Rebellion" in Art. 352?', qHi: 'किस संशोधन ने "आंतरिक अशांति" को "सशस्त्र विद्रोह" से बदला?', opts: ['42nd (1976)','44th (1978)','52nd (1985)','24th (1971)'], optsHi: ['42वाँ (1976)','44वाँ (1978)','52वाँ (1985)','24वाँ (1971)'], a: 1, eEn: 'TRAP: 42nd added Socialist/Secular/FD. 44th fixed Emergency safeguards & moved Property to 300A.', eHi: 'ट्रैप: 42वें ने समाजवाद/पंथनिरपेक्ष जोड़ा। 44वें ने आपातकाल सुरक्षा व संपत्ति अधिकार (300A) बदला।' },
    { qEn: 'Which writ is issued by a higher court to a lower court AFTER the judgment to quash it?', qHi: 'निर्णय के बाद निचली अदालत के आदेश को रद्द करने वाली रिट?', opts: ['Prohibition','Certiorari','Habeas Corpus','Mandamus'], optsHi: ['प्रतिषेध','उत्प्रेषण','बंदी प्रत्यक्षीकरण','परमादेश'], a: 1, eEn: 'TRAP: Prohibition = while pending (prevents). Certiorari = after decision (quashes).', eHi: 'ट्रैप: प्रतिषेध = कार्यवाही के दौरान। उत्प्रेषण = निर्णय के बाद रद्द करने हेतु।' },
    { qEn: 'Which Article gives the GOVERNOR power to issue an Ordinance?', qHi: 'राज्यपाल की अध्यादेश जारी करने की शक्ति किस अनुच्छेद में है?', opts: ['Article 123','Article 213','Article 161','Article 200'], optsHi: ['अनुच्छेद 123','अनुच्छेद 213','अनुच्छेद 161','अनुच्छेद 200'], a: 1, eEn: 'TRAP: President = 123 (flip digits → 213 for Governor!). Pardoning: 72 vs 161.', eHi: 'ट्रैप: राष्ट्रपति = 123 (अंक पलटें → 213 राज्यपाल)। क्षमादान: 72 बनाम 161।' },
    { qEn: 'Which Article provides the Inter-State COUNCIL (not River Water Disputes)?', qHi: 'अंतर्राज्यीय परिषद (न कि नदी जल विवाद) किस अनुच्छेद में है?', opts: ['Article 262','Article 263','Article 280','Article 312'], optsHi: ['अनुच्छेद 262','अनुच्छेद 263','अनुच्छेद 280','अनुच्छेद 312'], a: 1, eEn: 'TRAP: 262 = Water Disputes. 263 = Inter-State Council.', eHi: 'ट्रैप: 262 = नदी जल विवाद। 263 = अंतर्राज्यीय परिषद।' },
    { qEn: 'Which State is NOT in the 6th Schedule of the Constitution?', qHi: 'निम्न में से कौन-सा राज्य छठी अनुसूची में शामिल नहीं है?', opts: ['Assam','Meghalaya','Manipur','Mizoram'], optsHi: ['असम','मेघालय','मणिपुर','मिज़ोरम'], a: 2, eEn: 'TRAP: AMTM = Assam, Meghalaya, Tripura, Mizoram. Manipur is NOT included.', eHi: 'ट्रैप: AMTM (असम, मेघालय, त्रिपुरा, मिज़ोरम) — मणिपुर नहीं है।' },
    { qEn: 'Which chemical is BAKING Soda (not Washing Soda)?', qHi: 'बेकिंग सोडा (खाने का सोडा) का रासायनिक नाम?', opts: ['Sodium Carbonate','Sodium Bicarbonate','Sodium Hydroxide','Calcium Carbonate'], optsHi: ['सोडियम कार्बोनेट','सोडियम बाइकार्बोनेट','सोडियम हाइड्रॉक्साइड','कैल्शियम कार्बोनेट'], a: 1, eEn: 'TRAP: Baking = Bi-carbonate (NaHCO₃). Washing = Carbonate (Na₂CO₃·10H₂O).', eHi: 'ट्रैप: बेकिंग = बाइकार्बोनेट (NaHCO₃)। धोने का सोडा = कार्बोनेट।' },
    { qEn: 'Which plant tissue transports WATER (not food)?', qHi: 'पौधों में जल (न कि भोजन) का परिवहन कौन-सा ऊतक करता है?', opts: ['Phloem','Xylem','Cambium','Parenchyma'], optsHi: ['फ्लोएम','जाइलम','कैम्बियम','पैरेन्काइमा'], a: 1, eEn: 'TRAP: Xylem = Water (upward). Phloem = Food (Ph-loem = Ph-ood).', eHi: 'ट्रैप: जाइलम = जल। फ्लोएम = भोजन।' },
    { qEn: 'Which gas is NOT one of the 8 pollutants in India’s NAQI?', qHi: 'भारत के 8-प्रदूषक NAQI में कौन-सी गैस शामिल नहीं है?', opts: ['Ozone (O₃)','Ammonia (NH₃)','Carbon Dioxide (CO₂)','Lead (Pb)'], optsHi: ['ओज़ोन (O₃)','अमोनिया (NH₃)','कार्बन डाइऑक्साइड (CO₂)','सीसा (Pb)'], a: 2, eEn: 'TRAP: CO₂ and CH₄ are greenhouse gases — NOT in NAQI (PM10, PM2.5, NO₂, SO₂, CO, O₃, NH₃, Pb).', eHi: 'ट्रैप: CO₂ और CH₄ ग्रीनहाउस गैसें हैं, NAQI में शामिल नहीं।' },
    { qEn: 'Which BNS section replaced IPC 124A (Sedition)?', qHi: 'IPC 124A (राजद्रोह) के स्थान पर BNS की कौन-सी धारा है?', opts: ['BNS 103','BNS 111','BNS 152','BNS 318'], optsHi: ['BNS 103','BNS 111','BNS 152','BNS 318'], a: 2, eEn: 'TRAP: BNS 103 = Murder · 111 = Organised Crime · 152 = Sovereignty · 318 = Cheating.', eHi: 'ट्रैप: 103 = हत्या · 111 = संगठित अपराध · 152 = संप्रभुता · 318 = छल।' },
    { qEn: 'Which subjects count belongs to the 12th Schedule (Municipalities)?', qHi: '12वीं अनुसूची (नगरपालिकाओं) में कितने विषय हैं?', opts: ['29 subjects','18 subjects','22 subjects','14 subjects'], optsHi: ['29 विषय','18 विषय','22 विषय','14 विषय'], a: 1, eEn: 'TRAP: 11th (Panchayats, 73rd) = 29 subjects. 12th (Municipalities, 74th) = 18 subjects.', eHi: 'ट्रैप: 11वीं (पंचायत) = 29 विषय। 12वीं (नगरपालिका) = 18 विषय।' },
    { qEn: 'Which cell division produces gametes (haploid cells)?', qHi: 'युग्मक (अगुणित कोशिकाएँ) किस कोशिका विभाजन से बनते हैं?', opts: ['Mitosis','Meiosis','Binary fission','Budding'], optsHi: ['समसूत्री (Mitosis)','अर्धसूत्री (Meiosis)','द्विखंडन','मुकुलन'], a: 1, eEn: 'TRAP: Mitosis = identical diploid growth cells. Meiosis = 4 haploid gametes.', eHi: 'ट्रैप: समसूत्री = समान द्विगुणित। अर्धसूत्री (Meiosis) = अगुणित युग्मक।' },
    { qEn: 'Which reserve is the fraction banks hold in CASH with RBI?', qHi: 'बैंकों को RBI के पास नकद रूप में कौन-सा अनुपात रखना होता है?', opts: ['SLR','CRR','Repo Rate','MSF'], optsHi: ['SLR (वैधानिक तरलता)','CRR (नकद आरक्षित)','रेपो दर','MSF'], a: 1, eEn: 'TRAP: CRR = Cash with RBI (no interest). SLR = cash/gold/G-secs held by the bank itself.', eHi: 'ट्रैप: CRR = RBI के पास नकद। SLR = बैंक के स्वयं के पास तरल परिसंपत्ति।' },
    { qEn: 'Which Amendment gave 10% EWS reservation (not OBC constitutional status)?', qHi: '10% EWS आरक्षण किस संशोधन से जोड़ा गया?', opts: ['101st Amendment','102nd Amendment','103rd Amendment','104th Amendment'], optsHi: ['101वाँ संशोधन','102वाँ संशोधन','103वाँ संशोधन','104वाँ संशोधन'], a: 2, eEn: 'TRAP: 101=GST · 102=NCBC (338B) · 103=EWS (15(6)/16(6)) · 104=2030 · 105=SEBC · 106=Women.', eHi: 'ट्रैप: 101=GST · 102=NCBC · 103=EWS · 104=SC/ST 2030 · 105=राज्य सूची · 106=महिला आरक्षण।' },
    { qEn: 'Who was the FIRST permanent President of the Constituent Assembly (11 Dec 1946)?', qHi: 'संविधान सभा के पहले स्थायी अध्यक्ष (11 दिसंबर 1946) कौन थे?', opts: ['Sachchidananda Sinha','Rajendra Prasad','B. R. Ambedkar','B. N. Rau'], optsHi: ['सच्चिदानंद सिन्हा','राजेंद्र प्रसाद','बी. आर. अम्बेडकर','बी. एन. राव'], a: 1, eEn: 'TRAP: Sinha = Temporary (9 Dec). Prasad = Permanent (11 Dec). Rau = Adviser. Ambedkar = Drafting Chair.', eHi: 'ट्रैप: सिन्हा = अस्थायी। प्रसाद = स्थायी। राव = सलाहकार। अम्बेडकर = प्रारूप अध्यक्ष।' },
    { qEn: 'Which waterfall near Jabalpur is famous for marble rocks on the Narmada?', qHi: 'जबलपुर के पास नर्मदा पर संगमरमर चट्टानों के लिए प्रसिद्ध जलप्रपात?', opts: ['Chachai Falls','Dhuandhar Falls','Keoti Falls','Patalpani Falls'], optsHi: ['चचाई जलप्रपात','धुआँधार जलप्रपात','केवटी जलप्रपात','पातालपानी जलप्रपात'], a: 1, eEn: 'TRAP: Dhuandhar = Narmada (Jabalpur). Chachai = Bihad river (Rewa).', eHi: 'ट्रैप: धुआँधार = नर्मदा (जबलपुर)। चचाई = बीहड़ नदी (रीवा)।' },
    { qEn: 'Who coined the term "ECOSYSTEM" (1935) vs "ECOLOGY" (1866)?', qHi: '"इकोसिस्टम" (1935) शब्द किसने दिया (न कि "इकोलॉजी")?', opts: ['Ernst Haeckel','A. G. Tansley','Ramdeo Misra','Salim Ali'], optsHi: ['अर्न्स्ट हेकेल','ए. जी. टेन्सले','रामदेव मिश्र','सलीम अली'], a: 1, eEn: 'TRAP: Haeckel = Ecology (1866). Tansley = Ecosystem (1935). Ramdeo Misra = Indian Ecology.', eHi: 'ट्रैप: हेकेल = इकोलॉजी। टेन्सले = इकोसिस्टम। रामदेव मिश्र = भारतीय पारिस्थितिकी।' },
    { qEn: 'Who is the FIRST Indian to win an individual Olympic gold medal?', qHi: 'व्यक्तिगत ओलंपिक स्वर्ण पदक जीतने वाले पहले भारतीय कौन हैं?', opts: ['Neeraj Chopra','Abhinav Bindra','K. D. Jadhav','Milkha Singh'], optsHi: ['नीरज चोपड़ा','अभिनव बिंद्रा','के. डी. जाधव','मिल्खा सिंह'], a: 1, eEn: 'TRAP: Abhinav Bindra = First individual gold (2008 Shooting). Neeraj Chopra = First track-and-field gold (2020/21).', eHi: 'ट्रैप: अभिनव बिंद्रा = प्रथम व्यक्तिगत स्वर्ण (2008)। नीरज चोपड़ा = एथलेटिक्स में प्रथम स्वर्ण।' },
    { qEn: 'Which BNS section replaced IPC 302 (Punishment for Murder)?', qHi: 'IPC 302 (हत्या का दंड) के स्थान पर BNS की कौन-सी धारा है?', opts: ['BNS 101','BNS 103','BNS 105','BNS 106'], optsHi: ['BNS 101','BNS 103','BNS 105','BNS 106'], a: 1, eEn: 'TRAP: BNS 101 = Definition of Murder (old 300). BNS 103 = Punishment for Murder (old 302).', eHi: 'ट्रैप: BNS 101 = हत्या की परिभाषा (पुरानी 300)। BNS 103 = हत्या का दंड (पुरानी 302)।' },
    { qEn: 'Which BSA (2023) section deals with admissibility of ELECTRONIC records?', qHi: 'इलेक्ट्रॉनिक अभिलेखों की ग्राह्यता नए BSA (2023) की किस धारा में है?', opts: ['BSA 61','BSA 63','BSA 65B','BSA 23'], optsHi: ['BSA 61','BSA 63','BSA 65B','BSA 23'], a: 1, eEn: 'TRAP: Old Indian Evidence Act Sec 65B is now BSA Section 63!', eHi: 'ट्रैप: पुराने साक्ष्य अधिनियम की धारा 65B अब नई BSA धारा 63 है।' },
    { qEn: 'Which Article mentions the "Union Budget" (Annual Financial Statement)?', qHi: 'वार्षिक वित्तीय विवरण (बजट) का उल्लेख किस अनुच्छेद में है?', opts: ['Article 110','Article 112','Article 117','Article 202'], optsHi: ['अनुच्छेद 110','अनुच्छेद 112','अनुच्छेद 117','अनुच्छेद 202'], a: 1, eEn: 'TRAP: 110 = Money Bill · 112 = Union Budget · 202 = State Budget. Word "Budget" is NOT in Constitution!', eHi: 'ट्रैप: 110 = धन विधेयक · 112 = केंद्रीय बजट · 202 = राज्य बजट।' },
    { qEn: 'Which Article deals with the Finance Commission of India?', qHi: 'भारत के वित्त आयोग का उल्लेख किस अनुच्छेद में है?', opts: ['Article 275','Article 280','Article 282','Article 324'], optsHi: ['अनुच्छेद 275','अनुच्छेद 280','अनुच्छेद 282','अनुच्छेद 324'], a: 1, eEn: 'TRAP: 280 = Finance Commission · 324 = Election Commission · 315 = UPSC/SPSC.', eHi: 'ट्रैप: 280 = वित्त आयोग · 324 = निर्वाचन आयोग · 315 = UPSC/राज्य लोक सेवा आयोग।' },
    { qEn: 'Which Amendment reduced the voting age from 21 to 18 years?', qHi: 'किस संशोधन ने मतदान की आयु 21 से घटाकर 18 वर्ष की?', opts: ['42nd (1976)','52nd (1985)','61st (1989)','73rd (1992)'], optsHi: ['42वाँ (1976)','52वाँ (1985)','61वाँ (1989)','73वाँ (1992)'], a: 2, eEn: 'TRAP: 52nd = Anti-defection (10th Sch). 61st = Voting age 21→18 (Art. 326).', eHi: 'ट्रैप: 52वाँ = दल-बदल। 61वाँ = मतदान आयु 21→18 वर्ष (अनु. 326)।' },
    { qEn: 'Which MP river flows WESTWARD into the Arabian Sea (NOT into Yamuna/Ganga)?', qHi: 'मध्य प्रदेश की कौन-सी नदी पश्चिम की ओर अरब सागर में गिरती है?', opts: ['Chambal','Betwa','Tapti','Son'], optsHi: ['चंबल','बेतवा','ताप्ती','सोन'], a: 2, eEn: 'TRAP: Narmada, Tapti & Mahi flow west into Arabian Sea. Chambal, Betwa, Son flow north/east into Ganga system.', eHi: 'ट्रैप: नर्मदा, ताप्ती व माही पश्चिम की ओर अरब सागर में गिरती हैं; चंबल, बेतवा, सोन गंगा तंत्र की हैं।' },
    { qEn: 'Which gas causes "Greenhouse Effect" MOST on Earth by natural abundance?', qHi: 'पृथ्वी पर प्राकृतिक रूप से सबसे अधिक योगदान देने वाली ग्रीनहाउस गैस?', opts: ['CO₂','Water Vapour (H₂O)','Methane (CH₄)','Nitrous Oxide (N₂O)'], optsHi: ['CO₂','जलवाष्प (H₂O)','मीथेन (CH₄)','नाइट्रस ऑक्साइड (N₂O)'], a: 1, eEn: 'TRAP: Water vapour causes the largest share of natural greenhouse effect; CO₂ is the main anthropogenic driver.', eHi: 'ट्रैप: प्राकृतिक ग्रीनहाउस प्रभाव में जलवाष्प सर्वाधिक है; मानव-जनित वृद्धि में CO₂ मुख्य है।' },
    { qEn: 'Who founded the "Brahmo Samaj" (1828) vs "Arya Samaj" (1875)?', qHi: '"ब्रह्म समाज" (1828) की स्थापना किसने की (न कि "आर्य समाज")?', opts: ['Swami Dayanand Saraswati','Raja Ram Mohan Roy','Swami Vivekananda','Jyotiba Phule'], optsHi: ['स्वामी दयानंद सरस्वती','राजा राममोहन राय','स्वामी विवेकानंद','ज्योतिबा फुले'], a: 1, eEn: 'TRAP: Brahmo Samaj = Ram Mohan Roy (1828). Arya Samaj = Dayanand (1875). Satyashodhak = Phule (1873).', eHi: 'ट्रैप: ब्रह्म समाज = राममोहन राय (1828)। आर्य समाज = दयानंद (1875)। सत्यशोधक = फुले (1873)।' }
  ];

  // ---------- BNS / BNSS / BSA Quick Converter (Paper I Part B) ----------
  var LAW_MAP = [
    { law: 'IPC→BNS', old: 'IPC 302', nw: 'BNS 103', en: 'Punishment for Murder', hi: 'हत्या का दंड' },
    { law: 'IPC→BNS', old: 'IPC 300', nw: 'BNS 101', en: 'Definition of Murder', hi: 'हत्या की परिभाषा' },
    { law: 'IPC→BNS', old: 'IPC 307', nw: 'BNS 109', en: 'Attempt to Murder', hi: 'हत्या का प्रयास' },
    { law: 'IPC→BNS', old: 'IPC 304B', nw: 'BNS 80', en: 'Dowry Death', hi: 'दहेज मृत्यु' },
    { law: 'IPC→BNS', old: 'IPC 498A', nw: 'BNS 85', en: 'Cruelty by Husband / Relatives', hi: 'पति/रिश्तेदारों द्वारा क्रूरता' },
    { law: 'IPC→BNS', old: 'IPC 375/376', nw: 'BNS 63/64', en: 'Rape — Definition & Punishment', hi: 'बलात्कार — परिभाषा व दंड' },
    { law: 'IPC→BNS', old: 'IPC 378/379', nw: 'BNS 303', en: 'Theft', hi: 'चोरी' },
    { law: 'IPC→BNS', old: 'IPC 420', nw: 'BNS 318(4)', en: 'Cheating & Dishonestly Inducing Delivery', hi: 'छल (धोखाधड़ी)' },
    { law: 'IPC→BNS', old: 'IPC 406', nw: 'BNS 316(2)', en: 'Criminal Breach of Trust', hi: 'आपराधिक न्यास भंग' },
    { law: 'IPC→BNS', old: 'IPC 124A', nw: 'BNS 152', en: 'Acts Endangering Sovereignty (replaced Sedition)', hi: 'संप्रभुता को खतरा (राजद्रोह के स्थान पर)' },
    { law: 'IPC→BNS', old: 'IPC 120B', nw: 'BNS 61', en: 'Criminal Conspiracy', hi: 'आपराधिक षड्यंत्र' },
    { law: 'IPC→BNS', old: 'IPC 34', nw: 'BNS 3(5)', en: 'Common Intention', hi: 'सामान्य आशय' },
    { law: 'IPC→BNS', old: 'IPC 499/500', nw: 'BNS 356', en: 'Defamation', hi: 'मानहानि' },
    { law: 'IPC→BNS', old: 'New', nw: 'BNS 111', en: 'Organised Crime', hi: 'संगठित अपराध (नया)' },
    { law: 'IPC→BNS', old: 'New', nw: 'BNS 113', en: 'Terrorist Act', hi: 'आतंकवादी कृत्य (नया)' },
    { law: 'CrPC→BNSS', old: 'CrPC 154', nw: 'BNSS 173', en: 'FIR & Zero FIR / e-FIR', hi: 'FIR एवं ज़ीरो / ई-FIR' },
    { law: 'CrPC→BNSS', old: 'CrPC 41', nw: 'BNSS 35', en: 'Arrest Without Warrant', hi: 'बिना वारंट गिरफ्तारी' },
    { law: 'CrPC→BNSS', old: 'CrPC 144', nw: 'BNSS 163', en: 'Urgent Cases of Nuisance / Apprehended Danger', hi: 'धारा 144 निषेधाज्ञा (अब BNSS 163)' },
    { law: 'CrPC→BNSS', old: 'CrPC 167', nw: 'BNSS 187', en: 'Remand / Custody (max 15 days in 40/60)', hi: 'रिमांड / पुलिस अभिरक्षा' },
    { law: 'CrPC→BNSS', old: 'CrPC 437', nw: 'BNSS 480', en: 'Bail in Non-Bailable Offence', hi: 'गैर-जमानती अपराध में जमानत' },
    { law: 'CrPC→BNSS', old: 'CrPC 438', nw: 'BNSS 482', en: 'Anticipatory Bail (TRAP: not quashing!)', hi: 'अग्रिम जमानत (पुरानी 438)' },
    { law: 'CrPC→BNSS', old: 'CrPC 439', nw: 'BNSS 483', en: 'Special Powers of HC/Sessions for Bail', hi: 'HC/सत्र न्यायालय की जमानत शक्ति' },
    { law: 'CrPC→BNSS', old: 'CrPC 482', nw: 'BNSS 528', en: 'Inherent Powers of High Court (Quashing)', hi: 'हाईकोर्ट की अंतर्निहित शक्ति (क्वैशिंग)' },
    { law: 'CrPC→BNSS', old: 'CrPC 125', nw: 'BNSS 144', en: 'Maintenance of Wife, Children & Parents', hi: 'भरण-पोषण का आदेश' },
    { law: 'CrPC→BNSS', old: 'CrPC 320', nw: 'BNSS 359', en: 'Compounding of Offences', hi: 'अपराधों का शमन (समझौता)' },
    { law: 'IEA→BSA', old: 'IEA 65B', nw: 'BSA 63', en: 'Admissibility of Electronic Records', hi: 'इलेक्ट्रॉनिक अभिलेखों की ग्राह्यता' },
    { law: 'IEA→BSA', old: 'IEA 27', nw: 'BSA 23', en: 'Confession / Discovery Fact in Custody', hi: 'अभिरक्षा में संस्वीकृति से तथ्य की खोज' },
    { law: 'IEA→BSA', old: 'IEA 32(1)', nw: 'BSA 26(a)', en: 'Dying Declaration', hi: 'मृत्युकालिक कथन' },
    { law: 'IEA→BSA', old: 'IEA 113B', nw: 'BSA 118', en: 'Presumption as to Dowry Death', hi: 'दहेज मृत्यु की उपधारणा' },
    { law: 'IEA→BSA', old: 'IEA 101', nw: 'BSA 104', en: 'Burden of Proof', hi: 'सबूत का भार' }
  ];

  // ---------- Statement & Assertion-Reason Bank (Paper I & II) ----------
  var STMTS = [
    {
      tagEn: 'Assertion–Reason · Polity', tagHi: 'अभिकथन–कारण · राजव्यवस्था',
      qEn: 'Assertion (A): Article 32 is called the "Heart and Soul" of the Constitution.\nReason (R): Under Article 32, both Fundamental Rights and ordinary legal rights can be enforced in the Supreme Court.',
      qHi: 'अभिकथन (A): अनुच्छेद 32 को संविधान की "आत्मा और हृदय" कहा गया है।\nकारण (R): अनुच्छेद 32 के तहत सर्वोच्च न्यायालय में मौलिक अधिकार और साधारण विधिक अधिकार दोनों लागू कराए जा सकते हैं।',
      opts: ['Both A & R true; R explains A','Both A & R true; R does NOT explain A','A is true, R is false','A is false, R is true'],
      optsHi: ['A और R दोनों सत्य; R सही व्याख्या है','A और R दोनों सत्य; R सही व्याख्या नहीं','A सत्य है, R असत्य है','A असत्य है, R सत्य है'],
      a: 2,
      eEn: 'A is true (Dr. Ambedkar). R is FALSE because Art. 32 enforces ONLY Fundamental Rights — Art. 226 (HC) covers both.',
      eHi: 'A सत्य है (डॉ. अम्बेडकर)। R असत्य है क्योंकि अनु. 32 केवल मौलिक अधिकारों के लिए है (अनु. 226 दोनों के लिए)।'
    },
    {
      tagEn: 'Multi-Statement · BNS/BNSS', tagHi: 'कथन आधारित · BNS/BNSS',
      qEn: 'Consider the following statements about BNSS 2023:\nI. Section 173 covers FIR and Zero FIR.\nII. Section 482 deals with High Court inherent quashing power.\nWhich statement(s) is/are correct?',
      qHi: 'BNSS 2023 के संदर्भ में कथनों पर विचार करें:\nI. धारा 173 में FIR और ज़ीरो FIR शामिल है।\nII. धारा 482 हाईकोर्ट की अंतर्निहित शक्ति (क्वैशिंग) से संबंधित है।\nकौन-सा/से कथन सही है/हैं?',
      opts: ['Only I','Only II','Both I & II','Neither I nor II'],
      optsHi: ['केवल I','केवल II','I और II दोनों','न I और न II'],
      a: 0,
      eEn: 'I is correct (old CrPC 154 → BNSS 173). II is FALSE — BNSS 482 is Anticipatory Bail; quashing is now BNSS 528!',
      eHi: 'I सही है। II गलत है — BNSS 482 अग्रिम जमानत है; क्वैशिंग अब BNSS 528 है।'
    },
    {
      tagEn: 'Multi-Statement · Economy', tagHi: 'कथन आधारित · अर्थव्यवस्था',
      qEn: 'Which statements about RBI Monetary Policy are correct?\nI. CRR is held in cash with RBI and earns interest.\nII. SLR can be held by banks in cash, gold, or G-secs.\nIII. Raising Repo Rate generally helps curb inflation.',
      qHi: 'RBI मौद्रिक नीति के संदर्भ में सही कथन चुनें:\nI. CRR RBI के पास नकद रखा जाता है और उस पर ब्याज मिलता है।\nII. SLR नकद, सोना या सरकारी प्रतिभूतियों में रखा जा सकता है।\nIII. रेपो दर बढ़ाने से सामान्यतः मुद्रास्फीति घटती है।',
      opts: ['Only I & II','Only II & III','Only I & III','I, II and III'],
      optsHi: ['केवल I व II','केवल II व III','केवल I व III','I, II और III'],
      a: 1,
      eEn: 'I is FALSE (banks earn NO interest on CRR). II & III are correct.',
      eHi: 'I गलत है (CRR पर RBI कोई ब्याज नहीं देता)। II और III सही हैं।'
    },
    {
      tagEn: 'Assertion–Reason · Geography', tagHi: 'अभिकथन–कारण · भूगोल',
      qEn: 'Assertion (A): Narmada and Tapti rivers do not form large deltas.\nReason (R): They flow westward through hard-rock rift valleys into the Arabian Sea.',
      qHi: 'अभिकथन (A): नर्मदा और ताप्ती नदियाँ बड़ा डेल्टा नहीं बनातीं।\nकारण (R): वे कठोर चट्टानों वाली भ्रंश घाटी से पश्चिम की ओर अरब सागर में गिरती हैं।',
      opts: ['Both A & R true; R explains A','Both A & R true; R does NOT explain A','A is true, R is false','A is false, R is true'],
      optsHi: ['A और R दोनों सत्य; R सही व्याख्या है','A और R दोनों सत्य; R सही व्याख्या नहीं','A सत्य है, R असत्य है','A असत्य है, R सत्य है'],
      a: 0,
      eEn: 'Both are true and R directly explains why they form estuaries instead of deltas.',
      eHi: 'दोनों सत्य हैं और R सही व्याख्या करता है कि ये डेल्टा के बजाय ज्वारनदमुख (एश्चुअरी) बनाती हैं।'
    },
    {
      tagEn: 'Multi-Statement · Environment', tagHi: 'कथन आधारित · पर्यावरण',
      qEn: 'Which of the following are included in India’s 8-pollutant National Air Quality Index (NAQI)?\nI. PM2.5  II. Carbon Dioxide (CO₂)  III. Ozone (O₃)',
      qHi: 'भारत के 8-प्रदूषक राष्ट्रीय वायु गुणवत्ता सूचकांक (NAQI) में कौन शामिल हैं?\nI. PM2.5  II. कार्बन डाइऑक्साइड (CO₂)  III. ओज़ोन (O₃)',
      opts: ['Only I & II','Only I & III','Only II & III','I, II and III'],
      optsHi: ['केवल I व II','केवल I व III','केवल II व III','I, II और III'],
      a: 1,
      eEn: 'NAQI covers PM10, PM2.5, NO₂, SO₂, CO, O₃, NH₃, Pb — CO₂ is NOT in NAQI.',
      eHi: 'NAQI में CO₂ शामिल नहीं है; PM2.5 और O₃ शामिल हैं।'
    },
    {
      tagEn: 'Assertion–Reason · History', tagHi: 'अभिकथन–कारण · इतिहास',
      qEn: 'Assertion (A): The 44th Amendment (1978) removed the Right to Property from Fundamental Rights.\nReason (R): It was made a legal/constitutional right under Article 300A.',
      qHi: 'अभिकथन (A): 44वें संशोधन (1978) ने संपत्ति के अधिकार को मौलिक अधिकार से हटाया।\nकारण (R): इसे अनुच्छेद 300A के तहत विधिक/संवैधानिक अधिकार बनाया गया।',
      opts: ['Both A & R true; R explains A','Both A & R true; R does NOT explain A','A is true, R is false','A is false, R is true'],
      optsHi: ['A और R दोनों सत्य; R सही व्याख्या है','A और R दोनों सत्य; R सही व्याख्या नहीं','A सत्य है, R असत्य है','A असत्य है, R सत्य है'],
      a: 0,
      eEn: 'Both statements are completely accurate; 44th Amendment moved property from Art. 19(1)(f)/31 to Art. 300A.',
      eHi: 'दोनों सत्य हैं; संपत्ति का अधिकार अनु. 31 से अनु. 300A में स्थानांतरित हुआ।'
    },
    {
      tagEn: 'Multi-Statement · Constitution', tagHi: 'कथन आधारित · संविधान',
      qEn: 'Consider the following pairs:\nI. Article 262 — Inter-State Water Disputes\nII. Article 263 — Inter-State Council\nIII. Article 280 — Election Commission\nWhich pairs are correctly matched?',
      qHi: 'निम्न युग्मों पर विचार करें:\nI. अनु. 262 — नदी जल विवाद\nII. अनु. 263 — अंतर्राज्यीय परिषद\nIII. अनु. 280 — निर्वाचन आयोग\nकौन-से युग्म सही सुमेलित हैं?',
      opts: ['Only I & II','Only II & III','Only I & III','I, II and III'],
      optsHi: ['केवल I व II','केवल II व III','केवल I व III','I, II और III'],
      a: 0,
      eEn: 'I & II are correct. III is wrong: Art. 280 = Finance Commission (Election Commission is Art. 324).',
      eHi: 'I और II सही हैं। अनु. 280 वित्त आयोग है (निर्वाचन आयोग अनु. 324 है)।'
    },
    {
      tagEn: 'Multi-Statement · Sci-Tech', tagHi: 'कथन आधारित · विज्ञान',
      qEn: 'Consider the following statements:\nI. Xylem transports food downward in plants.\nII. Meiosis produces haploid gametes.\nWhich statement(s) is/are correct?',
      qHi: 'कथनों पर विचार करें:\nI. जाइलम पौधों में भोजन का परिवहन करता है।\nII. अर्धसूत्री विभाजन (Meiosis) से अगुणित युग्मक बनते हैं।\nसही कथन चुनें:',
      opts: ['Only I','Only II','Both I & II','Neither I nor II'],
      optsHi: ['केवल I','केवल II','I और II दोनों','न I और न II'],
      a: 1,
      eEn: 'I is FALSE (Xylem = Water; Phloem = Food). II is correct.',
      eHi: 'I गलत है (जाइलम = जल; फ्लोएम = भोजन)। II सही है।'
    }
  ];

  // ---------- Chronology & Timeline Sets (Paper I Part A) ----------
  var CHRONO_SETS = [
    {
      titleEn: 'Indian Freedom Movement (1905–1942)', titleHi: 'भारतीय स्वतंत्रता आंदोलन (1905–1942)',
      events: [
        { y: 1905, en: 'Partition of Bengal', hi: 'बंगाल विभाजन' },
        { y: 1919, en: 'Jallianwala Bagh Massacre', hi: 'जलियाँवाला बाग हत्याकांड' },
        { y: 1930, en: 'Dandi March (Salt Satyagraha)', hi: 'दांडी मार्च (नमक सत्याग्रह)' },
        { y: 1942, en: 'Quit India Movement', hi: 'भारत छोड़ो आंदोलन' }
      ],
      noteEn: 'Order: 1905 → 1919 → 1930 → 1942.', noteHi: 'क्रम: 1905 → 1919 → 1930 → 1942।'
    },
    {
      titleEn: 'Constitutional Evolution (1773–1935)', titleHi: 'संवैधानिक विकास (1773–1935)',
      events: [
        { y: 1773, en: 'Regulating Act', hi: 'रेग्यूलेटिंग एक्ट' },
        { y: 1858, en: 'Government of India Act (Crown Rule)', hi: 'भारत शासन अधिनियम (ताज का शासन)' },
        { y: 1909, en: 'Morley-Minto Reforms', hi: 'मॉर्ले-मिंटो सुधार' },
        { y: 1935, en: 'Government of India Act (Provincial Autonomy)', hi: 'भारत शासन अधिनियम (प्रांतीय स्वायत्तता)' }
      ],
      noteEn: 'Order: 1773 → 1858 → 1909 → 1935.', noteHi: 'क्रम: 1773 → 1858 → 1909 → 1935।'
    },
    {
      titleEn: 'Landmark Amendments (1951–2023)', titleHi: 'प्रमुख संविधान संशोधन (1951–2023)',
      events: [
        { y: 1976, en: '42nd Amendment (Mini-Constitution)', hi: '42वाँ संशोधन (लघु संविधान)' },
        { y: 1985, en: '52nd Amendment (Anti-Defection)', hi: '52वाँ संशोधन (दल-बदल कानून)' },
        { y: 1992, en: '73rd Amendment (Panchayati Raj)', hi: '73वाँ संशोधन (पंचायती राज)' },
        { y: 2016, en: '101st Amendment (GST)', hi: '101वाँ संशोधन (GST)' }
      ],
      noteEn: 'Order: 1976 → 1985 → 1992 → 2016.', noteHi: 'क्रम: 1976 → 1985 → 1992 → 2016।'
    },
    {
      titleEn: 'Madhya Pradesh Milestones', titleHi: 'मध्य प्रदेश के प्रमुख पड़ाव',
      events: [
        { y: 1956, en: 'Formation of Madhya Pradesh', hi: 'मध्य प्रदेश का गठन' },
        { y: 1973, en: 'Project Tiger at Kanha NP', hi: 'कान्हा में प्रोजेक्ट टाइगर' },
        { y: 1984, en: 'Bhopal Gas Tragedy', hi: 'भोपाल गैस त्रासदी' },
        { y: 2000, en: 'Carving out of Chhattisgarh', hi: 'छत्तीसगढ़ का विभाजन' }
      ],
      noteEn: 'Order: 1956 → 1973 → 1984 → 2000.', noteHi: 'क्रम: 1956 → 1973 → 1984 → 2000।'
    },
    {
      titleEn: 'Famous Battles in Indian History', titleHi: 'भारतीय इतिहास के प्रसिद्ध युद्ध',
      events: [
        { y: 1192, en: 'Second Battle of Tarain', hi: 'तराइन का द्वितीय युद्ध' },
        { y: 1526, en: 'First Battle of Panipat', hi: 'पानीपत का प्रथम युद्ध' },
        { y: 1576, en: 'Battle of Haldighati', hi: 'हल्दीघाटी का युद्ध' },
        { y: 1757, en: 'Battle of Plassey', hi: 'प्लासी का युद्ध' }
      ],
      noteEn: 'Order: 1192 → 1526 → 1576 → 1757.', noteHi: 'क्रम: 1192 → 1526 → 1576 → 1757।'
    },
    {
      titleEn: 'Road to Independence (1940–1947)', titleHi: 'स्वतंत्रता की ओर (1940–1947)',
      events: [
        { y: 1940, en: 'August Offer', hi: 'अगस्त प्रस्ताव' },
        { y: 1942, en: 'Cripps Mission', hi: 'क्रिप्स मिशन' },
        { y: 1946, en: 'Cabinet Mission Plan', hi: 'कैबिनेट मिशन योजना' },
        { y: 1947, en: 'Mountbatten Plan', hi: 'माउंटबेटन योजना' }
      ],
      noteEn: 'Order: 1940 → 1942 → 1946 → 1947.', noteHi: 'क्रम: 1940 → 1942 → 1946 → 1947।'
    }
  ];

  // ---------- Styles ----------
  function injectStyles(){
    if(document.getElementById('maStyles')) return;
    var css = ''
      + '.ma-strip{margin:12px 0 16px;padding:14px;border-radius:16px;border:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,rgba(255,255,255,.88))}'
      + '.ma-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;flex-wrap:wrap}'
      + '.ma-hd h3{margin:0;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#64748b);font-weight:800}'
      + '.ma-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'
      + '@media(max-width:620px){.ma-grid{grid-template-columns:repeat(2,1fr)}}'
      + '@media(max-width:410px){.ma-grid{grid-template-columns:1fr}}'
      + '.ma-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.25));background:var(--bg2,var(--card,#fff));color:var(--text,#0f172a);cursor:pointer;text-align:left;font:inherit;transition:transform .12s,border-color .12s}'
      + '.ma-tile:hover{transform:translateY(-1px);border-color:#3b6df0}'
      + '.ma-badge{position:absolute;top:9px;right:9px;font-size:9.5px;font-weight:800;padding:2px 7px;border-radius:999px;background:rgba(139,92,246,.14);color:#7c3aed}'
      + '.ma-badge.new{background:rgba(16,185,129,.15);color:#047857}'
      + '.ma-ico{font-size:19px}'
      + '.ma-t{font-size:13px;font-weight:800}'
      + '.ma-s{font-size:11px;color:var(--muted,#64748b);line-height:1.3}'
      // Overlay
      + '.ma-ov{position:fixed;inset:0;z-index:9800;display:none;flex-direction:column;background:var(--bg,#f8fafc);color:var(--text,#0f172a)}'
      + '.ma-ov.open{display:flex}'
      + '.ma-top{display:flex;align-items:center;gap:6px;padding:10px 14px;border-bottom:1px solid var(--line,rgba(125,135,160,.24));background:var(--card,#fff)}'
      + '.ma-chip{padding:4px 10px;border-radius:999px;font:800 13px ui-monospace,monospace;background:rgba(59,109,240,.13);color:#3b6df0}'
      + '.ma-chip.hot{background:rgba(239,68,68,.14);color:#dc2626}'
      + '.ma-btn{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--card,#fff);color:var(--text,#0f172a);padding:7px 11px;border-radius:10px;font:700 12.5px system-ui,sans-serif;cursor:pointer}'
      + '.ma-btn.pri{background:#3b6df0;border-color:#3b6df0;color:#fff}'
      + '.ma-body{flex:1;overflow-y:auto;padding:14px;max-width:740px;width:100%;margin:0 auto;box-sizing:border-box}'
      + '.ma-card{padding:16px;border-radius:16px;border:1px solid var(--line,rgba(125,135,160,.25));background:var(--card,#fff);box-shadow:0 6px 20px rgba(15,23,42,.05)}'
      + '.ma-q{font-size:16.5px;font-weight:800;line-height:1.45;margin:8px 0 12px}'
      + '.ma-opt{width:100%;text-align:left;padding:12px 14px;border-radius:12px;border:1px solid var(--line,rgba(125,135,160,.3));background:var(--bg,#f8fafc);color:var(--text,#0f172a);font:600 14px/1.35 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;display:flex;gap:10px;align-items:flex-start}'
      + '.ma-opt.ok{background:rgba(22,163,74,.14);border-color:#16a34a;color:#15803d}'
      + '.ma-opt.bad{background:rgba(220,38,38,.14);border-color:#dc2626;color:#dc2626}'
      + '.ma-opt.sel{background:rgba(59,109,240,.13);border-color:#3b6df0;color:#1d4ed8}'
      + '.ma-exp{margin-top:10px;padding:10px 12px;border-radius:11px;background:rgba(59,109,240,.08);font-size:13px;line-height:1.5}'
      + '.ma-foot{padding:10px 14px calc(10px + env(safe-area-inset-bottom,0));border-top:1px solid var(--line,rgba(125,135,160,.22));background:var(--card,#fff);display:flex;justify-content:space-between;align-items:center;gap:8px}'
      // Law converter table
      + '.ma-search{width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid var(--line,rgba(125,135,160,.35));background:var(--bg,#f8fafc);color:var(--text,#0f172a);font:600 13.5px system-ui,sans-serif;margin-bottom:10px}'
      + '.ma-pills{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}'
      + '.ma-pill{border:1px solid var(--line,rgba(125,135,160,.3));background:var(--bg,#f8fafc);color:var(--text,#0f172a);padding:5px 10px;border-radius:999px;font:700 11.5px system-ui,sans-serif;cursor:pointer}'
      + '.ma-pill.on{background:#3b6df0;border-color:#3b6df0;color:#fff}'
      + '.ma-law-row{display:flex;align-items:center;gap:10px;padding:9px 10px;border-bottom:1px solid var(--line,rgba(125,135,160,.16));font-size:13px}'
      + '.ma-law-code{font:800 12px ui-monospace,monospace;white-space:nowrap;padding:3px 7px;border-radius:7px;background:rgba(139,92,246,.12);color:#6d28d9}'
      + '.ma-law-old{font:700 11.5px ui-monospace,monospace;color:var(--muted,#64748b);white-space:nowrap}'
      // Mock timer inputs
      + '.ma-inputs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}'
      + '.ma-inputs label{display:block;font-size:11px;font-weight:700;color:var(--muted,#64748b);margin-bottom:3px}'
      + '.ma-inputs input{width:100%;box-sizing:border-box;padding:8px;border-radius:10px;border:1px solid var(--line,rgba(125,135,160,.35));background:var(--bg,#f8fafc);color:var(--text,#0f172a);font:800 15px ui-monospace,monospace;text-align:center}'
      + '.ma-bigclock{font:900 44px ui-monospace,monospace;letter-spacing:.03em;text-align:center;margin:8px 0}'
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
  function syncPadLang(){
    if(!padOv) return;
    var pt = padOv.querySelector('#maPadTitle');
    if(pt) pt.textContent = t('Rough-Work Scratchpad','रफ़-वर्क स्क्रैचपैड');
    var cl = padOv.querySelector('#maPadClear');
    if(cl) cl.textContent = t('Clear','साफ़ करें');
    var fab = document.getElementById('maPadFab');
    if(fab) fab.title = t('Rough-Work Scratchpad','रफ़-वर्क स्क्रैचपैड');
  }
  function openPad(){
    ensurePad();
    syncPadLang();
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
      pool.push({
        qEn: tr.qEn, qHi: tr.qHi,
        opts: tr.opts.map(function(o, i){ return [o, (tr.optsHi && tr.optsHi[i]) || o]; }),
        a: tr.a, cat: 'Trap'
      });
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

  // ---------- Arena Overlay (6 Tools) ----------
  var st = {
    mode: '', q: null, picked: null, timer: null, secs: 35,
    score: 0, right: 0, wrong: 0, combo: 0, bestCombo: 0, pool: [], idx: 0, done: false,
    // Mock timer state
    mtRunning: false, mtSecs: 7200, mtDur: 7200, mtTimer: null,
    mtRight: 0, mtWrong: 0, mtTotal: 150, mtMarks: 1,
    // Law converter state
    lawFilter: 'ALL', lawSearch: '', lawQuiz: false, lawReveal: {},
    // Chronology state
    chSet: null, chItems: [], chPicked: [], chDone: false, chRight: 0, chPlayed: 0
  };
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
      +   '<button type="button" class="ma-btn" id="maLangBtn" aria-label="Language">हिं / EN</button>'
      +   '<button type="button" class="ma-btn" id="maOpenFormula" title="Formula Hint">📐</button><button type="button" class="ma-btn" id="maOpenPad" title="Scratchpad">✏️</button>'
      +   '<button type="button" class="ma-btn" id="maClose">✕</button>'
      + '</div>'
      + '<div class="ma-body" id="maBody"></div>'
      + '<div class="ma-foot" id="maFoot"></div>';
    document.body.appendChild(ov);
    ov.querySelector('#maClose').addEventListener('click', closeArena);
    ov.querySelector('#maOpenPad').addEventListener('click', openPad);
    ov.querySelector('#maOpenFormula').addEventListener('click', function(){ if(window.ParikshaFormulas){ var b = ov.querySelector('#maBody'); window.ParikshaFormulas.openContextHint(b ? b.textContent : ''); } });
    ov.querySelector('#maLangBtn').addEventListener('click', function(){
      toggleGlobalLang();
      syncAllLang();
    });
  }

  function newChronoRound(){
    var set = st.chSet ? pick(CHRONO_SETS.filter(function(s){ return s !== st.chSet; })) : pick(CHRONO_SETS);
    if(!set) set = CHRONO_SETS[0];
    st.chSet = set;
    st.chItems = shuffle(set.events);
    st.chPicked = [];
    st.chDone = false;
  }

  function openArena(mode){
    ensureOverlay();
    clearInterval(st.timer);
    clearInterval(st.mtTimer);
    st.mtRunning = false;
    st.mode = mode; st.score = 0; st.right = 0; st.wrong = 0; st.combo = 0; st.bestCombo = 0; st.picked = null; st.done = false; st.idx = 0;
    if(mode === 'speed'){
      st.q = genSpeedQ(); st.secs = 35; startTimer();
    } else if(mode === 'blitz'){
      st.pool = buildBlitzPool(); st.q = st.pool[0]; st.secs = 60; startTimer();
    } else if(mode === 'trap'){
      st.pool = shuffle(TRAPS); st.q = st.pool[0]; st.secs = 0;
    } else if(mode === 'timer'){
      st.secs = 0;
    } else if(mode === 'law'){
      st.secs = 0; st.lawReveal = {};
    } else if(mode === 'chrono'){
      st.secs = 0; st.chRight = 0; st.chPlayed = 0; newChronoRound();
    } else if(mode === 'stmt'){
      st.pool = shuffle(STMTS); st.q = st.pool[0]; st.secs = 0;
    }
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }
  function closeArena(){
    clearInterval(st.timer);
    clearInterval(st.mtTimer);
    st.mtRunning = false;
    if(ov) ov.classList.remove('open');
    document.body.style.overflow = '';
    updateLauncherText();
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
          st.picked = -1;
          st.wrong += 1;
          render();
        }
      }
    }, 1000);
  }
  function updateTimerChip(){
    var el = ov && ov.querySelector('#maTimer');
    if(!el) return;
    if(st.mode !== 'speed' && st.mode !== 'blitz'){ el.style.display = 'none'; return; }
    el.style.display = 'inline-block';
    el.textContent = Math.max(0, st.secs) + (isHi() ? ' से' : 's');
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

  function fmtHMS(s){
    s = Math.max(0, s|0);
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ':' + String(sec).padStart(2,'0');
  }

  function render(){
    if(!ov) return;
    var titleEl = ov.querySelector('#maTitle');
    var langBtn = ov.querySelector('#maLangBtn');
    var body = ov.querySelector('#maBody');
    var foot = ov.querySelector('#maFoot');
    if(langBtn) langBtn.textContent = isHi() ? 'EN' : 'हिं';
    updateTimerChip();

    // 1. SPEED LAB (100% Bilingual)
    if(st.mode === 'speed'){
      titleEl.textContent = t('Speed Lab (No Calculator)','स्पीड लैब (बिना कैलकुलेटर)');
      var q = st.q;
      var qOpts = (isHi() && q.optsHi) ? q.optsHi : q.opts;
      var chartHtml = q.pieItems ? makePieSVG(q.pieItems) : (q.barItems ? makeBarSVG(q.barItems, '') : (q.lineItems ? makeLineSVG(q.lineItems, '') : (q.tbl ? makeTableHTML(q.tbl.h, q.tbl.hHi, q.tbl.r) : '')));
      var html = '<div class="ma-card">'
        + '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted,#64748b);font-weight:700">'
        +   '<span>'+esc(t(q.cat, q.catHi))+'</span>'
        +   '<span>✓ '+st.right+' · ✗ '+st.wrong+'</span>'
        + '</div>'
        + chartHtml
        + '<p class="ma-q">'+esc(t(q.qEn, q.qHi))+'</p>'
        + qOpts.map(function(o, i){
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

    // 2. 60-SECOND BLITZ
    if(st.mode === 'blitz'){
      titleEl.textContent = t('60-Second Blitz','60-सेकंड ब्लिट्ज़');
      if(st.done){
        var bd = loadJSON(BLITZ_KEY, { best: [] });
        var rows = (bd.best||[]).map(function(r, i){
          return '<div style="display:flex;justify-content:space-between;padding:7px 10px;border-radius:8px;background:var(--bg,#f8fafc);margin-bottom:5px;font-size:13px"><b>#'+(i+1)+' · '+r.score+' '+esc(t('pts','अंक'))+'</b><span>✓'+r.right+' ✗'+r.wrong+' · 🔥'+r.combo+'</span></div>';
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
        +   '<span>'+(st.combo >= 2 ? ('🔥 '+st.combo+'x '+t('combo','कॉम्बो')) : ('✓'+st.right+' ✗'+st.wrong))+'</span>'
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

    // 3. TRAP-BUSTER (32 Bilingual Traps)
    if(st.mode === 'trap'){
      titleEl.textContent = t('Trap-Buster (Confusing Pairs)','ट्रैप-बस्टर (भ्रमित करने वाले जोड़े)');
      var tr = st.q;
      var tOpts = (isHi() && tr.optsHi) ? tr.optsHi : tr.opts;
      body.innerHTML = '<div class="ma-card">'
        + '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted,#64748b);font-weight:700">'
        +   '<span>🪤 '+(st.idx+1)+' / '+st.pool.length+'</span>'
        +   '<span>✓ '+st.right+' · ✗ '+st.wrong+'</span>'
        + '</div>'
        + '<p class="ma-q">'+esc(t(tr.qEn, tr.qHi))+'</p>'
        + tOpts.map(function(o, i){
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
      return;
    }

    // 4. MAINS MOCK TIMER & −1/3 CALCULATOR
    if(st.mode === 'timer'){
      titleEl.textContent = t('Mains Timer & −⅓ Calculator','मेंस टाइमर व −⅓ स्कोर कैलकुलेटर');
      var attempted = st.mtRight + st.mtWrong;
      var net = (st.mtRight - (st.mtWrong / 3)) * st.mtMarks;
      var acc = attempted ? Math.round((st.mtRight / attempted) * 100) : 0;
      var warn = st.mtSecs <= 300 ? t('⚠️ Final 5 minutes!','⚠️ अंतिम 5 मिनट!') : (st.mtSecs <= 900 ? t('⏳ 15 minutes left','⏳ 15 मिनट शेष') : t('MPSI Mains Exam Clock','MPSI मेंस परीक्षा घड़ी'));
      body.innerHTML = '<div class="ma-card" style="text-align:center">'
        + '<div style="font-size:12px;font-weight:800;color:'+(st.mtSecs<=300?'#dc2626':'#64748b')+'">'+esc(warn)+'</div>'
        + '<div class="ma-bigclock" id="maBigClock" style="color:'+(st.mtSecs<=300?'#dc2626':'inherit')+'">'+fmtHMS(st.mtSecs)+'</div>'
        + '<div class="ma-pills" style="justify-content:center">'
        +   '<button type="button" class="ma-pill'+(st.mtDur===7200?' on':'')+'" data-dur="7200">'+esc(t('2 Hr Paper (300m)','2 घंटे पेपर'))+'</button>'
        +   '<button type="button" class="ma-pill'+(st.mtDur===3600?' on':'')+'" data-dur="3600">'+esc(t('1 Hr Part A/B','1 घंटा खंड'))+'</button>'
        +   '<button type="button" class="ma-pill'+(st.mtDur===1800?' on':'')+'" data-dur="1800">'+esc(t('30 Min Drill','30 मिनट ड्रिल'))+'</button>'
        + '</div>'
        + '<div style="display:flex;gap:8px;justify-content:center;margin:10px 0">'
        +   '<button type="button" class="ma-btn pri" id="maMtToggle">'+esc(st.mtRunning ? t('Pause','रोकें') : t('Start Timer','टाइमर शुरू'))+'</button>'
        +   '<button type="button" class="ma-btn" id="maMtReset">↻ '+esc(t('Reset','रीसेट'))+'</button>'
        + '</div>'
        + '<hr style="border:none;border-top:1px solid rgba(125,135,160,.2);margin:14px 0">'
        + '<div style="text-align:left;font-size:13px;font-weight:800;margin-bottom:6px">🧮 '+esc(t('Live −⅓ Negative Marking Calculator','लाइव −⅓ नेगेटिव मार्किंग कैलकुलेटर'))+'</div>'
        + '<div class="ma-inputs">'
        +   '<div><label>'+esc(t('Right','सही'))+'</label><input type="number" min="0" id="maMtR" value="'+st.mtRight+'"></div>'
        +   '<div><label>'+esc(t('Wrong','गलत'))+'</label><input type="number" min="0" id="maMtW" value="'+st.mtWrong+'"></div>'
        +   '<div><label>'+esc(t('Marks / Q','अंक / प्रश्न'))+'</label><input type="number" min="1" step="1" id="maMtM" value="'+st.mtMarks+'"></div>'
        + '</div>'
        + '<div class="ma-kpis">'
        +   '<div class="ma-kpi"><small>'+esc(t('Net Score','शुद्ध स्कोर'))+'</small><strong style="color:#3b6df0">'+net.toFixed(2)+'</strong></div>'
        +   '<div class="ma-kpi"><small>'+esc(t('Penalty','कटौती'))+'</small><strong style="color:#dc2626">−'+((st.mtWrong/3)*st.mtMarks).toFixed(2)+'</strong></div>'
        +   '<div class="ma-kpi"><small>'+esc(t('Accuracy','सटीकता'))+'</small><strong style="color:#16a34a">'+acc+'%</strong></div>'
        + '</div>'
        + '</div>';
      foot.innerHTML = '<span style="font-size:12px;color:var(--muted,#64748b)">'+esc(t('Formula: (Right − Wrong ÷ 3) × Marks','सूत्र: (सही − गलत ÷ 3) × अंक'))+'</span>'
        + '<button type="button" class="ma-btn" id="maCloseT">'+esc(t('Close','बंद करें'))+'</button>';
      body.querySelectorAll('[data-dur]').forEach(function(b){
        b.addEventListener('click', function(){
          clearInterval(st.mtTimer); st.mtRunning = false;
          st.mtDur = Number(b.getAttribute('data-dur')); st.mtSecs = st.mtDur; render();
        });
      });
      body.querySelector('#maMtToggle').addEventListener('click', function(){
        if(st.mtRunning){
          clearInterval(st.mtTimer); st.mtRunning = false; render();
        } else {
          st.mtRunning = true;
          clearInterval(st.mtTimer);
          st.mtTimer = setInterval(function(){
            if(st.mtSecs > 0){
              st.mtSecs -= 1;
              var ck = document.getElementById('maBigClock');
              if(ck){ ck.textContent = fmtHMS(st.mtSecs); if(st.mtSecs <= 300) ck.style.color = '#dc2626'; }
            } else {
              clearInterval(st.mtTimer); st.mtRunning = false; render();
            }
          }, 1000);
          render();
        }
      });
      body.querySelector('#maMtReset').addEventListener('click', function(){
        clearInterval(st.mtTimer); st.mtRunning = false; st.mtSecs = st.mtDur; render();
      });
      ['maMtR','maMtW','maMtM'].forEach(function(id){
        body.querySelector('#'+id).addEventListener('input', function(e){
          var v = Math.max(0, Number(e.target.value) || 0);
          if(id==='maMtR') st.mtRight = v;
          if(id==='maMtW') st.mtWrong = v;
          if(id==='maMtM') st.mtMarks = Math.max(1, v);
          var att = st.mtRight + st.mtWrong;
          var n2 = (st.mtRight - (st.mtWrong / 3)) * st.mtMarks;
          var kpis = body.querySelectorAll('.ma-kpi strong');
          if(kpis.length >= 3){
            kpis[0].textContent = n2.toFixed(2);
            kpis[1].textContent = '−' + ((st.mtWrong/3)*st.mtMarks).toFixed(2);
            kpis[2].textContent = (att ? Math.round((st.mtRight/att)*100) : 0) + '%';
          }
        });
      });
      foot.querySelector('#maCloseT').addEventListener('click', closeArena);
      return;
    }

    // 5. BNS / BNSS / BSA QUICK CONVERTER
    if(st.mode === 'law'){
      titleEl.textContent = t('BNS / BNSS / BSA Converter','BNS / BNSS / BSA धारा कन्वर्टर');
      var qStr = (st.lawSearch || '').trim().toLowerCase();
      var rows = LAW_MAP.filter(function(r){
        if(st.lawFilter !== 'ALL' && r.law !== st.lawFilter) return false;
        if(qStr){
          var hay = (r.old+' '+r.nw+' '+r.en+' '+r.hi+' '+r.law).toLowerCase();
          if(hay.indexOf(qStr) === -1) return false;
        }
        return true;
      });
      var listHtml = rows.map(function(r, idx){
        var rev = !st.lawQuiz || st.lawReveal[r.old+r.nw];
        return '<div class="ma-law-row" data-lkey="'+esc(r.old+r.nw)+'" style="'+(st.lawQuiz?'cursor:pointer':'')+'">'
          + '<div style="min-width:84px"><div class="ma-law-old">'+esc(r.old)+'</div><div class="ma-law-code">'+(rev?esc(r.nw):'???')+'</div></div>'
          + '<div style="flex:1;line-height:1.35"><b>'+esc(t(r.en, r.hi))+'</b>'+(st.lawQuiz && !rev ? '<div style="font-size:11px;color:#3b6df0">'+esc(t('Tap to reveal','देखने के लिए टैप करें'))+'</div>' : '')+'</div>'
          + '</div>';
      }).join('');
      body.innerHTML = '<div class="ma-card">'
        + '<input type="text" class="ma-search" id="maLawSearch" value="'+esc(st.lawSearch)+'" placeholder="'+esc(t('Search 302, 482, murder, bail, 65B...','खोजें: 302, 482, हत्या, जमानत, 65B...'))+'">'
        + '<div class="ma-pills">'
        +   ['ALL','IPC→BNS','CrPC→BNSS','IEA→BSA'].map(function(k){
              var lbl = k==='ALL' ? t('All (30)','सभी (30)') : k;
              return '<button type="button" class="ma-pill'+(st.lawFilter===k?' on':'')+'" data-lf="'+k+'">'+esc(lbl)+'</button>';
            }).join('')
        +   '<button type="button" class="ma-pill'+(st.lawQuiz?' on':'')+'" id="maLawQuiz">'+(st.lawQuiz?'🎯 ':'') + esc(t('Quiz Me','टेस्ट मोड'))+'</button>'
        + '</div>'
        + '<div id="maLawList">' + (listHtml || '<div style="text-align:center;padding:18px;color:var(--muted,#64748b)">'+esc(t('No matching section found.','कोई धारा नहीं मिली।'))+'</div>') + '</div>'
        + '</div>';
      foot.innerHTML = '<span id="maLawCount" style="font-size:12px;color:var(--muted,#64748b)">'+rows.length+' '+esc(t('sections shown','धाराएँ प्रदर्शित'))+'</span>'
        + '<button type="button" class="ma-btn" id="maCloseL">'+esc(t('Close','बंद करें'))+'</button>';
      body.querySelectorAll('[data-lf]').forEach(function(b){
        b.addEventListener('click', function(){ st.lawFilter = b.getAttribute('data-lf'); render(); });
      });
      body.querySelector('#maLawQuiz').addEventListener('click', function(){
        st.lawQuiz = !st.lawQuiz; st.lawReveal = {}; render();
      });
      var sr = body.querySelector('#maLawSearch');
      var _lawTmr = null;
      sr.addEventListener('input', function(e){
        st.lawSearch = e.target.value;
        clearTimeout(_lawTmr);
        _lawTmr = setTimeout(function(){
          var q2 = (st.lawSearch || '').trim().toLowerCase();
          var r2 = LAW_MAP.filter(function(r){
            if(st.lawFilter !== 'ALL' && r.law !== st.lawFilter) return false;
            if(!q2) return true;
            return (r.old+' '+r.nw+' '+r.en+' '+r.hi+' '+r.law).toLowerCase().indexOf(q2) !== -1;
          });
          var box = body.querySelector('#maLawList');
          if(box){
            box.innerHTML = r2.length ? r2.map(function(r){
              var rev = !st.lawQuiz || st.lawReveal[r.old+r.nw];
              return '<div class="ma-law-row" data-lkey="'+esc(r.old+r.nw)+'" style="'+(st.lawQuiz?'cursor:pointer':'')+'">'
                + '<div style="min-width:84px"><div class="ma-law-old">'+esc(r.old)+'</div><div class="ma-law-code">'+(rev?esc(r.nw):'???')+'</div></div>'
                + '<div style="flex:1;line-height:1.35"><b>'+esc(t(r.en, r.hi))+'</b>'+(st.lawQuiz && !rev ? '<div style="font-size:11px;color:#3b6df0">'+esc(t('Tap to reveal','देखने के लिए टैप करें'))+'</div>' : '')+'</div>'
                + '</div>';
            }).join('') : '<div style="text-align:center;padding:18px;color:var(--muted,#64748b)">'+esc(t('No matching section found.','कोई धारा नहीं मिली।'))+'</div>';
            if(st.lawQuiz){
              box.querySelectorAll('[data-lkey]').forEach(function(row){
                row.addEventListener('click', function(){ st.lawReveal[row.getAttribute('data-lkey')] = true; render(); });
              });
            }
          }
          var cntEl = foot.querySelector('#maLawCount');
          if(cntEl) cntEl.textContent = r2.length + ' ' + t('sections shown','धाराएँ प्रदर्शित');
        }, 150);
      });
      if(st.lawQuiz){
        body.querySelectorAll('[data-lkey]').forEach(function(row){
          row.addEventListener('click', function(){
            st.lawReveal[row.getAttribute('data-lkey')] = true;
            render();
          });
        });
      }
      foot.querySelector('#maCloseL').addEventListener('click', closeArena);
      return;
    }

    // 6. CHRONOLOGY & TIMELINE ORDERER
    if(st.mode === 'chrono'){
      titleEl.textContent = t('Chronology Orderer','कालानुक्रम अभ्यास');
      var cs = st.chSet || CHRONO_SETS[0];
      var correctSeq = cs.events.slice().sort(function(a, b){ return a.y - b.y; });
      var allOk = st.chDone && st.chPicked.every(function(ev, i){ return ev.y === correctSeq[i].y; });
      body.innerHTML = '<div class="ma-card">'
        + '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted,#64748b);font-weight:700">'
        +   '<span>📅 '+esc(t(cs.titleEn, cs.titleHi))+'</span>'
        +   '<span>✓ '+st.chRight+' / '+st.chPlayed+'</span>'
        + '</div>'
        + '<p class="ma-q">'+esc(t('Tap events in order from EARLIEST to LATEST:','घटनाओं को सबसे पुरानी से नवीनतम क्रम में टैप करें:'))+'</p>'
        + st.chItems.map(function(ev, idx){
            var pos = st.chPicked.indexOf(ev);
            var cls = 'ma-opt';
            if(st.chDone){
              var rightIdx = correctSeq.indexOf(ev);
              cls += (pos === rightIdx) ? ' ok' : ' bad';
            } else if(pos !== -1){
              cls += ' sel';
            }
            var tag = pos !== -1 ? ('#'+(pos+1)) : '○';
            var yr = st.chDone ? (' <b style="margin-left:auto">'+ev.y+'</b>') : '';
            return '<button type="button" class="'+cls+'" data-ch="'+idx+'"'+(st.chDone?' disabled':'')+'><b>'+tag+'</b><span style="flex:1">'+esc(t(ev.en, ev.hi))+'</span>'+yr+'</button>';
          }).join('')
        + (st.chDone ? '<div class="ma-exp"><b>'+(allOk?esc(t('✅ Perfect order! ','✅ बिल्कुल सही क्रम! ')):esc(t('❌ Check the years above. ','❌ ऊपर दिए गए वर्ष देखें। ')))+'</b>'+esc(t(cs.noteEn, cs.noteHi))+'</div>' : '')
        + '</div>';
      foot.innerHTML = '<button type="button" class="ma-btn" id="maChClear"'+((!st.chPicked.length||st.chDone)?' disabled':'')+'>'+esc(t('Reset Pick','चयन रीसेट'))+'</button>'
        + '<button type="button" class="ma-btn pri" id="maChNext">'+esc(t('Next Timeline →','अगला क्रम →'))+'</button>';
      body.querySelectorAll('[data-ch]').forEach(function(b){
        b.addEventListener('click', function(){
          if(st.chDone) return;
          var ev = st.chItems[Number(b.getAttribute('data-ch'))];
          var pos = st.chPicked.indexOf(ev);
          if(pos !== -1) st.chPicked.splice(pos, 1);
          else st.chPicked.push(ev);
          if(st.chPicked.length === st.chItems.length){
            st.chDone = true;
            st.chPlayed++;
            var ok = st.chPicked.every(function(x, i){ return x.y === correctSeq[i].y; });
            if(ok) st.chRight++;
          }
          render();
        });
      });
      foot.querySelector('#maChClear').addEventListener('click', function(){ st.chPicked = []; render(); });
      foot.querySelector('#maChNext').addEventListener('click', function(){ newChronoRound(); render(); });
      return;
    }

    // 7. STATEMENT & ASSERTION-REASON DRILL
    if(st.mode === 'stmt'){
      titleEl.textContent = t('Statements & A/R Drill','कथन एवं अभिकथन–कारण');
      var sq = st.q;
      var sOpts = (isHi() && sq.optsHi) ? sq.optsHi : sq.opts;
      body.innerHTML = '<div class="ma-card">'
        + '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted,#64748b);font-weight:700">'
        +   '<span>🧩 '+esc(t(sq.tagEn, sq.tagHi))+' ('+(st.idx+1)+'/'+st.pool.length+')</span>'
        +   '<span>✓ '+st.right+' · ✗ '+st.wrong+'</span>'
        + '</div>'
        + '<p class="ma-q" style="white-space:pre-line;font-size:15px">'+esc(t(sq.qEn, sq.qHi))+'</p>'
        + sOpts.map(function(o, i){
            var cls = 'ma-opt';
            if(st.picked !== null){
              if(i === sq.a) cls += ' ok';
              else if(i === st.picked) cls += ' bad';
            }
            return '<button type="button" class="'+cls+'" data-sopt="'+i+'"'+(st.picked!==null?' disabled':'')+'><b>'+(['A','B','C','D'][i])+'.</b><span>'+esc(o)+'</span></button>';
          }).join('')
        + (st.picked !== null ? '<div class="ma-exp">'+esc(t(sq.eEn, sq.eHi))+'</div>' : '')
        + '</div>';
      foot.innerHTML = '<button type="button" class="ma-btn" id="maSPrev">← '+esc(t('Prev','पिछला'))+'</button>'
        + '<button type="button" class="ma-btn pri" id="maSNext">'+esc(t('Next →','अगला →'))+'</button>';
      body.querySelectorAll('[data-sopt]').forEach(function(b){
        b.addEventListener('click', function(){
          if(st.picked !== null) return;
          st.picked = Number(b.getAttribute('data-sopt'));
          if(st.picked === sq.a) st.right++; else st.wrong++;
          render();
        });
      });
      foot.querySelector('#maSPrev').addEventListener('click', function(){
        st.idx = (st.idx - 1 + st.pool.length) % st.pool.length; st.q = st.pool[st.idx]; st.picked = null; render();
      });
      foot.querySelector('#maSNext').addEventListener('click', function(){
        st.idx = (st.idx + 1) % st.pool.length; st.q = st.pool[st.idx]; st.picked = null; render();
      });
      return;
    }
  }

  // ---------- Bilingual Home Strip (6 Tools) ----------
  function updateLauncherText(){
    var strip = document.getElementById('maStrip');
    if(!strip) return;
    var bd = loadJSON(BLITZ_KEY, { best: [] });
    var top = bd.best && bd.best[0] ? bd.best[0].score : null;
    strip.innerHTML = ''
      + '<div class="ma-hd"><h3>'+esc(t('MPSI Mains Arena','MPSI मेंस एरिना'))+'</h3>'
      + '<div style="display:flex;align-items:center;gap:8px"><button type="button" class="ma-pill" id="maOpenSyl" style="font-size:11px;padding:3px 9px">'+esc(t('📋 Syllabus','📋 पाठ्यक्रम'))+'</button><span style="font-size:11px;font-weight:700;color:var(--muted,#64748b)">'+esc(t('7 Bilingual Tools','7 द्विभाषी टूल्स'))+'</span></div></div>'
      + '<div class="ma-grid">'
      +   '<button type="button" class="ma-tile" data-ma="speed">'
      +     '<span class="ma-badge">16 '+esc(t('types','प्रकार'))+'</span>'
      +     '<span class="ma-ico">🧮</span>'
      +     '<span class="ma-t">'+esc(t('Speed Lab (Part B)','स्पीड लैब (पार्ट B)'))+'</span>'
      +     '<span class="ma-s">'+esc(t('Live Maths, Stats, DI & 35s timer','लाइव गणित, सांख्यिकी, DI व 35s टाइमर'))+'</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="blitz">'
      +     '<span class="ma-badge">'+(top!==null?(t('Best ','बेस्ट ')+top):'60s')+'</span>'
      +     '<span class="ma-ico">⚡</span>'
      +     '<span class="ma-t">'+esc(t('60-Second Blitz','60-सेकंड ब्लिट्ज़'))+'</span>'
      +     '<span class="ma-s">'+esc(t('Combo streak +3/−1 high-score sprint','कॉम्बो स्ट्रीक +3/−1 तेज़ स्प्रिंट'))+'</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="trap">'
      +     '<span class="ma-badge">32 '+esc(t('traps','ट्रैप'))+'</span>'
      +     '<span class="ma-ico">🪤</span>'
      +     '<span class="ma-t">'+esc(t('Trap-Buster Quiz','ट्रैप-बस्टर क्विज़'))+'</span>'
      +     '<span class="ma-s">'+esc(t('Confusing pairs & exam lookalikes','भ्रमित करने वाले जोड़े व अपवाद'))+'</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="timer">'
      +     '<span class="ma-badge new">'+esc(t('NEW','नया'))+'</span>'
      +     '<span class="ma-ico">⏱️</span>'
      +     '<span class="ma-t">'+esc(t('Mock Timer & −⅓','मॉक टाइमर व −⅓'))+'</span>'
      +     '<span class="ma-s">'+esc(t('2-hr exam clock & live score calc','2 घंटे की घड़ी व लाइव स्कोर'))+'</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="law">'
      +     '<span class="ma-badge new">'+esc(t('NEW','नया'))+'</span>'
      +     '<span class="ma-ico">⚖️</span>'
      +     '<span class="ma-t">'+esc(t('BNS / BNSS / BSA','BNS / BNSS / BSA'))+'</span>'
      +     '<span class="ma-s">'+esc(t('Old→New section search & quiz','पुरानी→नई धारा खोज व क्विज़'))+'</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="chrono">'
      +     '<span class="ma-badge">6 '+esc(t('sets','सेट'))+'</span>'
      +     '<span class="ma-ico">📅</span>'
      +     '<span class="ma-t">'+esc(t('Chronology Order','कालानुक्रम अभ्यास'))+'</span>'
      +     '<span class="ma-s">'+esc(t('Arrange History & MP events in order','इतिहास व MP घटनाएँ क्रम से लगाएँ'))+'</span>'
      +   '</button>'
      +   '<button type="button" class="ma-tile" data-ma="stmt">'
      +     '<span class="ma-badge new">'+esc(t('NEW','नया'))+'</span>'
      +     '<span class="ma-ico">🧩</span>'
      +     '<span class="ma-t">'+esc(t('Statements & A/R','कथन एवं A/R'))+'</span>'
      +     '<span class="ma-s">'+esc(t('Assertion–Reason & multi-statement','अभिकथन–कारण व बहु-कथन'))+'</span>'
      +   '</button>'
      + '</div>';
    var syb = strip.querySelector('#maOpenSyl'); if(syb) syb.addEventListener('click', function(){ if(window.ParikshaSyllabus) window.ParikshaSyllabus.open(); });
    strip.querySelectorAll('[data-ma]').forEach(function(btn){
      btn.addEventListener('click', function(){ openArena(btn.getAttribute('data-ma')); });
    });
  }

  function syncAllLang(){
    updateLauncherText();
    syncPadLang();
    if(ov && ov.classList.contains('open')) render();
  }

  function injectLauncher(){
    injectStyles();
    ensurePad();
    if(document.getElementById('maStrip')){ updateLauncherText(); return; }
    var home = document.getElementById('home');
    if(!home) return;
    var strip = document.createElement('section');
    strip.id = 'maStrip';
    strip.className = 'ma-strip';
    var anchor = document.getElementById('lmStrip') || document.getElementById('modes');
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(strip, anchor);
    else home.appendChild(strip);
    updateLauncherText();
  }

  // Watch global document.documentElement.lang changes so the Arena & Speed Lab stay live-synced!
  var langObs = new MutationObserver(function(muts){
    for(var i = 0; i < muts.length; i++){
      if(muts[i].attributeName === 'lang'){ syncAllLang(); break; }
    }
  });
  try{ langObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); }catch(_){}

  window.ParikshaArena = { open: openArena, close: closeArena, openPad: openPad, syncLang: syncAllLang };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(injectLauncher, 220); });
  } else {
    setTimeout(injectLauncher, 220);
  }
  window.addEventListener('load', function(){ setTimeout(function(){ injectLauncher(); syncAllLang(); }, 360); });
})();
