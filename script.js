// ===== কনফিগ: Supabase Project Settings > API থেকে বসান (anon key প্রকাশ্য হতে পারে; service key কখনো নয়) =====
const SB_URL='https://sqbgbqiwswhcbuuhpdig.supabase.co',SB_KEY='sb_publishable_DrMluBd3YC4gZSanZlQPDw_HYbcgHM-';
const db=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,storage:window.localStorage}}),$=s=>document.querySelector(s);
let me,staff,idle,dip;

// ===== হোয়াটসঅ্যাপ লিংক: নিচের লাইনে আপনার WhatsApp নম্বর/গ্রুপ লিংক বসান (যেমন https://wa.me/8801XXXXXXXXX বা https://chat.whatsapp.com/...) =====
const WA_LINK='https://wa.me/message/EVJ7BUFAA5C6P1?src=qr';
// ===== ইউনিক লোডিং আইকন (লোগো + ঘূর্ণায়মান সোনালি/সবুজ রিং) =====
const LD=(t='লোড হচ্ছে…')=>`<div class="ld"><div class="ld-i"><span class="ld-r1"></span><span class="ld-r2"></span><img src="logo.png" alt=""><i class="ld-d"></i></div><p>${t}</p></div>`;
const ldr=(on,t)=>{const o=$('#ldr');if(!o)return;o.hidden=!on;o.innerHTML=on?LD(t):''};
// ===== সময়ভিত্তিক সম্বোধন (লগইনের পর ১ সেকেন্ড) =====
const GI={
 morning:['Good Morning','<svg viewBox="0 0 80 80"><g class="g-ray" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"><path d="M40 8v8M12 40h8M60 40h8M20 20l6 6M60 20l-6 6"/></g><path d="M16 56a24 24 0 0 1 48 0z" fill="#fbbf24"/><path d="M6 60h68M14 68h52" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></svg>','#fff7e0'],
 afternoon:['Good Afternoon','<svg viewBox="0 0 80 80"><g class="g-ray" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"><path d="M40 6v9M40 65v9M6 40h9M65 40h9M16 16l6 6M58 58l6 6M64 16l-6 6M22 58l-6 6"/></g><circle cx="40" cy="40" r="15" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/></svg>','#fffbe0'],
 evening:['Good Evening','<svg viewBox="0 0 80 80"><path d="M14 54a26 26 0 0 1 52 0z" fill="#fb7185" class="g-pulse"/><path d="M6 58h68M16 66h48" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/><path d="M40 14v8M18 24l5 5M62 24l-5 5" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></svg>','#fff0ea'],
 night:['Good Night','<svg viewBox="0 0 80 80"><path d="M56 48A24 24 0 0 1 30 12a28 28 0 1 0 34 38 24 24 0 0 1-8-2z" fill="#fde68a" class="g-pulse"/><g fill="#fde68a" class="g-tw"><circle cx="58" cy="18" r="2.5"/><circle cx="68" cy="34" r="2"/><circle cx="48" cy="10" r="1.8"/></g></svg>','#1b2559','#fff']};
const greetKey=()=>{const h=+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hour12:false,timeZone:'Asia/Dhaka'}).format(new Date())%24;return h>=5&&h<12?'morning':h>=12&&h<16?'afternoon':h>=16&&h<20?'evening':'night'};
const showGreet=()=>new Promise(r=>{const g=GI[greetKey()],o=$('#greet');o.style.setProperty('--gb',g[2]);o.style.setProperty('--gt',g[3]||'#14532d');o.innerHTML=`<div class="g-card"><div class="g-ic">${g[1]}</div><h2>${g[0]}</h2></div>`;o.classList.remove('out');o.hidden=false;
 setTimeout(()=>{o.classList.add('out');setTimeout(()=>{o.hidden=true;o.innerHTML='';r()},350)},1000)});
// ===== ডিজিটাল ঘড়ি: সময় + বাংলা (বঙ্গাব্দ, বাংলাদেশ সংশোধিত) ও ইংরেজি তারিখ =====
const BD=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]),BM=['বৈশাখ','জ্যৈষ্ঠ','আষাঢ়','শ্রাবণ','ভাদ্র','আশ্বিন','কার্তিক','অগ্রহায়ণ','পৌষ','মাঘ','ফাল্গুন','চৈত্র'];
const BS=[[3,14],[4,15],[5,15],[6,16],[7,16],[8,16],[9,16],[10,15],[11,15],[0,14],[1,13],[2,15]]; // [ইংরেজি মাস(0-১১), দিন] — প্রতিটি বাংলা মাসের শুরু
const banglaDate=(y,m,d)=>{const cur=Date.UTC(y,m,d);let best=-1,bs=0;for(const yr of[y-1,y])BS.forEach(([mm,dd],k)=>{const t=Date.UTC(yr,mm,dd);if(t<=cur&&t>=bs){bs=t;best=k}});
 return BD(Math.round((cur-bs)/864e5)+1)+' '+BM[best]+' '+BD((m>3||(m==3&&d>=14))?y-593:y-594)};
function tick(){const n=new Date(),P=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dhaka',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).formatToParts(n).map(p=>[p.type,p.value]));
 const y=+P.year,m=+P.month-1,d=+P.day;$('#clk-t').textContent=`${P.hour}:${P.minute}:${P.second} ${P.dayPeriod.toUpperCase()}`;
 $('#clk-b').textContent=banglaDate(y,m,d);$('#clk-e').textContent=new Date(Date.UTC(y,m,d)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',weekday:'short',timeZone:'UTC'})}
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tk=n=>'৳ '+Number(n||0).toLocaleString('bn-BD',{maximumFractionDigits:2});
const dt=d=>d?d.slice(0,10).split('-').reverse().join('-'):'';
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Dhaka'});
const TY={saving_deposit:'মাসিক সঞ্চয়',extra_deposit:'অতিরিক্ত সঞ্চয়',special_deposit:'বিশেষ সঞ্চয়',withdrawal:'উত্তোলন',loan_disbursement:'ঋণ বিতরণ',loan_repayment:'কিস্তি আদায়',income:'আয়',expense:'ব্যয়',transfer_out:'স্থানান্তর (বহির্গমন)',transfer_in:'স্থানান্তর (আগমন)'};
const IN=['saving_deposit','extra_deposit','special_deposit','loan_repayment','income','transfer_in'];
const toast=(m,er)=>{const d=document.createElement('div');d.textContent=m;if(er)d.className='er';$('#toast').append(d);setTimeout(()=>d.remove(),4500)};
const ck=r=>{if(r.error)throw new Error(r.error.message);return r.data};
const tbl=(h,r)=>`<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${h.length}">কোনো তথ্য নেই</td></tr>`}</table></div>`;
const opts=(a,v,l)=>a.map(x=>`<option value="${x[v]}">${e(typeof l=='function'?l(x):x[l])}</option>`).join('');
const mOpts=async()=>{const r=ck(await db.from('members').select('id,member_no,full_name').eq('status','active').order('member_no'));if(!r.length)throw new Error('কোনো সক্রিয় সদস্য নেই। আগে "সদস্য ব্যবস্থাপনা" থেকে সদস্য যোগ করুন।');return opts(r,'id',m=>m.member_no+' - '+m.full_name)};
const aOpts=async()=>{const r=ck(await db.from('accounts').select('id,name').eq('is_active',true));if(!r.length)throw new Error('কোনো হিসাব নেই। আগে "ক্যাশ ও ব্যাংক" পেজ থেকে হিসাব (যেমন নগদ) যোগ করুন।');return opts(r,'id','name')};
const FH={};document.addEventListener('submit',ev=>{const h=FH[ev.target.id];if(h){ev.preventDefault();h(ev)}});
function form(id,fields,btn,fn){let k=crypto.randomUUID();
 const h=`<form id="${id}" class="card">${fields.map(([n,l,t,o])=>`<label>${l}${t=='select'?`<select name="${n}" required>${o}</select>`:t=='area'?`<textarea name="${n}"></textarea>`:`<input name="${n}" type="${t}" ${t=='number'?'step="0.01" min="0"':''} ${t=='date'?`value="${today()}"`:''} ${o==='opt'?'':'required'}>`}</label>`).join('')}<button class="btn">${btn}</button></form>`;
 FH[id]=async ev=>{const b=ev.target.querySelector('button');b.disabled=true;
  try{if(!navigator.onLine)throw new Error('ইন্টারনেট নেই; লেনদেন সার্ভারে সংরক্ষিত হয়নি');await fn(Object.fromEntries(new FormData(ev.target)),k);k=crypto.randomUUID();ev.target.reset()}catch(x){toast(x.message,1)}b.disabled=false};return h}
async function addTxn(r,k){const t=ck(await db.from('transactions').insert({...r,idem_key:k,created_by:me.id}).select('*,members(full_name,member_no)').single());
 if(t.status=='pending')toast('উত্তোলন অনুমোদনের অপেক্ষায়');else toast('সংরক্ষিত হয়েছে');receipt(t);go(cur)}
function receipt(t){const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="card pr"><h2 style="text-align:center;color:#14532d;margin:0">প্রবাসী ঐক্য সমবায় সমিতি</h2><p style="text-align:center">ঐক্যে সঞ্চয়, বিশ্বাসে সমৃদ্ধি।</p><hr>
<p>রসিদ নং: <b>${e(t.receipt_no)}</b><br>তারিখ: ${dt(t.txn_date)}<br>সদস্য: ${e(t.members?.full_name||'-')} (আইডি: ${t.members?.member_no??'-'})<br>ধরন: ${TY[t.type]}<br>পরিমাণ: <b>${tk(t.amount)}</b><br>স্থিতি: ${t.status=='approved'?'অনুমোদিত':'অনুমোদনের অপেক্ষায়'}<br>গ্রহণকারী: ${e(me.username)}<br>অনুমোদনকারী: ${t.approved_by?e(me.username):'-'}</p>
${dlBtns('receipt-'+fnm(t.receipt_no),360)}</div>`}
const MENU=[['dash','ড্যাশবোর্ড',0],['memberPay','সঞ্চয়/কিস্তি জমা',0],['memberLoan','ঋণের আবেদন',0],['memberWd','উত্তোলনের আবেদন',0],['payApprove','জমা অনুমোদন',1],['mem','সদস্য ব্যবস্থাপনা',1],['sav','সঞ্চয় ব্যবস্থাপনা',1],['wd','উত্তোলন',1],['loan','ঋণ ব্যবস্থাপনা',1],['inex','আয়-ব্যয়',1],['cash','ক্যাশ ও ব্যাংক',1],['rep','রিপোর্ট',1],['notice','নোটিশ',1]];
const safeU=u=>/^https?:\/\//i.test(u||'')?u:'';
const nc=(n,del)=>{const im=safeU(n.image_url),ln=safeU(n.link_url),hd=(n.title||'').trim();return `<div class="notice-pin${n.is_important?' imp':''}">${hd?`<b>${n.is_important?'📌 ':''}${e(hd)}</b> `:n.is_important?'<b>📌</b> ':''}<small>(${dt(n.published_on)})</small>${n.body?`<br>${e(n.body)}`:''}${im?`<a href="${e(im)}" target="_blank" rel="noopener"><img class="n-img" src="${e(im)}" alt="" loading="lazy"></a>`:''}${ln?`<div><a class="n-link" href="${e(ln)}" target="_blank" rel="noopener noreferrer">🔗 লিংক খুলুন</a></div>`:''}${del?`<div style="margin-top:8px"><button class="btn sm alt" onclick="delNotice('${n.id}')">🗑 মুছুন</button></div>`:''}</div>`};
// নোটিশ: সর্বশেষটি আগে (নতুন→পুরোনো); ড্যাশবোর্ডে সর্বোচ্চ ৩টি সাইড-স্লাইডে, বাকিগুলো All Notice-এ
const nq=async lim=>{const b=()=>db.from('notices').select('*').order('published_on',{ascending:false});let a=b().order('created_at',{ascending:false});if(lim)a=a.limit(lim);let r=await a;if(r.error){a=b();if(lim)a=a.limit(lim);r=await a}return ck(r)};
let nslT;
const nb=N=>{N=(N||[]).slice(0,3);if(!N.length)return'';setTimeout(nslInit,0);return `<h3 class="sec nbh">📢 সর্বশেষ নোটিশ <a class="allnt" onclick="go('notice')">All Notice →</a></h3><div class="nsl"><div class="nsl-t" id="nslt">${N.map(n=>`<div class="nsl-s">${nc(n)}</div>`).join('')}</div>${N.length>1?`<button type="button" class="nsl-b l" aria-label="আগের নোটিশ" onclick="nslGo(-1)">‹</button><button type="button" class="nsl-b r" aria-label="পরের নোটিশ" onclick="nslGo(1)">›</button><div class="nsl-d" id="nsld">${N.map((_,k)=>`<i class="${k?'':'on'}" onclick="nslTo(${k})"></i>`).join('')}</div>`:''}</div>`};
const nslIdx=()=>{const t=$('#nslt');return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0};
window.nslTo=k=>{const t=$('#nslt');if(t)t.scrollTo({left:k*t.clientWidth,behavior:'smooth'})};
window.nslGo=d=>{const t=$('#nslt');if(!t)return;const n=t.children.length;nslTo((nslIdx()+d+n)%n)};
function nslInit(){clearInterval(nslT);const t=$('#nslt');if(!t)return;let hold=false;const dots=()=>{const k=nslIdx();document.querySelectorAll('#nsld i').forEach((x,m)=>x.classList.toggle('on',m==k))};
 t.addEventListener('scroll',dots,{passive:true});['mouseenter','touchstart'].forEach(v=>t.addEventListener(v,()=>{hold=true},{passive:true}));['mouseleave','touchend'].forEach(v=>t.addEventListener(v,()=>setTimeout(()=>{hold=false},4000),{passive:true}));
 if(t.children.length>1)nslT=setInterval(()=>{if(!$('#nslt')){clearInterval(nslT);return}if(!hold&&!document.hidden)nslGo(1)},5000)}
