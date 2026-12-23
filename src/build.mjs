import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ART, seal } from './icons.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = HERE;                 // src/ - out/ and flat/ are written here
const SITE = path.resolve(HERE,'..');  // repo root - the served files live here
const data = JSON.parse(fs.readFileSync(path.join(HERE,'days.json'),'utf8'));
const meta = data.meta;
let days = data.days.map(d=>({...d}));

// --- days 3 and 10 are half days: two build blocks and the wrap only ---
const HALF = [3,10];
for(const d of days){
  if(HALF.includes(d.n)){
    d.half = true;
    const keep = ['build1','build2','wrap'];
    d.blocks = Object.fromEntries(Object.entries(d.blocks).filter(([k])=>keep.includes(k)));
  }
}

// --- resources: one file keyed by day then block. Empty slots are honest. ---
let RES = {};
const resPath = path.join(HERE,'resources.json');
if(fs.existsSync(resPath)){ const j = JSON.parse(fs.readFileSync(resPath,'utf8')); RES = j.resources || j; }
const resFor = (n,block) => { const e = RES[n] && RES[n][block]; return (e && e.url) ? e : null; };
const resCount = (n) => RES[n] ? Object.values(RES[n]).filter(e=>e && e.url).length : 0;

const PLATES = [
  {no:'I',key:'shopfront',name:'The Shopfront',range:'days 1–4',proves:'Deploy, git, HTML and CSS, a URL he owns.'},
  {no:'II',key:'reader',name:'The Reader',range:'days 5–9',proves:'API keys and environment variables, cost per call, error handling, a real server-side call, prompt and context discipline.'},
  {no:'III',key:'tracker',name:'The Tracker',range:'days 10–14',proves:'Data model, auth, persistence, CRUD, validation, what happens when two people write at once.'},
  {no:'IV',key:'watcher',name:'The Watcher',range:'days 15–20',proves:'Background jobs, scheduling, external APIs, idempotency, logging, recovery.'},
  {no:'V',key:'agent',name:'The Agent',range:'days 21–27',proves:'Tool calling, MCP, orchestration, evaluation, guardrails, cost control.'},
];
const SET_PLATE = {no:'VI',key:'set',name:'The Set',range:'days 28–30',proves:'Five projects as one argument: what you built, what you decided, what broke, what you would change.'};
const plateOf = d => PLATES.find(x=>x.key===d.proj) || (d.proj==='set' ? SET_PLATE : PLATES[4]);
const BLOCKORDER = [
  {k:'build1',t:'Build A',time:'09:15–10:45',len:'90 min'},
  {k:'build2',t:'Build B',time:'11:00–12:15',len:'75 min'},
  {k:'read',t:'Read and explain',time:'13:00–14:15',len:'75 min'},
  {k:'fix',t:'Fix and verify',time:'14:30–15:30',len:'60 min'},
  {k:'apply',t:'Apply, three roles',time:'15:40–16:40',len:'60 min'},
  {k:'wrap',t:'Commit, log, plan',time:'16:40–17:10',len:'30 min'},
];
const blocksOf = d => BLOCKORDER.filter(b=>d.blocks[b.k]);
const dayList = key => days.filter(d=>d.proj===key);
const D = n => days.find(d=>d.n===n);
const pad = n => String(n).padStart(2,'0');
const dt = s => { const [y,m,dd]=s.split('-'); return new Date(Date.UTC(+y,+m-1,+dd)); };
const WD = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const human = s => { const x=dt(s); return `${WD[x.getUTCDay()]} ${x.getUTCDate()} ${MON[x.getUTCMonth()]}`; };

const head = (title, extra='', BASE='') => `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>${extra}
<link rel="stylesheet" href="${BASE}assets/fonts.css"><link rel="stylesheet" href="${BASE}assets/album.css">
<script>window.GD_DAYS=${JSON.stringify(days.map(d=>({n:d.n,date:d.date,name:d.name,proj:d.proj})))};window.GD_PLATES=${JSON.stringify(Object.fromEntries(PLATES.concat([SET_PLATE]).map(p=>[p.key,{name:p.name,no:p.no}])))};</script>
</head><body>`;

const ticket = (l,c,r,foil=false)=>`<div class="ticket ${foil?'ticket--foil':''}"><span class="sl">${l}</span><span class="sc">${c}</span><span class="sr">${r}</span></div>`;

