import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

Given("que estou na página de login", () => {
  LoginPage.visitar();
});

When("preencho o e-mail {string} e a senha {string}", (email, senha) => {
  LoginPage.preencherEmail(email);
  LoginPage.preencherSenha(senha);
});

When("clico em entrar", () => {
  LoginPage.clicarEntrar();
});

Then("vejo a página inicial", () => {
  cy.location("pathname", { timeout: 10000 }).should("eq", "/admin-dashboard.html");
});

Then("vejo a mensagem de erro {string}", (mensagem) => {
  cy.get("#alert-container").should("be.visible").and("contain", mensagem);
});
