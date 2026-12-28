# ALEC - Sistema de Controle de Produção

Sistema web (PWA) para lançar a produção de papel e fita, controlar o estoque de fita e enviar demandas para a máquina de fita.

## Apps (3 entradas)
| Página | Para quem | Abre em |
|---|---|---|
| `index.html` | Funcionários do papel e administrativo | Máquinas de papel |
| `fita.html` | Máquina de fita (Henrique) | Direto na máquina de fita |
| `vendas.html` | Setor de vendas | Direto na área de fita (código pedido uma vez) |
| `admin.html` | Administrador | Painel com dois botões: Produção e Vendas (abre o sistema de pedidos no Netlify) |

## Estrutura
```
index.html  fita.html  vendas.html   páginas de entrada
sw.js                                service worker (offline + notificações)
manifest*.webmanifest                manifestos dos 3 apps
css/app.css                          estilos
js/config.js                         modo do app, Supabase, constantes
js/utils.js                          formatação e helpers de HTML
js/state.js                          estado global
js/api.js                            chamadas ao banco e push
js/employee.js                       telas do funcionário
js/admin.js                          área restrita (login, menu, equipe, ajustes)
js/reports.js                        relatórios e aba Papel
js/tape-admin.js                     aba Fita (estoque, demandas, saídas)
js/actions.js                        botões e eventos
js/main.js                           inicialização e atualização automática
js/hub.js                            painel do administrador (admin.html)
img/logo.png                         logo
icons/                               ícones dos apps
```

## Banco de dados
Supabase (projeto `estoque-producao`). Toda a regra de negócio e as senhas ficam em funções do banco; o site só chama essas funções.

## Publicação
GitHub Pages: suba todo o conteúdo desta pasta mantendo as subpastas.
