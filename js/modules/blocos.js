import { descerBLoco } from "./temporizadores";

const blocoL = [ 4, 14, 24, 25];

function renderizarBloco(idElementoGrid){

    const grade = Array.from(document.querySelectorAll(`#${idElementoGrid} div`));


    for(let i = 0; i < blocoL.length; i++){
        grade[blocoL[i]].classList.add("destacada");
    }
    descerBLoco

}



export default{
    renderizarBloco
}