const IC={'মোট জমা':['⬇','#15803d'],'মোট উত্তোলন':['⬆','#c2410c'],'মোট সঞ্চয়':['💰','#0f766e'],'মোট ঋণ':['🏦','#7c3aed'],'চলমান ঋণ':['🔄','#2563eb'],'বকেয়া ঋণ':['⏳','#b91c1c'],'আসন্ন কিস্তি':['📅','#b45309'],'মোট সদস্য':['👥','#0369a1'],'সক্রিয় সদস্য':['✅','#15803d'],'ঋণ বিতরণ':['📤','#7c3aed'],'ঋণ আদায়':['📥','#0f766e'],'নগদ ব্যালেন্স':['💵','#14532d'],'চলতি মাসের আয়':['📈','#15803d'],'চলতি মাসের ব্যয়':['📉','#c2410c']};
function dg(c,hero,title,sub,extra){const P=c.map(x=>x.split('|')),H=P.find(x=>x[0]==hero)||P[0],R=P.filter(x=>x!==H);
 return `<section class="hero"><div class="hero-t"><small>${sub}</small><h2>${title}</h2></div><div class="hero-n"><span>${H[0]}</span><b>${H[1]}</b></div></section>${extra||''}<div class="tiles">${R.map(([a,b])=>{const i=IC[a]||['•','#14532d'];return`<div class="tile" style="--c:${i[1]};--cl:${i[1]}1f"><i>${i[0]}</i><span>${a}</span><b>${b}</b></div>`}).join('')}</div>`}
async function setUser(){let url='',nm=me.username||'?';if(staff)url='icons/icon-512.png';else if(me.member_id){try{const r=await db.from('members').select('photo_url,full_name').eq('id',me.member_id).single();if(r.data){url=r.data.photo_url||'';nm=r.data.full_name||nm}}catch(_){}}
 const ini=e(String(nm).trim().slice(0,1).toUpperCase()),img=url?`<img src="${e(url)}" alt="" onerror="this.remove()">`:'';
 $('#ub').innerHTML=`<span>${ini}</span>${img}`;
 $('#ud').innerHTML=`<div class="uinfo"><b>${e(nm)}</b><small>${{super_admin:'Super Admin',accountant:'হিসাবরক্ষক',member:'সাধারণ সদস্য'}[me.role]||''}</small></div>`+`<a onclick="go('profile');$('#ud').hidden=true">👤 প্রোফাইল</a>`+`<a class="lo" onclick="out()">⎋ লগআউট</a>`}
const NC={dash:'#14532d',memberPay:'#0891b2',memberLoan:'#7c3aed',memberWd:'#ea580c',payApprove:'#16a34a',mem:'#2563eb',sav:'#d97706',wd:'#ea580c',loan:'#9333ea',inex:'#0d9488',cash:'#ca8a04',rep:'#db2777',notice:'#e11d48'};
const BT=[['dash','ড্যাশবোর্ড','🏠','#14532d'],['memberPay','সঞ্চয়/কিস্তি জমা','💳','#0891b2'],['memberLoan','ঋণের আবেদন','📝','#7c3aed'],['memberWd','উত্তোলন','🏧','#ea580c'],['profile','প্রোফাইল','👤','#db2777']];
const NI={dash:'🏠',memberPay:'💳',memberLoan:'📝',memberWd:'🏧',payApprove:'✅',mem:'👥',sav:'💰',wd:'🏧',loan:'🏦',inex:'📊',cash:'💵',rep:'📑',notice:'📢'};
const REQK=['payApprove','loan','wd'],BID={payApprove:[],loan:[],wd:[]};
const seenGet=k=>{try{return JSON.parse(localStorage.getItem('seen_'+me.id+'_'+k)||'[]')}catch(_){return[]}};
const seenSet=(k,a)=>{try{localStorage.setItem('seen_'+me.id+'_'+k,JSON.stringify(a))}catch(_){}};
async function refreshBadges(mark){if(!staff)return;try{
 const P=await db.from('transactions').select('id').in('type',['saving_deposit','loan_repayment']).eq('status','pending'),L=await db.from('loans').select('id').eq('status','applied'),W=await db.from('transactions').select('id').eq('type','withdrawal').eq('status','pending');
 BID.payApprove=(P.data||[]).map(x=>x.id);BID.loan=(L.data||[]).map(x=>x.id);BID.wd=(W.data||[]).map(x=>x.id);
 let tot=0;REQK.forEach(k=>{if(mark===k)seenSet(k,BID[k]);const sn=new Set(seenGet(k)),n=BID[k].filter(id=>!sn.has(id)).length;tot+=n;
  const b=document.querySelector(`nav a[data-v="${k}"] .bdg`);if(b){b.hidden=!n;b.textContent=n>99?'99+':n.toLocaleString('bn-BD')}});
 $('#mb').classList.toggle('has',tot>0)}catch(_){}}
let cur='dash';
async function go(v){cur=v;$('#nav').classList.remove('open');document.querySelectorAll('nav a,#bnav a').forEach(a=>a.classList.toggle('on',a.dataset.v==(v=='profileEdit'?'profile':v)));$('#main').innerHTML=LD();
 try{$('#main').innerHTML=await V[v]();}catch(x){$('#main').innerHTML='';toast(x.message,1)}
 if(staff)refreshBadges(REQK.includes(v)?v:null)}
