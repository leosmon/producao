/* Ações dos botões e eventos da página */
const A={
 pick:async d=>{S.m=S.ms.find(m=>m.id==d.id);S.rows=[newRow()];S.fi=S.m.kind==='fita'?await rpc('fita_info'):null;localStorage.setItem('lastM',d.id);S.v='machine';render()},
 back:()=>{localStorage.removeItem('lastM');return run(home)},add:()=>{S.rows.push(newRow());render()},del:d=>{S.rows.splice(d.n,1);if(!S.rows.length)S.rows.push(newRow());render()},
 again:async()=>{S.rows=[newRow()];if(S.m.kind==='fita')S.fi=await rpc('fita_info');S.v='machine';render()},
 send:async()=>{const p=S.m.kind==='papel';const bad=S.rows.some(r=>!(+r.q>0)||(p?!r.s:!r.w||!r.c));if(bad)return toast('Preencha todos os campos de cada linha');
  const items=S.rows.map(r=>p?{paper_type:r.t,size:+r.s,quantity:+r.q}:{tape_width:+r.w,tape_color:r.c,quantity:+r.q});
  S.done=await rpc('submit_production',{p_machine:S.m.id,p_items:items});S.v='done';render()},
 adminGo:()=>{S.v=S.pw&&S.role?'admin':'login';if(S.v==='admin'&&S.role==='com')S.tab='fita';render()},
 login:async()=>{const pw=$('#pw').value,role=await rpc('login_role',{p:pw});if(MODE==='vendas'&&role!=='com'&&role!=='admin')throw new Error('Código inválido para o setor de vendas');S.pw=pw;S.role=role;if(MODE==='vendas'&&role==='com')localStorage.setItem('comPw',pw);else{sessionStorage.setItem('pw',pw);sessionStorage.setItem('role',role)}S.tab=(role==='com'||MODE==='vendas')?'fita':'hoje';S.v='admin';render()},
 logout:()=>{S.pw='';S.role='';sessionStorage.removeItem('pw');sessionStorage.removeItem('role');run(home)},
 tab:d=>{S.tab=d.k;if(d.k==='pap'&&S.from===S.to)S.from=today().slice(0,8)+'01';render()},reload:()=>{const x=$('#day');if(x)S.day=x.value||S.day;const f=$('#from');if(f){S.from=f.value;S.to=$('#to').value}return loadTab()},
 rng:d=>{const t=new Date(today()+'T12:00:00');S.to=today();if(d.r==='m')S.from=S.to.slice(0,8)+'01';else if(d.r==='y')S.from=S.to.slice(0,4)+'-01-01';else if(d.r==='pm'){S.from=ymd(new Date(t.getFullYear(),t.getMonth()-1,1));S.to=ymd(new Date(t.getFullYear(),t.getMonth(),0))}else{t.setDate(t.getDate()-(+d.r-1));S.from=t.toISOString().slice(0,10)}return loadTab()},
 csv,delp:async d=>{if(confirm('Excluir este lançamento?')){await adm('admin_delete',{p_table:'productions',p_id:+d.id});loadTab()}},
 delo:async d=>{if(confirm('Excluir esta saída?')){await adm('admin_delete',{p_table:'tape_out',p_id:+d.id});loadTab()}},
 out:async d=>{const q=+$('#q-'+d.w+'-'+d.c).value;if(!(q>0))return toast('Digite a quantidade');await adm('admin_tape_out',{p_width:+d.w,p_color:d.c,p_qty:q,p_note:$('#on').value});toast('Saída registrada',1);loadTab()},
 addD:async()=>{const c=$('#dc').value,w=+$('#dw').value,q=+$('#dq').value;if(!c||!w||!(q>0))return toast('Escolha cor, medida e caixas');const r=await adm('admin_add_demand',{p_width:w,p_color:c,p_boxes:q,p_note:$('#dn').value});toast(r&&r.covered?`Já tem ${nf(r.stock)} caixas em estoque — demanda atendida`:'Demanda enviada',1);loadTab()},
 finD:async d=>{if(confirm(`Finalizar a demanda e retirar ${d.b} caixas (${nf(d.b*BOX[d.w])} un) do estoque?`)){await adm('admin_finalize_demand',{p_id:+d.id});toast('Demanda finalizada e estoque abatido',1);loadTab()}},
 closeD:async d=>{if(confirm('Cancelar esta demanda SEM abater do estoque?')){await adm('admin_close_demand',{p_id:+d.id});loadTab()}},
 delD:async d=>{if(confirm('Excluir esta demanda?')){await adm('admin_delete',{p_table:'demands',p_id:+d.id});loadTab()}},
 addProd:async()=>{const c=$('#pc').value.trim(),w=+$('#pw').value,k=$('#pcor').value;if(!c||!w||!k)return toast('Informe código, medida e cor');await adm('admin_tape_product_save',{p_code:c,p_width:w,p_color:k});toast('Código cadastrado',1);loadTab()},
 delProd:async d=>{if(confirm('Remover este código?')){await adm('admin_tape_product_delete',{p_code:d.code});loadTab()}},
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
