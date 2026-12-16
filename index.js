const formCadastro = document.getElementById("form-cadastro");
const formLogin = document.getElementById("form-login");
const feedback = document.getElementById("feedback");
const linkEsqueciSenha = document.getElementById("esqueci-senha");

function mostrarMensagem(texto, tipo) {
    if (!feedback) return;
    feedback.textContent = texto;
    feedback.className = `feedback ${tipo}`;
}

// Tela de Cadastro (index.html)
if (formCadastro) {
    formCadastro.addEventListener("submit", function (event) {
        event.preventDefault();

        

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmar-senha").value;

        if (senha !== confirmarSenha) {
            mostrarMensagem("As senhas não coincidem.", "erro");
            document.getElementById("confirmar-senha").focus();
            return;
        }

        localStorage.setItem("usuarioCadastrado", JSON.stringify({ nome, email, senha }));
        mostrarMensagem("Cadastro realizado! Redirecionando...", "sucesso");

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);
    });
}

// Tela de Login (login.html)
if (formLogin) {
    formLogin.addEventListener("submit", function (event) {
        event.preventDefault();

        const emailDigitado = document.getElementById("login-email").value.trim();
        const senhaDigitada = document.getElementById("login-senha").value;
        const dadosSalvos = JSON.parse(localStorage.getItem("usuarioCadastrado"));

        if (!dadosSalvos) {
            mostrarMensagem("Nenhuma conta encontrada. Cadastre-se primeiro.", "erro");
            return;
        }

        if (emailDigitado === dadosSalvos.email && senhaDigitada === dadosSalvos.senha) {
            mostrarMensagem(`Bem-vindo(a), ${dadosSalvos.nome}! Login efetuado.`, "sucesso");
            formLogin.reset();
        } else {
            mostrarMensagem("E-mail ou senha incorretos.", "erro");
        }
    });
}

// Ação para o link "Esqueci a senha"
if (linkEsqueciSenha) {
    linkEsqueciSenha.addEventListener("click", function (event) {
        event.preventDefault();
        const dadosSalvos = JSON.parse(localStorage.getItem("usuarioCadastrado"));

        if (dadosSalvos) {
            mostrarMensagem(`Dica: o e-mail cadastrado é ${dadosSalvos.email}.`, "sucesso");
        } else {
            mostrarMensagem("Nenhuma conta cadastrada neste navegador.", "erro");
        }
    });
}

// Simulação dos botões Google e Apple
const botoesSociais = document.querySelectorAll(".btn-social");

botoesSociais.forEach((botao) => {
    botao.addEventListener("click", function () {
        const provedor = this.dataset.provider;
        mostrarMensagem(`Autenticação com ${provedor} iniciada (requer integração OAuth).`, "sucesso");
    });
});
