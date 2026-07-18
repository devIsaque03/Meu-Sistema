import { nome, quantidade, unidade, categoria, listaHTML, btnAdicionar, lista } from "./const.js";

export function renderizar(){

    listaHTML.innerHTML = "";

    lista.forEach(item=>{

        listaHTML.innerHTML += `

        <div class="item">

            <div class="${item.comprado ? "comprado" : ""}">

                <h3>${item.nome}</h3>

                <p>
                    ${item.quantidade} ${item.unidade}
                </p>

                <small>${item.categoria}</small>

            </div>

            <div class="acoes">

                <div class="money">
                    <input
                        type="number"
                        id="valor-${item.id}"
                        class="valor"
                        placeholder="Valor"
                        value="">
                </div>

                <button class="alternar" data-id="${item.id}">
                    💰
                </button>

                <button class="excluir" data-id="${item.id}">
                    🗑
                </button>

            </div>

        </div>

        `;

    });

}
