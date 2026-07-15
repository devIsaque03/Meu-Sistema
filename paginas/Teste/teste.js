const modal = document.getElementById("modal");

document.getElementById("abrir").onclick = () => {
    modal.classList.add("ativo");
};

document.getElementById("fechar").onclick = () => {
    modal.classList.remove("ativo");
};

// Ativar só se modal tiver a class ativo
modal.addEventListener("click", (e) => {
    if (e.target === modal) { //e.target é o elemento que foi clicado. Se for igual ao modal, significa que o usuário clicou fora do conteúdo do modal.
        modal.classList.remove("ativo");
    }
});

// -----------------------------------------------------