const plate = (p,{earned=false,sealLabel='FOUR PROOFS',k='p'+p.no,held=null}={}) => `
<figure class="plate ${earned?'plate--earned':''}">
  <span class="mount tl"></span><span class="mount tr"></span><span class="mount bl"></span><span class="mount br"></span>
  <div class="plate__in"><div class="plate__pad">
    <div class="plate__head"><span class="plate__no">Plate <b>${p.no}</b></span><span class="plate__no">${p.range}</span></div>
    <div class="plate__artwrap"><div class="plate__art">${ART[p.key]}</div></div>
    <h2 class="plate__name">${p.name}</h2>
    <p class="plate__cap">${p.proves}</p>
    <div class="plate__div"></div>
    ${held?`<div class="heldblk"><span class="plbl">held</span><p>${held}</p></div>`
      :`<div class="pockets"><span class="plbl">${dayList(p.key).length} day cards</span>
         <div class="pgrid">${dayList(p.key).map(d=>`<i>${d.n}</i>`).join('')}</div></div>`}
    ${ticket(sealLabel,p.no,p.range,earned)}
  </div></div>
  <span class="sheen"></span>
</figure>`;

/* ---------- the set: sheet + plates index ---------- */
const DEMO_DAYS=[1,2,4], DEMO_SLIP=3;
const stampCell = (d,demo=false) => {
  const earned = demo && DEMO_DAYS.includes(d.n), moved = demo && d.n===DEMO_SLIP;
  const p = plateOf(d);
  const dt = earned ? `${d.date.slice(8)}·${d.date.slice(5,7)}` : '';
  const inner = `<div class="si">${ART[p.key]}<span class="dn">${pad(d.n)}</span><span class="sn">${d.name}</span><span class="dt">${dt}</span></div>`;
  return `<div class="cell"><div class="stamp ${earned?'earned':''} ${moved?'void':''}" data-cell="${d.n}">${inner}</div></div>`;
};
const platesIndex = (demo=false) => PLATES.map((p,i)=>{
  const ds=dayList(p.key), n=ds.length;
  const done = demo ? (i===0?n:0) : 0;
  const st = demo&&i===0 ? '<span class="foildot"></span>plate earned' : 'four proofs';
  return `<div class="prow ${demo&&i===0?'earned':''}" data-plate="${p.key}">
    <div class="pnum">${p.no}</div>
    <div class="thumb"><div>${ART[p.key]}</div></div>
    <div class="meta"><div class="nm">${p.name}</div><div class="pr">${p.proves}</div>
      <div class="pr2">${p.range} · ${n} day cards</div>
      <div class="pfill"><i class="fill" style="width:${demo&&i===0?100:0}%"></i></div></div>
    <div class="st">${st}</div>
  </div>`;}).join('');

const CHIPDEFS = [
  ['first deploy',[1]],
  ['first secret handled correctly',[5]],
  ['first data model',[10]],
  ['first outside API',[15]],
  ['first agent with tools',[22]],
  ['first thing a stranger used',[7]]
];

