"use strict";
/* ============================================================
   manual.js: the Trainer user manual, plus TXT and PDF export.
   Loaded by index.html after app.js. No DOM access except in download helpers.
   Text: '**Lead:** rest' makes "Lead:" bold in the PDF.
   ============================================================ */
const MANUAL=[
['Getting Started',[
 'Trainer is a personal training app for strength, running and mobility. It shows each day\'s session, gives you a target for every set, logs what you do, and tracks progress toward your goals. Everything is stored on this device only.',
 '**Install on iPhone:** open the app in Safari, tap Share, then Add to Home Screen. It then opens full screen like any other app.',
 '**Offline use:** after the first load with a signal, the app\'s files are saved on the phone, so it opens in the gym with no signal.',
 '**Updates:** when a new version is uploaded, the app downloads it in the background and shows "Update ready." Export a backup, then tap Reload. After reloading you\'ll see what changed.',
 '**Safari vs Home Screen:** on iPhone they keep separate data. If you logged in Safari and then installed the app, export a backup in one and import it in the other, then use only one from then on.',
 '**Protect your data:** clearing Safari website data, or iOS removing data for a site you haven\'t opened in a long time, can erase your logs. Export a backup every week and keep a copy off the phone (email it to yourself or save it to cloud storage).'
]],
['The Today Screen',[
 '**Week strip:** tap any day to open it. Use ‹ Week and Week › to move between weeks, and Jump to Today to come back. A check mark means done; an ✕ means skipped.',
 '**Pills under the strip:** the block name, the week\'s planned effort (RPE), the main-lift sets and reps, special weeks (Deload, Test, Repeat, Pause) and how much of the plan you\'ve completed so far.',
 '**Mark Complete and Skip:** record how the day went. Tap again to undo.',
 '**Swap Today\'s Session:** do a different session type today, for example moving a missed lift into an open day.',
 '**Session Length:** Full, 40 min or 30 min. Shorter versions cut warm-up, finishers, accessory work and rest, but never the main lifts or mobility. On run days they shorten the run.',
 '**Session Notes:** session RPE, last night\'s sleep and free-form notes. These feed the early-deload check.',
 '**Banners:** the Today screen shows a reminder when your last backup is more than 7 days old, a summary after an update, and a fatigue warning when the early-deload signs line up.'
]],
['Starting and Finishing a Workout',[
 '**Start Workout:** on lift, run and mobility days, tap Start Workout. A dialog reminds you to start the same workout on your Apple Watch or other wearable (Traditional Strength Training, Outdoor or Indoor Run, Indoor Cycle, Rower or Flexibility). The session clock starts when you tap Start, and focus mode opens.',
 '**Focus mode:** one step at a time with bigger buttons: warm-up, each exercise (or superset pair), mobility and cooldown. On run days: the session brief, intervals or strides, then your run log. Use Next and Previous to move. The bar at the top shows how much is done.',
 '**Supersets:** in a superset, focus mode switches to the other exercise each time you tap a set done.',
 '**Full View:** leaves focus mode without stopping the clock. Tap Focus Mode on the Today screen to go back.',
 '**Finish Workout:** on the last step, on the Today screen, or by tapping Mark Complete. Confirm, and the clock stops and the day is marked complete. Remember to end the workout on your watch too.',
 '**Automatic pause:** if the clock reaches 10 minutes past the planned length, it pauses itself, in case you finished training but forgot to tap Finish. Tap Resume Clock if you\'re still going (you get another 10 minutes each time), or Finish Workout if you\'re done.',
 '**Workout summary:** after you finish, a summary shows your time against the plan, sets done, volume (weight × reps for done sets), any new PRs and progress on related goals, and asks how hard the session felt overall (session RPE). Open it again later with View Workout Summary on the Today screen.',
 '**Undo:** tapping Completed undoes the finish. The clock shows as paused at your old finish time until you resume or finish again.',
 '**Rest timer:** starts automatically when you tick a set (you can turn this off in Settings), or from the presets in Settings. It keeps the right time through screen locks, app switches and reloads, and shows the clock time your rest ends. It beeps while the app is open; iPhone doesn\'t allow web apps to vibrate or notify in the background.',
 '**Rest timer in focus mode:** a large countdown stays pinned at the top of the screen while you rest, with +30 s and Skip Rest. Each exercise also has a Start Rest Timer button set to its planned rest.'
]],
['Logging Lifts',[
 '**Week 1:** enter your own weight and reps for every set. Those numbers become your starting point.',
 '**Targets and ceilings:** from Week 2, each set shows "Target = XX lbs for X reps. Do Not Exceed XX lbs." Type what you actually lift. Leave a box blank and tap the set number to log the target as-is. Copy Set 1 fills the remaining sets.',
 '**Done sets:** tap the set number when a set is finished. Only done sets count toward progression, PRs and charts.',
 '**Set RPE:** optional effort rating for each set (10 = no more reps possible, 9 = one left, 8 = two left). It can speed up or hold your next target. See Training Rules below.',
 '**PR badge:** appears on a done set that beats your previous best estimated max or top weight for that exercise.',
 '**Plate calculator:** under barbell and Smith machine targets, a Load line shows the plates per side. Tap it to check a weight you typed instead.',
 '**Warm-up sets:** squat and bench ramp at about 40% × 8, 60% × 5 and 80% × 3 of your first working weight (plus a 90% single in the hardest weeks). RDL and barbell row: 50% × 8, 75% × 5. DB overhead press: 50% × 8, 75% × 4. Weighted pull-ups: bodyweight × 5, then half the added weight × 3. 30-minute days use only the last two ramp sets.',
 '**Different implement:** for exercises you can do with any equipment, type what you used and tick "Different Implement Today" so a one-off doesn\'t distort future targets.',
 '**Alternates (busy gym):** each lift has a menu with up to 2 alternates. Pick one and its target is converted from the main lift\'s target at the same effort. Loads above your heaviest dumbbell stay at that dumbbell, with extra reps instead. If every alternate set is done at its target reps, the main lift progresses next week as if you\'d done it.',
 '**Personalized ratios:** after you log alternate sets with weight, reps and RPE, the app learns your own ratio: a 50/50 blend with the default after 2 sessions, 75% personal after 3 and fully personal from 4. Reset a ratio in Settings, Approved Alternates.'
]],
['Logging Runs and Cardio',[
 '**Zone 2:** conversational pace, full sentences. From Week 2, finish with 4 to 6 strides of 15 s, with a 45 s walk back. Use the treadmill if it\'s dark or icy.',
 '**Quality A:** 10 min easy, 4 × 4 min hard (RPE 8 to 9, about 5K effort) with 3 min easy jogging between, then 5 min cooldown.',
 '**Quality B:** 10 min easy, tempo at RPE 7 (10K pace or slightly slower), then 5 min cooldown.',
 '**Long run:** easy effort, same as Zone 2, no strides.',
 '**Run log:** time (mm:ss or minutes), distance, average heart rate and how it felt. Pace is calculated for you.',
 '**Heart-rate zones:** with Max HR in Settings, Zone 2 is about 60 to 70%, tempo 80 to 87% and intervals 88 to 95% of max. With resting HR too, the heart-rate-reserve (Karvonen) method is used. Without Max HR, Age gives an estimate (Tanaka formula, 208 − 0.7 × age), which can be off by 10+ bpm. The talk test and RPE win over the numbers.',
 '**Cardio alternates:** if you\'re injured or can\'t run safely, pick a stationary bike, rowing machine or incline walk above the session. Same minutes, same effort. These count toward weekly cardio minutes but not run pace or 10K charts. Sharp pain, swelling or trouble bearing weight: stop and get it checked.',
 '**Predicted 10K:** uses the Riegel formula (T2 = T1 × (D2 ÷ D1)^1.06) from your latest 10K, race or baseline. It\'s an estimate, less reliable the further the source distance is from 10K.'
]],
['Logging Other Workouts',[
 '**Did Something Different:** use this when you trained, but not the way the plan said, for example a class or lifting with a friend instead of the planned session. It replaces the day\'s session and marks the day done, with a ⇄ in the week strip.',
 '**+ Add Workout:** use this for a workout on top of the plan, such as a class on a rest day, a hike or a second session. The plan stays as it is, and the day shows a + in the week strip.',
 '**What to enter:** type (strength, run, cycling, HIIT, CrossFit-style, yoga or Pilates, swim, sport, hike, climbing or other), minutes, effort from 1 to 10, focus tags, and optionally distance, average heart rate and a note.',
 '**What did it cover?** For a replacement, say whether it covered all, part or none of the planned session. This is recorded with the workout.',
 '**How it counts:** a replacement counts toward plan completion. Cardio-type workouts (and anything tagged Cardio) count toward weekly cardio minutes. A run marked All-out effort with a distance of 5K or more counts toward your race-time goals. Lifts you didn\'t log hold steady the next week, just as after a missed session.',
 '**Edit or delete:** tap Edit on the workout. Deleting a replacement puts the day back to how it was.',
 '**Progress:** All Stats shows an Other Workouts summary for the last 4 weeks.'
]],
['The Plan Screen',[
 '**Structure:** Block 1 is Weeks 1 to 6 (build), Block 2 is Weeks 7 to 12 (heavier 4 × 4), Block 3 is Weeks 13 to 15 (repeat and peak). Deload weeks are 5, 11 and 15; test weeks are 6 and 12. Extra weeks run in 4-week cycles: 3 build weeks and a deload.',
 '**Weekly pattern:** Mon Legs, Tue Zone 2, Wed Push, Thu run (quality or long), Fri Pull, Sat Lift 2, Sun Mobility.',
 '**Shift Plan Forward 1 Week:** inserts a pause week (rest, mobility, optional easy cardio). Every later week moves one week later.',
 '**Repeat This Week:** inserts a copy of the week with the same loads (no increase). The week after it progresses from the repeat.',
 '**Undo Last Change:** removes the most recent insert. Logs inside it are hidden, not deleted. A change is blocked if you\'ve already logged days after the insertion point.',
 '**Early deload:** when fatigue signs stack up, you can make next week a deload: 90% loads, fewer sets, no finishers, no Lift 2 and easy runs. Cancel it from the Plan screen.',
 '**Add 4 More Weeks:** in the last week, adds another cycle that picks up from your latest loads.',
 '**Lift 2 (Saturday, about 25 min):** squat variation and bench 2 to 3 × 5 at about 70% (RPE 6), pull-ups 2 to 3 × 5, and hamstring work (Nordic curls from Week 3). Skipped in deload and test weeks.'
]],
['Progress and Goals',[
 '**Goals tab:** the Progress screen opens on your goals. Each card shows where you are now, your target, how far along you are from where you started, your weekly trend and a chart with the target line.',
 '**Statuses:** Achieved (you hit it). Predicted ✓ (a time estimated from another distance already beats the target; run the distance to make it official). On Track or Behind (based on your trend and your target date). Improving or Not Improving Yet (no target date set). Need More Data (a trend needs 3 or more results over at least 2 weeks). Date Passed (set a new target date).',
 '**Lift goals:** Top Set is the heaviest working weight logged in a week. Est. 1RM is the estimated one-rep max from your best set (Epley formula, adding reps in reserve when you log RPE). Current is the best of your last 3 weeks, and the trend skips deload weeks. Early gains come fastest, so expect the rate to slow.',
 '**Run-time goals:** 5K, 10K, half marathon and marathon targets are compared with your best estimate from races, time trials, logged 10K runs and your baseline race, converted to the goal distance with the Riegel formula.',
 '**Record a Race or Time Trial:** on the Goals tab, add the date, distance and time of any all-out effort at 5K or longer.',
 '**Goals steer training:** when a lift goal is Behind (or Not Improving Yet), a done set logged at an RPE 1 point below the week\'s planned RPE counts as "felt easy" and earns the bigger step next week (normally it takes 1.5 points). The Do Not Exceed ceiling never changes. The exercise card shows your goal and its status.',
 '**Goal Focus on run days:** when a race-time goal is behind, quality and 10K days remind you to hold the planned effort all the way through; long runs suggest adding up to 10 easy minutes if you feel good and nothing hurts. When your Zone 2 pace goal is behind, easy days remind you to keep it truly easy and log distance and heart rate.',
 '**Zone 2 pace goal:** current is the average of your last 3 Zone 2 runs. Getting faster at the same easy effort means your aerobic base is improving.',
 '**All Stats tab:** lift progression charts (Top Weight or Estimated Max; hollow dots are weeks done with an alternate), recent PRs, weekly sets per muscle group, baselines vs latest, running charts (Zone 2 pace and heart rate, 10K times, weekly cardio minutes) and bodyweight and waist tracking.'
]],
['Settings',[
 '**Goals:** target date, lift targets (Top Set or Est. 1RM), race-time targets and a Zone 2 pace target. All optional.',
 '**Color Theme:** Miami Vice, Deep Ocean, Ember, Forest, Aurora, Graphite or Daylight.',
 '**Auto-Start Rest Timer, Keep Screen On and Distance Units:** switch these to suit you.',
 '**Equipment Profile:** heaviest dumbbell, dumbbell step, cable stack step, barbell and Smith bar weights, and the plates you have. Every target is rounded to something you can actually load; barbell targets and ceilings round down.',
 '**Heart Rate:** max HR, resting HR and age, used only for bpm ranges on run days.',
 '**Backup:** Export JSON saves everything to a file. Import JSON shows what a file holds before replacing anything, and keeps a copy of your current data so Undo Last Import can put it back.',
 '**Approved Alternates:** turn exercise and cardio alternates on or off, and see or reset learned ratios.',
 '**User Manual:** download this manual as a PDF or a TXT file.',
 '**Danger Zone:** Erase All Logged Data. This can\'t be undone, so export a backup first.'
]],
['Training Rules Reference',[
 '**Main lifts:** each set is judged on its own. A set done at the target reps goes up next time; a missed set holds. Barbell lifts go up by the smallest jump your plates allow, dumbbell lifts by your dumbbell step and cable lifts by your stack step. After a skipped week the weight holds.',
 '**Do Not Exceed:** last week\'s weight plus the smaller of 10% or a fixed cap (squat and RDL +15 lb; bench, barbell row, cable row and carries +10 lb; dumbbells, split squat and weighted pull-ups +5 lb; sled +20 lb), and never less than one normal step. Typing above it turns the target line pink.',
 '**Why these limits:** the ACSM position stand on progression (2009) suggests a 2 to 10% load increase once you can beat the target reps, and NSCA guidance puts typical jumps at about 5 to 10 lb for upper-body and 10 to 15 lb for lower-body lifts in trained lifters. Guidance can change; treat these as limits, not goals.',
 '**Isolation lifts** (calf raise, lateral raise, triceps pushdown, face pull, rear delt fly, curls, Pallof press): add 1 rep per set each week until every set reaches the top of the range, then add one small weight step and drop back to the bottom of the range.',
 '**Compound accessories** (RDL, split squat, DB press, rows): the weight goes up when every set was clean.',
 '**Special weeks:** Week 6 beats Week 3. Week 7 starts at Week 4 weights. Week 12 beats Week 10. Week 13 starts about 6% under Week 9. Deload weeks use 90% of the prior build week. Lift 2 uses about 70% of that week\'s squat and bench, with a 75% ceiling.',
 '**Effort (RPE) rules:** next week\'s target compares each done set\'s RPE with the week\'s planned RPE (T). RPE at or below T − 1.5 (T − 1 when that lift\'s goal is behind) may take two steps instead of one (never above the ceiling). Within about 1 of T: the normal step. RPE at or above T + 1, or 10: the weight holds (isolation lifts hold their reps). This is a conservative rule of thumb, not a research-derived formula.',
 '**Early deload triggers:** the last 2 Legs, Push or Pull sessions both had missed reps on a main lift; or the last 2 lift sessions both had session RPE 9+ with under 6 h of sleep; or main-lift set RPEs averaged 1.5+ above plan. How you feel, and pain, matter more.',
 '**Missed days:** skip it, don\'t stack sessions. If you miss a lift, move it to the next open morning and drop that week\'s Lift 2.',
 '**Hard running:** never the day before legs. Keep Quality A or B away from Sunday and Monday.',
 '**Pain:** sharp or joint pain means stop that movement and swap it. Ordinary soreness: carry on and watch the next session\'s RPE.',
 '**Fueling and sleep:** a small carb snack before early sessions (banana, toast with honey or a bar). Protein about 0.7 to 1 g per lb of bodyweight per day, spread across meals. Hydrate early. Short sleep means lower intensity, not skipping.',
 '**Winter:** reflective vest, headlamp or clip light, layers, treadmill fallback for ice and a longer warm-up in the cold.'
]]
];

