(() => {
    "use strict";

    const canvas = document.getElementById("game-canvas");
    if (!canvas) {
        console.error("ZENTRAX PONG: canvas não encontrado.");
        return;
    }

    const ctx = canvas.getContext("2d");
(() => {
    "use strict";

    const canvas = document.getElementById("game-canvas");
    if (!canvas) {
        console.error("ZENTRAX PONG: canvas não encontrado.");
        return;
    }

    const ctx = canvas.getContext("2d");

    const largura = canvas.width;
    const altura = canvas.height;

    const raqueteAltura = 90;
    const raqueteLargura = 12;

    let jogador = altura / 2 - raqueteAltura / 2;
    let computador = altura / 2 - raqueteAltura / 2;

    let bola = {
        x: largura / 2,
        y: altura / 2,
        vx: 5,
        vy: 3,
        tamanho: 12
    };

    let pontosJogador = 0;
    let pontosComputador = 0;
    let rodando = true;
    let animacao;

    const teclas = {};

    document.addEventListener("keydown", e => {
        teclas[e.key] = true;
        if (["ArrowUp", "ArrowDown"].includes(e.key)) e.preventDefault();
    });

    document.addEventListener("keyup", e => {
        teclas[e.key] = false;
    });

    function reiniciarBola(direcao) {
        bola.x = largura / 2;
        bola.y = altura / 2;
        bola.vx = 5 * direcao;
        bola.vy = (Math.random() * 4) - 2;
    }

    function desenhar() {
        ctx.fillStyle = "#080d0a";
        ctx.fillRect(0, 0, largura, altura);

        ctx.strokeStyle = "#24502f";
        ctx.setLineDash([10, 10]);
        ctx.beginPath();
        ctx.moveTo(largura / 2, 0);
        ctx.lineTo(largura / 2, altura);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.shadowColor = "#00ff66";
        ctx.shadowBlur = 15;
        ctx.fillStyle = "#00ff66";

        ctx.fillRect(15, jogador, raqueteLargura, raqueteAltura);
        ctx.fillRect(largura - 27, computador, raqueteLargura, raqueteAltura);

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(bola.x, bola.y, bola.tamanho, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#baffc9";
        ctx.font = "bold 32px Arial";
        ctx.textAlign = "center";
        ctx.fillText(pontosJogador, largura / 2 - 60, 45);
        ctx.fillText(pontosComputador, largura / 2 + 60, 45);
    }

    function atualizar() {
        if (!rodando) return;

        if (teclas.ArrowUp || teclas.w) jogador -= 7;
        if (teclas.ArrowDown || teclas.s) jogador += 7;

        jogador = Math.max(0, Math.min(altura - raqueteAltura, jogador));

        const centroComputador = computador + raqueteAltura / 2;
        if (centroComputador < bola.y - 10) computador += 4;
        if (centroComputador > bola.y + 10) computador -= 4;

        computador = Math.max(0, Math.min(altura - raqueteAltura, computador));

        bola.x += bola.vx;
        bola.y += bola.vy;

        if (bola.y <= bola.tamanho || bola.y >= altura - bola.tamanho) {
            bola.vy *= -1;
        }

        if (
            bola.vx < 0 &&
            bola.x - bola.tamanho <= 27 &&
            bola.y >= jogador &&
            bola.y <= jogador + raqueteAltura
        ) {
            bola.vx = Math.abs(bola.vx) * 1.05;
            bola.vy += (bola.y - jogador - raqueteAltura / 2) * 0.08;
        }

        if (
            bola.vx > 0 &&
            bola.x + bola.tamanho >= largura - 27 &&
            bola.y >= computador &&
            bola.y <= computador + raqueteAltura
        ) {
            bola.vx = -Math.abs(bola.vx) * 1.05;
            bola.vy += (bola.y - computador - raqueteAltura / 2) * 0.08;
        }

        if (bola.x < 0) {
            pontosComputador++;
            reiniciarBola(1);
        }

        if (bola.x > largura) {
            pontosJogador++;
            reiniciarBola(-1);
        }

        const placar = document.getElementById("score");
        if (placar) {
            placar.textContent = `${pontosJogador} - ${pontosComputador}`;
        }
    }

    function loop() {
        atualizar();
        desenhar();
        animacao = requestAnimationFrame(loop);
    }

    function encerrar() {
        rodando = false;
        cancelAnimationFrame(animacao);
    }

    const reiniciar = document.getElementB(() => {
    "use strict";

    const canvas = document.getElementById("game-canvas");
    if (!canvas) {
        console.error("ZENTRAX PONG: canvas não encontrado.");
        return;
    }

    const ctx = canvas.getContext("2d");

    const largura = canvas.width;
    const altura = canvas.height;

    const raqueteAltura = 90;
    const raqueteLargura = 12;

    let jogador = altura / 2 - raqueteAltura / 2;
    let computador = altura / 2 - raqueteAltura / 2;

    let bola = {
        x: largura / 2,
        y: altura / 2,
        vx: 5,
        vy: 3,
        tamanho: 12
    };

    let pontosJogador = 0;
    let pontosComputador = 0;
    let rodando = true;
    let animacao;

    const teclas = {};

    document.addEventListener("keydown", e => {
        teclas[e.key] = true;
        if (["ArrowUp", "ArrowDown"].includes(e.key)) e.preventDefault();
    });

    document.addEventListener("keyup", e => {
        teclas[e.key] = false;
    });

    function reiniciarBola(direcao) {
        bola.x = largura / 2;
        bola.y = altura / 2;
        bola.vx = 5 * direcao;
        bola.vy = (Math.random() * 4) - 2;
    }

    function desenhar() {
        ctx.fillStyle = "#080d0a";
        ctx.fillRect(0, 0, largura, altura);

        ctx.strokeStyle = "#24502f";
        ctx.setLineDash([10, 10]);
        ctx.beginPath();
        ctx.moveTo(largura / 2, 0);
        ctx.lineTo(largura / 2, altura);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.shadowColor = "#00ff66";
        ctx.shadowBlur = 15;
        ctx.fillStyle = "#00ff66";

        ctx.fillRect(15, jogador, raqueteLargura, raqueteAltura);
        ctx.fillRect(largura - 27, computador, raqueteLargura, raqueteAltura);

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(bola.x, bola.y, bola.tamanho, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#baffc9";
        ctx.font = "bold 32px Arial";
        ctx.textAlign = "center";
        ctx.fillText(pontosJogador, largura / 2 - 60, 45);
        ctx.fillText(pontosComputador, largura / 2 + 60, 45);
    }

    function atualizar() {
        if (!rodando) return;

        if (teclas.ArrowUp || teclas.w) jogador -= 7;
        if (teclas.ArrowDown || teclas.s) jogador += 7;

        jogador = Math.max(0, Math.min(altura - raqueteAltura, jogador));

        const centroComputador = computador + raqueteAltura / 2;
        if (centroComputador < bola.y - 10) computador += 4;
        if (centroComputador > bola.y + 10) computador -= 4;

        computador = Math.max(0, Math.min(altura - raqueteAltura, computador));

        bola.x += bola.vx;
        bola.y += bola.vy;

        if (bola.y <= bola.tamanho || bola.y >= altura - bola.tamanho) {
            bola.vy *= -1;
        }

        if (
            bola.vx < 0 &&
            bola.x - bola.tamanho <= 27 &&
            bola.y >= jogador &&
            bola.y <= jogador + raqueteAltura
        ) {
            bola.vx = Math.abs(bola.vx) * 1.05;
            bola.vy += (bola.y - jogador - raqueteAltura / 2) * 0.08;
        }

        if (
            bola.vx > 0 &&
            bola.x + bola.tamanho >= largura - 27 &&
            bola.y >= computador &&
            bola.y <= computador + raqueteAltura
        ) {
            bola.vx = -Math.abs(bola.vx) * 1.05;
            bola.vy += (bola.y - computador - raqueteAltura / 2) * 0.08;
        }

        if (bola.x < 0) {
            pontosComputador++;
            reiniciarBola(1);
        }

        if (bola.x > largura) {
            pontosJogador++;
            reiniciarBola(-1);
        }

        const placar = document.getElementById("score");
        if (placar) {
            placar.textContent = `${pontosJogador} - ${pontosComputador}`;
        }
    }

    function loop() {
        atualizar();
        desenhar();
        animacao = requestAnimationFrame(loop);
    }

    function encerrar() {
        rodando = false;
        cancelAnimationFrame(animacao);
    }

    const reiniciar = document.getElementById("restart");
    if (reiniciar) {
        reiniciar.addEventListener("click", () => {
            pontosJogador = 0;
            pontosComputador = 0;
            jogador = altura / 2 - raqueteAltura / 2;
            computador = altura / 2 - raqueteAltura / 2;
            reiniciarBola(Math.random() > 0.5 ? 1 : -1);
            rodando = true;
            cancelAnimationFrame(animacao);
            loop();
        });
    }

    window.addEventListener("pagehide", encerrar);

    loop();
})();yId("restart");
    if (reiniciar) {
        reiniciar.addEventListener("click", () => {
            pontosJogador = 0;
            pontosComputador = 0;
            jogador = altura / 2 - raqueteAltura / 2;
            computador = altura / 2 - raqueteAltura / 2;
            reiniciarBola(Math.random() > 0.5 ? 1 : -1);
            rodando = true;
            cancelAnimationFrame(animacao);
            loop();
        });
    }

    window.addEventListener("pagehide", encerrar);

    loop();
})();
    const largura = canvas.width;
    const altura = canvas.height;

    const raqueteAltura = 90;
    const raqueteLargura = 12;

    let jogador = altura / 2 - raqueteAltura / 2;
    let computador = altura / 2 - raqueteAltura / 2;

    let bola = {
        x: largura / 2,
        y: altura / 2,
        vx: 5,
        vy: 3,
        tamanho: 12
    };

    let pontosJogador = 0;
    let pontosComputador = 0;
    let rodando = true;
    let animacao;

    const teclas = {};

    document.addEventListener("keydown", e => {
        teclas[e.key] = true;
        if (["ArrowUp", "ArrowDown"].includes(e.key)) e.preventDefault();
    });

    document.addEventListener("keyup", e => {
        teclas[e.key] = false;
    });

    function reiniciarBola(direcao) {
        bola.x = largura / 2;
        bola.y = altura / 2;
        bola.vx = 5 * direcao;
        bola.vy = (Math.random() * 4) - 2;
    }

    function desenhar() {
        ctx.fillStyle = "#080d0a";
        ctx.fillRect(0, 0, largura, altura);

        ctx.strokeStyle = "#24502f";
        ctx.setLineDash([10, 10]);
        ctx.beginPath();
        ctx.moveTo(largura / 2, 0);
        ctx.lineTo(largura / 2, altura);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.shadowColor = "#00ff66";
        ctx.shadowBlur = 15;
        ctx.fillStyle = "#00ff66";

        ctx.fillRect(15, jogador, raqueteLargura, raqueteAltura);
        ctx.fillRect(largura - 27, computador, raqueteLargura, raqueteAltura);

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(bola.x, bola.y, bola.tamanho, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#baffc9";
        ctx.font = "bold 32px Arial";
        ctx.textAlign = "center";
        ctx.fillText(pontosJogador, largura / 2 - 60, 45);
        ctx.fillText(pontosComputador, largura / 2 + 60, 45);
    }

    function atualizar() {
        if (!rodando) return;

        if (teclas.ArrowUp || teclas.w) jogador -= 7;
        if (teclas.ArrowDown || teclas.s) jogador += 7;

        jogador = Math.max(0, Math.min(altura - raqueteAltura, jogador));

        const centroComputador = computador + raqueteAltura / 2;
        if (centroComputador < bola.y - 10) computador += 4;
        if (centroComputador > bola.y + 10) computador -= 4;

        computador = Math.max(0, Math.min(altura - raqueteAltura, computador));

        bola.x += bola.vx;
        bola.y += bola.vy;

        if (bola.y <= bola.tamanho || bola.y >= altura - bola.tamanho) {
            bola.vy *= -1;
        }

        if (
            bola.vx < 0 &&
            bola.x - bola.tamanho <= 27 &&
            bola.y >= jogador &&
            bola.y <= jogador + raqueteAltura
        ) {
            bola.vx = Math.abs(bola.vx) * 1.05;
            bola.vy += (bola.y - jogador - raqueteAltura / 2) * 0.08;
        }

        if (
            bola.vx > 0 &&
            bola.x + bola.tamanho >= largura - 27 &&
            bola.y >= computador &&
            bola.y <= computador + raqueteAltura
        ) {
            bola.vx = -Math.abs(bola.vx) * 1.05;
            bola.vy += (bola.y - computador - raqueteAltura / 2) * 0.08;
        }

        if (bola.x < 0) {
            pontosComputador++;
            reiniciarBola(1);
        }

        if (bola.x > largura) {
            pontosJogador++;
            reiniciarBola(-1);
        }

        const placar = document.getElementById("score");
        if (placar) {
            placar.textContent = `${pontosJogador} - ${pontosComputador}`;
        }
    }

    function loop() {
        atualizar();
        desenhar();
        animacao = requestAnimationFrame(loop);
    }

    function encerrar() {
        rodando = false;
        cancelAnimationFrame(animacao);
    }

    const reiniciar = document.getElementById("restart");
    if (reiniciar) {
        reiniciar.addEventListener("click", () => {
            pontosJogador = 0;
            pontosComputador = 0;
            jogador = altura / 2 - raqueteAltura / 2;
            computador = altura / 2 - raqueteAltura / 2;
            reiniciarBola(Math.random() > 0.5 ? 1 : -1);
            rodando = true;
            cancelAnimationFrame(animacao);
            loop();
        });
    }

    window.addEventListener("pagehide", encerrar);

    loop();
})();
