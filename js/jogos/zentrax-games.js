// ====================================
// ZENTRAX GAMES - Catálogo de jogos
// ====================================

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

// Disponibiliza o catálogo para o restante do site.
window.ZENTRAX_GAMES = ZENTRAX_GAMES;

console.log("ZENTRAX GAMES carregado!");
