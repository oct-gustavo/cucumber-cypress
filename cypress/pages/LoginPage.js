const LoginPage = {
  visitar() {
    cy.visit("/login.html");
  },

  preencherEmail(email) {
    cy.get("#email").clear().type(email);
  },

  preencherSenha(senha) {
    cy.get("#password").clear().type(senha, { log: false });
  },

  clicarEntrar() {
    cy.get("#login-btn").click();
  },
};

export default LoginPage;
