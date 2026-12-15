# Hub de Leitura — testes com Cypress

Projeto de testes para o exercício da EBAC, com Cypress, Cucumber e JavaScript.

## Pré-requisitos

- Node.js 18 ou superior e npm
- Visual Studio Code ou outro editor
- Hub de Leitura integrado com banco de dados e contas de demonstração

## Execução

1. No projeto `hub-de-leitura-integrado`, instale as dependências com `npm install` e inicie o servidor com `npm start`, seguindo as instruções do próprio projeto. O Hub deve estar disponível em `http://localhost:3000`.
2. Nesta pasta, execute `npm ci`.
3. Execute `npm test` para rodar toda a suíte ou `npx cypress open` para abrir a interface.

## Cenários

| Arquivo | Cobertura |
| --- | --- |
| `cypress/e2e/intercept/login.intercept.cy.js` | Login com respostas simuladas 200 e 401, verificando redirecionamento e mensagem de erro |
| `cypress/e2e/appactions/home.appactions.cy.js` | Acesso ao painel administrativo com sessão preparada pela API |
| `cypress/e2e/login.feature` | Login válido e inválido com Cucumber e API real |

O AppAction em `cypress/support/app-actions.js` autentica pela API, prepara o armazenamento local e usa `cy.session` para reutilizar a sessão. A página de login fica em `cypress/pages/LoginPage.js` e é compartilhada pelos testes de interface.

As credenciais usadas são as contas de demonstração do Hub. Para outra porta, configure a variável `CYPRESS_BASE_URL` antes da execução.
