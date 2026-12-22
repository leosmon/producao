/* Comunicação com o Supabase (RPC), tratamento de erros e notificações push */
async function enablePush(role){
 if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))throw new Error('Este aparelho não suporta avisos aqui. No iPhone, primeiro adicione o app à Tela de Início.');
 if(await Notification.requestPermission()!=='granted')throw new Error('Permissão de notificação negada nas configurações do aparelho');
 const reg=await navigator.serviceWorker.ready;
 const sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID)});
 const j=sub.toJSON();
 await rpc('register_push',{p_role:role,p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_pw:role==='fita'?null:S.pw});
 localStorage.setItem('pushOn','1');toast('Avisos ativados ✔',1);const f=$('#fpanel');if(f)f.innerHTML=fitaPanelInner()}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
async function rpc(fn,a){const r=await fetch(U+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:K,Authorization:'Bearer '+K,'Content-Type':'application/json'},body:JSON.stringify(a||{})});
 const t=await r.json().catch(()=>null);if(!r.ok){const m=(t&&t.message)||'Erro de conexão';throw new Error(m)}return t}
const adm=(fn,a)=>rpc(fn,{p:S.pw,...a});
async function run(f){try{await f()}catch(e){if(e.message==='senha_invalida'&&S.v==='admin'){S.pw='';S.role='';sessionStorage.removeItem('pw');sessionStorage.removeItem('role');if(MODE==='vendas')localStorage.removeItem('comPw');S.v='login';render()}toast(ERR[e.message]||e.message)}}
