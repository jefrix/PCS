/* Burner wiring simulator, 8405HNL schematic ES-03151, connectors as photographed Dec 2026. Self-contained: own ids and classes prefixed w. */
{
const $=s=>document.querySelector(s);
const COL={wht:'#f1efe9',blk:'#141414',red:'#d8261c',grn:'#2f9e48',brn:'#8a5428',blu:'#2f6be0',pur:'#8a4ad6',yel:'#e1c62c',gry:'#9a9a9a',eng:'#141414'};
const L=[
{id:'bat',z:'C',node:'BAT',c:'wht',o:[150,52],d:1,n:'Starter + 12 V feed (white)'},
{id:'eng',z:'C',node:'ENG',c:'eng',stripe:'#e8d13a',o:[150,96],d:1,n:'Engine run wire (black/yellow)'},
{id:'swi',z:'C',node:'SWa',c:'gry',o:[150,140],d:1,n:'Burner switch input'},
{id:'swo',z:'C',node:'SWb',c:'blk',o:[150,168],d:1,n:'Burner switch output'},
{id:'tci',z:'C',node:'TCa',c:'gry',o:[150,222],d:1,n:'Temp control input'},
{id:'tco',z:'C',node:'TCb',c:'grn',o:[150,246],d:1,n:'Temp control output (green)'},
{id:'psr',z:'C',node:'PSC',c:'red',o:[150,298],d:1,n:'Pressure switch C (red)'},
{id:'psn',z:'C',node:'PSNO',c:'brn',o:[150,322],d:1,n:'Pressure switch NO (brown)'},
{id:'psc',z:'C',node:'PSNC',c:'blu',o:[150,346],d:1,n:'Pressure switch NC (blue)'},
{id:'gj1',z:'C',pair:'gj2',c:'blk',n:'Black ground jumper, end A'},
{id:'gj2',z:'C',pair:'gj1',c:'blk',n:'Black ground jumper, end B'},
{id:'cyc',z:'C',node:'CY',c:'yel',o:[560,298],d:-1,n:'Cord yellow, control end'},
{id:'crc',z:'C',node:'CR',c:'red',o:[560,320],d:-1,n:'Cord red, control end'},
{id:'cbc',z:'C',node:'CB',c:'brn',o:[560,342],d:-1,n:'Cord brown, control end'},
{id:'cwc',z:'C',node:'CW',c:'wht',o:[560,364],d:-1,n:'Cord white, control end'},
{id:'cyb',z:'B',node:'CY',c:'yel',o:[40,292],d:1,n:'Cord yellow, burner end'},
{id:'crb',z:'B',node:'CR',c:'red',o:[40,314],d:1,n:'Cord red, burner end'},
{id:'cbb',z:'B',node:'CB',c:'brn',o:[40,336],d:1,n:'Cord brown, burner end'},
{id:'cwb',z:'B',node:'CW',c:'wht',o:[40,358],d:1,n:'Cord white, burner end'},
{id:'ir',z:'B',node:'I+',c:'red',o:[420,58],d:-1,n:'Igniter red'},
{id:'ib',z:'B',node:'I-',c:'blk',o:[420,88],d:-1,n:'Igniter black'},
{id:'mr',z:'B',node:'M+',c:'red',o:[450,190],d:-1,n:'Burner motor red'},
{id:'mb',z:'B',node:'M-',c:'blk',o:[450,228],d:-1,n:'Burner motor black'},
{id:'sp',z:'B',node:'S+',c:'pur',o:[450,320],d:-1,n:'Fuel valve purple'},
{id:'sr',z:'B',node:'S-',c:'wht',o:[450,356],d:-1,n:'Fuel valve return (white)'},
{id:'wj1',z:'B',pair:'wj2',c:'wht',n:'White jumper, end A'},
{id:'wj2',z:'B',pair:'wj1',c:'wht',n:'White jumper, end B'}];
const P=[
{id:'r30',z:'C',k:'spade',t:'Relay 30',s:'30',x:360,y:62,n:2},
{id:'r87a',z:'C',k:'spade',t:'Relay 87A',s:'87A',x:360,y:104,n:2},
{id:'r87',z:'C',k:'spade',t:'Relay 87',s:'87',x:360,y:146,n:2},
{id:'r85',z:'C',k:'spade',t:'Relay 85',s:'85',x:314,y:104,n:2},
{id:'r86',z:'C',k:'spade',t:'Relay 86',s:'86',x:406,y:104,n:2},
{id:'b1',z:'C',k:'butt',t:'Butt splice',x:240,y:96,n:2},
{id:'l3c',z:'C',k:'lever',t:'WAGO 221-413',x:240,y:240,n:3},
{id:'b2',z:'C',k:'butt',t:'Butt splice',x:240,y:334,n:2},
{id:'l2c',z:'C',k:'lever',t:'WAGO 221-412',x:470,y:236,n:2},
{id:'gs',z:'C',k:'bus',t:'Frame ground',x:390,y:400,n:6,g:1},
{id:'w5',z:'B',k:'lever',t:'WAGO 221-415',x:250,y:80,n:5},
{id:'p3',z:'B',k:'push',t:'3-port push-in',x:190,y:170,n:3},
{id:'p2a',z:'B',k:'push',t:'2-port push-in',x:330,y:170,n:2},
{id:'p2b',z:'B',k:'push',t:'2-port push-in',x:310,y:262,n:2},
{id:'p4',z:'B',k:'push',t:'4-port push-in',x:240,y:370,n:4}];
const LB=Object.fromEntries(L.map(l=>[l.id,l])),PB=Object.fromEntries(P.map(p=>[p.id,p]));
const SP=p=>p.k==='spade'?17:24;
const slotXY=(p,i)=>[p.x+(i-(p.n-1)/2)*SP(p),p.y];
const EMPTY=Object.fromEntries(L.map(l=>[l.id,null]));
const CORRECT={...EMPTY,bat:'r30.0',eng:'b1.0',swi:'b1.1',swo:'r85.0',gj1:'r86.0',gj2:'gs.0',cyc:'gs.1',psr:'r87.0',cwc:'r87.1',psn:'b2.0',tci:'b2.1',tco:'l3c.0',cbc:'l3c.1',
 cwb:'w5.0',mr:'w5.1',ir:'w5.2',cbb:'p2a.0',sp:'p2a.1',cyb:'p4.0',mb:'p4.1',ib:'p4.2',sr:'p4.3'};
const FOUND={...CORRECT,cwb:'p3.0',cbb:'p3.1',wj1:'p3.2',wj2:'w5.0',mr:'w5.1',ir:'w5.2',sp:'w5.3'};
let place={...FOUND},inp={engine:true,sw:true,trig:false,tc:true},sel=null,hist=[];
const KEY='bench-burner-wiring';

function solve(pl,ip,opt={}){
 const par=new Map(),f=x=>{while(par.has(x))x=par.get(x);return x},u=(a,b)=>{a=f(a);b=f(b);if(a!==b)par.set(a,b)};
 const build=rel=>{par.clear();
  for(const l of L)u(l.id,l.pair||l.node);
  for(const id in pl)if(pl[id])u(id,pl[id].split('.')[0]);
  for(const p of P)if(p.g)u(p.id,'GND');
  if(ip.sw)u('SWa','SWb');
  if(!opt.noPS)u('PSC',ip.engine&&ip.trig?'PSNO':'PSNC');
  if(ip.tc)u('TCa','TCb');
  u('r30',rel?'r87':'r87a')};
 const hot=x=>f(x)===f('BAT')||(ip.engine&&f(x)===f('ENG')),gnd=x=>f(x)===f('GND');
 let rel=false,chat=false;
 for(let i=0;i<6;i++){build(rel);const on=(hot('r85')&&gnd('r86'))||(hot('r86')&&gnd('r85'));if(on===rel)break;rel=on;if(i===5)chat=true}
 build(rel);
 const short=hot('GND');
 const pw=(a,b)=>short?0:hot(a)&&gnd(b)?1:hot(b)&&gnd(a)?-1:0;
 const m=pw('M+','M-'),ig=pw('I+','I-'),so=pw('S+','S-');
 const used=id=>Object.values(pl).some(s=>s&&s.split('.')[0]===id);
 return{rel:rel&&!short,chat,short,m,ig,so,flame:!short&&m!==0&&ig===1&&so!==0,
  v:x=>hot(x)?'hot':gnd(x)?'gnd':'open',
  sp:short?P.filter(p=>!p.g&&used(p.id)&&gnd(p.id)).map(p=>p.t):[]};
}

const svgs={C:$('#wSvgC'),B:$('#wSvgB')};
const dev=(x,y,w,h,lines,cls='dev')=>`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`+lines.map((t,i)=>`<text class="${i?'ds':'dt'}" x="${x+8}" y="${y+19+i*18}">${t}</text>`).join('');
const STATIC={
C:R=>`<rect class="encl" x="8" y="8" width="584" height="428" rx="14"/>`
 +dev(20,38,130,28,['Starter + 12 V'])+dev(20,82,130,28,['Engine run wire'])
 +dev(20,126,130,56,['Burner switch',inp.sw?'on':'off'])
 +dev(20,208,130,50,['Temp control',inp.tc?'calling for heat':'satisfied'])
 +`<rect x="20" y="282" width="130" height="80" rx="6" fill="#c9a92a" stroke="#7d6a16"/><text x="28" y="301" style="fill:#1b1a12;font:600 13px var(--body)">Pressure switch</text><text x="28" y="319" style="fill:#2c2a1c;font:13px var(--body)">red C, brn NO</text><text x="28" y="337" style="fill:#2c2a1c;font:13px var(--body)">blu NC</text><text x="28" y="355" style="fill:#2c2a1c;font:13px var(--body)">${inp.engine&&inp.trig?'C to NO':'C to NC'}</text>`
 +`<rect x="290" y="38" width="140" height="144" rx="8" fill="#111214" stroke="#55585f"/><text x="290" y="30" class="dt" style="fill:${R.rel?'#ff6a5f':'#ecebe6'}">Relay, coil ${R.rel?'on':'off'}</text>`
 +`<rect x="560" y="284" width="28" height="96" rx="5" fill="#3b3d42" stroke="#66696f"/><text class="ds" x="586" y="262" text-anchor="end">Cord to</text><text class="ds" x="586" y="278" text-anchor="end">burner box</text>`,
B:R=>`<rect class="encl" x="8" y="8" width="584" height="428" rx="14"/>`
 +`<rect x="12" y="278" width="28" height="94" rx="5" fill="#3b3d42" stroke="#66696f"/><text class="ds" x="16" y="256">Cord from</text><text class="ds" x="16" y="272">control box</text>`
 +dev(420,26,160,92,['Igniter 12 VDC','constant duty',R.ig===1?'sparking':'off'])
 +(R.ig===1?`<path class="zap" d="M536 92l10-10 6 8 10-12 8 8" fill="none" stroke="#9fd8ff" stroke-width="3" stroke-linejoin="round"/>`:'')
 +dev(450,168,130,86,['Burner','motor',R.m===1?'running':R.m===-1?'backward':'off'])
 +`<g transform="translate(548 211)"><circle r="27" fill="#16171a" stroke="#66696f"/><g class="${R.m?'spin':''}">${[0,60,120,180,240,300].map(a=>`<path transform="rotate(${a})" d="M0 0L6 -22Q0 -26 -6 -22Z" fill="#a9acb3"/>`).join('')}</g><circle r="4" fill="#ddd"/></g>`
 +`<rect x="450" y="296" width="130" height="86" rx="6" fill="#1d6b3a" stroke="#2e9e55"/><text class="dt" x="458" y="315">Fuel valve</text><text class="ds" x="458" y="333" style="fill:#cfe8d6">Suntec coil</text><text x="458" y="366" style="font:800 15px var(--body);fill:${R.so?'#ffb35c':'#cfe8d6'}">${R.so?'OPEN':'closed'}</text>`
};

function portSVG(p,R,occ){
 const s=SP(p),w=p.n*s+14,h=p.k==='spade'?22:28,x0=p.x-w/2,y0=p.y-h/2,st=R.v(p.id),used=Object.keys(occ).some(k=>k.split('.')[0]===p.id);
 let o='';
 if(p.k==='spade')o+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="3" fill="#b9bcc2" stroke="${used&&st==='hot'?'#ff3b2f':'#6d7078'}" stroke-width="${used&&st==='hot'?3:1}"/>`;
 else if(p.k==='butt')o+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="13" fill="#3b78d6" stroke="#1c3f7a"/>`;
 else if(p.k==='bus')o+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" fill="#45484e" stroke="#7a7d84"/>`;
 else o+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" fill="rgba(235,235,228,.2)" stroke="#a0a4aa"/>`;
 for(let i=0;i<p.n;i++){const[x,y]=slotXY(p,i),sid=p.id+'.'+i,free=!occ[sid],ok=free&&sel&&LB[sel].z===p.z;
  if(p.k==='lever')o+=`<rect class="lev" x="${x-8}" y="${y0-8}" width="16" height="10" rx="2"/>`;
  o+=`<rect class="slot${ok?' w-open':''}" data-slot="${sid}" x="${x-7}" y="${y-7}" width="14" height="14" rx="3"${free?' tabindex="0"':''} role="button" aria-label="${p.t} slot ${i+1}"/>`}
 o+=`<text class="pl" x="${p.x}" y="${y0+h+15}" text-anchor="middle">${p.s||p.t}</text>`;
 if(used&&p.k!=='spade'){const t=st==='hot'?'12 V':st==='gnd'?'GND':'no V';o+=`<rect class="w-pill w-${st}" x="${p.x-24}" y="${y0-32}" width="48" height="19" rx="9.5"/><text class="pt" x="${p.x}" y="${y0-18}" text-anchor="middle">${t}</text>`}
 return o}

function render(){
 const fa=document.activeElement,fk=fa&&fa.dataset?(fa.dataset.lead?`[data-lead="${fa.dataset.lead}"]`:fa.dataset.slot?`[data-slot="${fa.dataset.slot}"]`:null):null;
 const R=solve(place,inp),occ={},loose={C:[],B:[]};
 for(const id in place)if(place[id])occ[place[id]]=id;
 for(const l of L)if(!place[l.id])loose[l.z].push(l.id);
 const pos=l=>{const s=place[l.id];if(s){const[p,i]=s.split('.');return slotXY(PB[p],+i)}return[40+loose[l.z].indexOf(l.id)*38,474]};
 for(const z of['C','B']){
  let s=STATIC[z](R)+`<rect class="tray" data-tray="1" x="16" y="452" width="568" height="44" rx="8" role="button" tabindex="0" aria-label="Loose, taped off"/><text class="ds" x="578" y="490" text-anchor="end">Loose / taped off</text>`;
  for(const l of L){if(l.z!==z||(l.pair&&l.id.endsWith('2')))continue;let d;
   if(l.pair){const a=pos(l),b=pos(LB[l.pair]);d=`M${a} C${a[0]},${a[1]-60} ${b[0]},${b[1]-60} ${b}`}
   else{const a=l.o,b=pos(l);d=`M${a} C${a[0]+l.d*70},${a[1]} ${b[0]},${b[1]-60} ${b}`}
   const dk=l.c==='blk'||l.c==='eng';
   s+=(R.v(l.id)==='hot'?`<path class="glow" d="${d}"/>`:'')+`<path class="wo" stroke="${dk?'#8a8d94':'#000'}" d="${d}"/><path class="wc" stroke="${COL[l.c]}" d="${d}"/>`+(l.stripe?`<path class="wc" stroke="${l.stripe}" stroke-dasharray="6 9" stroke-width="2" d="${d}"/>`:'')}
  for(const p of P)if(p.z===z)s+=portSVG(p,R,occ);
  for(const l of L){if(l.z!==z)continue;const[x,y]=pos(l),dk=l.c==='blk'||l.c==='eng';
   s+=`<circle class="end${sel===l.id?' w-sel':''}" data-lead="${l.id}" cx="${x}" cy="${y}" r="8.5" fill="${COL[l.c]}" stroke="${dk?'#8a8d94':'#000'}" tabindex="0" role="button" aria-label="${l.n}"><title>${l.n}</title></circle>`}
  svgs[z].innerHTML=s}
 status(R);diag();selInfo(R);
 for(const b of document.querySelectorAll('#wTog button'))b.setAttribute('aria-pressed',inp[b.dataset.wt]);
 $('#wUndo').disabled=!hist.length;$('#wUnplug').disabled=!sel||!place[sel];
 if(fk){const e=document.querySelector(fk);if(e)e.focus()}
 try{localStorage.setItem(KEY,JSON.stringify({place,inp}))}catch(e){}
}

function status(R){
 const it=[['Relay',R.rel,R.rel?'pulled in':'off'],['Fan',R.m!==0,R.m===1?'running':R.m===-1?'backward':'off'],['Spark',R.ig===1,R.ig===1?'sparking':R.ig===-1?'reversed':'off'],['Fuel valve',R.so!==0,R.so?'open':'closed']];
 $('#wStat').innerHTML=it.map(([a,on,t])=>`<div class="w-chip${on?' w-on':''}"><b>${a}</b><span>${t}</span></div>`).join('')
  +`<div class="w-chip w-flame${R.flame?' w-on':''}"><svg viewBox="0 0 24 32" width="20" height="27" aria-hidden="true"><path d="M12 1c2 8 10 11 10 20a10 10 0 0 1-20 0c0-5 4-8 5-12 2 3 2 6 4 7 1-5 0-10 1-15z"/></svg><b>Flame</b><span>${R.flame?'burning':'none'}</span></div>`
  +(R.short?`<div class="w-chip w-bad"><b>Short</b><span>fuse blown</span></div>`:'');
}

function diag(){
 const b={engine:true,sw:true,tc:true},Rr=solve(place,{...b,trig:false}),Rs=solve(place,{...b,trig:true}),Ro=solve(place,{...b,sw:false,trig:true});
 const m=[],bad=t=>m.push(['bad',t]),warn=t=>m.push(['warn',t]);
 if(Rr.short||Rs.short){const w=(Rr.short?Rr:Rs).sp;bad(`Dead short: 12 V is tied straight to ground${w.length?' through the '+w.join(', '):''}. The fuse would blow and nothing would run.`)}
 else{
  if(Rr.so){bad('The fuel valve opens with the trigger released, so the burner lights without the trigger. This is the fault on the machine.');
   if(solve(place,{...b,trig:false},{noPS:true}).so){const pid=place.sp&&place.sp.split('.')[0],pp=pid&&PB[pid],mates=pp?L.filter(l=>l.id!=='sp'&&place[l.id]&&place[l.id].split('.')[0]===pid).map(l=>l.n):[];
    m.push(['hint',`It stays open with the pressure switch disconnected, so the purple wire gets 12 V around the switch.${pp?` Purple is in the ${pp.t} with: ${mates.join(', ')||'nothing else'}.`:''}`])}
   else m.push(['hint','The 12 V comes through the pressure switch NC terminal. The wire that feeds the fuel valve belongs on NO (brown).'])}
  if(!Rs.so)bad('The fuel valve never opens when you squeeze the trigger, so there is no flame.');
  if(!Rs.m)bad('The burner motor (fan and fuel pump) never runs.');
  if(Rs.ig!==1)bad(Rs.ig===-1?'The igniter is wired backward, so it will not spark.':'The igniter never sparks.');
  if(Rs.m===-1||Rr.m===-1)warn('The burner motor is wired backward. It spins the wrong way and moves little air.');
  if(Rs.m&&!Rr.m)warn('The fan only runs while you spray. It should run whenever the burner switch is on.');
  if(Rs.ig===1&&Rr.ig!==1)warn('The igniter only sparks while you spray. It is a constant-duty igniter and should run whenever the burner switch is on.');
  if(Ro.m||Ro.ig||Ro.so)bad('Turning the burner switch off does not shut the burner down.');
  if(Rr.chat||Rs.chat)warn('The relay feeds its own coil and would chatter.')}
 if(!m.length)m.push(['good','This matches schematic ES-03151: fan and spark run whenever the burner switch is on, and fuel flows only while the trigger is squeezed.']);
 $('#wMsgs').innerHTML=m.map(([k,t])=>`<li class="w-${k}">${t}</li>`).join('');
 const cols=[Rr,Rs,Ro],want=[[1,1,0],[1,1,0],[1,1,0],[0,1,0],[0,1,0]];
 const rows=[['Relay',R=>R.rel],['Fan',R=>R.m!==0],['Spark',R=>R.ig===1],['Fuel valve',R=>R.so!==0],['Flame',R=>R.flame]];
 $('#wTT').innerHTML='<tr><th></th><th>Trigger released</th><th>Trigger squeezed</th><th>Burner switch off</th></tr>'
  +rows.map(([n,g],r)=>`<tr><th>${n}</th>${cols.map((R,c)=>{const v=!!g(R),x=v!==!!want[r][c];return`<td class="${v?'w-on':''}${x?' w-x':''}">${v?'on':'off'}</td>`}).join('')}</tr>`).join('');
}

function selInfo(R){
 const el=$('#wSel');if(!sel){el.textContent='Tap a wire end to pick it up.';return}
 const l=LB[sel],v=R.v(sel);
 el.textContent=`${l.n}: ${v==='hot'?'meter reads 12 V to ground':v==='gnd'?'meter reads 0 V, continuity to ground':'no voltage, not grounded'}. Tap a free slot in the ${l.z==='C'?'control':'burner'} box to land it.`;
}

const push=()=>{hist.push(JSON.stringify(place));if(hist.length>60)hist.shift()};
function act(t){
 if(!t)return;
 if(t.dataset.lead){sel=sel===t.dataset.lead?null:t.dataset.lead;return render()}
 if(t.dataset.slot){const sid=t.dataset.slot,o=Object.keys(place).find(k=>place[k]===sid);
  if(o){sel=o===sel?null:o;return render()}
  if(sel&&LB[sel].z===PB[sid.split('.')[0]].z){push();place[sel]=sid;sel=null;render()}
  return}
 if(t.dataset.tray&&sel){push();place[sel]=null;sel=null;render()}
}
const pick=e=>e.target.closest('[data-lead],[data-slot],[data-tray]');
for(const z in svgs){svgs[z].addEventListener('click',e=>act(pick(e)));
 svgs[z].addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(pick(e))}})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sel){sel=null;render()}});
