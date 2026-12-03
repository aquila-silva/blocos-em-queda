
import { autenticarUsuario, cadastrarUsuario } from "./cadastrarPlayer.js";
import { iniciarSessao } from "./localStorage.js";

export function iniciarTelaLogin() {
    const abaLogin = document.getElementById("hLogin");
    const abaCadastro = document.getElementById("hCadastro");
    const formularioLogin = document.getElementById("login");
    const formularioCadastro = document.getElementById("cadastro");
    const usuarioCadastro = document.getElementById("usuarioCadastro");
    const senhaCadastro = document.getElementById("senhaCadastro");
    const textoCadastro = document.getElementById("txtCadastro");
    const botaoCadastro = document.getElementById("btnCadastro");
    const usuarioLogin = document.getElementById("usuarioLogin");
    const senhaLogin = document.getElementById("senhaLogin");
    const textoLogin = document.getElementById("txtLogin");
    const botaoLogin = document.getElementById("btnEntrar");

    function mostrarLogin() {
        formularioLogin.style.display = "block";
        formularioCadastro.style.display = "none";
    }

    function mostrarCadastro() {
        formularioLogin.style.display = "none";
        formularioCadastro.style.display = "block";
    }

    abaLogin.addEventListener("click", mostrarLogin);
    abaCadastro.addEventListener("click", mostrarCadastro);

    botaoCadastro.addEventListener("click", function () {
        const resultado = cadastrarUsuario(usuarioCadastro.value, senhaCadastro.value);

        textoCadastro.textContent = resultado.mensagem;
        textoCadastro.style.color = resultado.sucesso ? "Lightgreen" : "Red";

        if (resultado.sucesso) {
            usuarioLogin.value = usuarioCadastro.value.trim();
            senhaCadastro.value = "";
            textoLogin.textContent = resultado.mensagem;
            textoLogin.style.color = "Green";
            mostrarLogin();
        }
    });

    botaoLogin.addEventListener("click", function () {
        const nomeUsuario = autenticarUsuario(usuarioLogin.value, senhaLogin.value);

        if (nomeUsuario === null) {
            textoLogin.textContent = "Usuário ou senha incorretos.";
            textoLogin.style.color = "Red";
            return;
        }

        iniciarSessao(nomeUsuario);
        window.location.href = "index.html";
    });

    mostrarLogin();
}
