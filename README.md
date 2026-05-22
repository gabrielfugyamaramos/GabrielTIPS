# Robô de Sinais — Web App para iPhone

Esta é uma versão Web App/PWA do robô de sinais para futebol virtual.

## O que ele faz

- Roda no Safari do iPhone.
- Pode ser salvo na Tela de Início como aplicativo.
- Funciona com robôs de alerta manual.
- Avalia odds, backtest, máxima sem bater, janelas, placares e confirmações.
- Possui gestão de banca, stop loss, stop gain e anti-tilt.
- Salva histórico no próprio aparelho via `localStorage`.

## O que ele não faz

- Não aposta automaticamente.
- Não entra na sua conta da bet365.
- Não coleta login ou senha.
- Não garante lucro.
- Não faz scraping da bet365.

## Arquivos principais

- `index.html` — tela do app.
- `styles.css` — visual responsivo para iPhone.
- `app.js` — motor dos robôs e gestão de banca.
- `manifest.json` — configuração PWA.
- `service-worker.js` — cache offline.
- `icons/` — ícones do app.

## Como usar no iPhone

### Opção recomendada: hospedar como Web App

1. Descompacte este ZIP em um computador.
2. Hospede a pasta em uma plataforma com HTTPS, como:
   - Netlify
   - Vercel
   - GitHub Pages
3. Abra o link no Safari do iPhone.
4. Toque em compartilhar.
5. Toque em **Adicionar à Tela de Início**.

### Teste local simples

No iPhone, você pode descompactar e tentar abrir o `index.html` pelo app Arquivos. Isso serve para teste básico, mas a instalação como PWA, modo offline e cache funcionam melhor hospedados em HTTPS.

## Como operar

1. Abra a aba **Análise**.
2. Informe liga, times, horário e confirmações.
3. Selecione os placares recorrentes.
4. Preencha odds, backtest e máxima sem bater dos mercados que quer analisar.
5. Toque em **Analisar robôs**.
6. O app retorna:
   - **ENTRADA PERMITIDA**, ou
   - **BLOQUEADO**.
7. Registre Green/Red na aba **Banca**.

## Regra de segurança

Se bater stop loss, stop gain, 2 reds seguidos ou limite diário de entradas, o app bloqueia novos sinais.
