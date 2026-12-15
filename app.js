
const MODE=window.MODE||'all';
const U='https://nvrgwvcqarbdksdqqnhb.supabase.co';
const K='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52cmd3dmNxYXJiZGtzZHFxbmhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNzcxNTksImV4cCI6MjExMjg1MzE1OX0.hpOEQuC7fVvdsH0X6iJTU3PI-6Er-8-INc54vcF2HLY';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
const fd=d=>String(d).split('-').reverse().join('/');
const nf=n=>Number(n||0).toLocaleString('pt-BR');
const KR=[30,40,45,60,80,90,120],MX=[30,45,60,90,120],COL=['verde','amarela','branca'],WID=[18,24,48];
const CC={verde:'#1fa64a',amarela:'#ffd400',branca:'#ffffff'},TX={verde:'#fff',amarela:'#1b1b00',branca:'#1b1b2e'};
const dot=c=>`<i class="dot" style="background:${CC[c]}"></i>`;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const desc=r=>r.kind==='papel'?`${r.paper_type==='kraft'?'Kraft':'Mix'} ${r.size}`:`Fita ${r.tape_width}mm×40m ${r.tape_color}`;
const VAPID='BJTPu4yTe4NdlwkV1E9pw8MYanSxkgg9gTQaFchUysujZfF_099k7UTzVa8UQ3jGdxSdLaNbtG2J17sC1mXWyik';
const b64u=b=>Uint8Array.from(atob((b+'='.repeat((4-b.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function enablePush(role){
 if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))throw new Error('Este aparelho não suporta avisos aqui. No iPhone, primeiro adicione o app à Tela de Início.');
 if(await Notification.requestPermission()!=='granted')throw new Error('Permissão de notificação negada nas configurações do aparelho');
 const reg=await navigator.serviceWorker.ready;
 const sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID)});
 const j=sub.toJSON();
 await rpc('register_push',{p_role:role,p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_pw:role==='fita'?null:S.pw});
 localStorage.setItem('pushOn','1');toast('Avisos ativados ✔',1);const f=$('#fpanel');if(f)f.innerHTML=fitaPanelInner()}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const BOX={18:66,24:48,48:24};
const ERR={senha_invalida:'Senha incorreta',estoque_insuficiente:'Estoque insuficiente para essa saída',senha_curta:'A senha precisa de 6+ caracteres'};
async function rpc(fn,a){const r=await fetch(U+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:K,Authorization:'Bearer '+K,'Content-Type':'application/json'},body:JSON.stringify(a||{})});
 const t=await r.json().catch(()=>null);if(!r.ok){const m=(t&&t.message)||'Erro de conexão';throw new Error(m)}return t}
