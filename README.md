# Hyvä Demo QA Automation

Automated end-to-end tests for `https://demo.hyva.io/` using Playwright.

## Projeto
Teste automatizado de fluxo de e-commerce com:
- validação de homepage,
- busca por `shirt`,
- clique no último resultado sugerido de autocomplete,
- adição de produto ao carrinho,
- checkout com dados fictícios gerados via `randomuser.me`.

## Tecnologias usadas
- Node.js
- Playwright
- JavaScript
- HTML report do Playwright

## Por que escolhi Playwright?
Escolhi Playwright por ser uma ferramenta moderna para testes end-to-end com:
- suporte nativo a múltiplos navegadores,
- boas APIs para interceptar e aguardar requisições de rede,
- relatório HTML automático,
- boa estabilidade em testes de UI dinâmicos.

### Vantagens da escolha
- fácil configuração para teste de fluxo completo.
- relatório automático `playwright-report`.
- suporte a interceptação de requisições e espera de rede.

### Desvantagens de outras ferramentas
- Cypress: ótimo para UI, mas seu modelo de rede é mais restrito e não suporta múltiplos navegadores nativamente no mesmo nível.
- Selenium: muito poderoso, mas exige mais configuração e manutenção de drivers.
- Robot Framework: bom para automação baseada em palavras-chave, mas menos direto para interceptar requisições e relatórios modernos.

## Casos de uso implementados
- validação de carregamento da homepage;
- busca por `shirt` no topo;
- clique no último item sugerido de autocomplete;
- adição de produto ao carrinho;
- checkout com dados fictícios;
- geração de relatório automático via Playwright.

## Como instalar
1. Instale o Node.js 18+.
2. No diretório do projeto, execute:

```bash
npm install
```

3. Instale os navegadores do Playwright se necessário:

```bash
npx playwright install
```

## Como executar

```bash
npm test
```

Após a execução, o relatório está em `playwright-report/index.html`.

Para abrir o relatório:

```bash
npm run report
```

## Observações sobre o captcha
A criação de conta na tela de Login/Cadastro não foi automatizada porque o formulário utiliza reCAPTCHA, o que exige uma abordagem de bypass ou mocks que não são recomendados para este teste. O fluxo principal de checkout foi mantido completo.

## Repositório
This is a challenge by [Coodesh](https://coodesh.com/)

Link do repositório: https://github.com/eumatheussodre/TestTruckPag

