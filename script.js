/* =========================================================
   JAVASCRIPT DO PORTFÓLIO

   Projeto: Portfólio Pessoal - Vinicius Lebre

   Funcionalidades:

   1. Menu responsivo
   2. Modo claro/escuro
   3. Validação do formulário
   4. Simulação de envio
   5. Destaque da seção atual
========================================================= */


/* =========================================================
   1. MENU RESPONSIVO
========================================================= */

// Seleciona o botão que abre o menu no celular
const botaoMenu = document.getElementById("botaoMenu");

// Seleciona a lista que contém os links do menu
const listaMenu = document.getElementById("listaMenu");

// Verifica se os elementos existem
if (botaoMenu && listaMenu) {

    // Abre ou fecha o menu
    botaoMenu.addEventListener("click", function () {

        listaMenu.classList.toggle("menu-aberto");

        // Altera o símbolo do botão
        if (listaMenu.classList.contains("menu-aberto")) {

            botaoMenu.textContent = "✕";
            botaoMenu.setAttribute("aria-label", "Fechar menu");

        } else {

            botaoMenu.textContent = "☰";
            botaoMenu.setAttribute("aria-label", "Abrir menu");

        }

    });


    // Fecha o menu depois que o usuário escolhe uma seção
    const linksMenu = listaMenu.querySelectorAll("a");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {

            listaMenu.classList.remove("menu-aberto");

            botaoMenu.textContent = "☰";

            botaoMenu.setAttribute(
                "aria-label",
                "Abrir menu"
            );

        });

    });

}


/* =========================================================
   2. MODO CLARO / ESCURO
========================================================= */

// Seleciona o botão responsável pela troca de tema
const botaoTema = document.getElementById("botaoTema");

// Verifica se existe um tema salvo no navegador
const temaSalvo = localStorage.getItem("tema");

// Mantém a preferência do usuário
if (temaSalvo === "escuro") {

    document.body.classList.add("modo-escuro");

    if (botaoTema) {

        botaoTema.textContent = "☀️";

    }

}


// Quando o botão de tema for clicado
if (botaoTema) {

    botaoTema.addEventListener("click", function () {

        // Adiciona ou remove o modo escuro
        document.body.classList.toggle("modo-escuro");

        // Verifica qual tema está ativo
        const modoEscuroAtivo =
            document.body.classList.contains("modo-escuro");


        if (modoEscuroAtivo) {

            // Mostra o símbolo do sol
            botaoTema.textContent = "☀️";

            // Salva a preferência
            localStorage.setItem("tema", "escuro");

        } else {

            // Mostra o símbolo da lua
            botaoTema.textContent = "🌙";

            // Salva a preferência
            localStorage.setItem("tema", "claro");

        }

    });

}


/* =========================================================
   3. FORMULÁRIO DE CONTATO
========================================================= */

// Seleciona o formulário
const formulario =
    document.getElementById("formularioContato");

// Seleciona os campos
const campoNome =
    document.getElementById("nome");

const campoEmail =
    document.getElementById("email");

const campoMensagem =
    document.getElementById("mensagem");


// Seleciona os locais das mensagens de erro
const erroNome =
    document.getElementById("erroNome");

const erroEmail =
    document.getElementById("erroEmail");

const erroMensagem =
    document.getElementById("erroMensagem");


// Área que exibirá a mensagem final
const mensagemFormulario =
    document.getElementById("mensagemFormulario");


/* =========================================================
   FUNÇÃO PARA VALIDAR E-MAIL
========================================================= */

function emailValido(email) {

    /*
       Verifica se o e-mail possui uma estrutura básica:

       exemplo@email.com
    */

    const formatoEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return formatoEmail.test(email);

}


/* =========================================================
   EVENTO DE ENVIO DO FORMULÁRIO
========================================================= */