const adm=(fn,a)=>rpc(fn,{p:S.pw,...a});
function toast(m,ok){const t=$('#toast');t.textContent=m;t.style.background=ok?'#188a42':'#222';t.style.display='block';clearTimeout(toast.k);toast.k=setTimeout(()=>t.style.display='none',3500)}
async function run(f){try{await f()}catch(e){if(e.message==='senha_invalida'&&S.v==='admin'){S.pw='';S.role='';sessionStorage.removeItem('pw');sessionStorage.removeItem('role');if(MODE==='vendas')localStorage.removeItem('comPw');S.v='login';render()}toast(ERR[e.message]||e.message)}}
const S={role:sessionStorage.getItem('role')||'',v:'home',ms:[],m:null,rows:[],tab:'hoje',pw:sessionStorage.getItem('pw')||'',day:today(),from:today(),to:today(),data:[],emp:[],mach:[],stock:null,eday:today(),done:0};
if(S.role==='com')S.tab='fita';
const sel=(opts,cur,ph,attrs)=>`<select ${attrs}>${ph!=null?`<option value="">${ph}</option>`:''}${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return`<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
const tbl=(h,rows)=>`<div class="sc"><table><tr>${h.map((x,i)=>`<th class="${i?'n':''}">${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${i&&!/^</.test(c)?'n':''}">${c}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${h.length}" class="mut">Sem dados</td></tr>`}</table></div>`;

/* ---------- FUNCIONÁRIO ---------- */
async function home(){S.v='home';S.ms=(await rpc('list_machines')).filter(m=>m.kind==='papel');render()}
function newRow(){return S.m.kind==='papel'?{t:'kraft',s:'',q:''}:{w:'',c:'',q:''}}
function rowsHTML(){return S.rows.map((r,i)=>S.m.kind==='papel'?
 `<div class="row">${sel([['kraft','Kraft'],['mix','Mix']],r.t,null,`data-i="t" data-n="${i}"`)}${sel(r.t==='kraft'?KR:MX,r.s,'Tamanho',`data-i="s" data-n="${i}"`)}<input type="number" inputmode="numeric" min="1" placeholder="Qtd" value="${esc(r.q)}" data-i="q" data-n="${i}"><button class="x" data-a="del" data-n="${i}" aria-label="Remover linha">✕</button></div>`:
 `<div class="row">${sel(COL.map(c=>[c,cap(c)]),r.c,'Cor',`data-i="c" data-n="${i}"`)}${sel(WID.map(w=>[w,w+'mm × 40m']),r.w,'Medida',`data-i="w" data-n="${i}"`)}<input type="number" inputmode="numeric" min="1" placeholder="Caixas" value="${esc(r.q)}" data-i="q" data-n="${i}"><button class="x" data-a="del" data-n="${i}" aria-label="Remover linha">✕</button></div>`).join('')}
const mcard=m=>`<button class="mc" data-a="pick" data-id="${m.id}"><span class="no">${m.kind==='fita'?'F':m.name.replace(/\D/g,'')}</span><b>${esc(m.name)}</b><span>${esc(m.employee||'Funcionário a definir')}</span></button>`;
const pbar=(d,b)=>`<div style="height:10px;border-radius:9px;background:var(--b);overflow:hidden"><div style="height:100%;width:${Math.min(100,Math.round(d/b*100))}%;background:${d>=b?'var(--ok)':'var(--n)'}"></div></div>`;
const demBody=d=>{const ok=d.done>=d.boxes;return`<div class="bar" style="justify-content:space-between;margin-bottom:6px"><b>${dot(d.color)}Fita ${d.color} ${d.width}mm × 40m</b><span class="${ok?'ok':''}"><b>${nf(d.done)}</b> / ${nf(d.boxes)} caixas${ok?' ✔ Meta batida':''}</span></div>${pbar(d.done,d.boxes)}<p class="mut" style="margin:8px 0 0">${ok?'Meta atingida!':`Faltam ${nf(d.boxes-d.done)} caixas (${nf((d.boxes-d.done)*BOX[d.width])} un)`}${d.note?' · '+esc(d.note):''}</p>`};
const stockTbl=st=>tbl(['Fita','Caixas','Unidades'],st.map(x=>{const b=x.produced-x.sold;return[dot(x.color)+cap(x.color)+' '+x.width+'mm',`<b class="${b<=0?'er':''}">${nf(b)}</b>`,nf(b*BOX[x.width])]}));
function fitaPanel(){return S.fi?`<div id="fpanel">${fitaPanelInner()}</div>`:''}
function fitaPanelInner(){const f=S.fi;if(!f)return'';return`<p><button class="btn ${localStorage.getItem('pushOn')?'g ':''}s" data-a="pushFita">${localStorage.getItem('pushOn')?'🔔 Avisos ativados ✔':'🔔 Ativar avisos de nova demanda'}</button></p><h2 style="margin-top:0">Demandas para você</h2>${f.demands.length?f.demands.map(d=>`<div class="card" style="${d.done>=d.boxes?'border-color:var(--ok)':''}">${demBody(d)}</div>`).join(''):'<div class="card mut">Nenhuma demanda no momento.</div>'}<h2>Estoque atual</h2>${stockTbl(f.stock)}`}
function viewHome(){return`<h1>Qual máquina você roda?</h1><p class="mut" style="margin-top:-8px">Toque na sua máquina para lançar a produção.</p>
<h2>Papel</h2><div class="grid">${S.ms.filter(m=>m.kind==='papel').map(mcard).join('')}</div>
<p style="margin-top:34px"><button class="btn g s" data-a="adminGo">Acesso administrativo / comercial</button></p>`}
function viewMachine(){const p=S.m.kind==='papel';return`${MODE==='fita'?'':'<p><button class="btn g s" data-a="back">← Trocar de máquina</button></p>'}<h1>${esc(S.m.name)}</h1><p><span class="chip">${esc(S.m.employee||'Funcionário a definir')}</span> <span class="chip">Data: ${fd(today())} (automática)</span></p>
${S.m.kind==='fita'?fitaPanel()+'<h2>Lançar produção (em caixas)</h2><p class="mut" style="margin-top:-4px">Cada caixa: 18mm = 66 un · 24mm = 48 un · 48mm = 24 un</p>':''}<div class="card"><div class="row" style="margin-bottom:4px"><span class="mut">${p?'Tipo':'Cor'}</span><span class="mut">${p?'Tamanho':'Medida'}</span><span class="mut">${p?'Quantidade':'Caixas'}</span><span></span></div>${rowsHTML()}
<button class="btn g" data-a="add">+ Adicionar linha</button></div><button class="btn" style="width:100%;padding:16px;font-size:18px" data-a="send">Enviar produção</button>`}
function viewDone(){return`<div class="card" style="text-align:center;padding:30px 16px"><h1 class="ok">✔ Produção enviada</h1><p>${S.done} linha(s) registrada(s) em ${esc(S.m.name)}.</p><button class="btn" data-a="again">Lançar mais produção</button>${MODE==='fita'?'':' <button class="btn g" data-a="back">Trocar de máquina</button>'}</div>`}

/* ---------- ADMIN ---------- */
function viewLogin(){return`<div class="login">${MODE==='vendas'?'':'<p><button class="btn g s" data-a="back">← Voltar</button></p>'}<h1>${MODE==='vendas'?'Setor de Vendas':'Acesso restrito'}</h1><p class="mut">${MODE==='vendas'?'Digite o código de acesso. Ele só é pedido uma vez neste celular.':'Administrativo ou Comercial: a senha define o acesso.'}</p><div class="card"><input type="password" id="pw" placeholder="Senha" autocomplete="current-password"><p><button class="btn" style="width:100%" data-a="login">Entrar</button></p></div></div>`}
const TABS_ALL=[['hoje','Produção','📋'],['pap','Papel','📦'],['rel','Relatórios','📈'],['fita','Fita','🧵'],['eq','Equipe','👷'],['maq','Máquinas','🏭'],['cfg','Ajustes','🔒']];
const TABS=()=>S.role==='com'?TABS_ALL.filter(t=>t[0]==='fita'):TABS_ALL;
function viewAdmin(){const cur=TABS().find(t=>t[0]===S.tab)||TABS()[0];return`<div class="adm" ${S.role==='com'?'style="display:block"':''}><nav class="nav" ${S.role==='com'?'hidden':''}>${TABS().map(([k,l,i])=>`<button class="${S.tab===k?'on':''}" data-a="tab" data-k="${k}"><span class="ic">${i}</span>${l}</button>`).join('')}</nav><section><h1>${S.role==='com'?'Vendas · Fita':cur[1]}</h1><div id="tab"></div></section></div>`}
const sumq=(rs,f)=>rs.filter(f||(()=>1)).reduce((a,r)=>a+r.quantity,0);
async function loadTab(){const t=$('#tab');if(!t)return;
 if(S.tab==='hoje'){S.data=await adm('admin_productions',{d_from:S.day,d_to:S.day});const ms={};S.data.forEach(r=>{(ms[r.machine]=ms[r.machine]||{e:r.employee,q:0}).q+=r.quantity});
  t.innerHTML=`<div class="bar"><input type="date" id="day" value="${S.day}" style="max-width:170px"><button class="btn g s" data-a="reload">Atualizar</button></div>
  <div class="tot"><div class="card hl"><span class="mut">Papel (total)</span><b>${nf(sumq(S.data,r=>r.kind==='papel'))}</b></div><div class="card"><span class="mut">Fita (caixas)</span><b>${nf(sumq(S.data,r=>r.kind==='fita'))}</b></div>
  ${Object.entries(ms).map(([k,v])=>`<div class="card"><span class="mut">${esc(k)} · ${esc(v.e||'—')}</span><b>${nf(v.q)}</b></div>`).join('')}</div>
  ${tbl(['Hora','Máquina','Funcionário','Item','Qtd',''],S.data.map(r=>[new Date(r.time).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),esc(r.machine),esc(r.employee||'—'),(r.kind==='fita'?dot(r.tape_color):'')+esc(desc(r)),nf(r.quantity)+(r.kind==='fita'?' cx':''),`<button class="btn r s" data-a="delp" data-id="${r.id}">Excluir</button>`]))}`}
 else if(S.tab==='pap'){const[a,b]=await Promise.all([adm('admin_productions',{d_from:S.from,d_to:S.to}),adm('admin_state',{p_day:today()})]);S.data=a;S.mach=b.machines;t.innerHTML=papHTML()}
 else if(S.tab==='rel'){S.data=await adm('admin_productions',{d_from:S.from,d_to:S.to});t.innerHTML=relHTML()}
 else if(S.tab==='fita'){S.stock=await adm('admin_tape_stock');S.dem=await adm('admin_demands');t.innerHTML=fitaHTML()}
 else if(S.tab==='cfg')t.innerHTML=cfgHTML();else{const a=await adm('admin_state',{p_day:S.eday});S.emp=a.employees;S.mach=a.machines;t.innerHTML=S.tab==='eq'?funcHTML():maqHTML()}}
function agg(rows,key,cols){const m={};rows.forEach(r=>{const k=key(r);const o=m[k]=m[k]||{};const c=cols(r);o[c]=(o[c]||0)+r.quantity});return Object.entries(m).sort((a,b)=>a[0].localeCompare(b[0],'pt',{numeric:true}))}
function relHTML(){const d=S.data,c=r=>r.kind==='fita'?'F':r.paper_type==='kraft'?'K':'M';
 const row=(k,o)=>[esc(k),nf(o.K),nf(o.M),nf(o.F)];
 const H=['','Kraft','Mix','Fita (caixas)'];
 const by=key=>agg(d,key,c).map(([k,o])=>row(k,o));
 const pap=agg(d.filter(r=>r.kind==='papel'),r=>`${r.paper_type==='kraft'?'Kraft':'Mix'} ${String(r.size).padStart(3,'0')}`,()=>'q').map(([k,o])=>[esc(k.replace(' 0',' ').replace(' 0',' ')),nf(o.q)]);
 const fit=agg(d.filter(r=>r.kind==='fita'),r=>`${cap(r.tape_color)} · ${r.tape_width}mm × 40m`,()=>'q').map(([k,o])=>[esc(k),nf(o.q),nf(o.q*BOX[+k.match(/(\d+)mm/)[1]])]);
 return`<div class="bar"><input type="date" id="from" value="${S.from}" style="max-width:160px"><input type="date" id="to" value="${S.to}" style="max-width:160px">
 <button class="btn g s" data-a="rng" data-r="7">7 dias</button><button class="btn g s" data-a="rng" data-r="m">Este mês</button><button class="btn g s" data-a="rng" data-r="30">30 dias</button><button class="btn s" data-a="reload">Ver</button><button class="btn g s" data-a="csv">Baixar CSV</button></div>
 <h2>Por máquina</h2>${tbl(['Máquina',...H.slice(1)],by(r=>r.machine))}
 <h2>Por funcionário</h2>${tbl(['Funcionário',...H.slice(1)],by(r=>r.employee||'—'))}
 <h2>Papel por tipo e tamanho</h2>${tbl(['Tipo / tamanho','Qtd'],pap)}
 <h2>Fitas produzidas</h2>${tbl(['Cor · medida','Caixas','Unidades'],fit)}
 <h2>Por mês</h2>${tbl(['Mês',...H.slice(1)],by(r=>r.date.slice(0,7)).map(r=>r))}
 <h2>Por dia</h2>${tbl(['Dia',...H.slice(1)],agg(d,r=>r.date,c).map(([k,o])=>row(fd(k),o)))}`}
const PCOLS=[...KR.map(z=>['kraft',z]),...MX.map(z=>['mix',z])],pl=([t,z])=>(t==='kraft'?'Kraft ':'Mix ')+z,cell=v=>v?nf(v):'–';
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],mes=m=>MES[+m.slice(5,7)-1]+'/'+m.slice(0,4);
const ymd=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const wday=d=>new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'short'});
const sm=(rs,f)=>rs.filter(f).reduce((a,r)=>a+r.quantity,0);
const hbars=(items,max)=>items.map(([l,v])=>`<div style="display:grid;grid-template-columns:96px 1fr 64px;gap:8px;align-items:center;margin:6px 0"><span>${esc(l)}</span><div style="height:14px;background:var(--b);border-radius:8px;overflow:hidden"><div style="height:100%;width:${max?v/max*100:0}%;background:var(--n)"></div></div><b style="text-align:right">${nf(v)}</b></div>`).join('')||'<p class="mut">Sem dados no período</p>';
const vchart=(items)=>{const mx=Math.max(1,...items.map(i=>i[1]));return`<div style="display:flex;align-items:flex-end;gap:3px;height:170px;overflow-x:auto;padding-top:6px">${items.map(([l,v])=>`<div title="${esc(l)}: ${nf(v)}" style="flex:1;min-width:${items.length>20?18:34}px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center"><span style="font-size:10px">${v?nf(v):''}</span><div style="width:100%;background:var(--n);border-radius:4px 4px 0 0;height:${v/mx*80}%;min-height:${v?2:0}px"></div><small class="mut" style="font-size:10px">${esc(l)}</small></div>`).join('')}</div>`};
function papHTML(){
 const d=S.data.filter(r=>r.kind==='papel'),tot=sumq(d),names=S.mach.filter(m=>m.kind==='papel').map(m=>m.name);
 const byDay={};d.forEach(r=>byDay[r.date]=(byDay[r.date]||0)+r.quantity);
 const days=Object.keys(byDay).sort(),nd=days.length,bestD=Object.entries(byDay).sort((a,b)=>b[1]-a[1])[0];
 const M=names.map(n=>{const rs=d.filter(r=>r.machine===n),dd={};rs.forEach(r=>dd[r.date]=(dd[r.date]||0)+r.quantity);const ds=Object.entries(dd).sort((a,b)=>b[1]-a[1]),q=sumq(rs);
  return{n,q,k:sm(rs,r=>r.paper_type==='kraft'),m:sm(rs,r=>r.paper_type==='mix'),nd:ds.length,avg:ds.length?q/ds.length:0,bd:ds[0],emp:[...new Set(rs.map(r=>r.employee).filter(Boolean))].join(', ')||'—'}}).sort((a,b)=>b.q-a.q);
 const sizes=PCOLS.map(c=>[pl(c),sm(d,r=>r.paper_type===c[0]&&r.size===c[1])]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 const F=S.from,T=S.to,range=(new Date(T)-new Date(F))/864e5;let chart;
 if(range<=62){const it=[];for(let x=new Date(F+'T12:00:00');ymd(x)<=T;x.setDate(x.getDate()+1)){const k=ymd(x);it.push([k.slice(8),byDay[k]||0])}chart=['Produção por dia',it]}
 else{const bm={};d.forEach(r=>{const k=r.date.slice(0,7);bm[k]=(bm[k]||0)+r.quantity});chart=['Produção por mês',Object.keys(bm).sort().map(k=>[mes(k),bm[k]])]}
 const months=[...new Set(d.map(r=>r.date.slice(0,7)))].sort();
 const mrow=n=>names.map(x=>cell(sm(d.filter(r=>r.date.startsWith(n)),r=>r.machine===x)));
 return`<div class="bar"><input type="date" id="from" value="${S.from}" style="max-width:160px"><input type="date" id="to" value="${S.to}" style="max-width:160px"><button class="btn s" data-a="reload">Ver</button></div>
 <div class="bar"><button class="btn g s" data-a="rng" data-r="1">Hoje</button><button class="btn g s" data-a="rng" data-r="7">7 dias</button><button class="btn g s" data-a="rng" data-r="30">30 dias</button><button class="btn g s" data-a="rng" data-r="m">Este mês</button><button class="btn g s" data-a="rng" data-r="pm">Mês passado</button><button class="btn g s" data-a="rng" data-r="y">Este ano</button></div>
 <div class="tot"><div class="card hl"><span class="mut">Total de papel</span><b>${nf(tot)}</b></div><div class="card"><span class="mut">Kraft · Mix</span><b style="font-size:22px">${nf(sm(d,r=>r.paper_type==='kraft'))} · ${nf(sm(d,r=>r.paper_type==='mix'))}</b></div>
 <div class="card"><span class="mut">Média por dia</span><b>${nf(Math.round(nd?tot/nd:0))}</b></div><div class="card"><span class="mut">Melhor dia</span><b>${bestD?nf(bestD[1]):'–'}</b><span class="mut">${bestD?fd(bestD[0]):''}</span></div>
 <div class="card"><span class="mut">Melhor máquina</span><b style="font-size:22px">${M[0]&&M[0].q?esc(M[0].n):'–'}</b><span class="mut">${M[0]&&M[0].q?nf(M[0].q)+' · '+esc(M[0].emp):''}</span></div></div>
 <h2>Ranking de máquinas</h2><div class="card">${hbars(M.map(m=>[m.n,m.q]),M[0]?M[0].q:0)}</div>
 ${tbl(['#','Máquina','Funcionário','Total','% do total','Média/dia','Melhor dia','Kraft','Mix'],M.map((m,i)=>[String(i+1),esc(m.n),esc(m.emp),nf(m.q),tot?Math.round(m.q/tot*100)+'%':'–',nf(Math.round(m.avg)),m.bd?nf(m.bd[1])+' ('+fd(m.bd[0]).slice(0,5)+')':'–',cell(m.k),cell(m.m)]))}
 <h2>${chart[0]}</h2><div class="card">${vchart(chart[1])}</div>
 <h2>Quanto de cada papel (tipo e tamanho)</h2><div class="card">${hbars(sizes,sizes[0]?sizes[0][1]:0)}</div>
 <h2>Máquina × tipo e tamanho</h2>${tbl(['Máquina',...PCOLS.map(pl),'Total'],[...names.map(n=>{const rs=d.filter(r=>r.machine===n);return[esc(n),...PCOLS.map(([t,z])=>cell(sm(rs,r=>r.paper_type===t&&r.size===z))),nf(sumq(rs))]}),['TOTAL',...PCOLS.map(([t,z])=>cell(sm(d,r=>r.paper_type===t&&r.size===z))),nf(tot)]])}
 <h2>Por mês × tipo e tamanho</h2>${tbl(['Mês',...PCOLS.map(pl),'Total'],months.map(m=>{const rs=d.filter(r=>r.date.startsWith(m));return[mes(m),...PCOLS.map(([t,z])=>cell(sm(rs,r=>r.paper_type===t&&r.size===z))),nf(sumq(rs))]}))}
 <h2>Por mês × máquina</h2>${tbl(['Mês',...names,'Total'],months.map(m=>[mes(m),...mrow(m),nf(sm(d,r=>r.date.startsWith(m)))]))}
 <h2>Por dia × máquina</h2>${tbl(['Dia',...names,'Kraft','Mix','Total'],[...days].reverse().map(k=>{const rs=d.filter(r=>r.date===k);return[fd(k)+' '+wday(k),...names.map(n=>cell(sm(rs,r=>r.machine===n))),nf(sm(rs,r=>r.paper_type==='kraft')),nf(sm(rs,r=>r.paper_type==='mix')),nf(sumq(rs))]}))}
 <h2>Por funcionário</h2>${tbl(['Funcionário','Kraft','Mix','Total'],[...new Set(d.map(r=>r.employee||'—'))].map(e=>{const rs=d.filter(r=>(r.employee||'—')===e);return[esc(e),nf(sm(rs,r=>r.paper_type==='kraft')),nf(sm(rs,r=>r.paper_type==='mix')),nf(sumq(rs))]}).sort((a,b)=>parseInt(b[3].replace(/\D/g,''))-parseInt(a[3].replace(/\D/g,''))))}`}
function fitaHTML(){const s=S.stock.stock;
 const admDem=d=>`<div class="card" style="${d.done>=d.boxes?'border-color:var(--ok)':''}">${demBody(d)}<div class="bar" style="margin:10px 0 0"><span class="chip">${{aberta:'Aberta',finalizada:'Finalizada',encerrada:'Cancelada'}[d.status]}</span><span class="mut">enviada em ${fd(d.created.slice(0,10))}</span>${d.status==='aberta'?`<button class="btn s" data-a="finD" data-id="${d.id}" data-w="${d.width}" data-b="${d.boxes}">✔ Finalizar e abater do estoque</button><button class="btn g s" data-a="closeD" data-id="${d.id}">Cancelar</button>`:''}${S.role==='admin'?`<button class="btn r s" data-a="delD" data-id="${d.id}">Excluir</button>`:''}</div></div>`;
 return`<p class="mut" style="margin-top:-6px">Tudo em <b>caixas</b>: 18mm = 66 un · 24mm = 48 un · 48mm = 24 un.</p><div class="card"><input id="on" placeholder="Cliente / observação da venda (opcional)"></div>`+COL.map(c=>{const it=s.filter(x=>x.color===c),tot=it.reduce((a,x)=>a+x.produced-x.sold,0);
 return`<div class="fc"><h3 style="background:${CC[c]};color:${TX[c]};${c==='branca'?'border-bottom:1px solid var(--b)':''}"><span>Fita ${c}</span><span>${nf(tot)} caixas</span></h3>${it.map(x=>{const b=x.produced-x.sold;
  return`<div class="fr"><div><b>${x.width}mm × 40m</b><div class="mut">Prod. ${nf(x.produced)} · Vend. ${nf(x.sold)} cx</div></div><div class="st ${b<=0?'er':''}">${nf(b)}<div class="mut" style="font-size:12px;font-weight:400">cx · ${nf(b*BOX[x.width])} un</div></div><input type="number" inputmode="numeric" min="1" id="q-${x.width}-${c}" placeholder="Caixas" aria-label="Caixas vendidas"><button class="btn s" data-a="out" data-w="${x.width}" data-c="${c}">Retirar</button></div>`}).join('')}</div>`}).join('')
 +`<h2>Enviar demanda para a máquina de fita</h2><div class="card"><div class="two">${sel(COL.map(c=>[c,cap(c)]),'','Cor','id="dc"')}${sel(WID.map(w=>[w,w+'mm × 40m']),'','Medida','id="dw"')}</div><div class="two" style="margin-top:8px"><input type="number" inputmode="numeric" min="1" id="dq" placeholder="Caixas a produzir"><input id="dn" placeholder="Observação (opcional)"></div><p><button class="btn" data-a="addD">Enviar demanda</button></p></div>${S.dem.length?S.dem.map(admDem).join(''):'<p class="mut">Nenhuma demanda enviada.</p>'}`
 +`<h2>Últimas saídas</h2>${tbl(['Data','Fita','Caixas','Obs.'].concat(S.role==='admin'?['']:[]),S.stock.outs.map(o=>[fd(o.date),dot(o.color)+cap(o.color)+' '+o.width+'mm',nf(o.quantity),esc(o.note||'')].concat(S.role==='admin'?[`<button class="btn r s" data-a="delo" data-id="${o.id}">Excluir</button>`]:[])))}`}
function funcHTML(){return`<div class="bar"><input id="en" placeholder="Nome do novo funcionário" style="max-width:280px"><button class="btn" data-a="addE">Cadastrar</button></div>
 ${tbl(['Nome','Situação',''],S.emp.map(e=>[esc(e.name),e.active?'<span class="ok">Ativo</span>':'<span class="mut">Inativo</span>',`<button class="btn g s" data-a="togE" data-id="${e.id}" data-v="${!e.active}">${e.active?'Desativar':'Ativar'}</button>`]))}`}
function maqHTML(){const act=S.emp.filter(e=>e.active).map(e=>[e.id,e.name]);return`<p class="mut">“Padrão” é quem roda a máquina normalmente. Para trocar só em um dia, escolha a data e o funcionário daquele dia.</p>
 <div class="bar"><b>Dia:</b><input type="date" id="eday" value="${S.eday}" style="max-width:170px"></div>
 ${tbl(['Máquina','Funcionário padrão','No dia '+fd(S.eday)],S.mach.map(m=>[esc(m.name),sel(act,m.default_employee_id,'— nenhum —',`data-e="def" data-id="${m.id}"`),sel(act,m.day_employee_id,'— usa o padrão —',`data-e="day" data-id="${m.id}"`)]))}`}
function cfgHTML(){return`<div class="card" style="max-width:420px"><h3 style="margin-top:0">Trocar senha do administrativo</h3><input type="password" id="np" placeholder="Nova senha (mínimo 6 caracteres)"><p><button class="btn" data-a="chpw">Salvar nova senha</button></p></div><div class="card" style="max-width:420px"><h3 style="margin-top:0">Senha do acesso comercial</h3><input type="password" id="cp" placeholder="Nova senha do comercial (mínimo 6)"><p><button class="btn" data-a="chcom">Salvar senha do comercial</button></p></div>`}
function csv(){const h=['Data','Máquina','Funcionário','Tipo','Tamanho','Largura','Cor','Quantidade (fita em caixas)','Unidades'];const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
 const L=[h.join(';'),...S.data.map(r=>[fd(r.date),r.machine,r.employee||'',r.paper_type||'fita',r.size||'',r.tape_width||'',r.tape_color||'',r.quantity,r.kind==='fita'?r.quantity*BOX[r.tape_width]:r.quantity].map(q).join(';'))];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+L.join('\n')],{type:'text/csv'}));a.download=`producao_${S.from}_${S.to}.csv`;a.click()}