const V={
async dash(){
 if(!staff){
  if(!me.member_id)return `<div class="card"><b>প্রোফাইল সংযুক্ত হয়নি</b><p>অ্যাডমিনের সঙ্গে যোগাযোগ করুন।</p></div>`;
  const T=ck(await db.from('transactions').select('*,members(full_name)').eq('member_id',me.member_id).eq('status','approved').order('created_at',{ascending:false}));
  const L=ck(await db.from('loans').select('*').eq('member_id',me.member_id).in('status',['approved','disbursed','running','completed'])),N=await nq(3);
  const ids=L.map(x=>x.id),I=ids.length?ck(await db.from('loan_installments').select('*').in('loan_id',ids).order('due_date')):[];
  const dep=T.filter(x=>['saving_deposit','extra_deposit','special_deposit'].includes(x.type)).reduce((a,x)=>a+Number(x.amount),0),wd=T.filter(x=>x.type==='withdrawal').reduce((a,x)=>a+Number(x.amount),0);
  const paid=id=>T.filter(x=>x.type==='loan_repayment'&&x.loan_id===id).reduce((a,x)=>a+Number(x.amount),0), total=L.reduce((a,x)=>a+Number(x.principal||0),0),running=L.filter(x=>x.status==='running');
  const outstanding=L.filter(x=>['approved','disbursed','running'].includes(x.status)).reduce((a,x)=>a+Math.max(Number(x.total_payable||0)-paid(x.id),0),0),next=I.find(x=>x.due_date>=today()&&Number(x.amount_due||0)>0);
  const c=[`মোট জমা|${tk(dep)}`,`মোট উত্তোলন|${tk(wd)}`,`মোট সঞ্চয়|${tk(dep-wd)}`,`মোট ঋণ|${tk(total)}`,`চলমান ঋণ|${tk(running.reduce((a,x)=>a+Number(x.principal||0),0))}`,`বকেয়া ঋণ|${tk(outstanding)}`,`আসন্ন কিস্তি|${next?`${dt(next.due_date)} (${tk(next.amount_due)})`:'নেই'}`];
  return dg(c,'মোট সঞ্চয়',`স্বাগতম, ${e(me.username||'সদস্য')}`,'আপনার ব্যক্তিগত হিসাবের সারাংশ',nb(N))+`<h3>সাম্প্রতিক নিজের লেনদেন</h3>${txTbl(T.slice(0,10))}`;
 }
 const T=ck(await db.from('transactions').select('*,members(full_name)').eq('status','approved').order('created_at',{ascending:false}));
 const s=t=>T.filter(x=>[].concat(t).includes(x.type)).reduce((a,x)=>a+Number(x.amount),0),dep=s(['saving_deposit','extra_deposit','special_deposit']),wd=s('withdrawal'),mo=today().slice(0,7),ms=t=>T.filter(x=>x.type==t&&x.txn_date.startsWith(mo)).reduce((a,x)=>a+Number(x.amount),0);
 let c=[`মোট জমা|${tk(dep)}`,`মোট উত্তোলন|${tk(wd)}`,`মোট সঞ্চয়|${tk(dep-wd)}`];
 const M=ck(await db.from('members').select('status')),L=ck(await db.from('loans').select('total_payable,status')),B=ck(await db.from('account_balances').select('balance')),dis=s('loan_disbursement'),rep=s('loan_repayment'),due=L.filter(l=>['running','completed'].includes(l.status)).reduce((a,l)=>a+Number(l.total_payable),0)-rep;
 c=[`মোট সদস্য|${M.length}`,`সক্রিয় সদস্য|${M.filter(x=>x.status=='active').length}`,...c,`ঋণ বিতরণ|${tk(dis)}`,`ঋণ আদায়|${tk(rep)}`,`বকেয়া ঋণ|${tk(Math.max(due,0))}`,`নগদ ব্যালেন্স|${tk(B.reduce((a,x)=>a+Number(x.balance),0))}`,`চলতি মাসের আয়|${tk(ms('income'))}`,`চলতি মাসের ব্যয়|${tk(ms('expense'))}`];
 const N=await nq(3);
 return dg(c,'নগদ ব্যালেন্স','অ্যাডমিন ড্যাশবোর্ড','সমিতির সার্বিক আর্থিক চিত্র',nb(N)+await msDash())+`<h3>সাম্প্রতিক ১০টি লেনদেন</h3>${txTbl(T.slice(0,10))}`},
 async pm(){
  if(!me.member_id)return `<div class="card"><b>প্রোফাইল পাওয়া যায়নি</b><p>অ্যাডমিনের কাছে আপনার সদস্য রেকর্ড সংযুক্ত করতে বলুন।</p></div>`;
  const m=ck(await db.from('members').select('*').eq('id',me.member_id).single());
  const photo=m.photo_url?`<div class="profile-photo-wrap"><img class="avatar" src="${e(m.photo_url)}${m.photo_url.includes('?')?'&':'?'}v=${Date.now()}" alt="প্রোফাইল ছবি" onerror="this.style.display='none';this.nextElementSibling.hidden=false"><div class="avatar placeholder" hidden>ছবি</div></div>`:`<div class="profile-photo-wrap"><div class="avatar placeholder">${e((m.full_name||'?').slice(0,1))}</div></div>`;
  const row=(label,val)=>`<div class="profile-row"><span>${label}</span><b>${e(val||'—')}</b></div>`;
  const val=(x)=>e(x||'');
  return `<div class="card profile-card">${photo}<h2>${e(m.full_name)}</h2><p>সদস্য নং: <b>${e(m.member_no)}</b></p><div class="profile-grid">${row('মোবাইল',m.mobile)}${row('ইমেইল',m.email)}${row('পিতার নাম',m.father_name)}${row('মাতার নাম',m.mother_name)}${row('বর্তমান ঠিকানা',m.present_address)}${row('স্থায়ী ঠিকানা',m.permanent_address)}${row('পেশা',m.occupation)}${row('প্রবাসের দেশ',m.abroad_country)}${row('কর্মস্থল',m.workplace)}${row('যোগদানের তারিখ',dt(m.join_date))}${row('মাসিক সঞ্চয়',tk(m.monthly_saving))}</div><div style="margin-top:12px"><button class="btn" onclick="go('profileEdit')">✏️ সম্পাদনা</button></div></div>`},
async mem(){const M=ck(await db.from('members').select('*').order('member_no')),T=ck(await db.from('transactions').select('member_id,type,amount').eq('status','approved'));
 const bal=id=>T.filter(t=>t.member_id==id).reduce((a,t)=>a+(t.type=='withdrawal'?-t.amount:['saving_deposit','extra_deposit','special_deposit'].includes(t.type)?+t.amount:0),0);
 const f=me.role=='super_admin'?form('mf',[['full_name','পূর্ণ নাম','text'],['father_name','পিতার নাম','text','opt'],['mother_name','মাতার নাম','text','opt'],['mobile','মোবাইল নম্বর','tel'],['email','ইমেইল (ঐচ্ছিক)','email','opt'],['nid','জাতীয় পরিচয়পত্র নং','text','opt'],['present_address','বর্তমান ঠিকানা','text','opt'],['permanent_address','স্থায়ী ঠিকানা','text','opt'],['occupation','পেশা','text','opt'],['abroad_country','প্রবাসের দেশ','text','opt'],['workplace','কর্মস্থল','text','opt'],['join_date','যোগদানের তারিখ','date'],['monthly_saving','মাসিক সঞ্চয় (৳)','number']],'সদস্য যোগ করুন',async d=>{Object.keys(d).forEach(k=>d[k]===''&&delete d[k]);ck(await db.from('members').insert({...d,created_by:me.id}));$('#modal').hidden=true;toast('সদস্য যোগ হয়েছে');go('mem')}):'';
 window.addMemberForm=f;
 window.memList=()=>{const q=($('#q')?$('#q').value:'').trim(),R=M.filter(m=>!q||[m.member_no,m.full_name,m.mobile,m.occupation].join(' ').includes(q)),ac=R.filter(m=>m.status=='active').length;
 $('#modal').hidden=false;$('#modal').innerHTML=`<div class="card pr" style="max-width:1000px"><h2 style="text-align:center;color:#14532d;margin:0">প্রবাসী ঐক্য সমবায় সমিতি</h2><p style="text-align:center;margin:2px 0">সদস্য তালিকা — ${dt(today())}</p><p><small>মোট ${BD(R.length)} জন | সক্রিয় ${BD(ac)} জন | নিষ্ক্রিয় ${BD(R.length-ac)} জন</small></p>${tbl(['আইডি','নাম','মোবাইল','পেশা','মাসিক সঞ্চয়','মোট সঞ্চয়','অবস্থা'],R.map(m=>[m.member_no,e(m.full_name),e(m.mobile),e(m.occupation),tk(m.monthly_saving),tk(bal(m.id)),m.status=='active'?'সক্রিয়':'নিষ্ক্রিয়']))}${dlBtns('members-list-'+today(),900,1)}</div>`};
 const addBtn=`<div style="margin-bottom:12px;display:flex;gap:8px;flex-wrap:wrap">${f?`<button class="btn" onclick="addMember()">➕ সদস্য যোগ করুন</button>`:''}<button class="btn alt" onclick="memList()">🖨 তালিকা প্রিন্ট / PDF / JPG</button></div>`;
 return `${addBtn}<input id="q" placeholder="সদস্য খুঁজুন…" oninput="document.querySelectorAll('#mt tr+tr').forEach(r=>r.hidden=!r.textContent.includes(this.value))"><br><br><div id="mt">${tbl(['আইডি','নাম','মোবাইল','পেশা','মাসিক','সঞ্চয়','অবস্থা','স্টেটমেন্ট'],M.map(m=>[m.member_no,e(m.full_name),e(m.mobile),e(m.occupation),tk(m.monthly_saving),tk(bal(m.id)),m.status=='active'?'সক্রিয়':'নিষ্ক্রিয়',`<button class="btn sm" onclick="memberView('${m.id}')">View</button>`]))}</div>`},



async payApprove(){
 if(!staff)return `<div class="card">অনুমতি নেই</div>`;
 const P=ck(await db.from('transactions').select('*,members(full_name,member_no)').in('type',['saving_deposit','loan_repayment']).eq('status','pending').order('created_at',{ascending:false}));
 const kind=t=>t.type==='saving_deposit'?'সঞ্চয় জমা':'ঋণের কিস্তি';
 return `<div class="card"><b>সদস্যের জমা অনুমোদন</b><p>Approve করলে ওই লেনদেন সদস্যের সঞ্চয়/ঋণের হিসাবে গণনা হবে। Reject করলে হিসাব পরিবর্তন হবে না।</p></div>${tbl(['তারিখ','সদস্য','ধরন','ট্রানজেকশন আইডি','পরিমাণ','জমার মাধ্যম','অ্যাকশন'],P.map(t=>[dt(t.txn_date),e(t.members?.full_name||'-')+' ('+e(t.members?.member_no||'-')+')',kind(t),e(t.ref_no),tk(t.amount),e(t.account_id||'-'),`<button class="btn sm" onclick="approveMemberPayment('${t.id}')">Approve</button> <button class="btn sm alt" onclick="rejectMemberPayment('${t.id}')">Reject</button>`]))}`;
},
async memberPay(){
 if(!me.member_id)return `<div class="card">প্রোফাইল সংযুক্ত হয়নি।</div>`;
 const L=ck(await db.from('loans').select('*').eq('member_id',me.member_id).in('status',['running','approved','disbursed']).order('created_at',{ascending:false}));
 const ao=await aOpts();
 const loanOpts=opts(L,'id',l=>`#${l.loan_no} — বকেয়া ${tk(l.total_payable)}`);
 const savings=form('mspay',[['ref_no','ট্রানজেকশন আইডি','text'],['amount','পরিমাণ (৳)','number'],['txn_date','তারিখ','date'],['account_id','জমার মাধ্যম','select',ao]],'সঞ্চয় জমা সাবমিট',async(d,k)=>{await addTxn({...d,type:'saving_deposit',member_id:me.member_id,status:'pending'},k);toast('এডমিন অনুমোদনের অপেক্ষায় আছে')});
 const repayment=L.length?form('mlpay',[['loan_id','ঋণ','select',loanOpts],['ref_no','ট্রানজেকশন আইডি','text'],['amount','কিস্তির পরিমাণ (৳)','number'],['txn_date','তারিখ','date'],['account_id','জমার মাধ্যম','select',ao]],'কিস্তি জমা সাবমিট',async(d,k)=>{await addTxn({...d,type:'loan_repayment',member_id:me.member_id,status:'pending'},k);toast('কিস্তি এডমিন অনুমোদনের অপেক্ষায় আছে')}):`<div class="card">আপনার কোনো চলমান ঋণ নেই।</div>`;
 const P=ck(await db.from('transactions').select('*').eq('member_id',me.member_id).in('type',['saving_deposit','loan_repayment']).order('created_at',{ascending:false}).limit(10));
 return `<div class="card"><b>সঞ্চয় বা কিস্তি জমা</b><p>তথ্য সাবমিট করার পর এডমিন অনুমোদন করলে হিসাব আপডেট হবে।</p></div>${savings}${repayment}<h3>আপনার জমা দেওয়া অনুরোধ</h3>${tbl(['তারিখ','ধরন','ট্রানজেকশন আইডি','পরিমাণ','অবস্থা'],P.map(x=>[dt(x.txn_date),TY[x.type],e(x.ref_no),tk(x.amount),x.status==='approved'?'অনুমোদিত':x.status==='rejected'?'বাতিল':'অপেক্ষমাণ']))}`;
},
async memberLoan(){
 if(!me.member_id)return `<div class="card">প্রোফাইল সংযুক্ত হয়নি।</div>`;
 const f=form('mloan',[['principal','ঋণের পরিমাণ (৳)','number'],['purpose','ঋণের উদ্দেশ্য','text'],['term','মেয়াদ (মাস)','number'],['rate','বার্ষিক মুনাফার হার (%)','number']], 'ঋণের আবেদন সাবমিট',async d=>{const p=+d.principal,n=Math.round(d.term),rate=+d.rate;if(!p||!n)throw new Error('ঋণের পরিমাণ ও মেয়াদ দিন');const total=Math.round(p*(1+rate/100*n/12)),inst=Math.ceil(total/n);ck(await db.from('loans').insert({member_id:me.member_id,principal:p,purpose:d.purpose,term_months:n,interest_rate:rate,total_payable:total,monthly_installment:inst,status:'applied',created_by:me.id}));toast('ঋণের আবেদন এডমিনের কাছে পাঠানো হয়েছে');go('memberLoan')});
 const L=ck(await db.from('loans').select('*').eq('member_id',me.member_id).order('created_at',{ascending:false}));
 return `<div class="card"><b>ঋণের আবেদন</b><p>এডমিন অনুমোদন ও বিতরণ করার পর ঋণের টাকা আপনার হিসাবে লেনদেন হিসেবে দেখা যাবে।</p></div>${f}<h3>আপনার ঋণের আবেদন</h3>${tbl(['ঋণ নং','আবেদনের তারিখ','পরিমাণ','মেয়াদ','কিস্তি','অবস্থা'],L.map(l=>[e(l.loan_no),dt(l.created_at),tk(l.principal),`${l.term_months} মাস`,tk(l.monthly_installment),e({applied:'অপেক্ষমাণ',approved:'অনুমোদিত',disbursed:'বিতরণাধীন',running:'চলমান',completed:'পরিশোধিত',cancelled:'বাতিল'}[l.status]||l.status)]))}`;
},
async memberWd(){
  if(!me.member_id)return `<div class="card">প্রোফাইল সংযুক্ত হয়নি।</div>`;
  const[S,ao,H]=await Promise.all([memAvail(me.member_id),aOpts(),db.from('transactions').select('*,accounts(name)').eq('member_id',me.member_id).eq('type','withdrawal').order('created_at',{ascending:false}).limit(30)]),hist=ck(H);
  const f=form('mwd',[['amount','উত্তোলনের পরিমাণ (৳)','number'],['account_id','টাকা পাওয়ার মাধ্যম','select',ao],['note','কারণ / পরিশোধের তথ্য (যেমন বিকাশ নম্বর)','text','opt']],'উত্তোলনের আবেদন জমা দিন',async(d,k)=>{const amt=Number(d.amount);if(!(amt>0))throw new Error('সঠিক পরিমাণ দিন');const z=await memAvail(me.member_id);if(amt>z.avail)throw new Error(`আপনার উত্তোলনযোগ্য ব্যালেন্স ${tk(z.avail)}। এর বেশি উত্তোলনের আবেদন করা যাবে না`);
   ck(await db.from('transactions').insert({type:'withdrawal',member_id:me.member_id,account_id:d.account_id,amount:amt,txn_date:today(),note:d.note||null,status:'pending',idem_key:k,created_by:me.id}));toast('আবেদন জমা হয়েছে; এডমিন অনুমোদন ও পরিশোধ করলে হিসাব আপডেট হবে');go('memberWd')});
  const ST={pending:'অনুমোদনের অপেক্ষায়',approved:'অনুমোদিত ও পরিশোধিত',rejected:'বাতিল'};
  return `<div class="card"><b>উত্তোলনের আবেদন</b><p>আপনার সঞ্চয় ব্যালেন্সের বেশি উত্তোলন করা যাবে না। আবেদন জমা দেওয়ার পর এডমিন অনুমোদন ও পরিশোধ করলে আপনার হিসাব আপডেট হবে।</p><div class="ms-st"><div class="ms-c"><span>সঞ্চয় ব্যালেন্স</span><b>${tk(S.bal)}</b></div><div class="ms-c no"><span>অপেক্ষমাণ আবেদন</span><b>${tk(S.pend)}</b></div><div class="ms-c ok"><span>উত্তোলনযোগ্য</span><b>${tk(S.avail)}</b></div></div></div>${S.avail>0?f:'<div class="card"><b>এই মুহূর্তে উত্তোলনযোগ্য ব্যালেন্স নেই।</b></div>'}<h3>আপনার উত্তোলনের আবেদন</h3>${tbl(['তারিখ','রসিদ','পরিমাণ','মাধ্যম','অবস্থা'],hist.map(x=>[dt(x.txn_date),e(x.receipt_no),tk(x.amount),e(x.accounts?.name),ST[x.status]||e(x.status)]))}`;
},
async memberDetail(id){
 if(!staff)return `<div class="card">অনুমতি নেই</div>`;
 const m=ck(await db.from('members').select('*').eq('id',id).single());
 const T=ck(await db.from('transactions').select('*').eq('member_id',id).order('txn_date',{ascending:false}));
 const L=ck(await db.from('loans').select('*').eq('member_id',id).order('created_at',{ascending:false}));
 const I=L.length?ck(await db.from('loan_installments').select('*').in('loan_id',L.map(x=>x.id)).order('due_date')):[];
 const paid=loanId=>T.filter(t=>t.loan_id==loanId&&t.type==='loan_repayment'&&t.status==='approved').reduce((a,t)=>a+Number(t.amount),0);
 const dep=T.filter(t=>['saving_deposit','extra_deposit','special_deposit'].includes(t.type)&&t.status==='approved').reduce((a,t)=>a+Number(t.amount),0),wd=T.filter(t=>t.type==='withdrawal'&&t.status==='approved').reduce((a,t)=>a+Number(t.amount),0);
 const outstanding=L.filter(l=>['approved','disbursed','running'].includes(l.status)).reduce((a,l)=>a+Math.max(Number(l.total_payable||0)-paid(l.id),0),0);
 const val=x=>e(x??'');
 const row=(label,v)=>`<div class="profile-row"><span>${label}</span><b>${val(v||'—')}</b></div>`;
 const photo=m.photo_url?`<img class="avatar" src="${val(m.photo_url)}${m.photo_url.includes('?')?'&':'?'}v=${Date.now()}" alt="প্রোফাইল ছবি">`:`<div class="avatar placeholder">${val((m.full_name||'?').slice(0,1))}</div>`;
 window.memberStatus=async()=>{try{const next=m.status==='active'?'inactive':'active';ck(await db.from('members').update({status:next}).eq('id',id));toast(next==='active'?'সদস্য সক্রিয় করা হয়েছে':'সদস্য নিষ্ক্রিয় করা হয়েছে');memberView(id)}catch(x){toast(x.message,1)}};
 const loanRows=L.map(l=>[val(l.loan_no),val(l.status),tk(l.principal),tk(l.total_payable),tk(paid(l.id)),tk(Math.max(Number(l.total_payable||0)-paid(l.id),0))]);
 const instRows=I.map(x=>[val(L.find(l=>l.id===x.loan_id)?.loan_no),dt(x.due_date),tk(x.amount_due),x.due_date>=today()?'আপকামিং':'পুরোনো']);
 return `<button class="btn alt" onclick="go('mem')">← সদস্য তালিকায় ফিরুন</button><div class="card profile-card"><div class="profile-photo-wrap">${photo}</div><h2>${val(m.full_name)}</h2><p>সদস্য নং: <b>${val(m.member_no)}</b> | অবস্থা: <b>${m.status==='active'?'সক্রিয়':'নিষ্ক্রিয়'}</b></p><button class="btn ${m.status==='active'?'alt':''}" onclick="memberStatus()">${m.status==='active'?'নিষ্ক্রিয় করুন':'সক্রিয় করুন'}</button></div><div class="card"><h3>ব্যক্তিগত তথ্য</h3><div class="profile-grid">${row('মোবাইল',m.mobile)}${row('ইমেইল',m.email)}${row('পিতার নাম',m.father_name)}${row('মাতার নাম',m.mother_name)}${row('জাতীয় পরিচয়পত্র',m.nid)}${row('বর্তমান ঠিকানা',m.present_address)}${row('স্থায়ী ঠিকানা',m.permanent_address)}${row('পেশা',m.occupation)}${row('প্রবাসের দেশ',m.abroad_country)}${row('কর্মস্থল',m.workplace)}${row('যোগদানের তারিখ',dt(m.join_date))}${row('মাসিক সঞ্চয়',tk(m.monthly_saving))}</div><div style="margin-top:12px"><button class="btn alt" onclick="stmt('${id}')">🖨 স্টেটমেন্ট প্রিন্ট</button></div></div><div class="grid"><div class="stat">মোট জমা<b>${tk(dep)}</b></div><div class="stat">মোট উত্তোলন<b>${tk(wd)}</b></div><div class="stat">মোট সঞ্চয়<b>${tk(dep-wd)}</b></div><div class="stat">বকেয়া ঋণ<b>${tk(outstanding)}</b></div></div><h3>ঋণের তথ্য</h3>${tbl(['ঋণ নং','অবস্থা','মূল ঋণ','মোট পরিশোধযোগ্য','পরিশোধিত','বকেয়া'],loanRows)}<h3>হিস্তি/কিস্তির সময়সূচি</h3>${tbl(['ঋণ নং','তারিখ','কিস্তির পরিমাণ','অবস্থা'],instRows)}<h3>সকল হিসাব ও লেনদেন</h3>${txTbl(T,1)}`;
},
async sav(){return msBox()+form('sf',[['member_id','সদস্য','select',await mOpts()],['type','ধরন','select','<option value="saving_deposit">মাসিক সঞ্চয়</option><option value="extra_deposit">অতিরিক্ত সঞ্চয়</option><option value="special_deposit">বিশেষ সঞ্চয়</option>'],['account_id','জমার মাধ্যম (হিসাব)','select',await aOpts()],['amount','পরিমাণ (৳)','number'],['txn_date','তারিখ','date'],['ref_no','লেনদেন নম্বর','text','opt'],['note','বিবরণ','text','opt']],'জমা করুন',(d,k)=>addTxn(d,k))+await recent(['saving_deposit','extra_deposit','special_deposit'])},
async wd(){const P=ck(await db.from('transactions').select('*,members(full_name,member_no),accounts(name)').eq('type','withdrawal').eq('status','pending').order('created_at')),A=ck(await db.from('accounts').select('id,name').eq('is_active',true)),sa=me.role=='super_admin',ids=[...new Set(P.map(t=>t.member_id))],B={};
 if(ids.length)ck(await db.from('transactions').select('member_id,type,amount').eq('status','approved').in('member_id',ids).in('type',[...DEPT,'withdrawal'])).forEach(x=>{B[x.member_id]=(B[x.member_id]||0)+(x.type=='withdrawal'?-1:1)*Number(x.amount)});
 return form('wf',[['member_id','সদস্য','select',await mOpts()],['account_id','হিসাব','select',await aOpts()],['amount','পরিমাণ (৳)','number'],['txn_date','তারিখ','date'],['note','উত্তোলনের কারণ','text']],'উত্তোলন করুন',(d,k)=>addTxn({...d,type:'withdrawal',approved_by:me.role=='super_admin'?me.id:null},k))+`<h3>অনুমোদনের অপেক্ষায় (উত্তোলনের আবেদন)</h3>`+tbl(['রসিদ','সদস্য','পরিমাণ','সদস্যের ব্যালেন্স','কারণ/তথ্য','পরিশোধের হিসাব',''],P.map(t=>[e(t.receipt_no),e(t.members?.full_name),tk(t.amount),tk(B[t.member_id]||0),e(t.note),sa?`<select id="wda_${t.id}">${A.map(a=>`<option value="${a.id}"${a.id==t.account_id?' selected':''}>${e(a.name)}</option>`).join('')}</select>`:e(t.accounts?.name),sa?`<button class="btn sm" onclick="appr('${t.id}')">অনুমোদন ও পরিশোধ</button> <button class="btn sm alt" onclick="rej('${t.id}')">বাতিল</button>`:'']))+await recent(['withdrawal'])},
async loan(){const L=ck(await db.from('loans').select('*,members(full_name)').order('loan_no',{ascending:false})),T=ck(await db.from('transactions').select('loan_id,amount').eq('type','loan_repayment').eq('status','approved')),paid=id=>T.filter(t=>t.loan_id==id).reduce((a,t)=>a+Number(t.amount),0);
 const ST={applied:'আবেদনকৃত',approved:'অনুমোদিত',disbursed:'বিতরণকৃত',running:'চলমান',completed:'পরিশোধিত',cancelled:'বাতিল'},run=L.filter(l=>l.status=='running'),ao=await aOpts();
 window.loanAct=async(id,a)=>{try{const l=L.find(x=>x.id==id);if(a=='approve')ck(await db.from('loans').update({status:'approved',approved_by:me.id}).eq('id',id));
  if(a=='cancel')ck(await db.from('loans').update({status:'cancelled'}).eq('id',id));
  if(a=='disb'){const ac=$('#dac').value;await addTxn({type:'loan_disbursement',amount:l.principal,account_id:ac,member_id:l.member_id,loan_id:id,approved_by:me.id},crypto.randomUUID());ck(await db.from('loans').update({status:'running',disbursed_on:today()}).eq('id',id))}
  go('loan')}catch(x){toast(x.message,1)}};
 return form('lf2',[['member_id','সদস্য','select',await mOpts()],['principal','ঋণের পরিমাণ (৳)','number'],['purpose','উদ্দেশ্য','text'],['term','মেয়াদ (মাস)','number'],['rate','বার্ষিক মুনাফার হার (%)','number']],'ঋণের আবেদন',async d=>{const p=+d.principal,n=Math.round(d.term),tot=Math.round(p*(1+d.rate/100*n/12)),inst=Math.ceil(tot/n);
  const l=ck(await db.from('loans').insert({member_id:d.member_id,principal:p,purpose:d.purpose,term_months:n,interest_rate:+d.rate,total_payable:tot,monthly_installment:inst,created_by:me.id}).select().single());
  ck(await db.from('loan_installments').insert([...Array(n)].map((_,i)=>{const x=new Date();x.setMonth(x.getMonth()+i+1);return{loan_id:l.id,seq:i+1,due_date:x.toISOString().slice(0,10),amount_due:i<n-1?inst:tot-inst*(n-1)}})));toast('আবেদন সংরক্ষিত');go('loan')})
 +form('rf',[['loan_id','চলমান ঋণ','select',opts(run,'id',l=>`#${l.loan_no} ${l.members?.full_name} (বকেয়া ${Math.max(l.total_payable-paid(l.id),0)})`)],['account_id','হিসাব','select',ao],['amount','কিস্তির পরিমাণ (৳)','number'],['txn_date','তারিখ','date']],'কিস্তি জমা',async(d,k)=>{const l=run.find(x=>x.id==d.loan_id);await addTxn({...d,type:'loan_repayment',member_id:l.member_id},k);if(paid(l.id)+ +d.amount>=l.total_payable)ck(await db.from('loans').update({status:'completed'}).eq('id',l.id))})
 +`<label>বিতরণের হিসাব<select id="dac">${ao}</select></label>`+tbl(['নং','সদস্য','ঋণ','পরিশোধযোগ্য','কিস্তি','পরিশোধিত','বকেয়া','অবস্থা',''],L.map(l=>[l.loan_no,e(l.members?.full_name),tk(l.principal),tk(l.total_payable),tk(l.monthly_installment),tk(paid(l.id)),tk(Math.max(l.total_payable-paid(l.id),0)),ST[l.status],l.status=='applied'?`<button class="btn sm" onclick="loanAct('${l.id}','approve')">অনুমোদন</button><button class="btn sm alt" onclick="loanAct('${l.id}','cancel')">বাতিল</button>`:l.status=='approved'?`<button class="btn sm" onclick="loanAct('${l.id}','disb')">বিতরণ</button>`:'']))},
async inex(){return form('ief',[['type','ধরন','select','<optgroup label="আয়"><option value="income">আয়</option></optgroup><optgroup label="ব্যয়"><option value="expense">ব্যয়</option></optgroup>'],['category','খাত','select','<option>সদস্য ভর্তি ফি</option><option>জরিমানা</option><option>অন্যান্য আয়</option><option>অফিস খরচ</option><option>যাতায়াত খরচ</option><option>ব্যাংক চার্জ</option><option>অন্যান্য ব্যয়</option>'],['account_id','হিসাব','select',await aOpts()],['amount','পরিমাণ (৳)','number'],['txn_date','তারিখ','date'],['note','বিবরণ','text'],['proof_url','রসিদ/প্রমাণের লিংক (ঐচ্ছিক)','url','opt']],'সংরক্ষণ',(d,k)=>{if(d.proof_url==='')delete d.proof_url;return addTxn(d,k)})+await recent(['income','expense'])},
async cash(){const B=ck(await db.from('account_balances').select('*')),ao=await aOpts();
 return tbl(['হিসাব','ধরন','ব্যালেন্স'],B.map(b=>[e(b.name),{cash:'নগদ',bank:'ব্যাংক',mobile:'মোবাইল ব্যাংকিং'}[b.kind],tk(b.balance)]))+`<br>`+form('tf',[['from','যে হিসাব থেকে','select',ao],['to','যে হিসাবে','select',ao],['amount','পরিমাণ (৳)','number'],['txn_date','তারিখ','date']],'স্থানান্তর',async(d,k)=>{if(d.from==d.to)throw new Error('দুটি হিসাব আলাদা হতে হবে');const b={amount:d.amount,txn_date:d.txn_date,approved_by:me.id,created_by:me.id};
  ck(await db.from('transactions').insert([{...b,type:'transfer_out',account_id:d.from,idem_key:k+'o'},{...b,type:'transfer_in',account_id:d.to,idem_key:k+'i'}]));toast('স্থানান্তর হয়েছে');go('cash')})
 +(me.role=='super_admin'?form('af',[['name','নতুন হিসাবের নাম','text'],['kind','ধরন','select','<option value="cash">নগদ</option><option value="bank">ব্যাংক</option><option value="mobile">মোবাইল ব্যাংকিং</option>']],'হিসাব যোগ',async d=>{ck(await db.from('accounts').insert(d));go('cash')}):'')},
async rep(){window.runRep=async()=>{const f=$('#rf1').from.value,t=$('#rf1').to.value,ty=$('#rf1').ty.value;let q=db.from('transactions').select('*,members(full_name,member_no),accounts(name)').eq('status','approved').order('txn_date',{ascending:false});
  if(f)q=q.gte('txn_date',f);if(t)q=q.lte('txn_date',t);if(ty)q=q.eq('type',ty);const R=ck(await q);window.RR=R;const inn=R.filter(x=>IN.includes(x.type)).reduce((a,x)=>a+Number(x.amount),0),out=R.reduce((a,x)=>a+Number(x.amount),0)-inn;
  $('#ro').innerHTML=`<p>মোট আগমন: <b>${tk(inn)}</b> | মোট বহির্গমন: <b>${tk(out)}</b> | নিট: <b>${tk(inn-out)}</b></p>`+txTbl(R,1)};
  return `<form id="rf1" class="card np row" onsubmit="event.preventDefault();runRep()"><label>শুরু<input type="date" name="from"></label><label>শেষ<input type="date" name="to"></label><label>ধরন<select name="ty"><option value="">সব</option>${Object.entries(TY).map(([k,v])=>`<option value="${k}">${v}</option>`)}</select></label><button class="btn">রিপোর্ট দেখুন</button></form>
  <div class="np"><button class="btn alt" onclick="prt()">প্রিন্ট / PDF</button> <button class="btn alt" onclick="csv()">CSV ডাউনলোড</button></div><div id="ro" class="pr"></div>`},
async notice(){const N=await nq(),sa=me.role=='super_admin';
 const f=sa?form('nf',[['title','শিরোনাম (ঐচ্ছিক — শুধু ছবি দিলেও হবে)','text','opt'],['body','বিবরণ (ঐচ্ছিক)','area'],['image','ছবি যোগ করুন (ঐচ্ছিক)','file','opt'],['link_url','লিংক (ঐচ্ছিক, যেমন https://example.com)','text','opt'],['is_important','গুরুত্বপূর্ণ (হাইলাইট করে দেখাবে)','select','<option value="false">না</option><option value="true">হ্যাঁ</option>']],'নোটিশ প্রকাশ',async d=>{
  const file=d.image;delete d.image;Object.keys(d).forEach(k=>d[k]===''&&delete d[k]);if(d.body===undefined)d.body='';if(d.title===undefined)d.title='';if(!d.title&&!d.body&&!(file&&file.size))throw new Error('শিরোনাম, বিবরণ বা ছবি — অন্তত একটি দিন');
  if(d.link_url){if(!/^https?:\/\//i.test(d.link_url))d.link_url='https://'+d.link_url;try{new URL(d.link_url)}catch(_){throw new Error('লিংকটি সঠিক নয়')}}
  if(file&&file.size){if(file.size>3*1024*1024)throw new Error('ছবির আকার ৩ MB-এর বেশি হতে পারবে না');if(!/^image\//.test(file.type))throw new Error('শুধু ছবি দেওয়া যাবে');const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'')||'jpg',path=`${crypto.randomUUID()}.${ext}`;const up=await db.storage.from('notice-images').upload(path,file,{contentType:file.type,upsert:false});if(up.error)throw up.error;d.image_url=db.storage.from('notice-images').getPublicUrl(path).data.publicUrl}
  ck(await db.from('notices').insert(d));toast('নোটিশ প্রকাশিত হয়েছে');go('notice')}):'';
 return (staff?'':`<a class="back" onclick="go('dash')">← ড্যাশবোর্ডে ফিরুন</a>`)+f+`<h3 class="sec">📢 সকল নোটিশ</h3>`+(N.map(n=>nc(n,sa)).join('')||'<div class="card">কোনো নোটিশ নেই</div>')},
async profileEdit(){
  if(!me.member_id||staff)return `<div class="card">প্রোফাইল পাওয়া যায়নি।</div>`;
  const m=ck(await db.from('members').select('*').eq('id',me.member_id).single());
  FH.pedit=async ev=>{const b=ev.target.querySelector('button');b.disabled=true;try{
   const d=Object.fromEntries(new FormData(ev.target));const file=d.photo;delete d.photo;delete d.full_name;delete d.permanent_address;delete d.join_date;delete d.monthly_saving;delete d.member_no;delete d.email;
   Object.keys(d).forEach(k=>{if(d[k]==='')delete d[k]});
   if(file&&file.size){if(file.size>2*1024*1024)throw new Error('ছবির আকার ২ MB-এর বেশি হতে পারবে না');const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'')||'jpg';const path=`${me.member_id}/${crypto.randomUUID()}.${ext}`;const up=await db.storage.from('member-photos').upload(path,file,{contentType:file.type||'image/jpeg',upsert:false});if(up.error)throw up.error;const pub=db.storage.from('member-photos').getPublicUrl(path);if(!pub.data?.publicUrl)throw new Error('ছবির public URL তৈরি হয়নি');d.photo_url=pub.data.publicUrl}
   const r=await db.from('members').update(d).eq('id',me.member_id);if(r.error)throw r.error;toast('প্রোফাইল আপডেট হয়েছে');setUser();go('profile');
  }catch(x){toast(x.message,1)}finally{b.disabled=false}};
  const val=(x)=>e(x||'');
  return `<a class="back" onclick="go('profile')">← প্রোফাইলে ফিরুন</a><form id="pedit" class="card"><h3>✏️ প্রোফাইল সম্পাদনা</h3><label>পূর্ণ নাম<input value="${val(m.full_name)}" disabled></label><label>সদস্য নম্বর<input value="${val(m.member_no)}" disabled></label><label>ইমেইল<input value="${val(m.email)}" disabled></label><label>মোবাইল নম্বর<input name="mobile" value="${val(m.mobile)}" required></label><label>পিতার নাম<input name="father_name" value="${val(m.father_name)}"></label><label>মাতার নাম<input name="mother_name" value="${val(m.mother_name)}"></label><label>বর্তমান ঠিকানা<textarea name="present_address">${val(m.present_address)}</textarea></label><label>স্থায়ী ঠিকানা<input value="${val(m.permanent_address)}" disabled></label><label>পেশা<input name="occupation" value="${val(m.occupation)}"></label><label>প্রবাসের দেশ<input name="abroad_country" value="${val(m.abroad_country)}"></label><label>কর্মস্থল<input name="workplace" value="${val(m.workplace)}"></label><label>যোগদানের তারিখ<input value="${val(dt(m.join_date))}" disabled></label><label>মাসিক সঞ্চয়<input value="${val(tk(m.monthly_saving))}" disabled></label><label>ছবি পরিবর্তন<input name="photo" type="file" accept="image/*"></label><small>নাম, স্থায়ী ঠিকানা, যোগদানের তারিখ ও মাসিক সঞ্চয় পরিবর্তনযোগ্য নয়।</small><br><button class="btn">সংরক্ষণ করুন</button></form><button class="btn alt" style="margin-bottom:20px" onclick="go('profile')">বাতিল</button>`},
async profile(){const RL={super_admin:'Super Admin',accountant:'হিসাবরক্ষক',member:'সাধারণ সদস্য'}[me.role]||'';
 const top=(me.member_id&&!staff)?await V.pm():`<div class="card profile-card"><div class="profile-photo-wrap"><img class="avatar logo" src="icons/icon-512.png" alt="লোগো"></div><h2>${e(me.username)}</h2><p>${RL}</p></div>`;
 const pw=form('pf',[['p','নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)','password']],'পাসওয়ার্ড পরিবর্তন',async d=>{if(d.p.length<8)throw new Error('পাসওয়ার্ড ছোট');ck(await db.auth.updateUser({password:d.p}));toast('পাসওয়ার্ড বদলেছে')});
 return top+`<h3 class="sec">🔒 পাসওয়ার্ড পরিবর্তন</h3>`+pw+(me.role=='super_admin'?`<div class="card"><button class="btn" onclick="backup()">সম্পূর্ণ ব্যাকআপ (JSON)</button></div>`:'')+(/iPhone|iPad/.test(navigator.userAgent)?`<div class="card">iPhone-এ ইনস্টল: Safari-র শেয়ার বাটন → "Add to Home Screen"।</div>`:'')}};
// ===== মাসিক সঞ্চয়: কতজন জমা করল / কতজন বাকি (শুধু অনুমোদিত 'মাসিক সঞ্চয়' গণনা হয়) =====
const MS={ym:'',f:'all',q:'',R:[]},MN=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const msLbl=ym=>{const[y,m]=ym.split('-');return MN[+m-1]+' '+BD(y)};
function msBox(){const ym=MS.ym||today().slice(0,7);MS.ym=ym;MS.f='all';MS.q='';setTimeout(()=>msLoad(ym),0);
 return `<div class="card ms"><h3 class="sec">📅 মাসিক সঞ্চয় অবস্থা</h3><div class="row np"><label>মাস নির্বাচন<input type="month" id="ms-m" value="${ym}" onchange="msLoad(this.value)"></label></div><div id="ms-b">${LD()}</div></div>`}
async function msData(ym){const[y,m]=ym.split('-').map(Number),from=ym+'-01',to=ym+'-'+String(new Date(y,m,0).getDate()).padStart(2,'0');
 const M=ck(await db.from('members').select('id,member_no,full_name,mobile,monthly_saving,join_date').eq('status','active').order('member_no')),
 T=ck(await db.from('transactions').select('member_id,amount,txn_date,status').eq('type','saving_deposit').in('status',['approved','pending']).gte('txn_date',from).lte('txn_date',to));
 return M.filter(x=>!x.join_date||x.join_date.slice(0,10)<=to).map(x=>{const a=T.filter(t=>t.member_id==x.id&&t.status=='approved');return{m:x,paid:a.length>0,pend:T.some(t=>t.member_id==x.id&&t.status=='pending'),amt:a.reduce((s,t)=>s+Number(t.amount),0),date:a.map(t=>t.txn_date).sort().pop()}})}
async function msLoad(ym){if(!ym)return;MS.ym=ym;const b=$('#ms-b');if(b)b.innerHTML=LD();
 try{MS.R=await msData(ym);msDraw()}catch(x){if($('#ms-b'))$('#ms-b').innerHTML='';toast(x.message,1)}}
async function msDash(){try{const ym=today().slice(0,7),R=await msData(ym),P=R.filter(r=>r.paid).length,n=R.length,pc=n?Math.round(P*100/n):0;
 return `<div class="card ms"><h3 class="sec">📅 ${msLbl(ym)} — মাসিক সঞ্চয় অগ্রগতি <a class="allnt" onclick="go('sav')">বিস্তারিত →</a></h3><div class="ms-bar"><i style="width:${pc}%"></i></div><p style="margin:8px 0 0"><b style="color:#15803d">${BD(P)} জন জমা করেছেন</b> · <b style="color:#dc2626">${BD(n-P)} জন বাকি</b> · মোট ${BD(n)} জন (${BD(pc)}%)</p></div>`}catch(_){return''}}
const msTbl=()=>{const q=MS.q.trim().toLowerCase(),L=MS.R.filter(r=>MS.f=='paid'?r.paid:MS.f=='due'?!r.paid:true).filter(r=>!q||(r.m.full_name+' '+r.m.member_no+' '+(r.m.mobile||'')).toLowerCase().includes(q));
 return tbl(['আইডি','নাম','মোবাইল','নির্ধারিত','অবস্থা','জমার পরিমাণ','তারিখ'],L.map(r=>[r.m.member_no,e(r.m.full_name),e(r.m.mobile||'—'),tk(r.m.monthly_saving),r.paid?'<b style="color:#15803d">✔ জমা</b>':r.pend?'<b style="color:#b45309">⏳ অনুমোদন বাকি</b>':'<b style="color:#dc2626">✘ বাকি</b>',r.paid?tk(r.amt):'—',r.paid?dt(r.date):'—']))};
function msDraw(){const b=$('#ms-b');if(!b)return;const R=MS.R,P=R.filter(r=>r.paid),n=R.length,D=n-P.length,pc=n?Math.round(P.length*100/n):0,
 got=P.reduce((s,r)=>s+r.amt,0),goal=R.reduce((s,r)=>s+Number(r.m.monthly_saving||0),0),
 fb=(k,t)=>`<button type="button" class="btn sm${MS.f==k?'':' alt'}" onclick="msF('${k}')">${t}</button>`;
 b.innerHTML=`<p><b>${msLbl(MS.ym)}</b> মাসের মাসিক সঞ্চয়</p><div class="ms-st"><div class="ms-c"><span>মোট সদস্য</span><b>${BD(n)}</b></div><div class="ms-c ok"><span>জমা করেছেন</span><b>${BD(P.length)}</b></div><div class="ms-c no"><span>বাকি আছেন</span><b>${BD(D)}</b></div></div>
 <div class="ms-bar"><i style="width:${pc}%"></i></div><p><small>${BD(pc)}% সদস্য জমা করেছেন | আদায়: <b>${tk(got)}</b> / নির্ধারিত: <b>${tk(goal)}</b></small></p>
 <div class="row np">${fb('all','সকল ('+BD(n)+')')}${fb('paid','জমা ('+BD(P.length)+')')}${fb('due','বাকি ('+BD(D)+')')}</div>
 <input id="ms-q" placeholder="নাম / আইডি / মোবাইল খুঁজুন…" value="${e(MS.q)}" oninput="msQ(this.value)"><br><br><div id="ms-t">${msTbl()}</div>`}
window.msLoad=msLoad;window.msF=k=>{MS.f=k;msDraw()};window.msQ=v=>{MS.q=v;const t=$('#ms-t');if(t)t.innerHTML=msTbl()};
// ===== PDF / JPG ডাউনলোড (রসিদ, স্টেটমেন্ট, সদস্য তালিকা) =====
const fnm=x=>String(x||'file').replace(/[^\w.\-]+/g,'_');
async function snap(sel,w){if(!window.html2canvas)throw new Error('ডাউনলোড লাইব্রেরি লোড হয়নি; ইন্টারনেট সংযোগ দিয়ে আবার চেষ্টা করুন');const src=$(sel);if(!src)throw new Error('ডাউনলোডের জন্য কিছু পাওয়া যায়নি');
 const c=src.cloneNode(true);c.querySelectorAll('.np').forEach(x=>x.remove());c.querySelectorAll('.tw').forEach(x=>x.style.overflow='visible');
 c.style.cssText=`position:absolute;left:-99999px;top:0;width:max-content;min-width:${w||360}px;max-width:none;margin:0;background:#fff;box-shadow:none;padding:16px;box-sizing:border-box`;
 document.body.append(c);try{if(document.fonts&&document.fonts.ready)await document.fonts.ready;return await html2canvas(c,{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false})}finally{c.remove()}}
const isApp=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const NP={};const np=n=>NP[n]||(NP[n]=window.Capacitor.registerPlugin(n));
const dlBlob=async(b,n)=>{if(isApp){const data=await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(String(f.result).split(',')[1]);f.onerror=()=>no(new Error('ফাইল পড়া যায়নি'));f.readAsDataURL(b)});
  const w=await np('Filesystem').writeFile({path:n,data,directory:'CACHE'});await np('Share').share({title:n,url:w.uri,dialogTitle:'ফাইলটি সংরক্ষণ / শেয়ার করুন'});return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
// অ্যাপে প্রিন্ট ডায়ালগ নেই; তাই PDF বানিয়ে শেয়ার শিটে দেওয়া হয় (সেখান থেকে প্রিন্ট/সেভ করা যায়)
window.prt=()=>{if(!isApp)return print();const m=document.querySelector('#modal:not([hidden]) .pr');dlDoc('pdf','print-'+today(),m?'#modal .pr':'#ro',m?700:900)};
window.dlDoc=async(fmt,name,sel,w,land)=>{ldr(true,'ফাইল তৈরি হচ্ছে…');try{const cv=await snap(sel||'#modal .pr',w);name=fnm(name);
 if(fmt=='jpg'){const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.95));if(!b)throw new Error('ছবি তৈরি করা যায়নি');await dlBlob(b,name+'.jpg')}
 else{if(!window.jspdf)throw new Error('PDF লাইব্রেরি লোড হয়নি; ইন্টারনেট সংযোগ দিয়ে আবার চেষ্টা করুন');const{jsPDF}=window.jspdf,pdf=new jsPDF({orientation:land?'l':'p',unit:'mm',format:'a4'}),pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight(),mg=8,iw=Math.min(pw-2*mg,cv.width/2*.2646),ox=(pw-iw)/2,uh=ph-2*mg,pxh=Math.floor(cv.width*uh/iw);
  for(let y=0,pg=0;y<cv.height;y+=pxh,pg++){const h=Math.min(pxh,cv.height-y),pc=document.createElement('canvas');pc.width=cv.width;pc.height=h;const cx=pc.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,pc.width,h);cx.drawImage(cv,0,y,cv.width,h,0,0,cv.width,h);if(pg)pdf.addPage();pdf.addImage(pc.toDataURL('image/jpeg',.95),'JPEG',ox,mg,iw,h*iw/cv.width)}
  if(isApp)await dlBlob(pdf.output('blob'),name+'.pdf');else pdf.save(name+'.pdf')}}catch(x){toast(x.message,1)}finally{ldr(false)}};
