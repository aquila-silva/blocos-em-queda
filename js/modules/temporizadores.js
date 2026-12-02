let timerBlocoId;

export function descerBLoco(arrayDoBloco){

    timerBlocoId(function(){
        descidaTemporizada(arrayDoBloco);
        }, 300);

}

function descidaTemporizada(arrayDoBloco){

    for(let i = 0; i<arrayDoBloco.length; i++){
        if(arrayDoBloco[i] < 190)
            arrayDoBloco[i] += 10;
    }

}