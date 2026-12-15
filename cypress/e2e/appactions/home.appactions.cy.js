import { AppActions } from "../../support/app-actions";

describe("AppActions - acesso autenticado", () => {
  beforeEach(() => {
    AppActions.login();
  });

  it("abre o painel com a sessão preparada pela API", () => {
    cy.visit("/admin-dashboard.html");
    cy.location("pathname").should("eq", "/admin-dashboard.html");
    cy.window().its("localStorage").invoke("getItem", "authToken").should("be.a", "string").and("not.be.empty");
  });
});
