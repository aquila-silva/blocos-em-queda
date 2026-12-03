import blocos from "./modules/blocos.js";
import { iniciarTelaLogin } from "./modules/controleTelaLogin.js";
import {
    encerrarSessao,
    obterPlacar,
    obterSessao,
    salvarPontuacao
} from "./modules/localStorage.js";
import {
    iniciarContagemPartida,
    iniciarDescidaBloco,
    iniciarDescidaRapida,
    obterTempoPartida,
    pausarTemporizadores,
    pararDescidaRapida,
    reiniciarTemporizadores
} from "./modules/temporizadores.js";
import {
    tocarSomDescida,
    tocarSomFimDeJogo,
    tocarSomInicioPartida,
    tocarSomLinhaCompleta
} from "./modules/efeitosSonoros.js";

const paginaAtual = window.location.pathname;
const paginaDoJogo = document.querySelector(".grid-container") !== null;
const usuarioLogado = obterSessao();

if (paginaAtual.endsWith("/login.html")) {
    if (obterSessao() !== null) {
        window.location.href = "index.html";
    } else {
        iniciarTelaLogin();
    }
}

if (paginaDoJogo && usuarioLogado === null) {
    window.location.replace("login.html");
}

if (paginaDoJogo && usuarioLogado !== null) {

    const containerJogo = document.querySelector(".grid-container");
    const containerPreview = document.querySelector(".preview-container");
    const botaoIniciar = document.getElementById("btnIniciar");
    const botaoPausar = document.getElementById("btnPausar");
    const botaoResetar = document.getElementById("btnResetar");
    const botaoFinalizarPartida = document.getElementById("btnFinalizarPartida");
    const botaoPlacar = document.getElementById("btnPlacar");
    const placarContainer = document.getElementById("placarContainer");
    const placaresPorNivel = [
        {
            nivel: "facil",
            corpo: document.getElementById("corpoPlacarFacil"),
            mensagemVazia: document.getElementById("placarVazioFacil")
        },
        {
            nivel: "medio",
            corpo: document.getElementById("corpoPlacarMedio"),
            mensagemVazia: document.getElementById("placarVazioMedio")
        },
        {
            nivel: "dificil",
            corpo: document.getElementById("corpoPlacarDificil"),
            mensagemVazia: document.getElementById("placarVazioDificil")
        }
    ];
    const overlayFimDeJogo = document.getElementById("fimDeJogo");
    const pontuacaoFinal = document.getElementById("pontuacaoFinal");
    const botaoNovaPartida = document.getElementById("btnNovaPartida");
    const botaoNaoJogarNovamente = document.getElementById("btnNaoJogarNovamente");
    const botaoEncerrar = document.getElementById("btnEncerrar");
    const botaoEsquerda = document.getElementById("btnEsquerda");
    const botaoDireita = document.getElementById("btnDireita");
    const botaoDescer = document.getElementById("btnDescer");
    const botaoRotacionar = document.getElementById("btnRotacionar");
    const tempoPartida = document.getElementById("tempoPartida");
    const textoPontuacao = document.getElementById("pontuacao");
    const nivelDificuldade = document.getElementById("nivelDificuldade");
    const mensagemBoasVindas = document.getElementById("mensagemBoasVindas");

    let partidaIniciada = false;
    let partidaPausada = false;
    let jogoEncerrado = false;
    let pontuacaoSalva = false;
    let pontuacao = 0;
    let usuarioDaPartida = null;
    let nivelDaPartida = null;

    mensagemBoasVindas.textContent = `Bem-vindo, ${usuarioLogado}!`;

    function atualizarTabelaPlacar() {
        const placar = obterPlacar();

        for (let indiceNivel = 0; indiceNivel < placaresPorNivel.length; indiceNivel++) {
            const placarDoNivel = placaresPorNivel[indiceNivel];
            const pontuacoesDoNivel = placar.filter(function (registro) {
                return (registro.nivel || "medio") === placarDoNivel.nivel;
            });

            placarDoNivel.corpo.textContent = "";

            for (let indice = 0; indice < pontuacoesDoNivel.length; indice++) {
                const linha = document.createElement("tr");
                const posicao = document.createElement("td");
                const usuario = document.createElement("td");
                const pontos = document.createElement("td");
                const tempo = document.createElement("td");

                posicao.textContent = indice + 1;
                usuario.textContent = pontuacoesDoNivel[indice].usuario;
                pontos.textContent = pontuacoesDoNivel[indice].pontuacao;
                tempo.textContent = pontuacoesDoNivel[indice].tempoPartida || "--:--";

                linha.appendChild(posicao);
                linha.appendChild(usuario);
                linha.appendChild(pontos);
                linha.appendChild(tempo);
                placarDoNivel.corpo.appendChild(linha);
            }

            placarDoNivel.mensagemVazia.hidden = pontuacoesDoNivel.length > 0;
        }
    }

    function reiniciarPartida() {
        blocos.reiniciar(containerJogo, containerPreview);
        reiniciarTemporizadores(tempoPartida);
        pontuacao = 0;
        textoPontuacao.textContent = pontuacao;
        partidaIniciada = false;
        partidaPausada = false;
        jogoEncerrado = false;
        pontuacaoSalva = false;
        usuarioDaPartida = null;
        nivelDaPartida = null;
        botaoIniciar.disabled = false;
        botaoFinalizarPartida.disabled = true;
        nivelDificuldade.disabled = false;
        overlayFimDeJogo.hidden = true;
    }

    function finalizarPartida() {
        if (!partidaIniciada || jogoEncerrado) {
            return;
        }

        tocarSomFimDeJogo();
        partidaPausada = true;
        jogoEncerrado = true;
        botaoIniciar.disabled = true;
        botaoFinalizarPartida.disabled = true;
        pausarTemporizadores();

        if (!pontuacaoSalva) {
            salvarPontuacao(usuarioDaPartida, pontuacao, obterTempoPartida(), nivelDaPartida);
            pontuacaoSalva = true;
            atualizarTabelaPlacar();
        }

        pontuacaoFinal.textContent = pontuacao;
        overlayFimDeJogo.hidden = false;
        botaoNovaPartida.focus();
    }

    function iniciarPartida() {
        if (obterSessao() === null) {
            alert("Você precisa se cadastrar ou fazer login para iniciar uma partida.");
            return false;
        }

        if (jogoEncerrado) {
            return false;
        }

        if (!partidaIniciada) {
            usuarioDaPartida = obterSessao();
            nivelDaPartida = nivelDificuldade.value;
            blocos.iniciar(containerJogo, containerPreview);
            partidaIniciada = true;
            botaoFinalizarPartida.disabled = false;
            nivelDificuldade.disabled = true;
            tocarSomInicioPartida();
        }

        partidaPausada = false;
        iniciarContagemPartida(tempoPartida);
        iniciarDescidaBloco(descerBloco, nivelDaPartida);
        return true;
    }

    function descerBloco() {
        const resultado = blocos.descer();
        if (resultado.blocoDesceu) {
            tocarSomDescida();
        }

        if (resultado.linhasCompletas > 0) {
            tocarSomLinhaCompleta();
        }

        pontuacao += resultado.linhasCompletas * 10;
        textoPontuacao.textContent = pontuacao;

        if (resultado.fimDeJogo) {
            finalizarPartida();
            return false;
        }

        return true;
    }

    function executarControle(controle) {
        if (!partidaIniciada || partidaPausada || jogoEncerrado) {
            return null;
        }

        return controle();
    }

    atualizarTabelaPlacar();

    botaoIniciar.addEventListener("click", iniciarPartida);

    botaoPausar.addEventListener("click", function () {
        partidaPausada = true;
        pausarTemporizadores();
    });

    botaoEsquerda.addEventListener("click", function () {
        executarControle(blocos.moverEsquerda);
    });

    botaoDireita.addEventListener("click", function () {
        executarControle(blocos.moverDireita);
    });

    botaoDescer.addEventListener("pointerdown", function (evento) {
        evento.preventDefault();

        if (partidaIniciada && !partidaPausada && !jogoEncerrado) {
            iniciarDescidaRapida(descerBloco);
        }
    });

    botaoDescer.addEventListener("click", function (evento) {
        if (evento.detail === 0 && executarControle(descerBloco) === false) {
            pausarTemporizadores();
        }
    });

    function pararDescidaRapidaControle() {
        pararDescidaRapida();
    }

    document.addEventListener("pointerup", pararDescidaRapidaControle);
    document.addEventListener("pointercancel", pararDescidaRapidaControle);
    window.addEventListener("blur", pararDescidaRapidaControle);

    botaoRotacionar.addEventListener("click", function () {
        executarControle(blocos.rotacionar);
    });

    botaoResetar.addEventListener("click", function () {
        if(confirm("Tem certeza que deseja resetar a partida?\nTodo progresso e pontuações não salvas serão perdidas")){
            reiniciarPartida();
        }
    });

    botaoFinalizarPartida.addEventListener("click", function () {
        if (!partidaIniciada || jogoEncerrado) {
            return;
        }

        if (confirm("Tem certeza que deseja encerrar esta partida? A pontuação atual será salva no placar.")) {
            finalizarPartida();
        }
    });

    botaoNovaPartida.addEventListener("click", function () {
        reiniciarPartida();
        if (iniciarPartida()) {
            botaoIniciar.focus();
        }
    });

    botaoNaoJogarNovamente.addEventListener("click", function () {
        reiniciarPartida();
        botaoIniciar.focus();
    });

    botaoPlacar.addEventListener("click", function () {
        if (placarContainer.hidden) {
            atualizarTabelaPlacar();
            placarContainer.hidden = false;
            botaoPlacar.setAttribute("aria-expanded", "true");
        } else {
            placarContainer.hidden = true;
            botaoPlacar.setAttribute("aria-expanded", "false");
        }
    });

    botaoEncerrar.addEventListener("click", function () {
        partidaPausada = true;
        pausarTemporizadores();
        encerrarSessao();
        window.location.href = "login.html";
    });
}