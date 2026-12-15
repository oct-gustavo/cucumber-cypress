const LoginPage = {
  visitar() {
    cy.visit("/login"); // AJUSTE
  },

  preencherEmail(email) {
    cy.get("#email").type(email); // AJUSTE
  },

  preencherSenha(senha) {
    cy.get("#password").type(senha); // AJUSTE
  },

  clicarEntrar() {
    cy.get("button[type=submit]").click(); // AJUSTE
  },
};

export default LoginPage;