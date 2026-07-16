import { nome, quantidade, unidade, categoria, listaHTML, btnAdicionar, lista } from "./const.js";

function alternar(id){

    const item = lista.find(produto => produto.id === id); // Procura na lista o produto que possui o ID recebido pela função.

    item.comprado = !item.comprado; // Inverte o valor de "comprado": se era false vira true, se era true vira false.

    salvar();

    renderizar();

}

function excluir(id){

    lista = lista.filter(produto => produto.id !== id); // Cria uma nova lista sem o produto que possui o ID recebido.

    salvar();

    renderizar();

}