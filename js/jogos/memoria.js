(() => {
    function iniciarMemoria() {
        const canvas = document.getElementById("game-canvas");
        const score = document.getElementById("score");
        const gameOver = document.getElementById("game-over");
        const restart = document.getElementById("restart");

        if (!canvas) {
            console.error("ZENTRAX MEMORY: canvas não encontrado.");
            return;
        }

        const ctx = canvas.getContext("2d");
        const simbolos = ["A", "B", "C", "D", "E", "F", "G", "H"];

        let cartas = [];
        let abertas = [];
        let combinadas = [];
        let jogadas = 0;
        let bloqueado = false;
        let rodada = 0;

        const colunas = 4;
        const linhas = 4;
        const espacamento = 10;
        const margem = 20;

        function embaralhar(lista) {
            for (let i = lista.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [lista[i], lista[j]] = [lista[j], lista[i]];
            }
            return lista;
        }

        function atualizarPontuacao() {
            if (score) {
                score.textContent = `Jogadas: ${jogadas}`;
            }
        }

        function desenhar() {
            const largura = canvas.width;
            const altura = canvas.height;

            ctx.clearRect(0, 0, largura, altura);
            ctx.fillStyle = "#080d0a";
            ctx.fillRect(0, 0, largura, altura);

            const larguraCarta =
                (largura - margem * 2 - espacamento * (colunas - 1)) / colunas;

            const alturaCarta =
                (altura - margem * 2 - espacamento * (linhas - 1)) / linhas;

            cartas.forEach((carta, indice) => {
                const coluna = indice % colunas;
                const linha = Math.floor(indice / colunas);

                const x = margem + coluna * (larguraCarta + espacamento);
                const y = margem + linha * (alturaCarta + espacamento);

                const revelada =
                    abertas.includes(indice) || combinadas.includes(indice);

                ctx.fillStyle = revelada ? "#123b22" : "#101b14";
                ctx.fillRect(x, y, larguraCarta, alturaCarta);

                ctx.strokeStyle = revelada ? "#39ff70" : "#16883c";
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, larguraCarta, alturaCarta);

                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.font = `bold ${Math.min(larguraCarta, alturaCarta) * 0.42}px Arial`;

                ctx.fillStyle = "#39ff70";
                ctx.fillText(
                    revelada ? carta : "?",
                    x + larguraCarta / 2,
                    y + alturaCarta / 2
                );
            });
        }

        function novaPartida() {
            rodada++;
            cartas = embaralhar([...simbolos, ...simbolos]);
            abertas = [];
            combinadas = [];
            jogadas = 0;
            bloqueado = false;

            if (gameOver) {
                gameOver.hidden = true;
                gameOver.textContent = "";
            }

            atualizarPontuacao();
            desenhar();
        }

        function clicar(evento) {
            if (bloqueado || combinadas.length === 16) return;

            const retangulo = canvas.getBoundingClientRect();
            const escalaX = canvas.width / retangulo.width;
            const escalaY = canvas.height / retangulo.height;

            const mouseX = (evento.clientX - retangulo.left) * escalaX;
            const mouseY = (evento.clientY - retangulo.top) * escalaY;

            const larguraCarta =
                (canvas.width - margem * 2 - espacamento * (colunas - 1)) / colunas;

            const alturaCarta =
                (canvas.height - margem * 2 - espacamento * (linhas - 1)) / linhas;

            const coluna = Math.floor(
                (mouseX - margem) / (larguraCarta + espacamento)
            );

            const linha = Math.floor(
                (mouseY - margem) / (alturaCarta + espacamento)
            );

            if (
                coluna < 0 || coluna >= colunas ||
                linha < 0 || linha >= linhas
            ) return;

            const dentroX =
                (mouseX - margem) % (larguraCarta + espacamento);
            const dentroY =
                (mouseY - margem) % (alturaCarta + espacamento);

            if (dentroX > larguraCarta || dentroY > alturaCarta) return;

            const indice = linha * colunas + coluna;

            if (
                abertas.includes(indice) ||
                combinadas.includes(indice)
            ) return;

            abertas.push(indice);
            desenhar();

            if (abertas.length === 2) {
                jogadas++;
                atualizarPontuacao();

                const [primeira, segunda] = abertas;

                if (cartas[primeira] === cartas[segunda]) {
                    combinadas.push(primeira, segunda);
                    abertas = [];
                    desenhar();

                    if (combinadas.length === 16 && gameOver) {
                        gameOver.textContent =
                            `Parabéns! Você venceu em ${jogadas} jogadas!`;
                        gameOver.hidden = false;
                    }
                } else {
                    bloqueado = true;
                    const rodadaAtual = rodada;

                    window.setTimeout(() => {
                        if (rodadaAtual !== rodada) return;

                        abertas = [];
                        bloqueado = false;
                        desenhar();
                    }, 900);
                }
            }
        }

        canvas.addEventListener("pointerdown", clicar);

        if (restart) {
            restart.addEventListener("click", novaPartida);
        }

        novaPartida();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarMemoria, {
            once: true
        });
    } else {
        iniciarMemoria();
    }
})();