const setBody = (demo=false) => `
  <div class="spread2">
    <div class="side">
      <div class="leafhead"><span class="t">The plates</span><span class="n">five project cards</span></div>
      <div class="plates" style="margin-top:1.4vh">${platesIndex(demo)}</div>
      <div class="band">
        <div class="grp"><div class="lbl">Proof chips · six, and they cannot be claimed</div>
          <div class="chips">${CHIPDEFS.map(([c,ds],i)=>`<div class="chip ${demo&&i===0?'on':''}" data-chip="${i}" data-days="${ds.join(',')}">${demo&&i===0?'1':'·'}</div>`).join('')}</div>
          <div class="lbl" style="margin-top:.8vh;color:var(--ink2)">a chip unlocks by finishing the day that proves it</div></div>
        <div class="grp"><div class="lbl">Pins · three, the only thing that can be taken away</div>
          <div class="pins">${[1,2,3].map(i=>`<div class="pin ${demo&&i===1?'':'locked'}" data-pin="${i}">${demo&&i===1?'ready · The Shopfront':'needs a plate'}</div>`).join('')}</div>
          <div class="lbl" style="margin-top:.8vh;color:var(--ink2)">a pin needs a plate behind it</div></div>
      </div>
    </div>
    <div class="side">
      <div class="leafhead"><span class="t">The set</span><span class="n">thirty day cards</span></div>
      <div class="sheetwrap"><div class="sheet">${days.map(d=>stampCell(d,demo)).join('')}</div></div>
      ${demo
        ? `<div class="loose"><div class="stamp earned void"><div class="si">${ART.shopfront}<span class="dn">03</span><span class="sn">${D(3).name}</span></div></div>
             <span class="loosenote script">still yours, later</span></div>`
        : `<div class="loose" id="slip" hidden><div class="stamp earned void"><div class="si">${ART.shopfront}<span class="dn"></span><span class="sn"></span></div></div>
             <span class="loosenote script slipnote">still yours, later</span></div>`}
      <div class="footnote"><div class="fnrule"></div>
        <p><b>A missed day.</b> The card keeps its name and moves to the end of the sequence. It is never marked missed, and nothing goes red. The only visible cost of a missed day is that the set finishes a little later. Two missed days in a row and it is worth halving the next one so coming back is cheap. That is a suggestion, not a rule: nothing on this page enforces it, and nothing counts against you.</p>
      </div>
    </div>
  </div>
  <div class="two" style="margin-top:3vh">
    <div class="blk"><h3>Day cards</h3><ul>
      <li>One per day. Each one is named for the thing it produces, not the date.</li>
      <li>A card fills when the day's artifact exists at a link and you answered one "why" question about it at the evening check-in.</li>
      <li>Working without a pushable artifact does not earn the card, and that is on purpose.</li></ul></div>
    <div class="blk"><h3>Project cards</h3><ul>
      <li>Five in the month, and they are the rare ones. A project card needs all four.</li>
      <li>The live link loads. The README lets a stranger say what it does. The repo is pushed with commits spread across the days it took.</li>
      <li>You answer five random "why is this here" questions about the code without looking. One may be "I do not know, and here is how I would find out". That counts.</li></ul></div>
    <div class="blk"><h3>Proof cards</h3><ul>
      <li>Six of them, and they cannot be claimed.</li>
      <li>First deploy. First secret handled correctly. First data model. First outside API. First agent with tools. First thing a stranger used.</li>
      <li>They are recognised at the check-in by naming the evidence, which is why they are the ones worth having.</li></ul></div>
    <div class="blk"><h3>What the set is not</h3><ul>
      <li>There is no card for applying to a job, and no streak.</li>
      <li>Rejection is the market, not your work, and nothing here should subtract because of it.</li>
      <li>Nothing rewards attendance. The card is earned by the artifact.</li></ul></div>
  </div>`;

const setSection = `
<section class="sec" id="set"><div class="leafblock">
  <div class="sechead"><div><span class="no">Section II</span><h2>The set</h2></div>
    <div class="sub">Thirty day cards, five plates, six proof chips, three pins. It fills as you go: stick a card in on the route, log what you applied to, and the set keeps up.</div></div>
  <div class="setbar">
    <div class="seg"><button type="button" data-view="real" class="on">your progress</button><button type="button" data-view="demo">the example</button></div>
    <span id="setstats">0 day cards stuck in · 0 of 5 plates · 0 of 6 proof chips · 0 of 3 pins</span>
    <span class="devline">saved in this browser on this device · nothing is sent anywhere</span>
  </div>
  <div id="setReal">${setBody(false)}</div>
  <div id="setDemo" hidden>${setBody(true)}</div>
</div></section>`;

