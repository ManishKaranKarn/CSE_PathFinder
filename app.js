(function(){
"use strict";
const KEY="cse-pathfinder-v1";
const $=s=>document.querySelector(s);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const def=()=>({t:{},seq:false,sel:{field:"",sub:"",sem:1,pace:"balanced",base:""},done:{}});
const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.t&&x.sel){const d=def();return{t:x.t,seq:!!x.seq,sel:Object.assign(d.sel,x.sel),done:x.done||{}}}}catch(e){}return def()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let S=load();
const U={f:"ai",tab:"ov",cmp:["ai","da"],dv:null,op:{},reset:false};
const NAV=[["home","Start"],["discover","Discover"],["fields","Fields and reality"],["roadmap","8-semester roadmap"],["after","After B.Tech"],["report","Summary and report"]];
const TITLES={t1:"Test 1: Interest and work style",t2:"Test 2: Starting point",t3:"Test 3: Career scenarios"};
const NOTES={t1:"Everyday questions about how you like to solve problems. No technical knowledge needed.",t2:"Assume you are in Year 1 with no technical background. Saying you have not tried something is a normal answer and never lowers a field suggestion. It only shows where to begin.",t3:"Eight real-world situations. Choose what you would most want to do. No coding needed."};
const COUNT={t1:T1.length+" questions",t2:T2.length+" questions",t3:T3.length+" scenarios, plus 2 follow-ups when a field stands out"};
const ST={A:"analytical",H:"hands-on",S:"systems-minded",C:"creative and people-focused"};
const TIER={1:"Core",2:"Build",3:"Stretch"};
const PACE={light:1,balanced:2,intensive:3};
const BASES={zero:"Starting from zero",basics:"I know some basics",comfortable:"Comfortable with the basics"};
const IDS=["t1","t2","t3"];
const FNAME=id=>FIELDS.find(f=>f.id===id);
const SUBS=FIELDS.flatMap(f=>f.subs);
const subName=id=>(SUBS.find(s=>s.id===id)||{n:""}).n;
const isDone=id=>!!(S.t[id]&&S.t[id].done);
const head=(n,t,l)=>`<p class="num">0${n}</p><h1>${t}</h1>${l?`<p class="lede">${l}</p>`:""}`;

/* ---------- evaluation ---------- */
function qsOf(id){
  if(id==="t1")return T1;
  if(id==="t2")return T2.map(x=>({q:x.q,m:1,o:LEVELS.map(l=>[l])}));
  const qs=T3.slice(),c=t3Eval();
  if(c.conf!=="mixed"){const f=FNAME(c.top);
    qs.push({q:"Within "+f.n+", which task would you start first?",m:1,o:f.subs.map(s=>[s.a])},{q:"Which problem pulls you in most?",m:1,o:f.subs.map(s=>[s.p])})}
  return qs;
}
function t1Eval(){const a=(S.t.t1&&S.t.t1.a)||{},f={},st={A:0,H:0,S:0,C:0};FIELDS.forEach(x=>f[x.id]=0);
  T1.forEach((q,i)=>(a[i]||[]).forEach(k=>{const o=q.o[k];o[1].split(" ").forEach(x=>f[x]++);st[o[2]]++}));return{f,st}}
function t3Eval(){const a=(S.t.t3&&S.t.t3.a)||{},sc={};FIELDS.forEach(f=>sc[f.id]=0);
  T3.forEach((q,i)=>(a[i]||[]).forEach(k=>sc[q.o[k][1]]++));
  const r=Object.entries(sc).sort((x,y)=>y[1]-x[1]),n=T3.filter((q,i)=>a[i]&&a[i].length).length,d=r[0][1]-r[1][1];
  const conf=n<T3.length?"mixed":(r[0][1]>=4&&d>=2)?"clear":(r[0][1]>=3&&d>=1)?"leaning":"mixed";
  return{sc,top:r[0][0],conf,n,r}}
