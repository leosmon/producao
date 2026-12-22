/* Relatórios: relatório geral, aba Papel (ranking, gráficos, tabelas) e exportação CSV */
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
function csv(){const h=['Data','Máquina','Funcionário','Tipo','Tamanho','Largura','Cor','Quantidade (fita em caixas)','Unidades'];const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
 const L=[h.join(';'),...S.data.map(r=>[fd(r.date),r.machine,r.employee||'',r.paper_type||'fita',r.size||'',r.tape_width||'',r.tape_color||'',r.quantity,r.kind==='fita'?r.quantity*BOX[r.tape_width]:r.quantity].map(q).join(';'))];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+L.join('\n')],{type:'text/csv'}));a.download=`producao_${S.from}_${S.to}.csv`;a.click()}

