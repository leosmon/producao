/* Página inicial do administrador: escolhe entre Produção e Vendas */
function hubView(){
  if(!S.pw||S.role!=='admin')return`<div class="login"><h1>Painel do administrador</h1><p class="mut">Digite a senha do administrativo.</p><div class="card"><input type="password" id="pw" placeholder="Senha" autocomplete="current-password"><p><button class="btn" style="width:100%" data-a="hubLogin">Entrar</button></p></div></div>`;
  return`<h1>Para onde você quer ir?</h1><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
   <a class="mc" href="index.html#admin"><span class="no">🏭</span><b>Produção</b><span>Lançamentos de papel e fita, relatórios, equipe e ajustes</span></a>
   <a class="mc" href="${PEDIDOS_URL}"><span class="no">💼</span><b>Vendas</b><span>Pedidos dos vendedores, clientes e catálogo</span></a></div>`}
function hubRender(){$('#who').innerHTML=S.role==='admin'&&S.pw?'<button class="btn s" data-a="hubOut">Sair</button>':'';$('#app').innerHTML=hubView()}
const HUB={
  hubLogin:async()=>{const pw=$('#pw').value,role=await rpc('login_role',{p:pw});if(role!=='admin')throw new Error('Acesso exclusivo do administrador');S.pw=pw;S.role=role;sessionStorage.setItem('pw',pw);sessionStorage.setItem('role',role);hubRender()},
  hubOut:()=>{S.pw='';S.role='';sessionStorage.removeItem('pw');sessionStorage.removeItem('role');hubRender()}};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a&&HUB[a.dataset.a])run(()=>HUB[a.dataset.a]())});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pw')run(HUB.hubLogin)});
hubRender();
