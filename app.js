const tictac = document.querySelector(".tictac");
const boxes = document.querySelectorAll(".box");
const h1 = document.querySelector('h1')
const rbtn = document.getElementById("rbtn")
let curr = 'X'

let count = 0;

let winningCond = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function startGame(e){
// agr hm initially box ke side me click kr rhe h to pura gayab ho raha h wo tictac div pr ho rha h

    if(e.target.className !== "tictac"){
        if(e.target.innerText == ""){
            e.target.textContent = curr;
            count++;
            winner();
            curr = (curr == 'X') ? 'O' : 'X';
        }
        if(count === 9){
            h1.innerText = "Match Draw"
        }
    }
}

tictac.addEventListener('click', startGame); 



function winner(){
     winningCond.forEach((item) =>{
        let idx0 = item[0]; // 0,3,6,0,1,2,0,2
        let idx1 = item[1]; // 1,4,7,3,4,5,4,4
        let idx2 = item[2]; // 2,5,8,6,7,8,8,6

        let val0 = boxes[idx0].innerText;
        let val1 = boxes[idx1].innerText;
        let val2 = boxes[idx2].innerText;
        // console.log(idx0, val0, idx1, val1, idx2, val2);
        if(val0 != '' && val1 != '' && val2 != ''){
            if(val0 == val1 && val0 == val2){ // winning cond

                // for color in 3 boxes
                boxes[idx0].classList.add("winnerClass");
                boxes[idx1].classList.add("winnerClass");
                boxes[idx2].classList.add("winnerClass");
                
                count = 0;
                h1.innerText = `Winner is ${val0}`
                tictac.removeEventListener('click',startGame)
            }
        }
        
     })
};

// for restarting game

rbtn.addEventListener('click',() =>{
    curr ='X'
    h1.innerText = "Tic Tac Toe";
    boxes.forEach(item => {
        item.classList.remove("winnerClass");
        item.innerText = ''
    })
    tictac.addEventListener('click', startGame); 
})