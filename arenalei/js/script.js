const itens = [
    {
        imagem: "download.jpg",
        titulo: "Charizard VMAX",
        descricao: "Raro - Edição Especial",
        preco: "R$ 450,00",
        estado: "Novo"
    },
    {
        imagem: "card2.jpg",
        titulo: "Pikachu Full Art",
        descricao: "Raro - Colecionador",
        preco: "R$ 280,00",
        estado: "Usado - Excelente"
    },
    {
        imagem: "card3.jpg",
        titulo: "Mewtwo GX",
        descricao: "Promo - Torneio",
        preco: "R$ 150,00",
        estado: "Usado - Bom"
    }
];

function gerarCatalogo(filtro = "") {
    const catalogo = document.getElementById("catalogo");
    catalogo.innerHTML = "";

    itens
        .filter(item => item.titulo.toLowerCase().includes(filtro.toLowerCase()))
        .forEach(item => {
            const col = document.createElement("div");
            col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

            col.innerHTML = `
                <div class="card shadow-sm h-100">
                    <img src="imagens/${item.imagem}" class="card-img-top img-fluid" alt="${item.titulo}">
                    <div class="card-body">
                        <h5 class="card-title">${item.titulo}</h5>
                        <p class="card-text">${item.descricao}</p>
                        <p><strong>Preço:</strong> ${item.preco}</p>
                        <p><strong>Estado:</strong> ${item.estado}</p>
                    </div>
                </div>
            `;

            catalogo.appendChild(col);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    gerarCatalogo();

    // Evento de pesquisa
    document.getElementById("pesquisa").addEventListener("input", (e) => {
        gerarCatalogo(e.target.value);
    });
});
