let intervaloPartida = null;
let intervaloDescida = null;
let intervaloDescidaRapida = null;
let tempoDaPartida = {
    minutos: 0,
    segundos: 0
};
let elementoTempo;

export function obterTempoPartida() {
    return String(tempoDaPartida.minutos).padStart(2, "0") +
        ":" + String(tempoDaPartida.segundos).padStart(2, "0");
}

function atualizarTempo() {
    elementoTempo.textContent = obterTempoPartida();
}

export function iniciarContagemPartida(elemento) {
    if (intervaloPartida !== null) {
        return;
    }

    elementoTempo = elemento;
    atualizarTempo();

    intervaloPartida = setInterval(function () {
        tempoDaPartida.segundos++;

        if (tempoDaPartida.segundos > 59) {
            tempoDaPartida.segundos = 0;
            tempoDaPartida.minutos++;

            if (tempoDaPartida.minutos > 59) {
                tempoDaPartida.minutos = 0;
            }
        }

        atualizarTempo();
    }, 1000);
}

export function reiniciarTemporizadores(elemento) {
    pausarTemporizadores();
    tempoDaPartida = {
        minutos: 0,
        segundos: 0
    };
    elementoTempo = elemento;
    atualizarTempo();
}

export function iniciarDescidaBloco(descerBloco, nivel) {
    if (intervaloDescida !== null) {
        return;
    }

    let velocidade = 350;

    if (nivel === "facil") {
        velocidade = 700;
    } else if (nivel === "dificil") {
        velocidade = 300;
    }

    intervaloDescida = setInterval(function () {
        if (!descerBloco()) {
            pausarTemporizadores();
        }
    }, velocidade);
}

export function pararDescidaBloco() {
    clearInterval(intervaloDescida);
    intervaloDescida = null;
}

export function iniciarDescidaRapida(descerBloco) {
    if (intervaloDescidaRapida !== null) {
        return;
    }

    if (!descerBloco()) {
        pausarTemporizadores();
        return;
    }

    intervaloDescidaRapida = setInterval(function () {
        if (!descerBloco()) {
            pararDescidaRapida();
            pausarTemporizadores();
        }
    }, 80);
}

export function pararDescidaRapida() {
    clearInterval(intervaloDescidaRapida);
    intervaloDescidaRapida = null;
}

export function pausarTemporizadores() {
    clearInterval(intervaloPartida);
    intervaloPartida = null;
    pararDescidaBloco();
    pararDescidaRapida();
}
