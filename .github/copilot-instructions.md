# Instruções do Projeto (@cotocopositivo)

## Diretrizes Obrigatórias
- **Analytics:** Preservar obrigatoriamente as tags GA4 e Microsoft Clarity nas páginas do portal e do funil.
- **Protocolo de Entrada de Produto (Cascata Obrigatória):** Sempre que um novo produto ou oferta for criado/alterado, atualizar obrigatoriamente em cascata antes do commit: (1) catálogo (`apps-catalog.js`, `products-registry.js`, `api/_products.js` ou `funnel-config.js`), (2) mapeamento da oferta/preço Hotmart (`api/webhook-ativacao.js`), (3) rewrites no `vercel.json`, (4) `sitemap.xml`, (5) `llms.txt` e `llms-full.txt` (`node scripts/generate_llms_txt.mjs`), (6) ping IndexNow e (7) `ECOSYSTEM_STATE.md` via `sync_state.py` — nunca exigir comandos manuais do usuário.
