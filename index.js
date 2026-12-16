// cSpell:ignore usuario botao subtitulo
const formCadastro = document.getElementById("form-cadastro");
const formLogin = document.getElementById("form-login");
const formRecuperar = document.getElementById("form-recuperar");
const feedback = document.getElementById("feedback");
const botoesSociais = document.querySelectorAll(".btn-social");

function mostrarMensagem(texto, tipo) {
    if (!feedback) return;
    feedback.textContent = texto;
    feedback.className = `feedback ${tipo}`;
}

// 1. Cadastro (index.html)
if (formCadastro) {
    formCadastro.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmar-senha").value;
        const aceiteTermos = document.getElementById("aceite-termos");

        if (senha !== confirmarSenha) {
            mostrarMensagem("As senhas não coincidem.", "erro");
            document.getElementById("confirmar-senha").focus();
            return;
        }

        if (aceiteTermos && !aceiteTermos.checked) {
            mostrarMensagem("Aceite os Termos de Uso e a Política de Privacidade.", "erro");
            return;
        }

        localStorage.setItem("usuarioCadastrado", JSON.stringify({ nome, email, senha }));
        mostrarMensagem("Cadastro realizado! Redirecionando...", "sucesso");

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);
    });
}

// 2. Login (login.html)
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

// 3. Recuperar Senha (recuperar.html)
if (formRecuperar) {
    formRecuperar.addEventListener("submit", function (event) {
        event.preventDefault();

        const emailDigitado = document.getElementById("rec-email").value.trim();
        const dadosSalvos = JSON.parse(localStorage.getItem("usuarioCadastrado"));

        if (dadosSalvos && dadosSalvos.email === emailDigitado) {
            mostrarMensagem("Link de redefinição enviado para o seu e-mail!", "sucesso");
            formRecuperar.reset();
        } else {
            mostrarMensagem("E-mail não encontrado na base de cadastros.", "erro");
        }
    });
}

// 4. Botões Google e Apple
botoesSociais.forEach((botao) => {
    botao.addEventListener("click", function () {
        const provedor = this.dataset.provider;
        mostrarMensagem(`Autenticação com ${provedor} iniciada (requer OAuth).`, "sucesso");
    });
})