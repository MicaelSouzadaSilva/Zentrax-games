(() => {
    "use strict";

    const jogos = {
        cobrinha: {
            nome: "Jogo da Cobrinha",
            arquivo: "js/jogos/cobrinha.js"
        },
        pong: {
            nome: "Pong",
            arquivo: "js/jogos/pong.js"
        },
        memoria: {
            nome: "Jogo da Memória",
            arquivo: "js/jogos/memoria.js"
        },
        forca: {
            nome: "Jogo da Forca",
            arquivo: "js/jogos/forca.js"
        }
    };

    const menu = document.getElementById("menu");
    const areaJogo = document.getElementById("area-jogo");
    const titulo = document.getElementById("titulo-jogo");
    const voltar = document.getElementById("voltar");

    function abrirJogo(id) {
        const jogo = jogos[id];

        if (!jogo) return;

        const url = new URL(window.location.href);
        url.searchParams.set("game", id);
        window.location.href = url.href;
    }

    function carregarJogo(id) {
        const jogo = jogos[id];

        if (!jogo) return;

        menu.hidden = true;
        areaJogo.hidden = false;
        titulo.textContent = jogo.nome;

        const script = document.createElement("script");
        script.src = jogo.arquivo;
        script.onerror = () => {
            alert("Não foi possível carregar este jogo.");
        };

        document.body.appendChild(script);
    }

    document.querySelectorAll("[data-game]").forEach(botao => {
        botao.addEventListener("click", () => {
            abrirJogo(botao.dataset.game);
        });
    });

    voltar.addEventListener("click", () => {
        const url = new URL(window.location.href);
        url.searchParams.delete("game");
        window.location.href = url.href;
    });

    const jogoSelecionado =
        new URLSearchParams(window.location.search).get("game");

    if (jogoSelecionado) {
        carregarJogo(jogoSelecionado);
    }
})();
