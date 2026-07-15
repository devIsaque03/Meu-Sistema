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

                <div class="money">
                    <input
                        type="number"
                        id="valor-${item.id}"
                        class="valor"
                        placeholder="Valor"
                        value="">
                </div>

                <button onclick="alternar(${item.id})">
                    💰  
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

function salvar(){

    localStorage.setItem( // Salva um dado no localStorage (memória permanente do navegador).
        "listaCompras", // Nome que será usado para identificar a lista salva.
        JSON.stringify(lista) // Converte a lista em texto antes de salvá-la.
    );

}

function limparFormulario(){

    nome.value = "";

    quantidade.value = 1;

    unidade.value = "Un";

    categoria.value = "Alimentos";

    nome.focus();

}