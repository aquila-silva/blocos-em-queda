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

    for (let indice = 0; indice < usuarios.length; indice++) {
        if (
            usuarios[indice].name.toLowerCase() === nomeLimpo.toLowerCase() &&
            usuarios[indice].pass === senha
        ) {
            return usuarios[indice].name;
        }
    }

    return null;
}