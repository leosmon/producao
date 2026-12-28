/* Configuração: modo do app, conexão com o Supabase e constantes do negócio */
const MODE=window.MODE||'all';
const U='https://nvrgwvcqarbdksdqqnhb.supabase.co';
const K='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52cmd3dmNxYXJiZGtzZHFxbmhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNzcxNTksImV4cCI6MjExMjg1MzE1OX0.hpOEQuC7fVvdsH0X6iJTU3PI-6Er-8-INc54vcF2HLY';
const KR=[30,40,45,60,80,90,120],MX=[30,45,60,90,120],COL=['verde','amarela','branca'],WID=[18,24,48];
const CC={verde:'#1fa64a',amarela:'#ffd400',branca:'#ffffff'},TX={verde:'#fff',amarela:'#1b1b00',branca:'#1b1b2e'};
const VAPID='BJTPu4yTe4NdlwkV1E9pw8MYanSxkgg9gTQaFchUysujZfF_099k7UTzVa8UQ3jGdxSdLaNbtG2J17sC1mXWyik';
const BOX={18:66,24:48,48:24};
const ERR={senha_invalida:'Senha incorreta',estoque_insuficiente:'Estoque insuficiente para essa saída',senha_curta:'A senha precisa de 6+ caracteres'};
// Sistema de pedidos dos vendedores (Netlify). #admin abre a área do administrador.
const PEDIDOS_URL='https://alec-pedidos-sistema.netlify.app/#admin';
