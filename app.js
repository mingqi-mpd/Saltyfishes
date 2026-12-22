/* 四人の聖誕小屋 · 页面逻辑 */
{
/* ---------- pixel art ---------- */
const PAL={R:'#d7263d',G:'#1f8a4c',Y:'#ffd23f',B:'#3a86ff',T:'#7b4a26',W:'#ffffff',K:'#2b2b2b',O:'#ff8c1a'};
const ART={
 tree:["....Y....","...YYY...","....G....","...GGG...","..GRGGG..","...GGG...","..GGGBG..",".GYGGGRG.","..GGGGG..",".GGRGGYGG","GBGGGGGRG","....T....","...TTT..."],
 gift:["..Y...Y..","...Y.Y...","RRRRYRRRR","RRRRYRRRR","YYYYYYYYY","RRRRYRRRR","RRRRYRRRR","RRRRYRRRR"],
 snow:["...KKK...","...KKK...","..KKKKK..","...WWW...","..WKWKW..","..WWOWW..","...WWW...","..RRRRR..",".WWWWWWW.","WWWWKWWWW","WWWWWWWWW",".WWWWWWW."],
 heart:[".RR.RR.","RRRRRRR","RRRRRRR",".RRRRR.","..RRR..","...R..."],
 star:["..Y..",".YYY.","YYYYY",".YYY.","Y...Y"],
 bell:["...Y...","..YYY..",".YYYYY.",".YYYYY.","YYYYYYY","...K..."]
};
/* 像素表情（原创小黄脸） */
const FACEX={
 '微笑':'K23 K63 K25 K36 K46 K56 K65',
 '大笑':'K13 K22 K33 K53 K62 K73 K25 K35 K45 K55 K65 R36 R46 R56',
 '害羞':'K23 K63 P15 P75 P25 P65 K46',
 '流泪':'K23 K63 B24 B25 B64 B65 K27 K36 K46 K56 K67',
 '爱心':'R12 R32 R13 R23 R33 R24 R52 R72 R53 R63 R73 R64 K36 K46 K56 K25 K65',
 '酷':'K13 K23 K33 K43 K53 K63 K73 K24 K34 K54 K64 K46 K56 K65',
 '生气':'K12 K23 K72 K63 K24 K64 K36 K46 K56 P15 P75',
 '惊讶':'K23 K63 K45 K36 K56 K47',
 '晕':'K12 K32 K23 K14 K34 K52 K72 K63 K54 K74 K26 K37 K46 K57 K66',
 '亲亲':'K13 K23 K63 K73 R46 R55 R45 P15 P75',
 '偷笑':'K13 K23 K63 K73 K35 K45 K55 W24 W34',
 '圣诞':'R20 R30 R40 R50 R60 R11 R21 R31 R41 R51 R61 W71 W12 W22 W32 W42 W52 W62 W72 K24 K64 K35 K45 K55 P16 P76'
};
const FACES=Object.keys(FACEX);
function faceSvg(name,size=22){const base=["..ooooo..",".oYYYYYo.","oYYYYYYYo","oYYYYYYYo","oYYYYYYYo","oYYYYYYYo","oYYYYYYYo",".oYYYYYo.","..ooooo.."].map(r=>[...r]);
  (FACEX[name]||'').split(' ').forEach(t=>{if(t)base[+t[2]][+t[1]]=t[0]});
  const C={o:'#d89a1c',Y:'#ffd84d',K:'#3a2a1a',R:'#e8365d',P:'#ff9fb5',B:'#5aa9ff',W:'#ffffff'};let r='';
  base.forEach((row,y)=>row.forEach((c,x)=>{if(C[c])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${C[c]}"/>`}));
  return `<svg class="qq" width="${size}" height="${size}" viewBox="0 0 9 9" shape-rendering="crispEdges" role="img" aria-label="${name}">${r}</svg>`}
/* 文字里的 [微笑] 变成像素表情；先转义再替换，安全 */
const rich=t=>esc(t).replace(/\[([^\]\s]{1,3})\]/g,(m,n)=>FACEX[n]?faceSvg(n):m);
const px=(n,s)=>{const m=ART[n],w=m[0].length,h=m.length;let r='';m.forEach((row,y)=>[...row].forEach((c,x)=>{if(PAL[c])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`}));return `<svg class="px" width="${w*s}" height="${h*s}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${r}</svg>`};
const decoRow=k=>(k?['tree','gift','snow','star','tree','bell','gift','tree','snow','gift','tree']:['star','tree','gift','bell','snow','tree','star']).map((n,i)=>px(n,n==='star'||n==='bell'?3:(i%2?4:5))).join('');
const $=s=>document.querySelector(s);
$('#barHeart').innerHTML=px('heart',3);$('#mpIcon').innerHTML=px('snow',3);
document.querySelectorAll('.hrt').forEach(e=>e.innerHTML=px('heart',2));
document.querySelectorAll('.tr').forEach(e=>e.innerHTML=px('tree',1.5));
document.querySelectorAll('.gf').forEach(e=>e.innerHTML=px('gift',2));
document.querySelectorAll('.qf').forEach(e=>e.innerHTML=faceSvg(e.dataset.f,20));
/* 随机像素贴纸：贴在窗口边上，每次打开位置都不一样 */
{const ST=['globe','cane','stocking','bells','gift','snowman','star','hat'].sort(()=>Math.random()-.5);
 const edge=[{top:'-30px',left:'-44px',w:66},{top:'560px',left:'-46px',w:68},{top:'900px',right:'-2px',w:64},{top:'1320px',left:'-44px',w:64}];
 const rot=()=>`rotate(${Math.round(Math.random()*24-12)}deg)`,del=()=>`-${(Math.random()*4).toFixed(1)}s`;
 const pos=o=>Object.entries(o).filter(([k])=>k!=='w').map(([k,v])=>`${k}:${v}`).join(';');
 const wrap=document.querySelector('.wrap');
 edge.forEach((o,i)=>{const im=document.createElement('img');im.className='wst';im.alt='';im.src=`img/stickers/${ST[i%ST.length]}.png`;im.style.cssText=`${pos(o)};width:${o.w}px;transform:${rot()};animation-delay:${del()};z-index:3;pointer-events:none`;wrap.appendChild(im)});
}
/* 大圣诞树上的闪烁灯球 */
{const LT=[[47.3, 31.6, "p"], [43.3, 48.4, "p"], [65.2, 54.3, "p"], [67.9, 66.2, "p"], [24.2, 68.2, "p"], [48.8, 72.2, "p"], [41.9, 86.0, "p"], [78.6, 87.9, "p"], [58.0, 21.9, "y"], [53.7, 36.8, "y"], [42.6, 39.3, "y"], [31.7, 45.7, "y"], [71.9, 56.5, "y"], [41.4, 61.5, "y"], [60.5, 73.3, "y"], [85.3, 80.1, "y"], [29.0, 85.2, "y"], [68.3, 83.7, "y"], [16.4, 85.4, "y"], [37.9, 51.8, "l"], [57.5, 57.7, "l"], [42.7, 37.7, "l"], [29.5, 86.5, "l"], [21.7, 65.4, "l"], [68.8, 71.1, "l"], [45.7, 43.5, "l"], [49.9, 31.8, "l"], [57.7, 22.8, "l"], [53.9, 65.8, "l"], [62.9, 76.3, "l"], [37.1, 30.6, "l"], [28.0, 50.5, "l"], [77.1, 74.3, "l"], [32.0, 75.5, "l"], [56.0, 45.4, "l"], [60.4, 38.1, "l"], [72.2, 53.7, "l"], [50.3, 24.5, "l"], [42.9, 56.3, "l"], [37.5, 81.0, "l"], [60.2, 63.6, "l"], [44.8, 79.8, "l"], [90.7, 83.3, "l"], [33.3, 64.8, "l"], [34.9, 46.0, "l"], [26.5, 70.8, "l"], [66.3, 56.5, "l"], [78.7, 85.2, "l"], [39.4, 67.3, "l"]];
 const COL={p:'#e070ff',y:'#ffd84a',r:'#ff4a5a'},FAIRY=['#ffe9a8','#ff6b7a','#7ad0ff','#a8ff9a','#ffb3e6','#fff'];
 $('#tl').innerHTML='<i class="top" style="left:50%;top:7%;--d:2.4s;--dl:0s"></i>'+LT.map(([x,y,k],i)=>{const c=k==='l'?FAIRY[i%FAIRY.length]:COL[k],s=k==='l'?9:15;
   return `<i style="left:${x}%;top:${y}%;--c:${c};--s:${s}px;--d:${(1+Math.random()*1.6).toFixed(2)}s;--dl:-${(Math.random()*2).toFixed(2)}s"></i>`}).join('');
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#dsp').innerHTML=Array.from({length:26},(_,i)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*95}%;font-size:${8+Math.random()*14}px;animation-delay:-${Math.random()*1.4}s;animation-duration:${1+Math.random()*1.2}s">${['✦','✧','★','✦','♥'][i%5]}</i>`).join('');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#tw').innerHTML=Array.from({length:22},(_,i)=>`<i style="left:${55+Math.random()*44}%;top:${4+Math.random()*80}%;font-size:${10+Math.random()*16}px;animation-delay:-${Math.random()*2.2}s">${i%3?'✦':'✧'}</i>`).join('');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#snow').innerHTML=Array.from({length:36},()=>`<i style="left:${Math.random()*100}%;font-size:${8+Math.random()*14}px;animation-duration:${7+Math.random()*10}s;animation-delay:-${Math.random()*15}s">${Math.random()<.5?'❄':'•'}</i>`).join('');

/* ---------- helpers ---------- */
const CFG=window.XIAOWU||{};
const P=[{k:'xz',n:'小赵',b:[7,14],c:'#e63946'},{k:'jz',n:'机智',b:[12,25],c:'#2a9d8f'},{k:'am',n:'阿煤',b:[6,23],c:'#8e44ad'},{k:'lg',n:'老郭',b:[8,19],c:'#e07a1f'}];
const S={profiles:{},wishes:[],posts:[],replies:[],watching:[],plans:[],meets:[],rsvps:[]};
let me=null;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pk=k=>P.find(p=>p.k===k);
const nm=k=>esc(pk(k)?.n||'某人');
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const fmt=t=>{const d=new Date(t);return `${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const daysTo=([m,d])=>{const t=new Date();t.setHours(0,0,0,0);const n=new Date(t.getFullYear(),m-1,d);if(n<t)n.setFullYear(n.getFullYear()+1);return Math.round((n-t)/864e5)};
const safeUrl=u=>(typeof u==='string'&&(/^https:\/\//.test(u)||/^data:image\//.test(u)||/^(img|music)\//.test(u)))?u:'';
const avSrc=k=>safeUrl(S.profiles[k]?.avatar_url)||safeUrl(CFG.avatars?.[k]);
const av=(k,sm)=>{const p=pk(k),c=`av${sm?' sm':''}`;if(!p)return `<span class="${c}" style="background:#bbb">?</span>`;const s=avSrc(k);return s?`<img class="${c}" src="${esc(s)}" alt="${esc(p.n)}">`:`<span class="${c}" style="background:${p.c}">${esc(p.n[0])}</span>`};
const note=(t,f)=>{const n=$('#note');n.style.display=t?'block':'none';n.innerHTML=t?faceSvg(f||'偷笑')+' '+esc(t):''};
const myTz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';

/* 上传前把图片压到最长边 1000px，省空间 */
async function shrink(file){
  if(!file)return null;
  if(!file.type.startsWith('image/'))throw new Error('只能上传图片');
  try{const bmp=await createImageBitmap(file);const k=Math.min(1,1000/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    return await new Promise(r=>c.toBlob(r,'image/jpeg',.85))}catch(e){return file}
}

/* ---------- 数据层：Supabase 或 演示模式 ---------- */
const DEMO=!CFG.supabaseUrl||!CFG.supabaseAnonKey||/YOUR_/.test(CFG.supabaseUrl+CFG.supabaseAnonKey)||!window.supabase;
const TABLES=['profiles','wishes','posts','replies','watching','plans','meets','rsvps'];
let api;
if(!DEMO){
  const sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey);
  const chk=({error})=>{if(error)throw new Error(error.message)};
  api={
    async session(){const {data}=await sb.auth.getSession();const e=data.session?.user?.email||'';return e?e.split('@')[0]:null},
    async login(k,pw){chk(await sb.auth.signInWithPassword({email:`${k}@${CFG.emailDomain}`,password:pw}));return k},
    async logout(){await sb.auth.signOut()},
    async load(t){const r=await sb.from(t).select('*');chk(r);return r.data},
    async ins(t,row){chk(await sb.from(t).insert({...row,persona:me}))},
    async upd(t,key,val,row){chk(await sb.from(t).update(row).eq(key,val))},
    async del(t,id){chk(await sb.from(t).delete().eq('id',id))},
    async rsvp(row){chk(await sb.from('rsvps').upsert({...row,persona:me,updated_at:new Date().toISOString()}))},
    async upload(blob){const path=`${me}/${Date.now()}-${Math.random().toString(36).slice(2,7)}.jpg`;chk(await sb.storage.from('pics').upload(path,blob,{contentType:blob.type||'image/jpeg'}));return sb.storage.from('pics').getPublicUrl(path).data.publicUrl},
    live(cb){sb.channel('xiaowu').on('postgres_changes',{event:'*',schema:'public'},p=>cb(p.table)).subscribe()}
  };
}else{
  const KEY='xiaowu-demo';let mem;
  try{mem=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(!mem){mem={profiles:P.map(p=>({persona:p.k,sig:'',avatar_url:''})),wishes:[],posts:[],replies:[],watching:[],plans:[],meets:[],rsvps:[],who:null}}
  if(!mem.replies)mem.replies=[];
  const put=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
  const now=()=>new Date().toISOString(),id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
  api={
    async session(){return mem.who},
    async login(k){mem.who=k;put();return k},
    async logout(){mem.who=null;put()},
    async load(t){return JSON.parse(JSON.stringify(mem[t]))},
    async ins(t,row){if(t==='wishes'&&mem.wishes.filter(w=>w.persona===me).length>=10)throw new Error('每人最多10项礼物');mem[t].push({id:id(),created_at:now(),...row,persona:me});put()},
    async upd(t,key,val,row){mem[t].forEach(r=>{if(r[key]===val&&r.persona===me)Object.assign(r,row)});put()},
    async del(t,id){mem[t]=mem[t].filter(r=>!(r.id===id&&r.persona===me));if(t==='meets')mem.rsvps=mem.rsvps.filter(r=>r.meet_id!==id);if(t==='posts')mem.replies=mem.replies.filter(r=>r.post_id!==id);put()},
    async rsvp(row){mem.rsvps=mem.rsvps.filter(r=>!(r.meet_id===row.meet_id&&r.persona===me));mem.rsvps.push({...row,persona:me});put()},
    async upload(blob){return await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(blob)})},
    live(){}
  };
}
async function reload(t){
  try{const rows=await api.load(t);
    if(t==='profiles'){S.profiles={};rows.forEach(r=>S.profiles[r.persona]=r)}else S[t]=rows;
    ({profiles:all,wishes:rGifts,posts:rPosts,replies:rPosts,watching:rWatch,plans:()=>{rPlans();rCal()},meets:()=>{rMeets();rCal()},rsvps:rMeets})[t]?.();
  }catch(e){note('读取失败：'+e.message,'流泪')}
}
async function act(fn,okMsg){try{await fn();if(okMsg)note(okMsg,'大笑');return true}catch(e){note('呜呜出错了：'+(e.message||e),'流泪');return false}}

/* ---------- routing ---------- */
function route(){const v=(location.hash||'#home').slice(1);const ok=['home','gifts','meet','me'].includes(v)?v:'home';document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+ok));document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===ok));if(ok==='home'&&typeof refitLists==='function')requestAnimationFrame(refitLists)}
addEventListener('hashchange',route);route();

/* ---------- render ---------- */
const byNew=a=>[...a].sort((x,y)=>Date.parse(y.created_at)-Date.parse(x.created_at));
const delBtn=(r,t)=>r.persona===me?`<button class="lk" data-del="${t}" data-id="${esc(r.id)}">删除</button>`:'';
function rFriends(){
  $('#friends').innerHTML=P.map(p=>{const sig=S.profiles[p.k]?.sig,d=daysTo(p.b);
    return `<div class="fr">${av(p.k)}<div><b>${esc(p.n)}</b> <span class="meta">🎂 ${p.b[0]}月${p.b[1]}日</span><div class="sig">${sig?esc(sig):'这个人很懒，什么都没写~'}</div></div><div class="cd">${d===0?'<strong>今天!</strong>生日快乐':`距生日<strong>${d}</strong>天`}</div></div>`}).join('')+
    `<p class="meta" style="margin:8px 0 0;text-align:center">★ 机智の生日 = 聖誕節，雙倍禮物安排上 ★</p>`;
}
/* 说说、最近在看：固定高度，超出部分往下拉滚动条看 */
function fitEight(box,keep){box.scrollTop=keep||0;box.classList.toggle('scr',box.scrollHeight>box.clientHeight+2)}
function refitLists(){fitEight($('#posts'),$('#posts').scrollTop);fitEight($('#watch'),$('#watch').scrollTop)}
addEventListener('resize',refitLists);
let openR=null;const drafts={};
function rPosts(){
  const fa=document.activeElement,keep=fa&&fa.id&&fa.id.startsWith('ri-')?fa.id:null;
  const keepP=$('#posts').scrollTop;const a=byNew(S.posts).slice(0,300);
  $('#posts').innerHTML=a.length?a.map(p=>{const rs=S.replies.filter(r=>r.post_id===p.id).sort((x,y)=>Date.parse(x.created_at)-Date.parse(y.created_at));
    return `<div class="post">${av(p.persona,1)}<div style="flex:1"><span class="meta"><b style="color:var(--red);font-size:15px">${nm(p.persona)}</b> · ${fmt(p.created_at)}</span><p>${rich(p.text)}</p>
    ${rs.length?`<div class="rpl">${rs.map(r=>`<div><b>${nm(r.persona)}</b>：${rich(r.text)} <span class="meta">${fmt(r.created_at)}</span>${r.persona===me?` <button class="lk" data-del="replies" data-id="${esc(r.id)}">删</button>`:''}</div>`).join('')}</div>`:''}
    <button class="lk" data-ro="${esc(p.id)}">💬 回复${rs.length?'('+rs.length+')':''}</button>${delBtn(p,'posts')}
    ${openR===p.id?`<form class="rf" data-rf="${esc(p.id)}"><input id="ri-${esc(p.id)}" maxlength="150" placeholder="回复${nm(p.persona)}…" required><button type="button" class="emo-btn" data-emo="ri-${esc(p.id)}" aria-label="插入表情">${faceSvg('微笑',20)}</button><button class="btn s">回复</button></form>`:''}
    </div></div>`}).join(''):'<div class="empty">还没有说说，来做第一个发心情的人吧 ゞ</div>';
  fitEight($('#posts'),keepP);
  if(openR){const i=document.getElementById('ri-'+openR);if(i){i.value=drafts[openR]||'';if(keep===i.id){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}}
}
$('#posts').addEventListener('input',e=>{if(e.target.id?.startsWith('ri-'))drafts[e.target.id.slice(3)]=e.target.value});
$('#posts').addEventListener('submit',async e=>{const f=e.target.closest('[data-rf]');if(!f)return;e.preventDefault();const pid=f.dataset.rf,i=f.querySelector('input'),t=i.value.trim();if(!t)return;
  if(await act(()=>api.ins('replies',{post_id:pid,text:t}))){drafts[pid]='';openR=null;reload('replies')}});
const REC={y:['推荐','y','大笑'],n:['不推荐','n','晕'],k:['再看看','k','惊讶']};
function rWatch(){
  const keepW=$('#watch').scrollTop;const a=byNew(S.watching).slice(0,300);
  $('#watch').innerHTML=a.length?a.map(w=>{const r=REC[w.rec]||REC.k;return `<div class="wt">${av(w.persona,1)}<div class="wb"><div class="wl"><b>《${esc(w.title)}》</b><span class="tag ${r[1]}">${r[0]}</span></div><div class="meta">${esc(w.kind.replace(/^\S+\s/,''))} · ${nm(w.persona)}${w.note?'：'+rich(w.note):''}${w.persona===me?` <button class="lk" data-del="watching" data-id="${esc(w.id)}">删</button>`:''}</div></div></div>`}).join(''):'<div class="empty">最近在追什么？挂上来安利一下~</div>';
  fitEight($('#watch'),keepW);
}
function rPlans(){
  const t=today(),a=[...S.plans].sort((x,y)=>x.day<y.day?-1:x.day>y.day?1:Date.parse(x.created_at)-Date.parse(y.created_at));
  $('#plans').innerHTML=a.length?a.map(p=>{const [y,m,d]=p.day.split('-');return `<div class="pl" style="${p.day<t?'opacity:.55':''}"><div class="d">${+m}月<b>${+d}</b>${esc(y)}</div><div><b>${esc(p.title)}</b><div class="meta">${esc(p.note||'')}</div><div class="meta">by ${nm(p.persona)}</div></div>${delBtn(p,'plans')||'<span></span>'}</div>`}).join(''):'<div class="empty">暂无行程。下次约旅游，把每天安排挂在这里 ✈</div>';
}
let gTab='xz',editId=null;
const myWishes=()=>S.wishes.filter(w=>w.persona===me);
/* 收礼地址：自己的可以改，别人的只能看和复制 */
function rAddr(){
  if(document.activeElement&&document.activeElement.id==='addrIn')return;
  const mine=gTab===me,adr=S.profiles[gTab]?.address||'';
  const head=`<h3>${faceSvg('亲亲',20)} ゞ禮物請寄到這裡ヽ <small>${mine?'只有我們4個亾登錄後看得到':nm(gTab)+'の收禮地址'}</small></h3>`;
  $('#addr').innerHTML=mine
    ?head+`<textarea id="addrIn" maxlength="200" placeholder="收件人 / 电话 / 地址 / 邮编，写清楚方便大家寄礼物~"></textarea><div class="row"><span class="meta" id="addrMsg"></span><button type="button" class="btn s" id="addrSave">保存地址</button></div>`
    :head+(adr?`<p>${esc(adr)}</p><div class="row"><span class="meta" id="addrMsg"></span><button type="button" class="btn s g" id="addrCopy">複製地址</button></div>`:`<p class="meta">ta 還沒填地址，快去催一催 (｡•́︿•̀｡)</p>`);
  if(mine)$('#addrIn').value=adr;
}
$('#addr').addEventListener('click',async e=>{
  if(e.target.closest('#addrSave')){$('#addrMsg').textContent='保存中…';
    const v=$('#addrIn').value.trim();
    const ok=await act(()=>api.upd('profiles','persona',me,{address:v,updated_at:new Date().toISOString()}),'收禮地址保存好啦~');
    $('#addrMsg').textContent='';if(ok){$('#addrIn').blur();reload('profiles')}}
  else if(e.target.closest('#addrCopy')){const v=S.profiles[gTab]?.address||'';
    try{await navigator.clipboard.writeText(v);$('#addrMsg').textContent='已複製 ✓'}catch(err){$('#addrMsg').textContent='複製失敗，手動選中文字複製吧'}}
});
function rGifts(){rAddr();
  $('#giftTabs').innerHTML=P.map(p=>`<button type="button" role="tab" aria-selected="${p.k===gTab}" class="${p.k===gTab?'on':''}" data-gt="${p.k}">${av(p.k,1)}${esc(p.n)}${p.k===me?'（我）':''}</button>`).join('');
  const items=[...S.wishes].filter(w=>w.persona===gTab).sort((x,y)=>Date.parse(x.created_at)-Date.parse(y.created_at)),mine=gTab===me;
  $('#giftHead').innerHTML=mine?`<div class="lock">${faceSvg('爱心',18)} 这是你的清单（${items.length}/10），只有你能改哦~</div>`:`<div class="lock">${faceSvg('偷笑',18)} ${nm(gTab)}的清单 · 只能偷看不能改~</div>`;
  $('#giftForm').style.display=mine&&(items.length<10||editId)?'flex':'none';
  $('#gSave').textContent=editId?'保存修改':'加入清单';
  $('#gCancel').style.display=editId?'inline':'none';
  $('#giftList').innerHTML=items.length?items.map((it,i)=>{const src=safeUrl(it.img_url);return `<div class="gi"><span class="n">${i+1}</span>${src?`<img src="${esc(src)}" alt="" loading="lazy">`:`<div class="ph">${px('gift',5)}</div>`}<p>${rich(it.text)}</p>${mine?`<div><button class="lk" data-ge="${esc(it.id)}">修改</button><button class="lk" data-del="wishes" data-id="${esc(it.id)}">删除</button></div>`:''}</div>`}).join(''):`<div class="empty" style="grid-column:1/-1">${mine?'清单空空的，写下你想要的生日礼物吧~':'ta 还没写清单'}</div>`;
}
const ST={y:'参加 ✓',n:'不参加 ✗',m:'待定 ?'};
function rMeets(){
  const now=new Date(),at=m=>new Date(m.day+'T'+String(m.tm).slice(0,5));
  if(!S.meets.length){$('#meets').innerHTML='<div class="empty">还没有组会。惦记谁了就发起一个吧 ✆</div>';return}
  const up=S.meets.filter(m=>at(m)>=now).sort((a,b)=>at(a)-at(b)),past=S.meets.filter(m=>at(m)<now).sort((a,b)=>at(b)-at(a)).slice(0,10);
  $('#meets').innerHTML=[...up,...past].map(m=>{const isPast=at(m)<now,others=P.filter(p=>p.k!==m.persona),rsv={};
    S.rsvps.filter(r=>r.meet_id===m.id).forEach(r=>rsv[r.persona]=r.status);
    const [,mo,d]=m.day.split('-'),cnt=others.filter(p=>rsv[p.k]==='y').length,tz=m.tz&&m.tz!==myTz?`<span class="meta">（${esc(m.tz)} 时间）</span>`:'';
    return `<div class="mt${isPast?' past':''}"><h3>${+mo}月${+d}日 ${esc(String(m.tm).slice(0,5))} ${tz}${isPast?'<span class="meta">（已结束）</span>':''}</h3>
    <div class="meta">${nm(m.persona)} 发起 · ${fmt(m.created_at)} · 已有 ${cnt+1} 人参加</div>
    <p style="margin:6px 0">${m.reason?'「'+rich(m.reason)+'」':'<span class="meta">（没写原因，就是想你们了）</span>'}</p>
    <div class="rs">${others.map(p=>`<span class="rp">${av(p.k,1)}${esc(p.n)}：${rsv[p.k]?ST[rsv[p.k]]:'未回复'}</span>`).join('')}</div>
    ${!isPast&&me&&me!==m.persona?`<div class="mine"><span class="meta">我的回复：</span>${['y','n','m'].map(s=>`<button class="btn s${s==='y'?' g':''}${rsv[me]===s?' on':''}" data-rs="${esc(m.id)}" data-s="${s}">${ST[s]}</button>`).join('')}</div>`:''}
    ${m.persona===me?`<button class="lk" data-del="meets" data-id="${esc(m.id)}">取消这个组会</button>`:''}</div>`}).join('');
}
const QQAV=Array.from({length:48},(_,i)=>`img/avatars/qq/${String(i+1).padStart(2,'0')}.png`);
function rAvGrid(){const cur=S.profiles[me]?.avatar_url;$('#avGrid').innerHTML=QQAV.map((u,i)=>`<button type="button" role="option" aria-selected="${u===cur}" class="${u===cur?'on':''}" data-qav="${u}" title="头像${i+1}"><img src="${u}" alt="头像${i+1}" loading="lazy"></button>`).join('')}
function rMe(){rAvGrid();
  $('#whoTag').textContent=me?`我是：${pk(me).n} ♥${DEMO?'（演示模式）':''}`:'未登录';
  $('#meAv').innerHTML=av(me||'');
  $('#meName').textContent=me?pk(me).n:'未登录';
  $('#meBday').textContent=me?`生日 ${pk(me).b[0]}月${pk(me).b[1]}日`:'';
  const si=$('#sigIn');if(document.activeElement!==si)si.value=S.profiles[me]?.sig||'';
}

/* ---------- 日历 ---------- */
let calY=new Date().getFullYear(),calMo=new Date().getMonth(),calSel=today();
function dayEvents(iso){const [,m,d]=iso.split('-').map(Number),ev=[];
  P.forEach(p=>{if(p.b[0]===m&&p.b[1]===d)ev.push(['🎂',`${p.n}生日`])});
  if(m===12&&d===25)ev.push(['🎄','圣诞节']);
  if(m===12&&d===24)ev.push(['🍎','平安夜']);
  if(m===1&&d===1)ev.push(['✨','元旦']);
  S.meets.filter(x=>x.day===iso).forEach(x=>ev.push(['✆',`${pk(x.persona)?.n||'某人'}约组会 ${String(x.tm).slice(0,5)}`]));
  S.plans.filter(x=>x.day===iso).forEach(x=>ev.push(['✈',x.title]));
  return ev}
function rCal(){
  const first=new Date(calY,calMo,1),start=(first.getDay()+6)%7,days=new Date(calY,calMo+1,0).getDate(),t=today();
  $('#calM').textContent=`${calY}年${calMo+1}月`;
  let h=['一','二','三','四','五','六','日'].map(w=>`<span class="wk">${w}</span>`).join('');
  const cells=Math.ceil((start+days)/7)*7;
  for(let i=0;i<cells;i++){const d=new Date(calY,calMo,i-start+1),iso=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,ev=dayEvents(iso),out=d.getMonth()!==calMo;
    h+=`<button type="button" class="${out?'out ':''}${iso===t?'td ':''}${iso===calSel?'sel':''}" data-cd="${iso}">${d.getDate()}${ev.length?`<span class="mk">${ev.slice(0,2).map(e=>e[0]).join('')}</span>`:''}</button>`}
  $('#cal').innerHTML=h;
  const ev=dayEvents(calSel),[,sm,sd]=calSel.split('-');
  $('#calDay').innerHTML=`<b style="color:var(--red)">${+sm}月${+sd}日</b>`+(ev.length?ev.map(e=>`<div>${e[0]} ${esc(e[1])}</div>`).join(''):' <span class="meta">这天没有安排~</span>');
}
$('#calPrev').addEventListener('click',()=>{calMo--;if(calMo<0){calMo=11;calY--}rCal()});
$('#calNext').addEventListener('click',()=>{calMo++;if(calMo>11){calMo=0;calY++}rCal()});
$('#cal').addEventListener('click',e=>{const b=e.target.closest('[data-cd]');if(!b)return;calSel=b.dataset.cd;rCal()});

function all(){rFriends();rPosts();rWatch();rPlans();rGifts();rMeets();rMe();rCal()}
all();

/* ---------- login ---------- */
let pickK=null;
function showLogin(){
  $('#pick').innerHTML=P.map(p=>`<button type="button" data-pick="${p.k}" class="${p.k===pickK?'on':''}">${av(p.k)}<b>${esc(p.n)}</b></button>`).join('');
  $('#loginMsg').textContent=DEMO?'现在是演示模式（还没连数据库），密码随便填就能进。':'';
  $('#login').classList.add('on');
}
$('#pick').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(!b)return;pickK=b.dataset.pick;showLogin();$('#pw').focus()});
$('#loginForm').addEventListener('submit',async e=>{e.preventDefault();if(!pickK){$('#loginMsg').textContent='先点一下自己的头像~';return}
  $('#loginMsg').textContent='登录中…';
  const auto=autoMusic();
  try{me=await api.login(pickK,$('#pw').value);$('#pw').value='';$('#login').classList.remove('on');gTab=me;await start()}
  catch(err){if(auto)stop();$('#loginMsg').textContent=/invalid/i.test(err.message)?'密码不对哦，再试一次':'登录失败：'+err.message}});
$('#logout').addEventListener('click',async()=>{await api.logout();me=null;location.hash='#home';rMe();showLogin()});

/* ---------- actions ---------- */
$('#postForm').addEventListener('submit',async e=>{e.preventDefault();const t=$('#postText').value.trim();if(!t)return;
  if(await act(()=>api.ins('posts',{text:t}),'发表成功啦~')){$('#postText').value='';reload('posts')}});
$('#watchForm').addEventListener('submit',async e=>{e.preventDefault();const rec=document.querySelector('input[name=rec]:checked').value;
  if(await act(()=>api.ins('watching',{title:$('#wTitle').value.trim(),kind:$('#wKind').value,rec,note:$('#wNote').value.trim()}))){$('#wTitle').value='';$('#wNote').value='';reload('watching')}});
$('#planForm').addEventListener('submit',async e=>{e.preventDefault();
  if(await act(()=>api.ins('plans',{day:$('#pDate').value,title:$('#pTitle').value.trim(),note:$('#pNote').value.trim()}))){$('#pTitle').value='';$('#pNote').value='';reload('plans')}});
$('#meetForm').addEventListener('submit',async e=>{e.preventDefault();
  if(await act(()=>api.ins('meets',{day:$('#mDate').value,tm:$('#mTime').value,tz:myTz,reason:$('#mReason').value.trim()}),'组会已发起，等另外三位回复吧 ✆')){$('#mReason').value='';reload('meets')}});
$('#pDate').value=today();$('#mDate').value=today();

let emoFor=null;
$('#emo').innerHTML=FACES.map(f=>`<button type="button" data-face="${f}" title="${f}">${faceSvg(f,28)}</button>`).join('');
document.addEventListener('click',async e=>{
  if(!e.target.closest('#emo,[data-emo]'))$('#emo').classList.remove('on');
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.del){const t=b.dataset.del;if(await act(()=>api.del(t,b.dataset.id)))reload(t)}
  else if(b.dataset.gt){gTab=b.dataset.gt;editId=null;$('#giftForm').reset();rGifts()}
  else if(b.dataset.ge){const it=S.wishes.find(w=>w.id===b.dataset.ge);if(!it)return;editId=it.id;$('#gText').value=it.text;$('#gImgTip').textContent=it.img_url?'不选新图则保留原图':'图片可选';rGifts();$('#gText').focus()}
  else if(b.dataset.qav){if(!me)return;const u=b.dataset.qav;if(await act(()=>api.upd('profiles','persona',me,{avatar_url:u,updated_at:new Date().toISOString()}),'头像换好啦~'))reload('profiles')}
  else if(b.dataset.ro){openR=openR===b.dataset.ro?null:b.dataset.ro;rPosts();if(openR)document.getElementById('ri-'+openR)?.focus()}
  else if(b.dataset.emo){emoFor=b.dataset.emo;const r=b.getBoundingClientRect(),m=$('#emo');m.classList.add('on');m.style.left=Math.max(6,Math.min(innerWidth-270,r.left))+'px';m.style.top=(r.bottom+6+260>innerHeight?r.top-6-m.offsetHeight:r.bottom+6)+'px'}
  else if(b.dataset.face){const i=document.getElementById(emoFor);if(i){const tok='['+b.dataset.face+']',st=i.selectionStart??i.value.length;i.value=i.value.slice(0,st)+tok+i.value.slice(i.selectionEnd??st);if(i.id.startsWith('ri-'))drafts[i.id.slice(3)]=i.value;i.focus();i.setSelectionRange(st+tok.length,st+tok.length)}$('#emo').classList.remove('on')}
  else if(b.dataset.rs){if(await act(()=>api.rsvp({meet_id:b.dataset.rs,status:b.dataset.s})))reload('rsvps')}
});
$('#gCancel').addEventListener('click',()=>{editId=null;$('#giftForm').reset();$('#gImgTip').textContent='图片可选';rGifts()});
$('#giftForm').addEventListener('submit',async e=>{e.preventDefault();const text=$('#gText').value.trim();if(!text){note('每项礼物都要写文字哦');return}
  if(!editId&&myWishes().length>=10){note('最多10项啦，删掉一个再加吧');return}
  const btn=$('#gSave');btn.disabled=true;$('#gImgTip').textContent='上传中…';
  const ok=await act(async()=>{const blob=await shrink($('#gImg').files[0]);const url=blob?await api.upload(blob):'';
    if(editId){const row={text};if(url)row.img_url=url;await api.upd('wishes','id',editId,row)}else await api.ins('wishes',{text,img_url:url})});
  if(ok){editId=null;$('#giftForm').reset()}
  btn.disabled=false;$('#gImgTip').textContent='图片可选';reload('wishes')});
$('#meForm').addEventListener('submit',async e=>{e.preventDefault();$('#meMsg').textContent='保存中…';
  const ok=await act(async()=>{const blob=await shrink($('#avFile').files[0]);const row={sig:$('#sigIn').value.trim(),updated_at:new Date().toISOString()};if(blob)row.avatar_url=await api.upload(blob);await api.upd('profiles','persona',me,row)});
  $('#meMsg').innerHTML=ok?faceSvg('亲亲',18)+' 保存好啦~':'';if(ok){$('#avFile').value='';reload('profiles')}});

/* ---------- start ---------- */
let started=false;
async function start(){
  rMe();await Promise.all(TABLES.map(reload));
  if(!started){started=true;api.live(t=>reload(t))}
  note(DEMO?'演示模式：数据只存在这台电脑的浏览器里。填好 config.js 里的 Supabase 配置后，四个人就能共享了。':'',DEMO?'酷':undefined);
}
(async()=>{try{me=await api.session()}catch(e){me=null}
  if(me){gTab=me;start();$('#enter').classList.add('on');$('#enterBtn').focus()}else showLogin()})();
/* 已登录的人再次打开：点「進入」的同时开始放歌（浏览器要求先点击才能出声） */
$('#enterBtn').addEventListener('click',()=>{$('#enter').classList.remove('on');autoMusic()});

/* ---------- 8-bit music player ---------- */
/* 只播 config.js 里的歌，从第一首开始循环；列表是空的时候才用自带的 8-bit Jingle Bells 顶上 */
const MY=(CFG.playlist||[]).filter(x=>x&&safeUrl(x.src));
const TRACKS=MY.length?MY:[{t:'Jingle Bells (8-bit)',chip:1}];
/* 自动播放：一打开就试着播；浏览器不让的话，就在第一次点击/按键/触屏时立刻开始。
   只有这次打开网页后自己按了暂停，才不再自动播 */
let userPaused=false,armed=false;
function autoMusic(){if(userPaused||playing)return false;play();return true}
function armFirstTouch(){if(armed)return;armed=true;const go=e=>{if(e.target.closest&&e.target.closest('#mp'))return;['pointerdown','keydown','touchstart'].forEach(t=>removeEventListener(t,go,true));armed=false;autoMusic()};['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,go,true))}
const F={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99};
const JB='E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1 F1 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4'.split(' ').map(s=>[F[s[0]],parseFloat(s.slice(1))]);
let ac=null,playing=false,ti=0,timer=null,audio=null;
const mp=$('#mp');
function chip(){if(!playing||!ac)return;const beat=.27;let t=ac.currentTime+.05;
  JB.forEach(([f,d])=>{[['square',f,.06,.95],['triangle',f/2,.05,.6]].forEach(([type,fr,v,len])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d*beat*len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*beat)});t+=d*beat});
  timer=setTimeout(chip,(t-ac.currentTime)*1000+400)}
function stop(){playing=false;clearTimeout(timer);if(ac){ac.close();ac=null}if(audio)audio.pause();mp.classList.remove('play');$('#mpPlay').textContent='▶'}
function play(){const tr=TRACKS[ti];playing=true;mp.classList.add('play');$('#mpPlay').textContent='❚❚';$('#mpTitle').textContent='♪ 正在播放 · '+tr.t+' ♪';
  if(tr.chip){try{ac=new (window.AudioContext||window.webkitAudioContext)();chip()}catch(e){stop()}}
  else{audio=audio||new Audio();audio.src=tr.src;audio.onended=()=>{stop();ti=(ti+1)%TRACKS.length;play()};audio.play().catch(err=>{stop();if(err&&err.name==='NotAllowedError')armFirstTouch()})}}
$('#mpPlay').addEventListener('click',e=>{e.stopPropagation();userPaused=playing;playing?stop():play()});
$('#mpNext').addEventListener('click',e=>{e.stopPropagation();const was=playing;stop();ti=(ti+1)%TRACKS.length;$('#mpTitle').textContent='♪ '+TRACKS[ti].t;if(was)play()});
autoMusic();
}
