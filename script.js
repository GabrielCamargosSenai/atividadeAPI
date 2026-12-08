// Lilás - Djavan

// Tive auxilio da IA para me ajudar a desenvolver a atividade, pois não estava compeendendo corretamente a lógica da API que peguei para utilizar.

const btnPesquisa = document.getElementById('btnPesquisar');
const btnLimpeza = document.getElementById('btnLimpar');
const conclusao = document.getElementById('resultado');

btnPesquisa.addEventListener("click", event => {
    event.preventDefault(); // Impede que o navegador recarregue a página qnd clicar no btn

    const inputCod = document.getElementById('codInput');
    const valorCod = inputCod.value.trim(); // Lê e remove os espaços digitados

    if (valorCod === "") {
        alert("Por favor, insira um código válido");
        return;
    }

    const url = `https://brasilapi.com.br/api/banks/v1/${valorCod}`;
    fetch(url) // Pede dados ao servidor
        .then(response => {
            if (!response.ok) {
                throw new Error("Banco não encontrado");
            }

            return response.json();
        }) // Transforma o valor em JSON
        .then(data => {
            if (data.erro) {
                alert("Número do Banco inválido");
                console.error("Número do Banco inválido");
                return;
            }

            atribuirCampos(data)

        })

        .catch(erro => {
            if (erro.message === "Banco não encontrado") {
                alert("Banco não encontrado");
            } else {
                alert("Erro de conexão ao consultar a API");
            }

            console.error("Erro:", erro);
        });

});

function atribuirCampos(data) {
    document.getElementById('nomeAb').value = data.name;
    document.getElementById('nomeComp').value = data.fullName;
    document.getElementById('ispb').value = data.ispb;
}

btnLimpeza.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById('codInput').value = "";
    document.getElementById('nomeAb').value = "";
    document.getElementById('nomeComp').value = "";
    document.getElementById('ispb').value = "";
});