const dlBtns=(n,w,land)=>`<div class="np dlb"><button class="btn" onclick="prt()">🖨 প্রিন্ট</button> <button class="btn alt" onclick="dlDoc('pdf','${n}','#modal .pr',${w},${land?1:0})">⬇ PDF</button> <button class="btn alt" onclick="dlDoc('jpg','${n}','#modal .pr',${w},${land?1:0})">⬇ JPG</button> <button class="btn alt" onclick="$('#modal').hidden=true">বন্ধ করুন</button></div>`;
const DEPT=['saving_deposit','extra_deposit','special_deposit'];
// সদস্যের উত্তোলনযোগ্য ব্যালেন্স = অনুমোদিত জমা − অনুমোদিত উত্তোলন − অপেক্ষমাণ উত্তোলন
async function memAvail(mid){const A=ck(await db.from('transactions').select('type,amount').eq('member_id',mid).eq('status','approved').in('type',[...DEPT,'withdrawal'])),W=ck(await db.from('transactions').select('amount').eq('member_id',mid).eq('type','withdrawal').eq('status','pending')),bal=A.reduce((a,x)=>a+(x.type=='withdrawal'?-1:1)*Number(x.amount),0),pend=W.reduce((a,x)=>a+Number(x.amount),0);return{bal,pend,avail:bal-pend}}
const txTbl=(R,x)=>tbl(['তারিখ','রসিদ','ধরন','সদস্য','পরিমাণ',...(x?['হিসাব','বিবরণ']:[])],R.map(t=>[dt(t.txn_date),t.receipt_no,TY[t.type],e(t.members?.full_name||'-'),(IN.includes(t.type)?'+':'−')+tk(t.amount),...(x?[e(t.accounts?.name),e(t.note||t.category)]:[])]));
async function recent(ty){return '<h3>সাম্প্রতিক এন্ট্রি</h3>'+txTbl(ck(await db.from('transactions').select('*,members(full_name,member_no)').in('type',ty).order('created_at',{ascending:false}).limit(15)))+(me.role=='super_admin'?'<p><small>ভুল এন্ট্রি: নতুন সংশোধনী এন্ট্রি দিন (বিপরীত খাতে)।</small></p>':'')}
window.stmt=async id=>{const m=ck(await db.from('members').select('*').eq('id',id).single()),T=ck(await db.from('transactions').select('*').eq('member_id',id).eq('status','approved').order('txn_date'));$('#modal').hidden=false;
 $('#modal').innerHTML=`<div class="card pr" style="max-width:700px"><h3>${e(m.full_name)} (আইডি ${m.member_no}) — স্টেটমেন্ট</h3><p>মোবাইল: ${e(m.mobile)} | ঠিকানা: ${e(m.present_address)}</p>${tbl(['তারিখ','রসিদ','ধরন','পরিমাণ'],T.map(t=>[dt(t.txn_date),t.receipt_no,TY[t.type],tk(t.amount)]))}${dlBtns('statement-'+fnm(m.member_no),700)}</div>`};
