(() => {
    "use strict";

    const canvas = document.getElementById("game-canvas");
    if (!canvas) {
        console.error("ZENTRAX SNAKE: canvas não encontrado.");
        return;
    }

    const ctx = canvas.getContext("2d");
    const tamanho = 20;
    const colunas = canvas.width / tamanho;
    const linhas = canvas.height / tamanho;

    let cobra, comida, direcao, proximaDirecao;
    let pontos = 0;
    let rodando = false;
    let intervalo = null;

    function iniciar() {
        cobra = [
            { x: 5, y: 5 },
            { x: 4, y: 5 },
            { x: 3, y: 5 }
        ];

        direcao = { x: 1, y: 0 };
        proximaDirecao = { x: 1, y: 0 };
        pontos = 0;
        rodando = true;
        gerarComida();
        atualizarTela();
        clearInterval(intervalo);
        intervalo = setInterval(atualizar, 130);
    }

    function gerarComida() {
        do {
            comida = {
                x: Math.floor(Math.random() * colunas),
                y: Math.floor(Math.random() * linhas)
            };
        } while (cobra.some(p => p.x === comida.x && p.y === comida.y));
    }

    function atualizar() {
        if (!rodando) return;

        direcao = proximaDirecao;

        const cabeca = {
            x: cobra[0].x + direcao.x,
            y: cobra[0].y + direcao.y
        };

        const comeu = cabeca.x === comida.x && cabeca.y === comida.y;

        if (
            cabeca.x < 0 || cabeca.x >= colunas ||
            cabeca.y < 0 || cabeca.y >= linhas ||
            cobra.slice(0, comeu ? undefined : -1)
                .some(p => p.x === cabeca.x && p.y === cabeca.y)
        ) {
            fimDeJogo();
            return;
        }

        cobra.unshift(cabeca);

        if (comeu) {
            pontos++;
            gerarComida();
        } else {
            cobra.pop();
        }

        atualizarTela();
    }

    function atualizarTela() {
        ctx.fillStyle = "#080d0a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = "#14251a";
        for (let x = 0; x < canvas.width; x += tamanho) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        for (let y = 0; y < canvas.height; y += tamanho) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        ctx.fillStyle = "#ff4545";
        ctx.shadowColor = "#ff4545";
        ctx.shadowBlur = 12;
        ctx.fillRect(comida.x * tamanho + 3, comida.y * tamanho + 3, tamanho - 6, tamanho - 6);

        ctx.shadowColor = "#00ff66";
        ctx.shadowBlur = 12;

        cobra.forEach((p, i) => {
            ctx.fillStyle = i === 0 ? "#baffc9" : "#00d957";
            ctx.fillRect(p.x * tamanho + 1, p.y * tamanho + 1, tamanho - 2, tamanho - 2);
        });

        ctx.shadowBlur = 0;

        const placar = document.getElementById("score");
        if (placar) placar.textContent = pontos;
    }

    function fimDeJogo() {
        rodando = false;
        clearInterval(intervalo);

        const placar = document.getElementById("game-over");
        if (placar) {
            placar.hidden = false;
            placar.textContent = `Fim de jogo! Pontuação: ${pontos}`;
        }
    }

    function mudarDirecao(x, y) {
        if (x === -direcao.x && y === -direcao.y) return;
        proximaDirecao = { x, y };
    }

    document.addEventListener("keydown", e => {
        const teclas = {
            ArrowUp: [0, -1],
            ArrowDown: [0, 1],
            ArrowLeft: [-1, 0],
            ArrowRight: [1, 0],
            w: [0, -1],
            s: [0, 1],
            a: [-1, 0],
            d: [1, 0]
        };

        if (teclas[e.key]) {
            e.preventDefault();
            mudarDirecao(...teclas[e.key]);
        }
    });

    document.querySelectorAll("[data-direction]").forEach(botao => {
        botao.addEventListener("click", () => {
            const [x, y] = botao.dataset.direction.split(",").map(Number);
            mudarDirecao(x, y);
        });
    });

    const reiniciar = document.getElementById("restart");
    if (reiniciar) reiniciar.addEventListener("click", iniciar);

    iniciar();
})();
