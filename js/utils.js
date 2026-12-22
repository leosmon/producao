/* Funções utilitárias: formatação, HTML auxiliar (selects, tabelas, gráficos) e cálculos */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
const fd=d=>String(d).split('-').reverse().join('/');
const nf=n=>Number(n||0).toLocaleString('pt-BR');
const dot=c=>`<i class="dot" style="background:${CC[c]}"></i>`;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const desc=r=>r.kind==='papel'?`${r.paper_type==='kraft'?'Kraft':'Mix'} ${r.size}`:`Fita ${r.tape_width}mm×40m ${r.tape_color}`;
const b64u=b=>Uint8Array.from(atob((b+'='.repeat((4-b.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
function toast(m,ok){const t=$('#toast');t.textContent=m;t.style.background=ok?'#188a42':'#222';t.style.display='block';clearTimeout(toast.k);toast.k=setTimeout(()=>t.style.display='none',3500)}
const sel=(opts,cur,ph,attrs)=>`<select ${attrs}>${ph!=null?`<option value="">${ph}</option>`:''}${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return`<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
const tbl=(h,rows)=>`<div class="sc"><table><tr>${h.map((x,i)=>`<th class="${i?'n':''}">${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${i&&!/^</.test(c)?'n':''}">${c}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${h.length}" class="mut">Sem dados</td></tr>`}</table></div>`;
const sumq=(rs,f)=>rs.filter(f||(()=>1)).reduce((a,r)=>a+r.quantity,0);
function agg(rows,key,cols){const m={};rows.forEach(r=>{const k=key(r);const o=m[k]=m[k]||{};const c=cols(r);o[c]=(o[c]||0)+r.quantity});return Object.entries(m).sort((a,b)=>a[0].localeCompare(b[0],'pt',{numeric:true}))}
const PCOLS=[...KR.map(z=>['kraft',z]),...MX.map(z=>['mix',z])],pl=([t,z])=>(t==='kraft'?'Kraft ':'Mix ')+z,cell=v=>v?nf(v):'–';
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],mes=m=>MES[+m.slice(5,7)-1]+'/'+m.slice(0,4);
const ymd=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const wday=d=>new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'short'});
const sm=(rs,f)=>rs.filter(f).reduce((a,r)=>a+r.quantity,0);
const hbars=(items,max)=>items.map(([l,v])=>`<div style="display:grid;grid-template-columns:96px 1fr 64px;gap:8px;align-items:center;margin:6px 0"><span>${esc(l)}</span><div style="height:14px;background:var(--b);border-radius:8px;overflow:hidden"><div style="height:100%;width:${max?v/max*100:0}%;background:var(--n)"></div></div><b style="text-align:right">${nf(v)}</b></div>`).join('')||'<p class="mut">Sem dados no período</p>';
const vchart=(items)=>{const mx=Math.max(1,...items.map(i=>i[1]));return`<div style="display:flex;align-items:flex-end;gap:3px;height:170px;overflow-x:auto;padding-top:6px">${items.map(([l,v])=>`<div title="${esc(l)}: ${nf(v)}" style="flex:1;min-width:${items.length>20?18:34}px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center"><span style="font-size:10px">${v?nf(v):''}</span><div style="width:100%;background:var(--n);border-radius:4px 4px 0 0;height:${v/mx*80}%;min-height:${v?2:0}px"></div><small class="mut" style="font-size:10px">${esc(l)}</small></div>`).join('')}</div>`};
