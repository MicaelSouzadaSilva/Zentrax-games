(() => {
    "use strict";

    const ZENTRAX_GAMES = [
        {
            id: "cobrinha",
            nome: "Jogo da Cobrinha",
            arquivo: "cobrinha.js",
            categoria: "Arcade"
        },
        {
            id: "pong",
            nome: "Pong",
            arquivo: "pong.js",
            categoria: "Clássico"
        },
        {
            id: "memoria",
            nome: "Jogo da Memória",
            arquivo: "memoria.js",
            categoria: "Raciocínio"
        },
        {
            id: "forca",
            nome: "Jogo da Forca",
            arquivo: "forca.js",
            categoria: "Palavras"
        }
    ];

    window.ZENTRAX_GAMES = ZENTRAX_GAMES;

    console.log("Catálogo ZENTRAX carregado!");

    window.ZENTRAX_GAMES_CARREGADO = true;
})();
