(() => {
    "use strict";

    function iniciarPong() {
        const canvas = document.getElementById("game-canvas");
        const scoreElement = document.getElementById("score");
        const restart = document.getElementById("restart");
        const gameOver = document.getElementById("game-over");

        if (!canvas) {
            console.error("ZENTRAX PONG: Canvas não encontrado!");
            return;
        }

        const ctx = canvas.getContext("2d");

        const W = canvas.width;
        const H = canvas.height;

        let jogador = { x: 20, y: 160, w: 12, h: 80, speed: 7 };
        let inimigo = { x: W - 32, y: 160, w: 12, h: 80, speed: 4 };

        let bola = {};
        let pontosJogador = 0;
        let pontosInimigo = 0;
        let teclas = {};
        let animacao;
        let ativo = true;

        function atualizarPlacar() {
            if (scoreElement) {
                scoreElement.textContent =
                    `${pontosJogador} x ${pontosInimigo}`;
            }
        }

        function reiniciarBola(direcao) {
            bola = {
                x: W / 2,
                y: H / 2,
                raio: 9,
                vx: 5 * direcao,
                vy: Math.random() > 0.5 ? 3 : -3
            };
        }

        function desenhar() {
            ctx.fillStyle = "#080d0a";
            ctx.fillRect(0, 0, W, H);

            // Linha central
            ctx.setLineDash([10, 10]);
            ctx.strokeStyle = "#16883c";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(W / 2, 0);
            ctx.lineTo(W / 2, H);
            ctx.stroke();
            ctx.setLineDash([]);

            // Raquetes
            ctx.fillStyle = "#39ff70";
            ctx.fillRect(jogador.x, jogador.y, jogador.w, jogador.h);
            ctx.fillRect(inimigo.x, inimigo.y, inimigo.w, inimigo.h);

            // Bola
            ctx.beginPath();
            ctx.arc(bola.x, bola.y, bola.raio, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = "#39ff70";
            ctx.shadowBlur = 15;
            ctx.fill();
            ctx.shadowBlur = 0;

            // Placar visual
            ctx.font = "bold 35px Arial";
            ctx.textAlign = "center";
            ctx.fillStyle = "#39ff70";
            ctx.fillText(pontosJogador, W / 2 - 45, 45);
            ctx.fillText(pontosInimigo, W / 2 + 45, 45);
        }

        function colisao(raquete) {
            return (
                bola.x + bola.raio > raquete.x &&
                bola.x - bola.raio < raquete.x + raquete.w &&
                bola.y + bola.raio > raquete.y &&
                bola.y - bola.raio < raquete.y + raquete.h
            );
        }

        function atualizar() {
            if (!ativo) return;

            if (teclas.ArrowUp || teclas.w || teclas.W) {
                jogador.y -= jogador.speed;
            }

            if (teclas.ArrowDown || teclas.s || teclas.S) {
                jogador.y += jogador.speed;
            }

            jogador.y = Math.max(0, Math.min(H - jogador.h, jogador.y));

            // Movimento do adversário
            const centroInimigo = inimigo.y + inimigo.h / 2;

            if (centroInimigo < bola.y - 10) {
                inimigo.y += inimigo.speed;
            } else if (centroInimigo > bola.y + 10) {
                inimigo.y -= inimigo.speed;
            }

            inimigo.y = Math.max(0, Math.min(H - inimigo.h, inimigo.y));

            // Movimento da bola
            bola.x += bola.vx;
            bola.y += bola.vy;

            if (bola.y - bola.raio <= 0 || bola.y + bola.raio >= H) {
                bola.vy *= -1;
            }

            if (colisao(jogador) && bola.vx < 0) {
                bola.vx = Math.abs(bola.vx) * 1.05;
                bola.vy += (bola.y - (jogador.y + jogador.h / 2)) * 0.08;
            }

            if (colisao(inimigo) && bola.vx > 0) {
                bola.vx = -Math.abs(bola.vx) * 1.05;
                bola.vy += (bola.y - (inimigo.y + inimigo.h / 2)) * 0.08;
            }

            // Pontuação
            if (bola.x < 0) {
                pontosInimigo++;
                atualizarPlacar();
                reiniciarBola(1);
            }

            if (bola.x > W) {
                pontosJogador++;
                atualizarPlacar();
                reiniciarBola(-1);
            }
        }

        function loop() {
            atualizar();
            desenhar();
            animacao = requestAnimationFrame(loop);
        }

        function novaPartida() {
            cancelAnimationFrame(animacao);

            pontosJogador = 0;
            pontosInimigo = 0;

            jogador.y = H / 2 - jogador.h / 2;
            inimigo.y = H / 2 - inimigo.h / 2;

            ativo = true;

            if (gameOver) {
                gameOver.hidden = true;
            }

            atualizarPlacar();
            reiniciarBola(Math.random() > 0.5 ? 1 : -1);

            desenhar();
            loop();
        }

        document.addEventListener("keydown", evento => {
            teclas[evento.key] = true;

            if (["ArrowUp", "ArrowDown", " "].includes(evento.key)) {
                evento.preventDefault();
            }
        });

        document.addEventListener("keyup", evento => {
            teclas[evento.key] = false;
        });

        if (restart) {
            restart.addEventListener("click", novaPartida);
        }

        novaPartida();
        console.log("ZENTRAX PONG iniciado!");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarPong, {
            once: true
        });
    } else {
        iniciarPong();
    }
})();