/* ---------- the route ---------- */
const dcard = d => {
  const n = resCount(d.n);
  return `<div class="dcard ${d.half?'half':''}" data-day="${d.n}">
    <a class="dl" href="day/${pad(d.n)}.html">
      <span class="dn2">Day ${pad(d.n)}</span>
      <span class="dnm">${d.name}</span>
      <span class="dcap">${d.cap}</span>
      <span class="dfoot2"><span class="ddate">${human(d.date)}</span><span class="dres">${n?n+' link'+(n>1?'s':''):'picked at standup'}</span></span>
    </a>
    <button class="stick" data-stick="${d.n}" type="button">stick this card in</button>
  </div>`;
};
const routeSection = `
<section class="sec" id="route"><div class="leafblock">
  <div class="sechead"><div><span class="no">Section III</span><h2>The route</h2></div>
    <div class="sub">Thirty days, six hours a day, in five stretches. A missed day keeps its name and moves to the end, so the route moves with what you actually do.</div></div>
  <div class="route">
    ${PLATES.map(p=>{
      const ds = dayList(p.key);
      return `<div class="plateblock">
        <div class="pb-left"><div class="pnum2">${p.no}</div>
          <div class="pname">${p.name}</div>
          <div class="prange">${p.range}</div>
          <div class="pcount">${ds.length} day cards, then the plate</div></div>
        <div class="daygrid" style="--cols:${Math.min(ds.length,7)}">${ds.map(dcard).join('')}</div>
      </div>`;}).join('')}
    ${(()=>{const ds=dayList('set');return `<div class="plateblock">
        <div class="pb-left"><div class="pnum2">${SET_PLATE.no}</div>
          <div class="pname">${SET_PLATE.name}</div><div class="prange">${SET_PLATE.range}</div>
          <div class="pcount">${ds.length} day cards, then the argument</div></div>
        <div class="daygrid" style="--cols:${Math.min(ds.length,7)}">${ds.map(dcard).join('')}</div></div>`;})()}
  </div>
  <div class="two" style="margin-top:3.4vh">
    <div class="blk"><h3>The clock, every day</h3><ul>
      <li>09:00 Standup 1 · 15 min. What you will finish today, said out loud.</li>
      <li>09:15–10:45 Build A · 90 min</li><li>11:00–12:15 Build B · 75 min</li>
      <li>13:00–14:15 Read and explain · 75 min</li><li>14:30–15:30 Fix and verify · 60 min</li>
      <li>15:40–16:40 Apply, three roles · 60 min</li><li>16:40–17:10 Commit, log, plan · 30 min</li>
      <li>19:00 Standup 2 · 15 min. What you finished, proven by an artifact.</li></ul></div>
    <div class="blk"><h3>Two things said out loud</h3><ul>
      <li>Six and a half hours of work inside an eight-hour day. The clock is eight hours elapsed, not six, and that is the plan working, not you failing at time management.</li>
      <li>25 December and 1 January are half days: three hours, the two build blocks and the wrap. The card is still earnable, everything else is carried.</li>
      <li>Weeks three and four shift thirty minutes from build into fix and verify. The clock stays the same so the habit is not renegotiated daily.</li></ul></div>
  </div>
</div></section>`;

/* ---------- applications ---------- */
const applySection = `
<section class="sec" id="apply"><div class="leafblock">
  <div class="sechead"><div><span class="no">Section IV</span><h2>Applications</h2></div>
    <div class="sub">Three a day, fixed, inside the six hours. It does not sit on top of the day; it is part of it.</div></div>
  <div class="expect">
    <h3>No calls in the first couple of weeks is normal. It is not a verdict on you.</h3>
    <p>What is actually getting better right now is the thing that gets you hired: you can find the right roles, read what they are really asking for, and show something you built that answers it. Calls follow that. They do not replace it.</p>
    <p>Watch these instead of the phone, because they move first: confirmations arriving, recruiters looking at your profile, assessment and take-home invites, replies to your referral notes. A confirmation in five seconds is not nothing.</p>
    <p>If the silence runs long, it is almost always one of four things, and all four are fixable:</p>
    <ol>
      <li>No working link to something you built.</li>
      <li>Screened out on eligibility before a person read it: batch year, percentage, backlogs, gap year.</li>
      <li>Applied too late, after the shortlist formed.</li>
      <li>No referral, in a market where referrals are the route that works.</li>
    </ol>
    <p class="last" style="margin-top:1.4vh">Check those four before you doubt yourself.</p>
  </div>
  <div class="sechead" style="border-bottom-width:1px;margin-bottom:1.6vh"><div><h2 style="font-size:1.2vw">Today · three, spent like this</h2></div><div class="no" id="todaycount">0 of 3 logged</div></div>
  <div class="tracker">
    <div class="slot" data-slot="0"><span class="count">0 / 1</span><span class="sn2">One direct</span><div class="st2">A company careers page</div>
      <div class="sd">Applied within 24 hours of the posting. Shortlists form early. This is the highest-yield free habit you have.</div>
      <div class="lines"><i></i><i></i><i></i></div><button class="logb" type="button">log one</button></div>
    <div class="slot" data-slot="1"><span class="count">0 / 1</span><span class="sn2">One referral or alumni</span><div class="st2">A specific person, a specific role</div>
      <div class="sd">One message. A referral skips the screen that produces most rejections.</div>
      <div class="lines"><i></i><i></i><i></i></div><button class="logb" type="button">log one</button></div>
    <div class="slot" data-slot="2"><span class="count">0 / 1</span><span class="sn2">One portal</span><div class="st2">Naukri, LinkedIn or Instahyre</div>
      <div class="sd">A role posted in the last 48 hours. The volume base. Necessary, never sufficient.</div>
      <div class="lines"><i></i><i></i><i></i></div><button class="logb" type="button">log one</button></div>
  </div>
  <div class="histrow"><div><span class="lbl">Last fourteen days</span><div class="hist" id="apphist"></div></div>
    <p class="tnote">Nothing here is a card. There is no card for applying to a job, and no streak. This tracker records what you did, not who you are.</p></div>
</div></section>`;

