let butoane=document.querySelector('.butoane');
console.log(butoane);
let array=['rock','paper','scissors'];
console.log(array[2]);
let scorH=document.querySelector('#scorH')
let scorE=document.querySelector('#egalitate')
let scorAi=document.querySelector('#scorAi')
let scor=document.querySelector('.scor')
scor.id='abc'
let Ai_scor=document.querySelector('#Ai_scor')
let s_h=0
let s_e=0
let s_ai=0
let containerM=document.querySelector('#containerM')
let butoaneAi=document.querySelector('#butoaneAi')
let container_h=document.querySelector('#container-stanga')
let container_Ai=document.querySelector('#container-dreapta')
let count=1;
butoane.addEventListener('click',function(e){
    console.log(e.target);
    let player=e.target.id;
    let ai=array[Math.floor(Math.random()*3)];
    console.log('playerul a ales:', player);
    console.log('ai a ales:', ai);
    if((player ==="rock" && ai ==="rock") || (player ==='paper' && ai==='paper') || (player==='scissors' && ai==='scissors')){
        console.log('Egalitate');
        scorE.textContent=Number(scorE.textContent)+1;
        s_h=scorH.textContent
        s_ai=scorAi.textContent
        scorH.textContent='Tie'
        scorAi.textContent='Tie'
        butoane.style.display='none'
        scorH.style.color='#F4D06F'
        scorAi.style.color='#F4D06F'
        butoaneAi.style.display='none'
        scor.style.height='100%'
        Ai_scor.style.height='100%'
        container_h.style.backgroundColor='white'
        container_Ai.style.backgroundColor='white'
        setTimeout(function(){
            scorH.textContent=s_h
            scorAi.textContent=Number(s_ai)
            butoane.style.display='flex'
            scorH.style.color='#2E2E2E'
            scorAi.style.color='#2E2E2E'
            butoaneAi.style.display='block'
            scor.style.height='75%'
            Ai_scor.style.height='75%'
            container_h.style.backgroundColor='#FAF5E4'
            container_Ai.style.backgroundColor='#FAF5E4'
        },2000)

    }
    else if((player === 'rock' && ai === 'scissors')|| (player==='paper' && ai==='rock') || (player ==='scissors' && ai==='paper')){
        console.log('Player a castigat');
        scorH.textContent=Number(scorH.textContent)+1;
        s_h=scorH.textContent
        s_ai=scorAi.textContent
        scorH.textContent='Win';
        scorAi.textContent='Lose';
        butoane.style.display='none'
        scorH.style.color='#3ACC81'
        scorAi.style.color='#E84548'
        butoaneAi.style.display='none'
        scor.style.height='100%'
        Ai_scor.style.height='100%'
        container_h.style.backgroundColor='#429942'
        container_Ai.style.backgroundColor='#F58181'
        setTimeout(function(){
            scorH.textContent=s_h
            scorAi.textContent=Number(s_ai)
            butoane.style.display='flex'
            scorH.style.color='#2E2E2E'
            scorAi.style.color='#2E2E2E'
            butoaneAi.style.display='block'
            scor.style.height='75%'
            Ai_scor.style.height='75%'
            container_h.style.backgroundColor='#FAF5E4'
            container_Ai.style.backgroundColor='#FAF5E4'
        },2000)
    }
    else if((player === 'rock' && ai === 'paper') || (player ==='paper' & ai==='scissors') || (player==='scissors' && ai==='rock')){
        console.log('Ai a castigat');
        scorAi.textContent=Number(scorAi.textContent)+1
        s_h=scorH.textContent
        s_ai=scorAi.textContent
        scorH.textContent='Lose'
        scorAi.textContent='Win'
        butoane.style.display='none'
        scorH.style.color='#E84548'
        scorAi.style.color='#3ACC81'
        butoaneAi.style.display='none'
        scor.style.height='100%'
        Ai_scor.style.height='100%'
        container_h.style.backgroundColor='#F58181'
        container_Ai.style.backgroundColor='#429942'
        setTimeout(function(){
            scorH.textContent=s_h
            scorAi.textContent=Number(s_ai)
            butoane.style.display='flex'
            scorH.style.color='#2E2E2E'
            scorAi.style.color='#2E2E2E'
            butoaneAi.style.display='block'
            scor.style.height='75%'
            Ai_scor.style.height='75%'
            container_h.style.backgroundColor='#FAF5E4'
            container_Ai.style.backgroundColor='#FAF5E4'
        },2000)
    }
    if(player){
        let runda_container=document.createElement('div')
        let p_player=document.createElement('p')
        let p_ai=document.createElement('p')
        let runda=document.createElement('p')
        runda.textContent=`runda ${count}`
        if (player==='rock'){
            p_player.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M80-80h800L640-400l-200-80-120-160H80v560Zm80-80v-64l80 26 361-120 119 158H160Zm80-122-80-27v-75l80 26 158-52 96 43-254 85Zm500-118 180-80v-160l-180-40-100 80v120l100 80Zm-500-42-80-27v-91h120l65 83-105 35Zm512-51-32-25v-44l40-32 80 18v44l-88 39ZM480-640l200-80v-200l-200-40-120 80v160l120 80Zm9-90-49-33v-74l57-38 103 21v80l-111 44Z"/></svg>`
        }
        else if(player === 'scissors'){
            p_player.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M760-120 480-400l-94 94q8 15 11 32t3 34q0 66-47 113T240-80q-66 0-113-47T80-240q0-66 47-113t113-47q17 0 34 3t32 11l94-94-94-94q-15 8-32 11t-34 3q-66 0-113-47T80-720q0-66 47-113t113-47q66 0 113 47t47 113q0 17-3 34t-11 32l494 494v40H760ZM600-520l-80-80 240-240h120v40L600-520ZM240-640q33 0 56.5-23.5T320-720q0-33-23.5-56.5T240-800q-33 0-56.5 23.5T160-720q0 33 23.5 56.5T240-640Zm240 180q8 0 14-6t6-14q0-8-6-14t-14-6q-8 0-14 6t-6 14q0 8 6 14t14 6ZM240-160q33 0 56.5-23.5T320-240q0-33-23.5-56.5T240-320q-33 0-56.5 23.5T160-240q0 33 23.5 56.5T240-160Z"/></svg>`
        }
        else if(player === 'paper'){
            p_player.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M120-80v-800l60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60v800l-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60Zm120-200h480v-80H240v80Zm0-160h480v-80H240v80Zm0-160h480v-80H240v80Zm-40 404h560v-568H200v568Zm0-568v568-568Z"/></svg>`
        }
        if (ai==='rock' ){
            p_ai.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M80-80h800L640-400l-200-80-120-160H80v560Zm80-80v-64l80 26 361-120 119 158H160Zm80-122-80-27v-75l80 26 158-52 96 43-254 85Zm500-118 180-80v-160l-180-40-100 80v120l100 80Zm-500-42-80-27v-91h120l65 83-105 35Zm512-51-32-25v-44l40-32 80 18v44l-88 39ZM480-640l200-80v-200l-200-40-120 80v160l120 80Zm9-90-49-33v-74l57-38 103 21v80l-111 44Z"/></svg>`
        }
        else if(ai === 'scissors' ){
            p_ai.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M760-120 480-400l-94 94q8 15 11 32t3 34q0 66-47 113T240-80q-66 0-113-47T80-240q0-66 47-113t113-47q17 0 34 3t32 11l94-94-94-94q-15 8-32 11t-34 3q-66 0-113-47T80-720q0-66 47-113t113-47q66 0 113 47t47 113q0 17-3 34t-11 32l494 494v40H760ZM600-520l-80-80 240-240h120v40L600-520ZM240-640q33 0 56.5-23.5T320-720q0-33-23.5-56.5T240-800q-33 0-56.5 23.5T160-720q0 33 23.5 56.5T240-640Zm240 180q8 0 14-6t6-14q0-8-6-14t-14-6q-8 0-14 6t-6 14q0 8 6 14t14 6ZM240-160q33 0 56.5-23.5T320-240q0-33-23.5-56.5T240-320q-33 0-56.5 23.5T160-240q0 33 23.5 56.5T240-160Z"/></svg>`
        }
        else if(ai === 'paper' ){
            p_ai.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M120-80v-800l60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60v800l-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60-60-60-60 60Zm120-200h480v-80H240v80Zm0-160h480v-80H240v80Zm0-160h480v-80H240v80Zm-40 404h560v-568H200v568Zm0-568v568-568Z"/></svg>`
        }
        runda_container.appendChild(p_player)
        runda_container.appendChild(runda)
        runda_container.appendChild(p_ai)
        containerM.appendChild(runda_container)
        runda_container.className='rundaContainer'
        runda.style.color='#2E2E2E'
        count++;
    }

})

let restartBtn=document.getElementById('restartBtn')
restartBtn.addEventListener('click',function(){
    scorH.textContent=0
    scorE.textContent=0
    scorAi.textContent=0
    count = 1
    containerM.textContent=''
})
