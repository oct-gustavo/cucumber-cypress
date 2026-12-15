import LoginPage from "../../pages/LoginPage";

describe("Login - Intercept", () => {
  it("positivo: login com sucesso (API mockada retorna 200)", () => {
    cy.intercept("POST", "/api/login", {
      statusCode: 200,
      body: { token: "token-falso-123", id: 1, name: "Admin", isAdmin: true },
    }).as("postLogin");

    LoginPage.visitar();
    LoginPage.preencherEmail("admin@biblioteca.com");
    LoginPage.preencherSenha("admin123");
    LoginPage.clicarEntrar();

    cy.wait("@postLogin").then(({ request, response }) => {
      expect(request.body).to.deep.equal({ email: "admin@biblioteca.com", password: "admin123" });
      expect(response.statusCode).to.equal(200);
    });
    cy.location("pathname", { timeout: 10000 }).should("eq", "/admin-dashboard.html");
    cy.window().its("localStorage").invoke("getItem", "authToken").should("eq", "token-falso-123");
  });

  it("negativo: login recusado (API mockada retorna 401)", () => {
    cy.intercept("POST", "/api/login", {
      statusCode: 401,
      body: { message: "Email ou senha incorretos." },
    }).as("postLoginErro");

    LoginPage.visitar();
    LoginPage.preencherEmail("errado@teste.com");
    LoginPage.preencherSenha("senhaerrada");
    LoginPage.clicarEntrar();

    cy.wait("@postLoginErro").its("response.statusCode").should("eq", 401);
    cy.get("#alert-container").should("be.visible").and("contain", "Email ou senha incorretos.");
    cy.location("pathname").should("eq", "/login.html");
  });
});
