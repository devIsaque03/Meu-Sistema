let lista = JSON.parse(localStorage.getItem("listaCompras")) || []; // Cria uma variável com o que está puxando do localStorage. JSON.parse transforma o que está armazenado na sua origem

const nome = document.getElementById("nome"); //const é imutável
const quantidade = document.getElementById("quantidade"); //document.getElementById pega o que item do html com respectivo id e armazena na variável
const unidade = document.getElementById("unidade");
const categoria = document.getElementById("categoria");
const listaHTML = document.getElementById("lista");
const btnAdicionar = document.getElementById("btnAdicionar");

btnAdicionar.addEventListener("click", adicionarItem); //addEventListener significa "Fique observando um acontecimento."

renderizar(); //Chama a função "renderizar"

function adicionarItem(){

    if(nome.value.trim() === ""){
        alert("Digite o nome do produto.");
        return;
    }

    const item = {

        id: Date.now(),

        nome: nome.value,

        quantidade: quantidade.value,

        unidade: unidade.value,

        categoria: categoria.value,

        comprado: false

    };

    lista.push(item);

    salvar();

    limparFormulario();

    renderizar();

}

function renderizar(){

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

                <button onclick="alternar(${item.id})">
                    ✔
                </button>

                <button onclick="excluir(${item.id})">
                    🗑
                </button>

            </div>

        </div>

        `;

    });

}

function alternar(id){

    const item = lista.find(produto => produto.id === id);

    item.comprado = !item.comprado;

    salvar();

    renderizar();

}

function excluir(id){

    lista = lista.filter(produto => produto.id !== id);

    salvar();

    renderizar();

}

function salvar(){

    localStorage.setItem(
        "listaCompras",
        JSON.stringify(lista)
    );

}

function limparFormulario(){

    nome.value = "";

    quantidade.value = 1;

    unidade.value = "Un";

    categoria.value = "Alimentos";

    nome.focus();

}