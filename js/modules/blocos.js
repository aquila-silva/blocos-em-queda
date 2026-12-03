const COLUNAS = 10;
const COLUNAS_PREVIEW = 6;
let gradeAtual;
let previewAtual;
let blocoAtual = null;
let blocoProximo = null;
const coresDosBlocos = ["bloco-verde", "bloco-azul", "bloco-vermelho"];

const formatosDosBlocos = [
    // I
    {
        tipo: "I",
        largura: 4,
        altura: 1,
        posicoes: [[0, 0], [0, 1], [0, 2], [0, 3]]
    },
    // O
    {
        tipo: "O",
        largura: 2,
        altura: 2,
        posicoes: [[0, 0], [0, 1], [1, 0], [1, 1]]
    },
    // T
    {
        tipo: "T",
        largura: 3,
        altura: 2,
        posicoes: [[0, 1], [1, 0], [1, 1], [1, 2]]
    },
    // S
    {
        tipo: "S",
        largura: 3,
        altura: 2,
        posicoes: [[0, 1], [0, 2], [1, 0], [1, 1]]
    },
    // Z
    {
        tipo: "Z",
        largura: 3,
        altura: 2,
        posicoes: [[0, 0], [0, 1], [1, 1], [1, 2]]
    },
    // J
    {
        tipo: "J",
        largura: 3,
        altura: 2,
        posicoes: [[0, 0], [1, 0], [1, 1], [1, 2]]
    },
    // L
    {
        tipo: "L",
        largura: 3,
        altura: 2,
        posicoes: [[0, 2], [1, 0], [1, 1], [1, 2]]
    }
];

function criarBloco() {
    const formato = formatosDosBlocos[Math.floor(Math.random() * formatosDosBlocos.length)];
    const cor = coresDosBlocos[Math.floor(Math.random() * coresDosBlocos.length)];

    return {
        tipo: formato.tipo,
        cor: cor,
        linha: 0,
        coluna: Math.floor((COLUNAS - formato.largura) / 2),
        largura: formato.largura,
        altura: formato.altura,
        posicoes: formato.posicoes
    };
}

function desenharBloco() {
    for (let i = 0; i < blocoAtual.posicoes.length; i++) {
        const linha = blocoAtual.linha + blocoAtual.posicoes[i][0];
        const coluna = blocoAtual.coluna + blocoAtual.posicoes[i][1];
        const indiceCelula = linha * COLUNAS + coluna;

        gradeAtual.children[indiceCelula].classList.add("destacada");
        gradeAtual.children[indiceCelula].classList.add(blocoAtual.cor);
    }
}

function apagarBloco() {
    for (let i = 0; i < blocoAtual.posicoes.length; i++) {
        const linha = blocoAtual.linha + blocoAtual.posicoes[i][0];
        const coluna = blocoAtual.coluna + blocoAtual.posicoes[i][1];
        const indiceCelula = linha * COLUNAS + coluna;

        gradeAtual.children[indiceCelula].classList.remove("destacada");
        gradeAtual.children[indiceCelula].classList.remove(blocoAtual.cor);
    }
}

function podeOcupar(linhaBloco, colunaBloco, posicoes) {
    const quantidadeLinhas = gradeAtual.children.length / COLUNAS;

    for (let i = 0; i < posicoes.length; i++) {
        const linha = linhaBloco + posicoes[i][0];
        const coluna = colunaBloco + posicoes[i][1];
        const indiceCelula = linha * COLUNAS + coluna;

        if (
            linha < 0 ||
            linha >= quantidadeLinhas ||
            coluna < 0 ||
            coluna >= COLUNAS ||
            gradeAtual.children[indiceCelula].classList.contains("fixa")
        ) {
            return false;
        }
    }

    return true;
}

function podeDescer() {
    return podeOcupar(blocoAtual.linha + 1, blocoAtual.coluna, blocoAtual.posicoes);
}

function fixarBloco() {
    for (let i = 0; i < blocoAtual.posicoes.length; i++) {
        const linha = blocoAtual.linha + blocoAtual.posicoes[i][0];
        const coluna = blocoAtual.coluna + blocoAtual.posicoes[i][1];
        const indiceCelula = linha * COLUNAS + coluna;

        gradeAtual.children[indiceCelula].classList.remove("destacada");
        gradeAtual.children[indiceCelula].classList.add("fixa");
    }
}

function limparCelula(celula) {
    celula.classList.remove("destacada");
    celula.classList.remove("fixa");

    for (let i = 0; i < coresDosBlocos.length; i++) {
        celula.classList.remove(coresDosBlocos[i]);
    }
}

function limparPreview() {
    for (let i = 0; i < previewAtual.children.length; i++) {
        const celula = previewAtual.children[i];
        limparCelula(celula);
        celula.style.transform = "";
    }
}

function desenharProximoBloco() {
    limparPreview();

    const quantidadeLinhasPreview = previewAtual.children.length / COLUNAS_PREVIEW;
    const espacoVertical = quantidadeLinhasPreview - blocoProximo.altura;
    const espacoHorizontal = COLUNAS_PREVIEW - blocoProximo.largura;
    const linhaInicial = Math.floor(espacoVertical / 2);
    const colunaInicial = Math.floor(espacoHorizontal / 2);
    const deslocamentoVertical = espacoVertical % 2 === 0 ? 0 : 50;
    const deslocamentoHorizontal = espacoHorizontal % 2 === 0 ? 0 : 50;

    for (let i = 0; i < blocoProximo.posicoes.length; i++) {
        const linha = linhaInicial + blocoProximo.posicoes[i][0];
        const coluna = colunaInicial + blocoProximo.posicoes[i][1];
        const indiceCelula = linha * COLUNAS_PREVIEW + coluna;
        const celula = previewAtual.children[indiceCelula];

        celula.classList.add("destacada");
        celula.classList.add(blocoProximo.cor);
        celula.style.transform = `translate(${deslocamentoHorizontal}%, ${deslocamentoVertical}%)`;
    }
}

