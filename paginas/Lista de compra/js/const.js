export const modal = document.getElementById("modal");
export const nome = document.getElementById("nome"); //const é imutável
export const quantidade = document.getElementById("quantidade"); //document.getElementById pega o que item do html com respectivo id e armazena na variável
export const unidade = document.getElementById("unidade");
export const categoria = document.getElementById("categoria");
export const listaHTML = document.getElementById("lista");
export const btnAdicionar = document.getElementById("btnAdicionar");
export const btnAlternar = document.getElementById("alternar");
export const btnExcluir = document.getElementById("excluir");
export const abrir = document.getElementById("abrir");
export const edit = document.getElementById("edit");
export const fecharEdit = document.getElementById("fecharEdit");
export const fecharModal = document.getElementById("fecharModal");

export let lista = JSON.parse(localStorage.getItem("listaCompras")) || []; // Cria uma variável com o que está puxando do localStorage. JSON.parse transforma o que está armazenado na sua origem



