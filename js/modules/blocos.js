const COLUNAS = 10;
let gradeAtual;
let blocoAtual;

const formatosDosBlocos = [
    // I
    {
        tipo: "I",
        largura: 4,
        posicoes: [[0, 0], [0, 1], [0, 2], [0, 3]]
    },
    // O
    {
        tipo: "O",
        largura: 2,
        posicoes: [[0, 0], [0, 1], [1, 0], [1, 1]]
    },
    // T
    {
        tipo: "T",
        largura: 3,
        posicoes: [[0, 1], [1, 0], [1, 1], [1, 2]]
    },
    // S
    {
        tipo: "S",
        largura: 3,
        posicoes: [[0, 1], [0, 2], [1, 0], [1, 1]]
    },
    // Z
    {
        tipo: "Z",
        largura: 3,
        posicoes: [[0, 0], [0, 1], [1, 1], [1, 2]]
    },
    // J
    {
        tipo: "J",
        largura: 3,
        posicoes: [[0, 0], [1, 0], [1, 1], [1, 2]]
    },
    // L
    {
        tipo: "L",
        largura: 3,
        posicoes: [[0, 2], [1, 0], [1, 1], [1, 2]]
    }
];

function criarBloco() {
    const formato = formatosDosBlocos[Math.floor(Math.random() * formatosDosBlocos.length)];

    return {
        tipo: formato.tipo,
        linha: 0,
        coluna: Math.floor((COLUNAS - formato.largura) / 2),
        posicoes: formato.posicoes
    };
}

function desenharBloco() {
    for (let i = 0; i < blocoAtual.posicoes.length; i++) {
        const linha = blocoAtual.linha + blocoAtual.posicoes[i][0];
        const coluna = blocoAtual.coluna + blocoAtual.posicoes[i][1];
        const indiceCelula = linha * COLUNAS + coluna;

        gradeAtual.children[indiceCelula].classList.add("destacada");
    }
}

function apagarBloco() {
    for (let i = 0; i < blocoAtual.posicoes.length; i++) {
        const linha = blocoAtual.linha + blocoAtual.posicoes[i][0];
        const coluna = blocoAtual.coluna + blocoAtual.posicoes[i][1];
        const indiceCelula = linha * COLUNAS + coluna;

        gradeAtual.children[indiceCelula].classList.remove("destacada");
    }
}

function iniciar(containerGrade) {
    gradeAtual = containerGrade;
    blocoAtual = criarBloco();
    desenharBloco();
    return blocoAtual;
}

function descer() {
    for (let i = 0; i < blocoAtual.posicoes.length; i++) {
        const linha = blocoAtual.linha + blocoAtual.posicoes[i][0] + 1;
        const coluna = blocoAtual.coluna + blocoAtual.posicoes[i][1];
        const indiceCelula = linha * COLUNAS + coluna;

        if (indiceCelula >= gradeAtual.children.length) {
            return false;
        }
    }

    apagarBloco();
    blocoAtual.linha++;
    desenharBloco();
    return true;
}

export default {
    iniciar,
    descer
};