function removerLinha(linha) {
    for (let linhaAtual = linha; linhaAtual > 0; linhaAtual--) {
        for (let coluna = 0; coluna < COLUNAS; coluna++) {
            const destino = gradeAtual.children[linhaAtual * COLUNAS + coluna];
            const origem = gradeAtual.children[(linhaAtual - 1) * COLUNAS + coluna];

            limparCelula(destino);

            if (origem.classList.contains("fixa")) {
                destino.classList.add("fixa");

                for (let i = 0; i < coresDosBlocos.length; i++) {
                    if (origem.classList.contains(coresDosBlocos[i])) {
                        destino.classList.add(coresDosBlocos[i]);
                    }
                }
            }
        }
    }

    for (let coluna = 0; coluna < COLUNAS; coluna++) {
        limparCelula(gradeAtual.children[coluna]);
    }
}

function limparLinhasCompletas() {
    const quantidadeLinhas = gradeAtual.children.length / COLUNAS;
    let linhasCompletas = 0;

    for (let linha = quantidadeLinhas - 1; linha >= 0; linha--) {
        let linhaCompleta = true;

        for (let coluna = 0; coluna < COLUNAS; coluna++) {
            const indiceCelula = linha * COLUNAS + coluna;

            if (!gradeAtual.children[indiceCelula].classList.contains("fixa")) {
                linhaCompleta = false;
                break;
            }
        }

        if (linhaCompleta) {
            removerLinha(linha);
            linhasCompletas++;
            linha++;
        }
    }

    return linhasCompletas;
}

function podeCriarBloco(bloco) {
    return podeOcupar(bloco.linha, bloco.coluna, bloco.posicoes);
}

function moverPara(linha, coluna, posicoes, largura, altura) {
    if (blocoAtual === null || !podeOcupar(linha, coluna, posicoes)) {
        return false;
    }

    apagarBloco();
    blocoAtual.linha = linha;
    blocoAtual.coluna = coluna;
    blocoAtual.posicoes = posicoes;
    blocoAtual.largura = largura;
    blocoAtual.altura = altura;
    desenharBloco();
    return true;
}

function moverEsquerda() {
    if (blocoAtual === null) {
        return false;
    }

    return moverPara(
        blocoAtual.linha,
        blocoAtual.coluna - 1,
        blocoAtual.posicoes,
        blocoAtual.largura,
        blocoAtual.altura
    );
}

function moverDireita() {
    if (blocoAtual === null) {
        return false;
    }

    return moverPara(
        blocoAtual.linha,
        blocoAtual.coluna + 1,
        blocoAtual.posicoes,
        blocoAtual.largura,
        blocoAtual.altura
    );
}

function rotacionar() {
    if (blocoAtual === null) {
        return false;
    }

    const novasPosicoes = [];

    for (let i = 0; i < blocoAtual.posicoes.length; i++) {
        const linha = blocoAtual.posicoes[i][0];
        const coluna = blocoAtual.posicoes[i][1];
        novasPosicoes.push([coluna, blocoAtual.altura - 1 - linha]);
    }

    const novaLargura = blocoAtual.altura;
    const novaAltura = blocoAtual.largura;
    const novaColuna = Math.min(blocoAtual.coluna, COLUNAS - novaLargura);
    const quantidadeLinhas = gradeAtual.children.length / COLUNAS;
    const novaLinha = Math.min(blocoAtual.linha, quantidadeLinhas - novaAltura);

    return moverPara(novaLinha, novaColuna, novasPosicoes, novaLargura, novaAltura);
}

function iniciar(containerGrade, containerPreview) {
    gradeAtual = containerGrade;
    previewAtual = containerPreview;
    blocoAtual = criarBloco();
    desenharBloco();
    blocoProximo = criarBloco();
    desenharProximoBloco();
    return blocoAtual;
}

function reiniciar(containerGrade, containerPreview) {
    gradeAtual = containerGrade;
    previewAtual = containerPreview;
    blocoAtual = null;
    blocoProximo = null;

    for (let i = 0; i < gradeAtual.children.length; i++) {
        limparCelula(gradeAtual.children[i]);
    }

    limparPreview();
}

function descer() {
    if (blocoAtual === null) {
        return {
            fimDeJogo: true,
            linhasCompletas: 0,
            blocoDesceu: false
        };
    }

    if (!podeDescer()) {
        fixarBloco();
        const linhasCompletas = limparLinhasCompletas();
        blocoAtual = blocoProximo;

        if (!podeCriarBloco(blocoAtual)) {
            blocoAtual = null;
            blocoProximo = null;
            limparPreview();
            return {
                fimDeJogo: true,
                linhasCompletas: linhasCompletas,
                blocoDesceu: false
            };
        }

        desenharBloco();
        blocoProximo = criarBloco();
        desenharProximoBloco();
        return {
            fimDeJogo: false,
            linhasCompletas: linhasCompletas,
            blocoDesceu: false
        };
    }

    apagarBloco();
    blocoAtual.linha++;
    desenharBloco();
    return {
        fimDeJogo: false,
        linhasCompletas: 0,
        blocoDesceu: true
    };
}

export default {
    iniciar,
    descer,
    reiniciar,
    moverEsquerda,
    moverDireita,
    rotacionar
};
