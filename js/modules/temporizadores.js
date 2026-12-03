let intervaloPartida = null;
let intervaloDescida = null;
let segundosPartida = 0;
let elementoTempo;

function atualizarTempo() {
    const minutos = Math.floor(segundosPartida / 60);
    const segundos = segundosPartida % 60;

    elementoTempo.textContent =
        String(minutos).padStart(2, "0") + ":" + String(segundos).padStart(2, "0");
}

export function iniciarContagemPartida(elemento) {
    if (intervaloPartida !== null) {
        return;
    }

    elementoTempo = elemento;
    atualizarTempo();

    intervaloPartida = setInterval(function () {
        segundosPartida++;
        atualizarTempo();
    }, 1000);
}

export function iniciarDescidaBloco(descerBloco, nivel) {
    if (intervaloDescida !== null) {
        return;
    }

    let velocidade = 700;

    if (nivel === "facil") {
        velocidade = 1000;
    } else if (nivel === "dificil") {
        velocidade = 350;
    }

    intervaloDescida = setInterval(function () {
        if (!descerBloco()) {
            pararDescidaBloco();
        }
    }, velocidade);
}

export function pararDescidaBloco() {
    clearInterval(intervaloDescida);
    intervaloDescida = null;
}

export function pausarTemporizadores() {
    clearInterval(intervaloPartida);
    intervaloPartida = null;
    pararDescidaBloco();
}