/* ---------- where the roles are ---------- */
const rolesSection = `
<section class="sec" id="roles"><div class="leafblock">
  <div class="sechead"><div><span class="no">Section V</span><h2>Where the roles are</h2></div>
    <div class="sub">Three a day, spent properly. Not three portal uploads.</div></div>
  <table class="tbl">
    <thead><tr><th>The three</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td><b>One direct</b><br>a company careers page, applied within 24 hours of the posting</td><td>Shortlists form early. This is the highest-yield free habit you have.</td></tr>
      <tr><td><b>One referral or alumni</b><br>a specific person, a specific role, one message</td><td>A referral skips the screen that produces most rejections.</td></tr>
      <tr><td><b>One portal</b><br>Naukri, LinkedIn or Instahyre, a role posted in the last 48 hours</td><td>The volume base. Necessary, never sufficient.</td></tr>
    </tbody>
  </table>
  <div class="two">
    <div class="blk"><h3>Do this today</h3><ul>
      <li>List 15 companies. Start with your college's alumni.</li>
      <li>Check their careers pages every second day, before you open any portal.</li>
      <li>Eligibility traps on off-campus drives: read the eligibility block before you spend an hour — graduation year, percentage cutoff, active backlogs, gap-year rules.</li>
      <li>A drive that says "2027 batch only" is not for you, and finding that out after an hour of form-filling is the most common wasted hour in a fresher's week.</li></ul></div>
    <div class="blk"><h3>Named dead ends</h3><ul>
      <li>Auto-apply subscriptions.</li>
      <li>Mass-connecting with no message.</li>
      <li>Rewriting the resume a fourth time instead of shipping the next project.</li>
      <li>Refreshing the tracker.</li>
      <li>Waiting for a portal to carry a role that is already on the company's own careers page.</li></ul></div>
  </div>
  <div class="today"><b>Free tools that are actually worth it</b>
    <p>Instahyre (free for candidates, invite-based, India-specific). The free tier of Hopin, for referral emails from your own Gmail, which do not count against its application limit. Nothing else on the auto-apply list is worth your money at three a day.</p></div>
</div></section>`;

