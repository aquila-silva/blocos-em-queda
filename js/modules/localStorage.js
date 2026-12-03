const CHAVE_USUARIOS = "usuariosTetris";
const CHAVE_SESSAO = "sessaoTetris";

export function obterUsuarios() {
    const usuariosSalvos = localStorage.getItem(CHAVE_USUARIOS);

    if (usuariosSalvos === null) {
        const usuariosAntigos = localStorage.getItem("usuariosLDT");

        if (usuariosAntigos !== null) {
            const usuarios = JSON.parse(usuariosAntigos);
            salvarUsuarios(usuarios);
            return usuarios;
        }

        return [];
    }

    return JSON.parse(usuariosSalvos);
}

export function salvarUsuarios(usuarios) {
    localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
}

export function iniciarSessao(nomeUsuario) {
    localStorage.setItem(CHAVE_SESSAO, nomeUsuario);
}

export function obterSessao() {
    return localStorage.getItem(CHAVE_SESSAO);
}

export function encerrarSessao() {
    localStorage.removeItem(CHAVE_SESSAO);
}