import { obterUsuarios, salvarUsuarios } from "./localStorage.js";

export function cadastrarUsuario(nomeUsuario, senha) {
    const nomeLimpo = nomeUsuario.trim();

    if (nomeLimpo === "" || senha.trim() === "") {
        return {
            sucesso: false,
            mensagem: "Preencha o usuário e a senha."
        };
    }

    const usuarios = obterUsuarios();

    for (let indice = 0; indice < usuarios.length; indice++) {
        if (usuarios[indice].name.toLowerCase() === nomeLimpo.toLowerCase()) {
            return {
                sucesso: false,
                mensagem: "Esse usuário já está cadastrado."
            };
        }
    }

    usuarios.push({
        name: nomeLimpo,
        pass: senha
    });

    salvarUsuarios(usuarios);

    return {
        sucesso: true,
        mensagem: "Cadastro realizado. Agora entre com seus dados."
    };
}

export function autenticarUsuario(nomeUsuario, senha) {
    const nomeLimpo = nomeUsuario.trim();

    if (nomeLimpo === "" || senha === "") {
        return null;
    }

    const usuarios = obterUsuarios();

    for (let i = 0; i < usuarios.length; i++) {
        if (
            usuarios[i].name.toLowerCase() === nomeLimpo.toLowerCase() &&
            usuarios[i].pass === senha
        ) {
            return usuarios[i].name;
        }
    }

    return null;
}