window.approveMemberPayment=async id=>{try{ck(await db.from('transactions').update({status:'approved',approved_by:me.id}).eq('id',id).eq('status','pending'));toast('জমা অনুমোদিত হয়েছে');go('payApprove')}catch(x){toast(x.message,1)}};
window.rejectMemberPayment=async id=>{try{ck(await db.from('transactions').update({status:'rejected',approved_by:me.id}).eq('id',id).eq('status','pending'));toast('জমা বাতিল করা হয়েছে');go('payApprove')}catch(x){toast(x.message,1)}};
window.memberView=async id=>{try{cur='memberDetail';$('#main').innerHTML=LD();$('#main').innerHTML=await V.memberDetail(id)}catch(x){toast(x.message,1)}};
window.appr=async id=>{try{if(!confirm('অনুমোদন দিয়ে টাকা পরিশোধ নিশ্চিত করছেন?'))return;const t=ck(await db.from('transactions').select('member_id,amount').eq('id',id).single()),z=await memAvail(t.member_id);if(Number(t.amount)>z.bal)throw new Error(`সদস্যের সঞ্চয় ব্যালেন্স ${tk(z.bal)}; এর বেশি উত্তোলন অনুমোদন করা যাবে না`);const u={status:'approved',approved_by:me.id},el=$('#wda_'+id);if(el&&el.value)u.account_id=el.value;ck(await db.from('transactions').update(u).eq('id',id).eq('status','pending'));toast('অনুমোদিত ও পরিশোধ হিসেবে সংরক্ষিত হয়েছে');go('wd')}catch(x){toast(x.message,1)}};
window.rej=async id=>{try{ck(await db.from('transactions').update({status:'rejected',approved_by:me.id}).eq('id',id));go('wd')}catch(x){toast(x.message,1)}};
const dl=(n,t,m)=>dlBlob(new Blob([t],{type:m}),n).catch(x=>toast(x.message,1));
window.csv=()=>dl('report.csv','\ufeff'+['তারিখ,রসিদ,ধরন,সদস্য,পরিমাণ,বিবরণ',...(window.RR||[]).map(t=>[dt(t.txn_date),t.receipt_no,TY[t.type],t.members?.full_name||'',t.amount,t.note||''].map(x=>`"${String(x).replace(/"/g,'""')}"`).join(','))].join('\n'),'text/csv');
window.backup=async()=>{const o={};for(const t of['members','accounts','loans','loan_installments','transactions','notices','audit_log'])o[t]=ck(await db.from(t).select('*'));dl(`backup-${today()}.json`,JSON.stringify(o),'application/json')};
window.delNotice=async id=>{if(!confirm('এই নোটিশটি মুছে ফেলবেন?'))return;try{const o=(await db.from('notices').select('image_url').eq('id',id).single()).data;const r=ck(await db.from('notices').delete().eq('id',id).select());if(!r.length)throw new Error('নোটিশ মোছা যায়নি। notices_delete.sql ফাইলটি Supabase SQL Editor-এ চালান।');
 if(o&&o.image_url&&o.image_url.includes('/notice-images/'))db.storage.from('notice-images').remove([decodeURIComponent(o.image_url.split('/notice-images/')[1].split('?')[0])]).catch(()=>{});toast('নোটিশ মুছে ফেলা হয়েছে');go('notice')}catch(x){toast(x.message,1)}};