function t3Sub(fid){const a=(S.t.t3&&S.t.t3.a)||{},f=FNAME(fid),c=[0,0,0];
  [8,9].forEach(i=>(a[i]||[]).forEach(k=>c[k]++));const m=Math.max(...c);
  return{clear:m>=2,ids:f.subs.filter((s,i)=>c[i]===m&&m>0).map(s=>s.id),has:(a[8]&&a[9])}}
const t2Lv=()=>{const a=(S.t.t2&&S.t.t2.a)||{};return T2.map((x,i)=>a[i]?a[i][0]:null)};
function baseFrom(){const l=t2Lv().filter(x=>x!==null);if(!l.length)return"";const v=l.reduce((p,c)=>p+c,0)/l.length;return v<1?"zero":v<2?"basics":"comfortable"}
const weak=()=>{const l=t2Lv();return T2.filter((x,i)=>l[i]!==null&&l[i]<=1)};
function sugg(){let f="",s="";
  if(isDone("t3")){const e=t3Eval();if(e.conf!=="mixed"){f=e.top;const b=t3Sub(f);if(b.clear)s=b.ids[0]}}
  if(!f&&isDone("t1")){f=Object.entries(t1Eval().f).sort((a,b)=>b[1]-a[1])[0][0]}
  return{f,s}}
const curField=()=>S.sel.field||sugg().f||"sw";
function curSub(){const f=FNAME(curField()),s=S.sel.sub||(curField()===sugg().f?sugg().s:"");return f.subs.some(x=>x.id===s)?s:""}
function t3Text(){if(!isDone("t3"))return"Not completed yet.";const e=t3Eval(),f=FNAME(e.top);
  if(e.conf==="mixed")return"Mixed signals: no single field stands out yet. Explore two or three fields with their starter projects before choosing.";
  const s=t3Sub(e.top),lead=e.conf==="clear"?"Clear lead":"Leaning towards";
  return lead+": "+f.n+". "+(s.clear?"Sub-field direction: "+subName(s.ids[0])+".":"No single sub-field stands out yet. Try the starter projects of "+s.ids.map(subName).join(" and ")+" to compare.")}
function t1Text(){if(!isDone("t1"))return"Not completed yet.";const e=t1Eval(),r=Object.entries(e.f).sort((a,b)=>b[1]-a[1]),s=Object.entries(e.st).sort((a,b)=>b[1]-a[1]);
  return"Most interest signals: "+FNAME(r[0][0]).n+" and "+FNAME(r[1][0]).n+". Work style leans "+ST[s[0][0]]+"."}
function t2Text(){if(!isDone("t2"))return"Not completed yet.";const w=weak();return(BASES[baseFrom()]||"")+". "+(w.length?"Build first: "+w.slice(0,3).map(x=>x.q.replace(/ \(.*\)/,"")).join(", ")+".":"You have touched every area, so go deeper through the roadmap.")}

/* ---------- roadmap ---------- */
function tasks(sem,fid,sid){
  const L=(COMMON[sem-1]||[]).map(x=>({id:"s"+sem+"."+x[0],t:x[1],r:x[2],fl:x[3]||""}));
  L.push({id:"s"+sem+".f."+fid,t:FTASKS[fid][sem-1],r:TIERS[sem-1],fl:""});
  const sb=SUBS.find(s=>s.id===sid);
  if(sb&&sem===5)L.push({id:"s5.sub."+sid,t:"Go deeper in "+sb.n+": "+sb.s,r:2,fl:""});
  if(sb&&sem===7)L.push({id:"s7.sub."+sid,t:"Capstone idea: "+sb.pr,r:2,fl:""});
  return L}
const vis=(t,pace,base)=>t.r<=PACE[pace]&&!(t.fl==="z"&&base!=="zero")&&!(t.fl==="b"&&base==="comfortable");
function progress(){const f=curField(),sb=curSub(),pace=S.sel.pace,base=S.sel.base||"basics";let tot=0,dn=0;
  for(let s=1;s<=8;s++){const L=tasks(s,f,sb).filter(t=>vis(t,pace,base));tot+=L.length;dn+=L.filter(t=>S.done[t.id]).length}
  return{tot,dn,pct:tot?Math.round(dn/tot*100):0}}
