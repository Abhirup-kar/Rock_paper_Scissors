let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const user_score = document.querySelector("#user-score");
const comp_score = document.querySelector("#comp-score");
const getCompChoice = () => {
    let options = ["rock", "paper", "scissors"];
    const randid = Math.floor(Math.random() * 3);
    return options[randid];
}

const drawgame = (userchoice) => {
    msg.innerText = `Game was draw ! Both select ${userchoice}`;
    msg.style.backgroundColor = "black"
}

const showWinner = (userchoice, compchoice) => {
    if (userwin) {
        msg.innerText = `You won ! user-${userchoice} beats computer-${compchoice}`;
        msg.style.backgroundColor = "green";
        userScore++;
        user_score.innerText = userScore;
    }
    else {
        msg.innerText = `Computer won ! Computer-${compchoice} beats user-${userchoice}`;
        msg.style.backgroundColor = "red";
        compScore++;
        comp_score.innerText = compScore;
    }
}
let userwin = true;
const playGame = (userchoice) => {
    const compchoice = getCompChoice();

    if (userchoice == compchoice) {
        drawgame(userchoice);
    }
    else {

        if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true;
        }
        else if (userchoice == "paper") {
            userwin = compchoice === "scissors" ? false : true;
        }
        else {
            userwin = compchoice === "rock" ? false : true;
        }
        showWinner(userchoice, compchoice);
    }

}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    })
});