/* ---------- the coach ---------- */
const coachSection = `
<section class="sec" id="coach"><div class="leafblock">
  <div class="sechead"><div><span class="no">Section VI</span><h2>The coach</h2></div>
    <div class="sub">At standup the coach brings two or three things it has already found and checked. You pick one, or say none.</div></div>
  <div class="coach">
    <div class="lead">
      <h3>It never asks "what do you want to learn".</h3>
      <p>An open question is the hardest thing to answer on a bad morning, and it is the one thing a person with low confidence will answer with silence. So the coach does the searching first: it reads today's block, goes and finds specific things, checks them, and brings back two or three with a price on each.</p>
      <p>Each option says what it costs in time and what you end up holding. Pick one, or say none and keep the day as written. Saying none is a real answer, and it is not recorded as a failure.</p>
      <p>You can also ask for something specific — a video, a project, a worked example — and the coach goes and finds it rather than telling you where to look.</p>
    </div>
    <div class="standup">
      <div class="sh"><b>Standup · day 05</b><span>Thu 27 Dec · 09:00</span></div>
      <div class="opt"><span class="pick"></span><div class="ot"><b>Walk the key out of the browser</b>Take your one working call, open view-source, and prove the key is not in the page. Then move it behind a server route and prove it again.</div><div class="oc">25 min<em>ends with: two screenshots</em></div></div>
      <div class="opt"><span class="pick"></span><div class="ot"><b>Break the call three ways</b>Missing key, wrong key, no network. Each one has to show a readable message, not a stack trace. You keep the three messages.</div><div class="oc">40 min<em>ends with: three readable errors</em></div></div>
      <div class="opt"><span class="pick"></span><div class="ot"><b>Price one call in rupees</b>Count the tokens on one call, read the free-tier rate, write the cost of one call into log.md.</div><div class="oc">20 min<em>ends with: a number in the log</em></div></div>
      <div class="opt" style="border-bottom:0"><span class="pick"></span><div class="ot"><b>None today</b>Keep the day exactly as the card has it. Nothing is lost, nothing is recorded.</div><div class="oc">0 min</div></div>
      <div class="ask"><span>Or ask for something: "a video on what an API key is", "a project I can finish before lunch"</span><span class="btn">Ask the coach</span></div>
      <p class="none">Nothing here is picked for you. The coach finds, you choose.</p>
    </div>
  </div>
</div></section>`;

/* ---------- paste prompt ---------- */
const PROMPT = `You are my coach for thirty days of learning to build with AI. The plan is at PAGE_URL — open it in a browser and read it before we start.

Every day, twice:
09:00 — bring me two or three things you have already found and checked for today's block. For each one give me what it costs in time and what I will be holding when it is done. Then stop and let me pick one, or say none. Do not ask me what I want to learn.
19:00 — ask me for the artifact, not the story. A link, a file, a screenshot. If the artifact exists, the day card is earned. If it does not, the card keeps its name and moves to the end. Never call it missed.

If I ask for a video, a project or a worked example, go and find it yourself and bring me the specific thing, not a place to look.

When I cannot explain a line of code I wrote, that is the work for that afternoon, not a failure. Ask me why it is there, and if I do not know, ask me how I would find out.`;
const promptSection = `
<section class="sec" id="prompt"><div class="leafblock">
  <div class="sechead"><div><span class="no">Section VII</span><h2>The paste prompt</h2></div>
    <div class="sub">Paste this into your own Instinct once, at the start. It is what turns a page into a coach that shows up twice a day.</div></div>
  <div class="promptbox">
    <div class="cap">Replace PAGE_URL with the address of this page before you paste it.</div>
    <pre>${PROMPT.replace('PAGE_URL','this page')}</pre>
  </div>
</div></section>`;

const pfoot = `
<footer class="pfoot">
  <span>Thirty days · six hours a day · five plates</span>
  <span>Built on the research and the thirty day-specs · ${days.length} days, ${days.reduce((a,d)=>a+blocksOf(d).length,0)} blocks</span>
</footer>`;

/* ---------- goal ---------- */
const goalSection = `
<section class="sec" id="goal"><div class="leafblock">
  <div class="pagerow">${PLATES.map(p=>plate(p)).join('')}</div>
  <div class="footline">
    <span class="lbl">Plates I–V</span><div class="foilbar"></div>
    <span class="lbl">a plate is earned with four proofs · the live link loads · the README lets a stranger say what it does · the repo is pushed with commits across the days it took · five why-is-this-here answers, without looking</span>
  </div>
</div></section>`;

const index = `${head('Thirty days · five plates',
'<meta name="description" content="A thirty-day plan for one beginner: six hours a day, five deployed projects, thirty day cards. Free stack, real artifacts.">')}
<main class="page">
${goalSection}
${setSection}
${routeSection}
${applySection}
${rolesSection}
${coachSection}
${promptSection}
</main>
${pfoot}
<script src="assets/album.js" defer></script>
</body></html>`;
fs.mkdirSync(path.join(ROOT,'out'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'out/index.html'), index);