function plan(){const f=FNAME(curField()),z=S.sel.base==="zero",w=weak().slice(0,2).map(x=>x.f);
  const a=[z?"Pick one language and write a tiny program every day":"Revise what you know and fill the gaps",...w,f.ord[0]];
  if(!isDone("t2"))a.push("Take Test 2 to see where your starting point is");
  return[["Days 1 to 30","Build foundations",a],["Days 31 to 60","Start building",[f.ord[1],f.proj.st[0],f.proj.st[1]]],["Days 61 to 90","Finish and show",[f.ord[2],f.proj.st[2],f.proj.st[3],"Publish it on GitHub with a clear README"]]]}

/* ---------- views ---------- */
const status=id=>{const T=S.t[id];if(T&&T.done)return"Completed";const n=T?Object.keys(T.a).length:0;return n?"In progress, "+n+" answered":"Not started"};
function home(){
  return head(1,"Find your direction in CSE","A calm, step-by-step way to explore six broad CSE fields, see what the work is really like, and plan your eight semesters, even if you are starting from zero.")+
  `<ol class="plain"><li><b>Discover.</b> Three short, separate tests on interests, starting point and real-world scenarios. Take them in any order.</li><li><b>Explore.</b> Read honest field overviews, compare two fields and look at a starter project for each.</li><li><b>Plan.</b> Get an 8-semester roadmap shaped by your semester, pace and baseline, then save a report.</li></ol>`+
  `<div class="row"><a class="btn pri" href="#/discover" style="text-decoration:none">Begin Discover</a><a class="btn" href="#/fields" style="text-decoration:none">Browse fields</a></div>`+
  `<h2>Where you are</h2>${IDS.map(id=>`<p>${TITLES[id]}: <b>${status(id)}</b></p>`).join("")}`+
  `<div class="note">This is an interest and starting-point self-assessment for exploration. It is not a psychometric test. It cannot promise placements, admissions or salaries.</div>`}
function hub(){
  return head(2,"Discover","Three separate tests. Take them in any order, pause whenever you like and retake one without touching the others. Answers save automatically in this browser.")+
  IDS.map((id,i)=>{const T=S.t[id],d=T&&T.done,n=T?Object.keys(T.a).length:0;
    return`<section class="test"><p class="num">${i+1}</p><div><h2>${TITLES[id].replace(/^Test \d: /,"")}</h2><p>${NOTES[id]}</p><p class="mute">${COUNT[id]}. ${status(id)}.</p><div class="row" style="margin:12px 0 0">${d?`<button class="btn pri" data-a="view" data-v="${id}">View result</button><button class="btn" data-a="retake" data-v="${id}">Retake</button>`:`<button class="btn pri" data-a="start" data-v="${id}">${n?"Resume":"Start"}</button>${n?`<button class="btn" data-a="retake" data-v="${id}">Restart</button>`:""}`}</div></div></section>`}).join("")+
  `<div class="row"><button class="btn" data-a="seq">Take all three in sequence</button></div>`}
function runView(id){
  const T=S.t[id],qs=qsOf(id),i=Math.min(T.i,qs.length-1),q=qs[i],sel=T.a[i]||[],last=i===qs.length-1&&!(id==="t3"&&i===T3.length-1);
  return`<div class="runhd"><span>${TITLES[id]}</span><span>Question ${i+1} of ${qs.length}${id==="t3"&&qs.length===T3.length?" or more":""}</span></div><div class="bar"><i style="width:${i/qs.length*100}%"></i></div>`+
  `<h2 class="q">${E(q.q)}</h2>${q.m>1?'<p class="hint">Choose up to 2.</p>':""}<div class="opts">${q.o.map((o,k)=>`<button class="opt${sel.includes(k)?" on":""}" data-a="opt" data-v="${k}" aria-pressed="${sel.includes(k)}"><span class="k">${String.fromCharCode(65+k)}</span><span>${E(o[0])}</span></button>`).join("")}</div>`+
  `<div class="row"><button class="btn" data-a="back"${i?"":" disabled"}>Back</button><button class="btn" data-a="pause">Save and pause</button><button class="btn pri" data-a="next"${sel.length?"":" disabled"}>${last?"Finish":i===T3.length-1&&id==="t3"?"Continue":"Next"}</button></div>`}
