import { modal } from "./const.js";

// Guarda qual janela está aberta no momento.
let modalAtivo = null;

// Abre o modal correspondente ao botão clicado.
document.querySelectorAll("[data-modal]").forEach(botao => {

    botao.onclick = () => {

        // Lê o ID informado no atributo data-modal.
        const id = botao.dataset.modal;

        // Procura o modal correspondente.
        modalAtivo = document.getElementById(id);

        // Exibe o fundo escuro.
        modal.classList.add("ativo");

        // Exibe a janela.
        modalAtivo.classList.add("ativo");
    };

});

// Fecha o modal ao clicar no fundo escuro.
modal.addEventListener("click", (e) => {

    // Garante que o clique foi no fundo, e não na janela.
    if (e.target === modal && modalAtivo) {

        modalAtivo.classList.remove("ativo");

        modal.classList.remove("ativo");

        modalAtivo = null;
    }

});