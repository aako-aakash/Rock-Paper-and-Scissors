let userScore = 0;
let computerScore = 0;

const choices =  document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const reset = document.querySelector("#reset-btn");

reset.style.visibility = "hidden";

reset.addEventListener("click",() => {
    userScore=0;
    computerScore=0;
    userScorePara.innerText = userScore;
    computerScorePara.innerText = computerScore;

    reset.style.visibility = "hidden";

});

const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");

const genComChoice = () => {
    const options = ["rock", "paper", "scissors"]; 
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
};

const drawGame =() =>{
    msg.innerText = "Game was Draw !\nPlay Again!!!";
    msg.style.backgroundColor = "#758BFD";
    msg.style.color = "#0aff99";
};

const showWinner = (userWin, userChoice, comChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win !\nYour ${userChoice} beats ${comChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "#FE941F";
        reset.style.visibility = "visible";
    } else {
        computerScore++;
        computerScorePara.innerText = computerScore;
        msg.innerText = `You Lose !\n${comChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "#a1ff0a";
        reset.style.visibility = "visible";
    }
};

const playGame = (userChoice) => {
    
    //Generate Computer Choice 
    const comChoice = genComChoice();
    

    if(userChoice === comChoice){
        //Draw Game
        drawGame(); 

    } else {
        let userWin = true;
        if(userChoice ==="rock"){
            //scissors , paper
            userWin = comChoice ==="paper" ? false : true ;
        } else if(userChoice === "paper"){
            //rock , scissors
            userWin = comChoice ==="rock" ? true : false;
        } else {
            //rock , paper
            userWin = comChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, comChoice);
    }

};

choices.forEach((choice) => {
    
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});