function bars(rows,max){return`<div>${rows.map(([n,v])=>`<div class="br"><span>${E(n)}</span><div class="bar"><i style="width:${max?v/max*100:0}%"></i></div></div>`).join("")}</div>`}
function resView(id){
  if(id==="t1"){const e=t1Eval(),r=Object.entries(e.f).sort((a,b)=>b[1]-a[1]);
    return`<p>These are the fields your answers pointed towards most. Treat the list as a starting point for exploring, not a verdict.</p>${bars(r.map(x=>[FNAME(x[0]).n,x[1]]),r[0][1]||1)}<h3>Work style</h3><p>${t1Text()}</p><div class="row noprint"><button class="btn pri" data-a="explore" data-v="${r[0][0]}">Explore ${E(FNAME(r[0][0]).n)}</button></div>`}
  if(id==="t2"){const l=t2Lv(),b=baseFrom(),w=weak();
    return`<p><b>${BASES[b]||""}.</b> This only decides where your roadmap begins. It does not change which field may suit you.</p><div class="scroll"><table class="tbl"><tbody>${T2.map((x,i)=>`<tr><th scope="row">${E(x.q)}</th><td>${l[i]===null?"":E(LEVELS[l[i]])}</td></tr>`).join("")}</tbody></table></div><h3>Build these foundations first</h3>${w.length?`<ol>${w.map(x=>`<li><b>${E(x.q.replace(/ \(.*\)/,""))}:</b> ${E(x.f)}</li>`).join("")}</ol>`:"<p>You have touched every area. Use the roadmap to go deeper.</p>"}<p class="mute">Your baseline was saved to the roadmap. You can change it there.</p>`}
  const e=t3Eval();
  return`<p>${E(t3Text())}</p><h3>Scenario tally by field</h3>${bars(e.r.map(x=>[FNAME(x[0]).n,x[1]]),e.r[0][1]||1)}${e.conf!=="mixed"?`<div class="row noprint"><button class="btn pri" data-a="explore" data-v="${e.top}">Explore ${E(FNAME(e.top).n)}</button></div>`:""}`}
function discover(){const d=U.dv;
  if(d&&d.mode==="run")return head(2,TITLES[d.id],NOTES[d.id])+runView(d.id);
  if(d&&d.mode==="res")return head(2,TITLES[d.id],"")+resView(d.id)+`<div class="row noprint"><button class="btn" data-a="hub">All tests</button><button class="btn" data-a="retake" data-v="${d.id}">Retake this test</button></div>`;
  return hub()}

