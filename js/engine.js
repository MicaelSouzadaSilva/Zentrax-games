(() => {
    "use strict";

    const Engine = {
        jogos: {},
        jogoAtual: null,

        registrar(id, inicializar) {
            this.jogos[id] = inicializar;
        },

        abrir(id) {
            if (!this.jogos[id]) {
                console.error("Jogo não encontrado:", id);
                return;
            }

            this.fechar();
            this.jogoAtual = id;
            this.jogos[id]();
        },

        fechar() {
            if (this.jogoAtual) {
                this.jogoAtual = null;
            }
        },

        listar() {
            return Object.keys(this.jogos);
        }
    };

    window.ZENTRAX_ENGINE = Engine;

    console.log("ZENTRAX ENGINE carregado!");
})();
