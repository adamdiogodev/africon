# Africon EDU AI — deploy

Este pacote já vem ajustado para rodar fora do Claude.ai: a chamada de IA passa por um backend próprio (`/api/claude.js`), que guarda sua chave da Anthropic em segredo, e os dados ficam salvos no `localStorage` do navegador.

## Passo a passo (Vercel — gratuito)

### 1. Pegue uma chave da API da Anthropic
1. Acesse https://console.anthropic.com (ou https://platform.claude.com — os dois levam ao mesmo lugar)
2. Crie uma conta (é diferente da conta do claude.ai — login pode ser o mesmo, mas é outro produto e outra cobrança)
3. Vá em **Settings → Billing** e adicione um cartão / crédito (mínimo uns US$5 já dá pra rodar bastante tempo com Sonnet)
4. Vá em **Settings → API Keys → Create Key**, dê um nome (ex.: "Africon EDU AI produção") e copie a chave — ela começa com `sk-ant-` e só aparece uma vez

### 2. Suba este projeto pro GitHub
```bash
cd africon-edu-ai
git init
git add .
git commit -m "primeiro deploy"
```
Crie um repositório vazio no GitHub e siga as instruções que ele mostra para dar push (`git remote add origin ...` e `git push`).

### 3. Conecte na Vercel
1. Acesse https://vercel.com e crie conta (dá pra logar direto com GitHub)
2. Clique em **Add New → Project** e escolha o repositório que você acabou de subir
3. Na tela de configuração, **antes de clicar em Deploy**, abra **Environment Variables** e adicione:
   - Nome: `ANTHROPIC_API_KEY`
   - Valor: a chave `sk-ant-...` que você copiou no passo 1
4. Clique em **Deploy**

Em cerca de um minuto você recebe uma URL tipo `https://africon-edu-ai.vercel.app` — já com IA funcionando.

## Testando localmente antes de subir (opcional)
```bash
npm install -g vercel
vercel dev
```
Isso sobe o projeto em `http://localhost:3000` com a função `/api/claude` funcionando — só peça pra ele criar um arquivo `.env` local com `ANTHROPIC_API_KEY=sk-ant-...` (não suba esse arquivo pro GitHub).

## O que muda em relação à versão do Claude.ai
- **IA**: antes chamava `api.anthropic.com` direto do navegador (só funciona dentro do Claude.ai); agora chama `/api/claude`, uma função do seu próprio backend, que é quem tem a chave.
- **Armazenamento**: antes usava `window.storage` (exclusivo do Claude.ai); agora usa `localStorage` do navegador — funciona em qualquer site, mas os dados ficam por navegador/dispositivo, não compartilhados entre usuários.

## Limitações que continuam existindo (mesmo hospedado)
- **Um usuário por navegador** — não há login nem multiusuário. Dois secretários de educação usando de computadores diferentes não veem os mesmos dados.
- **Sem banco de dados real** — se o usuário limpar o navegador, perde os dados. Para produção de verdade, o próximo passo é trocar `localStorage` por um banco (ex.: Supabase, Postgres) com um usuário autenticado por Secretaria.
- **Extração de PDF roda no navegador do usuário** — funciona bem para arquivos de até algumas dezenas de páginas; PDFs muito grandes podem travar o navegador.

Se quiser, no próximo passo dá pra evoluir para login + banco de dados (Supabase é o caminho mais rápido: já vem com autenticação e Postgres prontos e tem plano gratuito).