/* ---------- RENDER / EVENTOS ---------- */
function render(){$('#who').innerHTML=S.v==='admin'?'<button class="btn g s" data-a="push">🔔 Avisos</button>'+(MODE==='vendas'?'':'<button class="btn s" data-a="logout">Sair</button>'):'';const v={home:viewHome,machine:viewMachine,done:viewDone,login:viewLogin,admin:viewAdmin}[S.v];$('#app').innerHTML=v();if(S.v==='admin')run(loadTab)}
const A={
 pick:async d=>{S.m=S.ms.find(m=>m.id==d.id);S.rows=[newRow()];S.fi=S.m.kind==='fita'?await rpc('fita_info'):null;localStorage.setItem('lastM',d.id);S.v='machine';render()},
 back:()=>{localStorage.removeItem('lastM');return run(home)},add:()=>{S.rows.push(newRow());render()},del:d=>{S.rows.splice(d.n,1);if(!S.rows.length)S.rows.push(newRow());render()},
 again:async()=>{S.rows=[newRow()];if(S.m.kind==='fita')S.fi=await rpc('fita_info');S.v='machine';render()},
 send:async()=>{const p=S.m.kind==='papel';const bad=S.rows.some(r=>!(+r.q>0)||(p?!r.s:!r.w||!r.c));if(bad)return toast('Preencha todos os campos de cada linha');
  const items=S.rows.map(r=>p?{paper_type:r.t,size:+r.s,quantity:+r.q}:{tape_width:+r.w,tape_color:r.c,quantity:+r.q});
  S.done=await rpc('submit_production',{p_machine:S.m.id,p_items:items});S.v='done';render()},
 adminGo:()=>{S.v=S.pw&&S.role?'admin':'login';if(S.v==='admin'&&S.role==='com')S.tab='fita';render()},
 login:async()=>{const pw=$('#pw').value,role=await rpc('login_role',{p:pw});if(MODE==='vendas'&&role!=='com')throw new Error('Código inválido para o setor de vendas');S.pw=pw;S.role=role;if(MODE==='vendas')localStorage.setItem('comPw',pw);else{sessionStorage.setItem('pw',pw);sessionStorage.setItem('role',role)}S.tab=role==='com'?'fita':'hoje';S.v='admin';render()},
 logout:()=>{S.pw='';S.role='';sessionStorage.removeItem('pw');sessionStorage.removeItem('role');run(home)},
 tab:d=>{S.tab=d.k;if(d.k==='pap'&&S.from===S.to)S.from=today().slice(0,8)+'01';render()},reload:()=>{const x=$('#day');if(x)S.day=x.value||S.day;const f=$('#from');if(f){S.from=f.value;S.to=$('#to').value}return loadTab()},
 rng:d=>{const t=new Date(today()+'T12:00:00');S.to=today();if(d.r==='m')S.from=S.to.slice(0,8)+'01';else if(d.r==='y')S.from=S.to.slice(0,4)+'-01-01';else if(d.r==='pm'){S.from=ymd(new Date(t.getFullYear(),t.getMonth()-1,1));S.to=ymd(new Date(t.getFullYear(),t.getMonth(),0))}else{t.setDate(t.getDate()-(+d.r-1));S.from=t.toISOString().slice(0,10)}return loadTab()},
 csv,delp:async d=>{if(confirm('Excluir este lançamento?')){await adm('admin_delete',{p_table:'productions',p_id:+d.id});loadTab()}},
 delo:async d=>{if(confirm('Excluir esta saída?')){await adm('admin_delete',{p_table:'tape_out',p_id:+d.id});loadTab()}},
 out:async d=>{const q=+$('#q-'+d.w+'-'+d.c).value;if(!(q>0))return toast('Digite a quantidade');await adm('admin_tape_out',{p_width:+d.w,p_color:d.c,p_qty:q,p_note:$('#on').value});toast('Saída registrada',1);loadTab()},
 addD:async()=>{const c=$('#dc').value,w=+$('#dw').value,q=+$('#dq').value;if(!c||!w||!(q>0))return toast('Escolha cor, medida e caixas');await adm('admin_add_demand',{p_width:w,p_color:c,p_boxes:q,p_note:$('#dn').value});toast('Demanda enviada',1);loadTab()},
 finD:async d=>{if(confirm(`Finalizar a demanda e retirar ${d.b} caixas (${nf(d.b*BOX[d.w])} un) do estoque?`)){await adm('admin_finalize_demand',{p_id:+d.id});toast('Demanda finalizada e estoque abatido',1);loadTab()}},
 closeD:async d=>{if(confirm('Cancelar esta demanda SEM abater do estoque?')){await adm('admin_close_demand',{p_id:+d.id});loadTab()}},
 delD:async d=>{if(confirm('Excluir esta demanda?')){await adm('admin_delete',{p_table:'demands',p_id:+d.id});loadTab()}},
 chcom:async()=>{await adm('admin_set_com_password',{p_new:$('#cp').value});toast('Senha do comercial alterada',1);$('#cp').value=''},
 push:()=>enablePush(S.role),pushFita:()=>enablePush('fita'),
 addE:async()=>{await adm('admin_add_employee',{p_name:$('#en').value});loadTab()},
 togE:async d=>{await adm('admin_toggle_employee',{p_id:+d.id,p_active:d.v==='true'});loadTab()},
 chpw:async()=>{const n=$('#np').value;await adm('admin_change_password',{p_new:n});S.pw=n;sessionStorage.setItem('pw',n);toast('Senha alterada',1);$('#np').value=''}
};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a&&A[a.dataset.a])run(()=>A[a.dataset.a](a.dataset))});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.i){const r=S.rows[+t.dataset.n],k=t.dataset.i;r[k]=t.value;if(k==='t'){r.s='';render()}}
 else if(t.dataset.e){const e2=t.value?+t.value:null;run(async()=>{if(t.dataset.e==='def')await adm('admin_set_default',{p_machine:+t.dataset.id,p_employee:e2});else await adm('admin_set_day',{p_machine:+t.dataset.id,p_day:S.eday,p_employee:e2});toast('Salvo',1)})}
 else if(t.id==='eday'){S.eday=t.value||today();run(loadTab)}
 else if(t.id==='day'){S.day=t.value||today();run(loadTab)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.i==='q')S.rows[+t.dataset.n].q=t.value});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pw')run(A.login)});
