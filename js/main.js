import blocos from "./modules/blocos.js";
import { iniciarTelaLogin } from "./modules/controleTelaLogin.js";
import { encerrarSessao, obterSessao } from "./modules/localStorage.js";
import {
    iniciarContagemPartida,
    iniciarDescidaBloco,
    pausarTemporizadores
} from "./modules/temporizadores.js";

const paginaAtual = window.location.pathname;

if (paginaAtual.endsWith("/login.html")) {
    if (obterSessao() !== null) {
        window.location.href = "index.html";
    } else {
        iniciarTelaLogin();
    }
}

if (paginaAtual.endsWith("/index.html") || paginaAtual === "/") {
    const containerJogo = document.querySelector(".grid-container");
    const botaoIniciar = document.getElementById("btnIniciar");
    const botaoPausar = document.getElementById("btnPausar");
    const botaoEncerrar = document.getElementById("btnEncerrar");
    const tempoPartida = document.getElementById("tempoPartida");
    const nivelDificuldade = document.getElementById("nivelDificuldade");
    let partidaIniciada = false;

    botaoIniciar.addEventListener("click", function () {
        if (obterSessao() === null) {
            alert("Você precisa se cadastrar ou fazer login para iniciar uma partida.");
            return;
        }

        if (!partidaIniciada) {
            blocos.iniciar(containerJogo);
            partidaIniciada = true;
        }

        iniciarContagemPartida(tempoPartida);
        iniciarDescidaBloco(function () {
            return blocos.descer();
        }, nivelDificuldade.value);
    });

    botaoPausar.addEventListener("click", function () {
        pausarTemporizadores();
    });

    botaoEncerrar.addEventListener("click", function () {
        pausarTemporizadores();
        encerrarSessao();
        window.location.href = "login.html";
    });
}