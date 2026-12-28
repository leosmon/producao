/* Inicialização: renderização, atualização automática e abertura de cada app */
/* ---------- RENDER / EVENTOS ---------- */
function render(){$('#who').innerHTML=S.v==='admin'?(S.role==='admin'?'<a class="btn g s" href="admin.html">← Painel</a>':'')+'<button class="btn g s" data-a="push">🔔 Avisos</button>'+(MODE==='vendas'&&S.role!=='admin'?'':'<button class="btn s" data-a="logout">Sair</button>'):'';const v={home:viewHome,machine:viewMachine,done:viewDone,login:viewLogin,admin:viewAdmin}[S.v];$('#app').innerHTML=v();if(S.v==='admin')run(loadTab)}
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
 if(MODE==='vendas'&&S.pw&&S.role==='admin'){S.tab='fita';S.v='admin';return render()}
 if(MODE==='all'&&location.hash==='#admin'){if(S.pw&&S.role){S.v='admin';if(S.role==='com')S.tab='fita'}else S.v='login';return render()}
 if(MODE==='vendas'){const pw=localStorage.getItem('comPw');
  if(pw){let ok=true;try{ok=(await rpc('login_role',{p:pw}))==='com'}catch(e){ok=e.message!=='senha_invalida'}
   if(ok){S.pw=pw;S.role='com';S.tab='fita';S.v='admin';return render()}localStorage.removeItem('comPw')}
  S.v='login';return render()}
 await home();const last=localStorage.getItem('lastM'),m=last&&S.ms.find(x=>x.id==last);
 if(m){S.m=m;S.rows=[newRow()];S.v='machine';render()}}
run(start);
