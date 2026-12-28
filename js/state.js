/* Estado global da aplicação */
const S={role:sessionStorage.getItem('role')||'',v:'home',ms:[],m:null,rows:[],tab:'hoje',pw:sessionStorage.getItem('pw')||'',day:today(),from:today(),to:today(),data:[],emp:[],mach:[],stock:null,eday:today(),done:0};
if(S.role==='com'||MODE==='vendas')S.tab='fita';
