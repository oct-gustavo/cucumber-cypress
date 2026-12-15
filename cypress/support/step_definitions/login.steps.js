import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";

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
  cy.url().should("not.include", "/login"); // AJUSTE
});

Then("vejo a mensagem de erro {string}", (mensagem) => {
  cy.contains(mensagem).should("be.visible");
});