/* ---------- day pages ---------- */
const resBlock = (d,b) => {
  const r = resFor(d.n,b.k);
  if(r){
    return `<div class="res"><div class="rhead"><span class="k">${r.kind||'link'}</span><a href="${r.url}" target="_blank" rel="noopener">${r.title}</a></div>
      ${r.author?`<div class="ra">${r.author}</div>`:''}
      ${r.why?`<p class="rw">${r.why}</p>`:''}</div>`;
  }
  return `<div class="res none"><span class="k">resource</span><span class="rn">picked at standup</span></div>`;
};

for(const d of days){
  const p = plateOf(d);
  const bs = blocksOf(d);
  const halfNote = d.half ? `<div class="today" style="margin-top:1.4vh"><b>Half day</b><p>${d.half_day||'Half day: three hours, the two build blocks and the wrap. The card is still earnable, everything else is carried.'}</p></div>` : '';
  const page = `${head(`Day ${pad(d.n)} · ${d.name}`,'','../')}
<div class="page"><div class="daywrap"><div class="leafblock">
  <div class="dayhead">
    <div class="dn3"><small>Day</small>${pad(d.n)}</div>
    <div class="dt3"><h1>${d.name}</h1><p>${d.cap}</p></div>
    <div class="meta3">
      <div><span class="lbl">Date</span><b>${human(d.date)}</b></div>
      <div><span class="lbl">Plate</span><b>${p.no} · ${p.name}</b></div>
      <div><span class="lbl">${d.half?'Half day':'Six blocks'}</span><b>${d.half?'3 h':'6 h 30 m'}</b></div>
    </div>
  </div>
  <div class="daystick"><div data-day="${d.n}"><button class="stick" data-stick="${d.n}" type="button">stick this card in</button></div></div>
  ${halfNote}
  <div class="daybody">
    <div class="daycardcol">${plate(p,{earned:false,sealLabel:'stuck in',k:'dp'+d.n})}</div>
    <div class="dayblocks${d.half?' half':''}">
      ${bs.map(b=>`<article class="bigblock"><div class="bi2">
        <div class="bs"><span>${b.time}</span></div>
        <div class="bb"><h3>${b.t}<span>${b.len}</span></h3>
          <p>${d.blocks[b.k]}</p>
          ${resBlock(d,b)}
        </div></div></article>`).join('')}
    </div>
  </div>
  <div class="dayfoot">
    <div class="df"><b>Held at the end of the day</b><p>${d.holding}</p></div>
    <div class="df"><b>Done when</b><p>${d.done}</p></div>
    <div class="df"><b>Standup question</b><p><em>${d.standup}</em></p></div>
  </div>
  <a class="backlink" href="../index.html#route">← the route</a>
</div></div></div>
</body></html>`;
  fs.mkdirSync(path.join(ROOT,'out/day'),{recursive:true});
  fs.writeFileSync(path.join(ROOT,'out/day',`${pad(d.n)}.html`), page);
}