window.addMember=()=>{const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="mform"><h3 style="margin:0 0 8px;color:#14532d">নতুন সদস্য যোগ করুন</h3>${window.addMemberForm}<button type="button" class="btn alt" style="width:100%" onclick="$('#modal').hidden=true">বাতিল</button></div>`};
window.out=async()=>{localStorage.removeItem(ADM_KEY);await db.auth.signOut();location.reload()};
// ===== সেশন নীতি: সদস্য — লগআউট না করা পর্যন্ত লগইন থাকে; অ্যাডমিন/হিসাবরক্ষক — লগইনের ৩০ মিনিট পর স্বয়ংক্রিয় লগআউট =====
const ADM_KEY='adm_login_at',ADM_MS=30*60000;let admT,admI,admEnding=false;
function admStamp(session){let t=+localStorage.getItem(ADM_KEY);if(!t||t>Date.now()+6e4){t=Date.parse(session.user&&session.user.last_sign_in_at)||Date.now();try{localStorage.setItem(ADM_KEY,t)}catch(_){}}return t}
async function admEnd(){if(admEnding)return;admEnding=true;clearTimeout(admT);clearInterval(admI);try{localStorage.setItem('adm_exp','1');localStorage.removeItem(ADM_KEY)}catch(_){}try{await db.auth.signOut()}catch(_){}location.reload()}
function admArm(st){clearTimeout(admT);clearInterval(admI);const chk=()=>{if(Date.now()-st>=ADM_MS)admEnd()};admT=setTimeout(chk,Math.max(ADM_MS-(Date.now()-st),0)+50);admI=setInterval(chk,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()});addEventListener('focus',chk)}
async function boot(){const{data:{session}}=await db.auth.getSession();if(!session)return;
 const q=await db.from('profiles').select('*').eq('id',session.user.id).single(),p=q.data;if(!p||!p.is_active){await db.auth.signOut();return toast('প্রোফাইল পাওয়া যায়নি বা নিষ্ক্রিয়: '+(q.error?.message||'profiles টেবিলে এই ইউজারের সারি নেই'),1)}
 staff=p.role!='member';let st=0;if(staff){st=admStamp(session);if(Date.now()-st>=ADM_MS){await admEnd();return}}else localStorage.removeItem(ADM_KEY);me=p;$('#login').hidden=true;$('#app').hidden=false;$('#nav').innerHTML=MENU.filter(m=>['memberPay','memberLoan','memberWd'].includes(m[0])?!staff:(staff||!m[2])).map(m=>`<a data-v="${m[0]}" style="--ic:${NC[m[0]]||'#14532d'};--il:${NC[m[0]]||'#14532d'}26" title="${m[1]}" onclick="go('${m[0]}')"><i>${NI[m[0]]||'•'}</i><span>${m[1]}</span><em class="bdg" hidden></em></a>`).join('');
 if(localStorage.getItem('navmini')=='1'&&innerWidth>=800)$('#app').classList.add('mini');
 if(staff){refreshBadges();setInterval(()=>refreshBadges(),60000)}else{document.body.classList.add('mtabs');$('#bnav').innerHTML=BT.map(t=>`<a data-v="${t[0]}" style="--ic:${t[3]};--il:${t[3]}26" onclick="go('${t[0]}')"><i>${t[2]}</i><span>${t[1]}</span></a>`).join('')}
 if(staff)admArm(st);setUser();tick();setInterval(tick,1000);if(!staff&&WA_LINK){$('#wal').href=WA_LINK;$('#wa').hidden=false}go('dash')}
$('#lf').onsubmit=async ev=>{ev.preventDefault();const d=new FormData(ev.target),b=ev.target.querySelector('button'),er=$('#lerr');er.hidden=true;b.disabled=true;ldr(true,'লগইন হচ্ছে…');
 let r;try{r=await db.auth.signInWithPassword({email:(u=>u.includes('@')?u:u+'@proboshoikko.local')(d.get('u').trim().toLowerCase()),password:d.get('p')})}catch(x){r={error:{message:x.message,network:1}}}
 if(r.error){b.disabled=false;ldr(false);const m=r.error.network||(r.error.status&&r.error.status>=500)?'লগইন ব্যর্থ: '+r.error.message:'Sorry, User or Password Invalid. Use Correct Information';er.textContent=m;er.hidden=false;return toast(m,1)}
 try{localStorage.setItem(ADM_KEY,Date.now())}catch(_){}await boot();b.disabled=false;ldr(false);if(!$('#app').hidden)await showGreet()};
$('#wax').onclick=()=>{$('#wa').hidden=true};$('#ub').onclick=ev=>{ev.stopPropagation();$('#ud').hidden=!$('#ud').hidden};addEventListener('click',()=>{$('#ud').hidden=true});$('#mb').onclick=()=>{if(innerWidth>=800){const m=$('#app').classList.toggle('mini');localStorage.setItem('navmini',m?'1':'0')}else $('#nav').classList.toggle('open')};
if(!isApp)addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();dip=ev;$('#inst').hidden=false});$('#inst').onclick=()=>{dip&&dip.prompt();$('#inst').hidden=true};
if(!isApp&&'serviceWorker'in navigator)navigator.serviceWorker.register('service-worker.js').then(r=>r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(w.state=='installed'&&navigator.serviceWorker.controller){$('#upd').hidden=false;$('#updb').onclick=()=>{w.postMessage('skip');location.reload()}}})}));
try{if(localStorage.getItem('adm_exp')){localStorage.removeItem('adm_exp');const m='নিরাপত্তার জন্য লগইনের ৩০ মিনিট পর এডমিন সেশন শেষ হয়েছে। আবার লগইন করুন।',er=$('#lerr');er.textContent=m;er.hidden=false}}catch(_){}
ldr(true);boot().finally(()=>ldr(false));
if(isApp){try{np('App').addListener('backButton',()=>{const m=$('#modal');if(m&&!m.hidden){m.hidden=true;return}const ud=$('#ud');if(ud&&!ud.hidden){ud.hidden=true;return}if($('#app').hidden)return np('App').exitApp();if(cur&&cur!='dash'){go('dash');return}np('App').minimizeApp()})}catch(_){}}

// ===== অ্যাপের নতুন ভার্সন যাচাই (শুধু Android অ্যাপে): GitHub-এর সর্বশেষ রিলিজের বিল্ড নম্বর বনাম ফোনে ইনস্টল করা নম্বর =====
const openExt=url=>{try{np('App').openUrl({url}).catch(()=>window.open(url,'_blank'))}catch(_){window.open(url,'_blank')}};
let lastUpd=0;
async function chkUpd(){try{const repo=window.APP_REPO;if(!isApp||!repo||sessionStorage.getItem('upd_skip')||Date.now()-lastUpd<36e5)return;lastUpd=Date.now();
 const[i,r]=await Promise.all([np('App').getInfo(),fetch(`https://api.github.com/repos/${repo}/releases/tags/apk-latest`,{headers:{Accept:'application/vnd.github+json'}})]);
 if(!r.ok)return;const j=await r.json(),latest=+((j.body||'').match(/build=(\d+)/)||[])[1],mine=+i.build,as=(j.assets||[]).find(a=>/\.apk$/i.test(a.name));
 if(!latest||!mine||latest<=mine||!as)return;
 const u=$('#upd');u.innerHTML=`নতুন ভার্সন এসেছে। <button id="updb">ডাউনলোড করুন</button> <button id="updx">পরে</button>`;u.hidden=false;
 $('#updb').onclick=()=>openExt(as.browser_download_url);$('#updx').onclick=()=>{u.hidden=true;sessionStorage.setItem('upd_skip','1')}}catch(_){}}
if(isApp){setTimeout(chkUpd,3000);try{np('App').addListener('resume',chkUpd)}catch(_){}}
