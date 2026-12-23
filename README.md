# Juliana Souza — Cuidadora de Pessoas

Portfólio profissional estático, desenvolvido em Angular standalone, TypeScript e SCSS. Apresenta o cuidado de idosos e crianças neurodivergentes, plantões diários, noturnos e fixos e acompanhamento dentro e fora da residência.

## Executar localmente

```bash
git clone https://github.com/chmoreira12/juliana-cuidadora.git
cd juliana-cuidadora
npm ci
npm start
```

Acesse http://localhost:4200. Utilize as versões de Node e npm indicadas em `.node-version` e `package.json`.

## Validar

```bash
npm run validate
```

## Publicar no Cloudflare

A configuração está pronta para Workers Static Assets (sem backend, sem banco de dados).

```bash
npm run validate
npx wrangler login
npx wrangler deploy
```

O deploy imprime a URL pública. Nenhum domínio próprio ou plano pago é necessário para a configuração inicial de demonstração.

## Personalização

- Conteúdo e seções: `src/app/app.html`.
- Número de WhatsApp e mensagens: `src/app/app.ts`. Todos os botões direcionam para `+55 21 98898-1412`.
- Identidade visual: `src/styles.scss`.
- Fotografias: `public/images/` (imagens fictícias, geradas por IA e identificadas como ilustrativas; não representam a profissional nem pessoas atendidas reais).
- Não foram adicionadas qualificações formais, certificações, preços ou depoimentos não fornecidos. Revise o conteúdo com a profissional antes de publicar.
