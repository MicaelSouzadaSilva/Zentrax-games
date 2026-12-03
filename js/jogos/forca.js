(() => {
    function iniciarForca() {
        const canvas = document.getElementById("game-canvas");
        const score = document.getElementById("score");
        const gameOver = document.getElementById("game-over");
        const restart = document.getElementById("restart");

        if (!canvas) {
            console.error("ZENTRAX FORCA: canvas não encontrado.");
            return;
        }

        const ctx = canvas.getContext("2d");

        const palavras = [
            "ROBLOX",
            "GAMES",
            "ZENTRAX",
            "COMPUTADOR",
            "INTERNET",
            "PROGRAMAR",
            "JOGADOR",
            "TECNOLOGIA"
        ];

        let palavra = "";
        let letras = [];
        let erros = 0;
        let terminou = false;

        const maxErros = 6;

        function atualizar() {
            if (score) {
                score.textContent = `Erros: ${erros}/${maxErros}`;
            }
        }

        function desenhar() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#080d0a";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.strokeStyle = "#39ff70";
            ctx.lineWidth = 5;

            // Base
            ctx.beginPath();
            ctx.moveTo(40, 340);
            ctx.lineTo(250, 340);
            ctx.stroke();

            // Poste
            ctx.beginPath();
            ctx.moveTo(100, 340);
            ctx.lineTo(100, 40);
            ctx.lineTo(280, 40);
            ctx.lineTo(280, 80);
            ctx.stroke();

            // Boneco
            ctx.lineWidth = 4;

            if (erros >= 1) {
                ctx.beginPath();
                ctx.arc(280, 105, 25, 0, Math.PI * 2);
                ctx.stroke();
            }

            if (erros >= 2) {
                ctx.beginPath();
                ctx.moveTo(280, 130);
                ctx.lineTo(280, 220);
                ctx.stroke();
            }

            if (erros >= 3) {
                ctx.beginPath();
                ctx.moveTo(280, 150);
                ctx.lineTo(240, 190);
                ctx.stroke();
            }

            if (erros >= 4) {
                ctx.beginPath();
                ctx.moveTo(280, 150);
                ctx.lineTo(320, 190);
                ctx.stroke();
            }

            if (erros >= 5) {
                ctx.beginPath();
                ctx.moveTo(280, 220);
                ctx.lineTo(245, 275);
                ctx.stroke();
            }

            if (erros >= 6) {
                ctx.beginPath();
                ctx.moveTo(280, 220);
                ctx.lineTo(315, 275);
                ctx.stroke();
            }

            // Palavra
            const espaco = Math.min(45, (canvas.width - 40) / palavra.length);
            const inicio = (canvas.width - espaco * palavra.length) / 2;

            ctx.font = "bold 28px Arial";
            ctx.textAlign = "center";
            ctx.fillStyle = "#39ff70";

            for (let i = 0; i < palavra.length; i++) {
                const x = inicio + espaco * i + espaco / 2;

                ctx.fillText(
                    letras.includes(palavra[i]) || terminou && erros < maxErros
                        ? palavra[i]
                        : "_",
                    x,
                    390
                );
            }

            ctx.font = "16px Arial";
            ctx.fillStyle = "#ffffff";
            ctx.fillText("Digite uma letra no teclado", canvas.width / 2, 25);
        }

        function finalizar(vitoria) {
            terminou = true;

            if (gameOver) {
                gameOver.textContent = vitoria
                    ? "PARABÉNS! VOCÊ VENCEU!"
                    : `FIM DE JOGO! A palavra era ${palavra}`;
                gameOver.hidden = false;
            }

            desenhar();
        }

        function tentarLetra(letra) {
            if (terminou || !/^[A-Z]$/.test(letra)) return;
            if (letras.includes(letra)) return;

            letras.push(letra);

            if (!palavra.includes(letra)) {
                erros++;
            }

            atualizar();

            const venceu = [...palavra].every(l => letras.includes(l));

            if (venceu) {
                finalizar(true);
            } else if (erros >= maxErros) {
                finalizar(false);
            } else {
                desenhar();
            }
        }

        function novaPartida() {
            palavra = palavras[Math.floor(Math.random() * palavras.length)];
            letras = [];
            erros = 0;
            terminou = false;

            if (gameOver) {
                gameOver.hidden = true;
                gameOver.textContent = "";
            }

            atualizar();
            desenhar();
        }

        function teclado(evento) {
            if (evento.key.length === 1) {
                tentarLetra(evento.key.toUpperCase());
            }
        }

        document.addEventListener("keydown", teclado);

        if (restart) {
            restart.addEventListener("click", novaPartida);
        }

        novaPartida();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarForca, {
            once: true
        });
    } else {
        iniciarForca();
    }
})();