let busy=false;
async function tick(){
 if(busy||document.visibilityState!=='visible')return;busy=true;
 try{
  if(S.v==='admin'&&(S.tab==='hoje'||S.tab==='fita'||S.tab==='pap')){const a=document.activeElement;
   if(!(a&&a.closest&&a.closest('#tab')&&/INPUT|SELECT/.test(a.tagName))){
    const snap={};document.querySelectorAll('#tab [id]').forEach(e=>{if('value' in e)snap[e.id]=e.value});
    await loadTab();for(const k in snap){const e=document.getElementById(k);if(e&&'value' in e&&e.value!==snap[k])e.value=snap[k]}}}
  else if(S.v==='machine'&&S.m&&S.m.kind==='fita'){S.fi=await rpc('fita_info');const f=$('#fpanel');if(f)f.innerHTML=fitaPanelInner()}
 }catch(e){}finally{busy=false}}
setInterval(tick,4000);document.addEventListener('visibilitychange',tick);
async function start(){
 if(MODE==='fita'){S.ms=await rpc('list_machines');S.m=S.ms.find(m=>m.kind==='fita');S.rows=[newRow()];S.fi=await rpc('fita_info');S.v='machine';return render()}
 if(MODE==='vendas'){const pw=localStorage.getItem('comPw');
  if(pw){let ok=true;try{ok=(await rpc('login_role',{p:pw}))==='com'}catch(e){ok=e.message!=='senha_invalida'}
   if(ok){S.pw=pw;S.role='com';S.tab='fita';S.v='admin';return render()}localStorage.removeItem('comPw')}
  S.v='login';return render()}
 await home();const last=localStorage.getItem('lastM'),m=last&&S.ms.find(x=>x.id==last);
 if(m){S.m=m;S.rows=[newRow()];S.v='machine';render()}}
run(start);
