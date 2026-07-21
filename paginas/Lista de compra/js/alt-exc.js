import { nome, quantidade, unidade, categoria, listaHTML, btnAdicionar, lista, btnAlternar, btnExcluir } from "./const.js";

import { salvar } from "./save.js";
import { renderizar } from "./render.js";

listaHTML.addEventListener("click", (e) => { // Qualquer clique dentro da lista de compras vai disparar esse evento.

    if (e.target.classList.contains("alternar")) { // Verifica se o elemento clicado possui a classe "alternar".

        alternar(Number(e.target.dataset.id));

    }

    if (e.target.classList.contains("excluir")) { // Verifica se o elemento clicado possui a classe "excluir".

        excluir(Number(e.target.dataset.id));

    }

});

export function alternar(id){

    const item = lista.find(produto => produto.id === id); // Procura na lista o produto que possui o ID recebido pela função.

    item.comprado = !item.comprado; // Inverte o valor de "comprado": se era false vira true, se era true vira false.

    salvar();

    renderizar();

}

export function excluir(id){

    const indice = lista.findIndex(produto => produto.id === id); // Procura na lista o índice do produto que possui o ID recebido pela função.

    if (indice !== -1) { // Se o índice for diferente de -1, significa que o produto foi encontrado na lista.
        lista.splice(indice, 1);
    }

    salvar();
    renderizar();

}