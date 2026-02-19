let gameSeq = [];
let userSeq = [];
let arr = ["red","green","yellow","purple"];
let h3 = document.querySelector("h3");
let h4 = document.querySelector("h4");

let score = 0;
let highestScore = 0;

let started = false;
let level = 0;
//satrt the game
document.addEventListener("keydown",function(){
    if(started === false){
        console.log("game started");
        started = true;
        levelUp();
    }
})


function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;
    
    score = level-1;
    highestScore = Math.max(highestScore,score);
    h4.innerText = `Highest Score: ${highestScore}`;

    //choose random button
    let index = Math.floor(Math.random()*4); //0-3
    let randomColor = arr[index];
    let btn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq);
    gameFlash(btn);
}

function checkAns(){
    let index = userSeq.length - 1;
    if(userSeq[index] === gameSeq[index]){
        //matched
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp, 700);
        }
    }
    else{
        //not matched
        h3.innerHTML = `Game Over! . Your score is <b>${score}</b> <br> Press any key to start the game`;
        let body = document.querySelector("body");
        body.style.backgroundColor = "rgb(195, 11, 11)";
        setTimeout(() => {
            body.style.backgroundColor= "white";
        }, 150);
        reset();
    }
}

function btnPress(){
    if(started === false) return;

    let userColor = this.getAttribute("id");
    userSeq.push(userColor);
    userFlash(this);

    checkAns();
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}