if (
    formulario &&
    campoNome &&
    campoEmail &&
    campoMensagem &&
    erroNome &&
    erroEmail &&
    erroMensagem &&
    mensagemFormulario
) {

    formulario.addEventListener("submit", function (evento) {

        // Impede o formulário de recarregar a página
        evento.preventDefault();


        /* -----------------------------------------------------
           LIMPA AS MENSAGENS ANTERIORES
        ----------------------------------------------------- */

        erroNome.textContent = "";

        erroEmail.textContent = "";

        erroMensagem.textContent = "";

        mensagemFormulario.textContent = "";

        mensagemFormulario.classList.remove(
            "sucesso",
            "erro"
        );


        /* -----------------------------------------------------
           PEGA OS VALORES DIGITADOS
        ----------------------------------------------------- */

        const nome =
            campoNome.value.trim();

        const email =
            campoEmail.value.trim();

        const mensagem =
            campoMensagem.value.trim();


        // Controla se existe algum erro
        let formularioValido = true;


        /* -----------------------------------------------------
           VALIDAÇÃO DO NOME
        ----------------------------------------------------- */

        if (nome === "") {

            erroNome.textContent =
                "Por favor, informe seu nome.";

            formularioValido = false;

        } else if (nome.length < 3) {

            erroNome.textContent =
                "O nome deve possuir pelo menos 3 caracteres.";

            formularioValido = false;

        }


        /* -----------------------------------------------------
           VALIDAÇÃO DO E-MAIL
        ----------------------------------------------------- */

        if (email === "") {

            erroEmail.textContent =
                "Por favor, informe seu e-mail.";

            formularioValido = false;

        } else if (!emailValido(email)) {

            erroEmail.textContent =
                "Digite um e-mail válido.";

            formularioValido = false;

        }


        /* -----------------------------------------------------
           VALIDAÇÃO DA MENSAGEM
        ----------------------------------------------------- */

        if (mensagem === "") {

            erroMensagem.textContent =
                "Por favor, escreva uma mensagem.";

            formularioValido = false;

        } else if (mensagem.length < 10) {

            erroMensagem.textContent =
                "A mensagem deve possuir pelo menos 10 caracteres.";

            formularioValido = false;

        }


        /* -----------------------------------------------------
           VERIFICA SE O FORMULÁRIO É VÁLIDO
        ----------------------------------------------------- */

        if (!formularioValido) {

            mensagemFormulario.textContent =
                "Verifique os campos destacados.";

            mensagemFormulario.classList.add("erro");

            return;

        }


        /* -----------------------------------------------------
           SIMULAÇÃO DO ENVIO
        ----------------------------------------------------- */

        mensagemFormulario.textContent =
            "Mensagem enviada com sucesso! Obrigado pelo contato.";

        mensagemFormulario.classList.add("sucesso");


        /* -----------------------------------------------------
           LIMPA OS CAMPOS APÓS O ENVIO
        ----------------------------------------------------- */

        formulario.reset();

    });

}


/* =========================================================
   4. DESTAQUE DA SEÇÃO ATUAL
========================================================= */

// Seleciona todas as seções
const secoes =
    document.querySelectorAll("section");

// Seleciona os links do menu
const linksNavegacao =
    document.querySelectorAll(".lista-menu a");


/*
   Observa qual seção está aparecendo na tela.
*/

const observador =
    new IntersectionObserver(

        function (entradas) {

            entradas.forEach(function (entrada) {

                if (entrada.isIntersecting) {

                    const idSecao =
                        entrada.target.getAttribute("id");


                    linksNavegacao.forEach(function (link) {

                        link.classList.remove("ativo");


                        if (
                            link.getAttribute("href") ===
                            "#" + idSecao
                        ) {

                            link.classList.add("ativo");

                        }

                    });

                }

            });

        },

        {
            threshold: 0.3
        }

    );


// Começa a observar todas as seções
secoes.forEach(function (secao) {

    observador.observe(secao);

});


/* =========================================================
   5. MENSAGEM NO CONSOLE
========================================================= */

console.log(
    "Portfólio de Vinicius Lebre carregado com sucesso!"
);