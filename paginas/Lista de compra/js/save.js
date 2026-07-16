import { nome, quantidade, unidade, categoria, listaHTML, btnAdicionar, lista } from "./const.js";

export function salvar(){

    localStorage.setItem( // Salva um dado no localStorage (memória permanente do navegador).
        "listaCompras", // Nome que será usado para identificar a lista salva.
        JSON.stringify(lista) // Converte a lista em texto antes de salvá-la.
    );

}