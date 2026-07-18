import { nome, quantidade, unidade, categoria, listaHTML, btnAdicionar, lista } from "./const.js";

import { salvar } from "./save.js";
import { limparFormulario } from "./clearform.js";
import { renderizar } from "./render.js";

renderizar();

btnAdicionar.addEventListener("click", adicionarItem); //addEventListener significa "Fique observando um acontecimento."

export function adicionarItem(){

    if(nome.value.trim() === ""){ // Verifica se o campo "nome" está vazio. trim() remove espaços no começo e no final.
        alert("Digite o nome do produto."); // Mostra uma mensagem para o usuário.
        return; // Para a execução da função aqui.
    }

    const item = { // Cria um novo objeto que representa um item da lista.

        id: Date.now(), // Cria um ID único usando a data e hora atual em milissegundos.

        nome: nome.value, // Pega o texto digitado no campo "nome".

        quantidade: quantidade.value,

        unidade: unidade.value,

        categoria: categoria.value,

        comprado: false // Todo item começa como "não comprado".

    };

    lista.push(item); // Adiciona o novo objeto dentro da lista de compras. push() significa: "Coloque esse item no final da lista."

    salvar();

    limparFormulario();

    renderizar();

}
