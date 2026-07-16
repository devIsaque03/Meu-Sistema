import { nome, quantidade, unidade, categoria, listaHTML, btnAdicionar, lista } from "./const.js";

export function limparFormulario(){

    nome.value = "";

    quantidade.value = 1;

    unidade.value = "Un";

    categoria.value = "Alimentos";

    nome.focus();

}