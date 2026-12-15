export const AppActions = {
  // Autentica pela API e prepara o armazenamento usado pela interface.
  login(email = "admin@biblioteca.com", senha = "admin123") {
    cy.session([email, senha], () => {
      cy.visit("/login.html");
      cy.request("POST", "/api/login", { email, password: senha }).then(({ body }) => {
        expect(body.token).to.be.a("string").and.not.be.empty;
        cy.window().then((win) => {
          win.localStorage.setItem("authToken", body.token);
          win.localStorage.setItem("userId", String(body.id));
          win.localStorage.setItem("userName", body.name);
          win.localStorage.setItem("isAdmin", String(body.isAdmin));
        });
      });
    });
  },
};
