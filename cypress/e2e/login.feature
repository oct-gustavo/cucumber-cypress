# language: pt
Funcionalidade: Login

  Cenário: Login com credenciais válidas
    Dado que estou na página de login
    Quando preencho o e-mail "admin@biblioteca.com" e a senha "admin123"
    E clico em entrar
    Então vejo a página inicial

  Cenário: Login com credenciais inválidas
    Dado que estou na página de login
    Quando preencho o e-mail "errado@teste.com" e a senha "senhaerrada"
    E clico em entrar
    Então vejo a mensagem de erro "Email ou senha incorretos."