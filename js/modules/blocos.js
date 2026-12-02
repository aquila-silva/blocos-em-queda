

function blocos(idElementoGrid){
    const grade = Array.from(document.querySelectorAll(`#${idElementoGrid} div`));

    const blocoL = [ 4, 14, 24, 25];

    for(let i = 0; i < blocoL.length; i++){
        grade[blocoL[i]].classList.add("destacada");
    }

}

export default{
    blocos
}