// Fazendo a requisição para a Fake Store API para buscar produtos
// O uso de 'await' aqui requer que o script seja do tipo módulo (type="module" lá no HTML)
// O await é usado para esperar a resposta da requisição antes de continuar a execução do código.
const data = await fetch(`https://fakestoreapi.com/products`);

// Convertendo a resposta para JSON
// O uso de 'await' aqui também é necessário para esperar a conversão dos dados.
const produtos = await data.json();

// Na sua implementação, você deve atualizar o DOM da página HTML em vez de usar console.log.
console.log(produtos);

async function carregarProdutos() {
    const loading = document.getElementById("loading");
    const erro = document.getElementById("erro");
    const grid = document.getElementById("produtos-grid");

    try {
        loading.classList.remove("hidden");
        erro.classList.add("hidden");

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const produtos = await response.json();

        loading.classList.add("hidden");

        produtos.forEach(produto => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${produto.image}" alt="Imagem do produto ${produto.title}">
                <h2>${produto.title}</h2>
                <p class="categoria">${produto.category}</p>
                <p class="preco">R$ ${produto.price.toFixed(2)}</p>
                <button aria-label="Comprar ${produto.title}">Comprar</button>
            `;

            grid.appendChild(card);
        });

    } catch (e) {
        console.error(e);
        loading.classList.add("hidden");
        erro.classList.remove("hidden");
    }
}

carregarProdutos();