/* ---------- private page ---------- */
const PRIV = 'private-9f3c.html';
const priv = `${head('Progress · thirty days','<meta name="robots" content="noindex,nofollow">')}
<div class="page"><div class="daywrap"><div class="leafblock">
  <div class="privhead"><b>Progress</b><span class="lbl">not indexed · not linked from the plan</span></div>
  <div class="stat">
    <div><b id="st-days">0</b><span>day cards stuck in</span></div>
    <div><b id="st-plates">0</b><span>plates</span></div>
    <div><b id="st-chips">0</b><span>proof chips</span></div>
    <div><b id="st-pins">0 / 3</b><span>pins filled</span></div>
  </div>
  <div class="pgrid2">
    <div>
      <div class="blk"><h3>The set</h3>
        <div class="sheet" style="margin-top:1.2vh">${days.map(d=>`<div class="cell"><div class="stamp" data-cell="${d.n}"><div class="si">${ART[plateOf(d).key]}<span class="dn">${pad(d.n)}</span><span class="sn">${d.name}</span><span class="dt"></span></div></div></div>`).join('')}</div>
        <p class="tnote" style="margin-top:1.4vh">Nothing is marked missed. A day you did not finish keeps its name and moves to the end of the sequence.</p>
      </div>
      <div class="blk" style="margin-top:2.6vh"><h3>Plates</h3>
        <div style="margin-top:1.2vh">${PLATES.map(pl=>`<div class="prow2" data-plate="${pl.key}"><div class="nm">${pl.name}</div><div class="pfill"><i class="fill"></i></div><div class="st">four proofs</div></div>`).join('')}</div>
        <div class="chips" style="margin-top:1.6vh">${[1,5,7,10,15,22].map(n=>`<span class="chip" data-chip data-days="${n}"></span>`).join('')}</div>
        <p class="tnote" style="margin-top:1.2vh">Six proof chips, one for each day that proves a plate. They unlock from the day, not from being claimed.</p>
      </div>
      <div class="blk" style="margin-top:2.6vh"><h3>Portfolio slots</h3>
        <p style="font-family:var(--body);font-size:.85vw;line-height:1.42;color:#2A1E0F;margin-top:1vh">Three pins, not five. A reviewer reads the first project properly, skims the second, and registers that a third exists. The rest are invisible.</p>
        <div class="pinrow">
          <div class="pinslot"><span class="t">Pin 1 · read properly</span><span class="v" data-pin>needs a plate behind it</span></div>
          <div class="pinslot"><span class="t">Pin 2 · skimmed</span><span class="v" data-pin>needs a plate behind it</span></div>
          <div class="pinslot"><span class="t">Pin 3 · registered</span><span class="v" data-pin>needs a plate behind it</span></div>
        </div>
        <p class="tnote">A pin is lost if the live link stops working. Checked weekly.</p>
      </div>
    </div>
    <div>
      <div class="blk"><h3>The funnel</h3>
        <div class="funnel">
          <div class="row2"><span>Applications logged</span><b>0</b></div>
          <div class="row2"><span>Confirmations received</span><b>0</b></div>
          <div class="row2"><span>Recruiter profile views</span><b>0</b></div>
          <div class="row2"><span>Assessment or take-home invites</span><b>0</b></div>
          <div class="row2"><span>Referral replies</span><b>0</b></div>
          <div class="row2"><span>Calls</span><b>0</b></div>
        </div>
        <p class="tnote">Watch the top four. They move first, and a confirmation in five seconds is not nothing.</p>
      </div>
      <div class="blk" style="margin-top:2.6vh"><h3>Last fourteen days</h3>
        <span id="todaycount" style="font-family:var(--mono);font-size:.78vw;letter-spacing:.14em;text-transform:uppercase;color:#5A4A33">0 of 3 logged</span>
        <div class="hist" id="apphist" style="margin-top:1.2vh"></div>
      </div>
      <div class="blk" style="margin-top:2.6vh"><h3>Standups</h3>
        <div class="log"><span class="dim">09:00</span> — not yet
<span class="dim">19:00</span> — not yet

<span class="dim">day 01 · the link</span>
holding: a live URL and a repo with at least three commits</div>
        <p class="tnote">The evening check-in asks for the artifact, not the story.</p>
      </div>
      <div class="blk" style="margin-top:2.6vh"><h3>The rules that matter</h3><ul>
        <li>You keep nothing you cannot explain. Before every commit, open the diff and answer three things per change: what it does, why it is here and not somewhere else, what breaks if you remove it.</li>
        <li>If an answer does not come, the commit waits and you go back and ask.</li>
        <li>One commit at every working state, not one at the end of the day.</li></ul></div>
    </div>
  </div>
</div></div></div>
<script src="album.js" defer></script>
</body></html>`;
fs.writeFileSync(path.join(ROOT,'out',PRIV), priv);

fs.writeFileSync(path.join(ROOT,'out/.nojekyll'),'');
fs.mkdirSync(path.join(ROOT,'out/assets'),{recursive:true});
fs.mkdirSync(path.join(ROOT,'out/assets'),{recursive:true});
const asset = f => [path.join(HERE,'assets',f), path.join(SITE,'assets',f), path.join(SITE,f)].find(p=>fs.existsSync(p));
for(const f of ['album.css','fonts.css','album.js']) fs.writeFileSync(path.join(ROOT,'out/assets',f), fs.readFileSync(asset(f)));
const fontDir = path.join(HERE,'assets/fonts');
if(fs.existsSync(fontDir)){ fs.mkdirSync(path.join(ROOT,'out/assets/fonts'),{recursive:true}); for(const f of fs.readdirSync(fontDir)) fs.copyFileSync(path.join(fontDir,f), path.join(ROOT,'out/assets/fonts',f)); }
console.log('built', days.length, 'day pages + index + private');
