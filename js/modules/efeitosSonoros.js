function carregarSom(caminho) {
    const som = new Audio(caminho);
    som.preload = "auto";
    som.addEventListener("error", function () {
        console.error("Não foi possível carregar o efeito sonoro:", caminho);
    });
    return som;
}

const somDescida = carregarSom("./assets/sons/queda.wav");
const somLinhaCompleta = carregarSom("./assets/sons/linha-completa.wav");
const somInicioPartida = carregarSom("./assets/sons/inicio-partida.wav");
const somFimDeJogo = carregarSom("./assets/sons/fim-de-jogo.wav");

function tocarSom(som) {
    som.currentTime = 0;
    som.play();
}

export function tocarSomDescida() {
    tocarSom(somDescida);
}

export function tocarSomInicioPartida() {
    tocarSom(somInicioPartida);
}

export function tocarSomLinhaCompleta() {
    tocarSom(somLinhaCompleta);
}

export function tocarSomFimDeJogo() {
    tocarSom(somFimDeJogo);
}
