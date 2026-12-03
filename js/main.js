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

if (paginaAtual.endsWith("/login.html")) {
    if (obterSessao() !== null) {
        window.location.href = "index.html";
    } else {
        iniciarTelaLogin();
    }
}

if (paginaAtual.endsWith("/index.html") || paginaAtual === "/") {

    const containerJogo = document.querySelector(".grid-container");
    const containerPreview = document.querySelector(".preview-container");
    const botaoIniciar = document.getElementById("btnIniciar");
    const botaoPausar = document.getElementById("btnPausar");
    const botaoResetar = document.getElementById("btnResetar");
    const botaoPlacar = document.getElementById("btnPlacar");
    const placarContainer = document.getElementById("placarContainer");
    const corpoPlacar = document.getElementById("corpoPlacar");
    const placarVazio = document.getElementById("placarVazio");
    const overlayFimDeJogo = document.getElementById("fimDeJogo");
    const pontuacaoFinal = document.getElementById("pontuacaoFinal");
    const botaoNovaPartida = document.getElementById("btnNovaPartida");
    const botaoEncerrar = document.getElementById("btnEncerrar");
    const botaoEsquerda = document.getElementById("btnEsquerda");
    const botaoDireita = document.getElementById("btnDireita");
    const botaoDescer = document.getElementById("btnDescer");
    const botaoRotacionar = document.getElementById("btnRotacionar");
    const tempoPartida = document.getElementById("tempoPartida");
    const textoPontuacao = document.getElementById("pontuacao");
    const nivelDificuldade = document.getElementById("nivelDificuldade");

    let partidaIniciada = false;
    let partidaPausada = false;
    let jogoEncerrado = false;
    let pontuacaoSalva = false;
    let pontuacao = 0;
    let usuarioDaPartida = null;

    function atualizarTabelaPlacar() {
        const placar = obterPlacar();
        corpoPlacar.textContent = "";

        for (let indice = 0; indice < placar.length; indice++) {
            const linha = document.createElement("tr");
            const posicao = document.createElement("td");
            const usuario = document.createElement("td");
            const pontos = document.createElement("td");
            const tempo = document.createElement("td");

            posicao.textContent = indice + 1;
            usuario.textContent = placar[indice].usuario;
            pontos.textContent = placar[indice].pontuacao;
            tempo.textContent = placar[indice].tempoPartida || "--:--";

            linha.appendChild(posicao);
            linha.appendChild(usuario);
            linha.appendChild(pontos);
            linha.appendChild(tempo);
            corpoPlacar.appendChild(linha);
        }

        placarVazio.hidden = placar.length > 0;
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
        botaoIniciar.disabled = false;
        overlayFimDeJogo.hidden = true;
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
            blocos.iniciar(containerJogo, containerPreview);
            partidaIniciada = true;
            tocarSomInicioPartida();
        }

        partidaPausada = false;
        iniciarContagemPartida(tempoPartida);
        iniciarDescidaBloco(descerBloco, nivelDificuldade.value);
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
            tocarSomFimDeJogo();
            partidaPausada = true;
            jogoEncerrado = true;
            botaoIniciar.disabled = true;

            if (!pontuacaoSalva) {
                salvarPontuacao(usuarioDaPartida, pontuacao, obterTempoPartida());
                pontuacaoSalva = true;
                atualizarTabelaPlacar();
            }

            pontuacaoFinal.textContent = pontuacao;
            overlayFimDeJogo.hidden = false;
            botaoNovaPartida.focus();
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

    botaoNovaPartida.addEventListener("click", function () {
        reiniciarPartida();
        if (iniciarPartida()) {
            botaoIniciar.focus();
        }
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