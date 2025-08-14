



let buttonEl=document.getElementById("roll-button");
let  diceEl=document.getElementById("dice");
let RollHistory=document.getElementById('roll-history');

let historylist=[];

function rollDice(){
    let rollResult=Math.floor(Math.random()*6)+1
    let diceFace=getDiceFace(rollResult);
    diceEl.innerHTML= `${diceFace}`;
    historylist.push(rollResult);
    updateRollHistory();    

}

function updateRollHistory(){
     RollHistory.innerHTML="";
    for(let i=0;i<historylist.length;i++){
          let listitem=document.createElement("li");
        listitem.innerHTML=`
         Roll ${i+1} : <span> ${getDiceFace(historylist[i])}</span>
        `;

        RollHistory.appendChild(listitem);
     }
}

function getDiceFace(rollResult){
     switch(rollResult){
        case 1:
            return "&#9856;";
         case 2:
           
        case 3:
            return "&#9858;";
        case 4:
            return "&#9859;";
        case 5:
             return "&#9860;";
        case 6:
            return "&#9861;";
        default:
            return ""; 

     };
};

buttonEl.addEventListener("click",()=>{
     diceEl.classList.add("roll-animation");
     setTimeout(() => {
         diceEl.classList.remove("roll-animation");
        rollDice();
    }, 1000);
});


