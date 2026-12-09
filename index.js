let boxses= document.querySelectorAll(".box");
let resetBtn= document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

 let turnO = true; //playerX, playerY

const winpatterns = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,6],
  [6,7,8],
];
     const resetGame = () => {
      turnO = true;
      enableBoxses();
      msgContainer.classList.add("hide");
     }

boxses.forEach((box) => {
   box.addEventListener("click",() => {
    if (turnO) { //player O
      box.innerText = "X";
      turnO = false;
    } else { //player X
      box.innerText = "O";
      turnO = true;
    }
    box.disabled = true;

    checkWinner();
    
   });
  });

   const disableBoxses = () => {
   for(let box of boxses){
    box.disabled = true;
   }
   };

   const enableBoxses = () => {
    for(let box of boxses){
     box.disabled = false;
     box.innerText = "";
    }
    };


     const showWinner = (winner) => {
      msg.innerText =  `congratulations, Winner is ${winner}`;
      msgContainer.classList.remove("hide");
      disableBoxses();
     };

  const checkWinner =  () => {
    for( let pattern of winpatterns){
         let pos1val = boxses [pattern[0]].innerText;
         let pos2val = boxses [pattern[1]].innerText;
         let pos3val = boxses [pattern[2]].innerText;

     if(pos1val !="" && pos2val !="" && pos3val !="")   {
     if(pos1val  === pos2val && pos2val === pos3val) {
       showWinner(pos1val);
       }
      }
    }
  };


  newGameBtn.addEventListener("click", resetGame);
  resetBtn.addEventListener("click", resetGame);
  
