import blocos from "./modules/blocos.js";

let path = "";

verificaPagina();

if(path == "/index.html"){
    
}else if(path == "/login.html"){

}

function verificaPagina(){

    let paginaAtual = window.location.pathname;

    if(paginaAtual == "/index.html"){
        localStorage.setItem("pathTetris", "/index.html");
    }else if(paginaAtual == "/login.html"){
        localStorage.setItem("pathTetris", "/login.html");
    }

    path = localStorage.getItem("pathTetris");

}