/* ---------- shared parsing: '**Lead:** rest' → runs ---------- */
function manualRuns(s){
  const m=s.match(/^\*\*(.+?)\*\*\s*(.*)$/);
  return m?[{t:m[1]+' ',b:true},{t:m[2],b:false}]:[{t:s,b:false}];
}
function manualIntro(){return `Version ${APP_VERSION} · Generated ${fmtShortY(new Date())}`}

/* ---------- TXT ---------- */
function manualTxt(){
  const out=['TRAINER · USER MANUAL',manualIntro(),''];
  MANUAL.forEach(([h,items],i)=>{
    out.push('',`${i+1}. ${h.toUpperCase()}`,'-'.repeat(h.length+4));
    items.forEach(s=>out.push('- '+manualRuns(s).map(r=>r.t).join('').trim()));
  });
  return out.join('\n')+'\n';
}

/* ---------- PDF (text only, built-in Helvetica, US Letter) ---------- */
const HELV=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const HELVB=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
/* Unicode → WinAnsi (cp1252) code; characters the built-in fonts lack are replaced */
const PDF_MAP={'–':0x96,'—':0x97,'‘':0x91,'’':0x92,'“':0x93,'”':0x94,'•':0x95,'…':0x85};
const PDF_SUB={'→':'->','≈':'~','≤':'<=','≥':'>=','−':'-','✓':'','✕':'x','⇄':'','⚡':'','‹':'<','›':'>'};
const PDF_W={0x96:556,0x97:1000,0x91:222,0x92:222,0x93:333,0x94:333,0x95:350,0x85:1000,0xd7:584,0xb7:278,0xb0:400};
const PDF_WB={0x96:556,0x97:1000,0x91:278,0x92:278,0x93:500,0x94:500,0x95:350,0x85:1000,0xd7:584,0xb7:278,0xb0:400};
function pdfCodes(str){
  const out=[];
  for(const ch of String(str)){
    if(PDF_SUB[ch]!=null){for(const c of PDF_SUB[ch])out.push(c.charCodeAt(0));continue}
    if(PDF_MAP[ch]!=null){out.push(PDF_MAP[ch]);continue}
    const c=ch.codePointAt(0);out.push(c<256?c:63);
  }
  return out;
}
function pdfWidth(codes,bold,size){
  const T=bold?HELVB:HELV,X=bold?PDF_WB:PDF_W;let w=0;
  codes.forEach(c=>{w+=(c>=32&&c<=126)?T[c-32]:(X[c]||556)});
  return w*size/1000;
}
const pdfStr=codes=>'('+codes.map(c=>c===40||c===41||c===92?'\\'+String.fromCharCode(c):String.fromCharCode(c)).join('')+')';
/* Word-wrap runs into lines of {codes,bold,x} segments */
function pdfWrap(runs,size,maxW){
  const words=[];
  runs.forEach(r=>String(r.t).split(/(\s+)/).forEach(w=>{if(w)words.push({w,b:r.b})}));
  const lines=[];let line=[],x=0;
  words.forEach(({w,b})=>{
    const isSp=/^\s+$/.test(w),codes=pdfCodes(isSp?' ':w),wd=pdfWidth(codes,b,size);
    if(isSp){if(line.length)line.push({codes,b,x,sp:true}),x+=wd;return}
    if(x+wd>maxW&&line.length){while(line.length&&line[line.length-1].sp)line.pop();lines.push(line);line=[];x=0}
    line.push({codes,b,x});x+=wd;
  });
  if(line.length)lines.push(line);
  return lines;
}
function manualPdf(){
  const PW=612,PH=792,M=56,MW=PW-2*M;
  const pages=[];let ops=[],y=PH-M;
  const newPage=()=>{pages.push(ops);ops=[];y=PH-M};
  const text=(segs,x0,yy,size)=>segs.forEach(s=>{if(!s.sp)ops.push(`BT /${s.b?'F2':'F1'} ${size} Tf ${(x0+s.x).toFixed(2)} ${yy.toFixed(2)} Td ${pdfStr(s.codes)} Tj ET`)});
  const block=(runs,size,indent,gapBefore,bullet)=>{
    const lh=size*1.38,lines=pdfWrap(runs,size,MW-indent);
    if(y-gapBefore-lh<M+20)newPage();else y-=gapBefore;
    lines.forEach((ln,i)=>{
      if(y-lh<M+20)newPage();
      y-=lh;
      if(bullet&&i===0)text([{codes:pdfCodes('•'),b:false,x:0}],M+indent-11,y,size);
      text(ln,M+indent,y,size);
    });
  };
  block([{t:'Trainer · User Manual',b:true}],22,0,0);
  block([{t:manualIntro(),b:false}],10,0,4);
  MANUAL.forEach(([h,items],i)=>{
    if(y<M+120)newPage();
    block([{t:`${i+1}. ${h}`,b:true}],15,0,i===0?18:22);
    items.forEach(s=>block(manualRuns(s),10.5,14,6,true));
  });
  pages.push(ops);
  /* assemble objects */
  const objs=[];const add=s=>{objs.push(s);return objs.length};
  const cat=add(''),pagesId=add(''),f1=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),f2=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids=[];
  pages.forEach((p,i)=>{
    const foot=pdfCodes(`Trainer User Manual · Page ${i+1} of ${pages.length}`);
    const body=p.concat([`BT /F1 8.5 Tf ${(PW-M-pdfWidth(foot,false,8.5)).toFixed(2)} ${(M-24).toFixed(2)} Td ${pdfStr(foot)} Tj ET`]).join('\n');
    const c=add(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${c} 0 R >>`));
  });
  objs[cat-1]=`<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId-1]=`<< /Type /Pages /Kids [${kids.map(k=>k+' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';const off=[];
  objs.forEach((o,i)=>{off.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`});
  const xref=out.length;
  out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('');
  out+=`trailer\n<< /Size ${objs.length+1} /Root ${cat} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  const bytes=new Uint8Array(out.length);for(let i=0;i<out.length;i++)bytes[i]=out.charCodeAt(i)&255;
  return {bytes,pages:pages.length};
}