const TABS=[["ov","Overview"],["day","Daily work and reality"],["subs","Sub-fields"],["learn","Learning order and project"],["cmp","Compare two fields"],["subj","B.Tech subjects"]];
const li=a=>"<ul>"+a.map(x=>`<li>${E(x)}</li>`).join("")+"</ul>";
const FT={
ov:f=>`<p class="lede">${E(f.t)}</p><p>${E(f.ov)}</p><h3>Its three sub-fields</h3><ul>${f.subs.map(s=>`<li><b>${E(s.n)}:</b> ${E(s.b)}</li>`).join("")}</ul><div class="row"><button class="btn pri" data-a="use" data-v="${f.id}">Use this field for my roadmap</button></div>`,
day:f=>`<h3>A typical week might include</h3>${li(f.day)}<h3>Reality check</h3><p>${E(f.real)}</p>`,
subs:f=>f.subs.map((s,i)=>`<details class="acc"${i===0?" open":""}><summary><b>${E(s.n)}</b></summary><div><p>${E(s.b)}</p><p><b>A task you might enjoy:</b> ${E(s.a)}</p><p><b>A problem you would chase:</b> ${E(s.p)}</p><p><b>Skills:</b> ${E(s.s)}</p><p><b>Starter project:</b> ${E(s.pr)}</p><button class="btn" data-a="pick" data-v="${s.id}">Choose this sub-field for my roadmap</button></div></details>`).join(""),
learn:f=>{const p=f.proj;return`<h3>Learning order</h3><ol>${f.ord.map(x=>`<li>${E(x)}</li>`).join("")}</ol><h3>Starter project blueprint</h3>`+
  [["Goal",`<p>${E(p.g)}</p>`],["Prerequisites",`<p>${E(p.pre)}</p>`],["Implementation steps",`<ol>${p.st.map(x=>`<li>${E(x)}</li>`).join("")}</ol>`],["Done criteria",`<p>${E(p.dn)}</p>`],["Extension",`<p>${E(p.ex)}</p>`]].map((x,i)=>`<details class="acc"${i===0?" open":""}><summary><b>${x[0]}</b></summary><div>${x[1]}</div></details>`).join("")},
cmp:()=>{const a=FNAME(U.cmp[0]),b=FNAME(U.cmp[1]);
  const sel=i=>`<select data-cmp="${i}" aria-label="Field ${i+1}">${FIELDS.map(x=>`<option value="${x.id}"${x.id===U.cmp[i]?" selected":""}>${E(x.n)}</option>`).join("")}</select>`;
  const rows=[["In one line",x=>E(x.t)],["What it is",x=>E(x.ov)],["Typical work",x=>li(x.day)],["Reality check",x=>E(x.real)],["Sub-fields",x=>li(x.subs.map(s=>s.n))],["Learn first",x=>E(x.ord[0])],["Starter project",x=>E(x.proj.g)],["Helpful B.Tech subjects",x=>E(x.subj.join(", "))]];
  return`<div class="row">${sel(0)}${sel(1)}</div><div class="scroll"><table class="tbl"><thead><tr><th></th><th>${E(a.n)}</th><th>${E(b.n)}</th></tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1](a)}</td><td>${r[1](b)}</td></tr>`).join("")}</tbody></table></div>`},
subj:f=>`<p>Subjects you will meet in your B.Tech that build this field:</p>${li(f.subj)}<p class="mute">Do well in these courses and the field becomes much easier to enter. Treat each as a chance to try a small project.</p>`};
function fields(){const f=FNAME(U.f);
  return head(3,"Fields and reality","Six broad fields and eighteen sub-fields. Open one section at a time.")+
  `<div class="seg" role="group" aria-label="Choose a field">${FIELDS.map(x=>`<button class="${x.id===U.f?"on":""}" data-a="fld" data-v="${x.id}">${E(x.n)}</button>`).join("")}</div>`+
  `<h2>${U.tab==="cmp"?"Compare two fields":E(f.n)}</h2><div class="tabs" role="tablist">${TABS.map(t=>`<button role="tab" aria-selected="${t[0]===U.tab}" class="${t[0]===U.tab?"on":""}" data-a="tab" data-v="${t[0]}">${t[1]}</button>`).join("")}</div><div class="pane">${FT[U.tab](f)}</div>`}
const sel=(k,opts,val,label)=>`<label>${label}<select data-sel="${k}">${opts.map(o=>`<option value="${o[0]}"${String(o[0])===String(val)?" selected":""}>${E(o[1])}</option>`).join("")}</select></label>`;
function roadmap(){
  const fid=curField(),f=FNAME(fid),sb=curSub(),sem=+S.sel.sem||1,pace=S.sel.pace,base=S.sel.base||"basics",sg=sugg();
  const secs=[];
  for(let s=1;s<=8;s++){const L=tasks(s,fid,sb).filter(t=>vis(t,pace,base)),d=L.filter(t=>S.done[t.id]).length,open=U.op[s]!==undefined?U.op[s]:s===sem;
    secs.push(`<details class="acc${s===sem?" cur":""}" data-sem="${s}"${open?" open":""}><summary><span class="num">${s}</span><b>Semester ${s}</b><span class="tag">${s===sem?"Current":s<sem?"Revision":"Ahead"}</span><span class="cnt">${d} of ${L.length}</span></summary><div class="tl">${L.map(t=>`<label class="task"><input type="checkbox" data-task="${t.id}"${S.done[t.id]?" checked":""}><span>${E(t.t)} <span class="tag">(${TIER[t.r]})</span></span></label>`).join("")||'<p class="mute">Nothing at this pace.</p>'}</div></details>`)}
  const p=progress();
  return head(4,"8-semester roadmap","Shaped by your field, current semester, starting point and weekly time. Checked items stay saved when you change pace, baseline or field.")+
  `<div class="ctl">${sel("field",[["","Auto"+(sg.f?": "+FNAME(sg.f).n:"")],...FIELDS.map(x=>[x.id,x.n])],S.sel.field,"Field")}${sel("sub",[["","Not chosen yet"],...f.subs.map(x=>[x.id,x.n])],S.sel.sub||sb,"Sub-field")}${sel("sem",[1,2,3,4,5,6,7,8].map(x=>[x,"Semester "+x]),sem,"Current semester")}${sel("base",Object.entries(BASES),base,"Starting baseline")}${sel("pace",[["light","Light, about 3 to 4 hours a week"],["balanced","Balanced, about 6 to 8 hours a week"],["intensive","Intensive, 10 or more hours a week"]],pace,"Weekly time")}</div>`+
  `<p><b>${p.dn} of ${p.tot} tasks done (${p.pct}%).</b> Showing ${f.n}. Earlier semesters stay open for revision.</p><div class="bar"><i style="width:${p.pct}%"></i></div><div style="margin-top:22px">${secs.join("")}</div>`}
function after(){return head(5,"After B.Tech","Four common routes. You do not need to choose now. Use this to know what to start building and when. Nothing here is a guarantee.")+
  AFTER.map((x,i)=>`<details class="acc"${i===0?" open":""}><summary><span class="num">${"ABCD"[i]}</span><b>${E(x.n)}</b></summary><div><p class="mute">Good fit if: ${E(x.fit)}</p>${li(x.p)}</div></details>`).join("")}
function report(){
  const f=FNAME(curField()),sb=curSub(),p=progress(),sem=+S.sel.sem||1;
  const row=(a,b)=>`<tr><th scope="row">${a}</th><td>${E(b)}</td></tr>`;
  return head(6,"Summary and report","A snapshot you can print or save as a PDF, export as data, or reset.")+
  `<div class="row noprint"><button class="btn pri" data-a="print">Print or save report</button><button class="btn" data-a="export">Export JSON</button>${U.reset?`<span>Erase all saved answers and progress?</span><button class="btn danger" data-a="reset-yes">Yes, reset everything</button><button class="btn" data-a="reset-no">Cancel</button>`:`<button class="btn danger" data-a="reset">Reset</button>`}</div>`+
  `<h2>Your snapshot</h2><div class="scroll"><table class="tbl"><tbody>${row("Field for your roadmap",f.n)}${row("Sub-field",sb?subName(sb):"Not chosen yet")}${row("Test 1: interests",t1Text())}${row("Test 2: starting point",t2Text())}${row("Test 3: scenarios",t3Text())}${row("Current semester",String(sem))}${row("Roadmap progress",p.dn+" of "+p.tot+" tasks ("+p.pct+"%) at "+S.sel.pace+" pace")}</tbody></table></div>`+
  `<h2>30-60-90 day starter plan</h2><div class="cols3">${plan().map(x=>`<div><h3>${x[0]}: ${x[1]}</h3>${li(x[2])}</div>`).join("")}</div>`+
  `<h2>Routes after B.Tech</h2>${li(AFTER.map(x=>x.n+": "+x.fit))}<div class="note">This report is based on a short self-assessment for exploration. It is not a psychometric test and offers no placement, admission or salary guarantees. Check official sources for exams, eligibility and deadlines.</div>`}
const VIEWS={home,discover,fields,roadmap,after,report};

/* ---------- render and actions ---------- */
function render(){
  const h=location.hash.replace(/^#\/?/,"")||"home",v=VIEWS[h]?h:"home";
  $("#nav").innerHTML=NAV.map((n,i)=>`<a href="#/${n[0]}"${n[0]===v?' class="on" aria-current="page"':""}><span class="num">0${i+1}</span>${n[1]}</a>`).join("");
  $("#main").innerHTML=VIEWS[v]();
  document.title=NAV.find(n=>n[0]===v)[1]+" | CSE PathFinder";
  document.body.classList.remove("open");$("#mnu").setAttribute("aria-expanded","false");
}
function draw(keep){const y=window.scrollY;render();window.scrollTo(0,keep?y:0)}
function startTest(id){S.t[id]=S.t[id]||{a:{},i:0,done:false};U.dv={mode:"run",id};save()}
function finish(id){const T=S.t[id];T.done=true;T.i=0;
  if(id==="t2"){const b=baseFrom();if(b)S.sel.base=b}
  const next=IDS.find(x=>!isDone(x));
  if(S.seq&&next)startTest(next);else{S.seq=false;U.dv={mode:"res",id}}save()}
function act(a,v){
  const id=U.dv&&U.dv.id,T=id&&S.t[id];
  switch(a){
    case"start":startTest(v);break;
    case"seq":S.seq=true;{const n=IDS.find(x=>!isDone(x));if(n)startTest(n);else S.seq=false}save();break;
    case"view":U.dv={mode:"res",id:v};break;
    case"retake":S.t[v]={a:{},i:0,done:false};U.dv={mode:"run",id:v};save();break;
    case"hub":case"pause":U.dv=null;save();break;
    case"opt":{const qs=qsOf(id),q=qs[T.i],k=+v;let s=T.a[T.i]||[];
      s=q.m>1?(s.includes(k)?s.filter(x=>x!==k):[...s,k].slice(-q.m)):[k];T.a[T.i]=s;
      if(id==="t3"&&T.i<T3.length){delete T.a[8];delete T.a[9]}save();draw(true);return}
    case"next":{const qs=qsOf(id);if(T.i+1<qs.length)T.i++;else finish(id);save();break}
    case"back":if(T.i>0)T.i--;save();break;
    case"fld":U.f=v;break;
    case"tab":U.tab=v;draw(true);return;
    case"explore":U.f=v;U.tab="ov";location.hash="#/fields";return;
    case"use":S.sel.field=v;S.sel.sub="";save();location.hash="#/roadmap";return;
    case"pick":{const f=FIELDS.find(x=>x.subs.some(s=>s.id===v));S.sel.field=f.id;S.sel.sub=v;save();location.hash="#/roadmap";return}
    case"print":window.print();return;
    case"export":{const b=new Blob([JSON.stringify({app:"CSE PathFinder",version:1,exported:new Date().toISOString(),state:S},null,2)],{type:"application/json"}),l=document.createElement("a");
      l.href=URL.createObjectURL(b);l.download="cse-pathfinder-export.json";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),500);return}
    case"reset":U.reset=true;draw(true);return;
    case"reset-no":U.reset=false;draw(true);return;
    case"reset-yes":S=def();U.reset=false;U.dv=null;U.op={};save();break;
  }
  draw(false);
}
document.addEventListener("click",e=>{
  if(e.target.closest("#nav a"))document.body.classList.remove("open");
  const b=e.target.closest("[data-a]");if(b)act(b.dataset.a,b.dataset.v)});
document.addEventListener("change",e=>{const t=e.target;
  if(t.dataset.sel){const k=t.dataset.sel;S.sel[k]=k==="sem"?+t.value:t.value;if(k==="field")S.sel.sub="";if(k==="sem")U.op={};save();draw(true)}
  else if(t.dataset.cmp!==undefined){U.cmp[+t.dataset.cmp]=t.value;draw(true)}
  else if(t.dataset.task){if(t.checked)S.done[t.dataset.task]=1;else delete S.done[t.dataset.task];save();draw(true)}});
$("#main").addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.sem)U.op[d.dataset.sem]=d.open},true);
$("#mnu").addEventListener("click",()=>{const o=document.body.classList.toggle("open");$("#mnu").setAttribute("aria-expanded",String(o))});
window.addEventListener("hashchange",()=>{draw(false);$("#main").focus({preventScroll:true})});
render();
})();