$('#wUnplug').onclick=()=>{if(sel&&place[sel]){push();place[sel]=null;sel=null;render()}};
const preset=p=>{push();place={...p};sel=null;render()};
$('#wFound').onclick=()=>preset(FOUND);$('#wGood').onclick=()=>preset(CORRECT);$('#wClear').onclick=()=>preset(EMPTY);
$('#wUndo').onclick=()=>{if(hist.length){place=JSON.parse(hist.pop());sel=null;render()}};
const TG=[['engine','Engine running'],['sw','Burner switch on'],['trig','Trigger squeezed'],['tc','Temp control calling']];
$('#wTog').insertAdjacentHTML('beforeend',TG.map(([k,t])=>`<button id="wt-${k}" data-wt="${k}" aria-pressed="false">${t}</button>`).join(''));
$('#wTog').addEventListener('click',e=>{const b=e.target.closest('button[data-wt]');if(b){inp[b.dataset.wt]=!inp[b.dataset.wt];render()}});

const clean=s=>{const o={...EMPTY};for(const id in o){const v=s&&s[id];if(typeof v==='string'){const[p,i]=v.split('.');if(PB[p]&&+i<PB[p].n&&LB[id].z===PB[p].z)o[id]=v}}return o};
const start=d=>{let s=d&&d.place?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 if(s&&s.place){place=clean(s.place);inp={...inp,...(s.inp||{})}}render()};
start({});
}
