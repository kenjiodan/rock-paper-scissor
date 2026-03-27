let playerScore = 0;
let computerScore = 0;
let humanChoice = "";
let computerChoice = "";

function getRandomNumber() {
    return Math.floor(Math.random() * 3);
};

function getComputerChoice() {
    let gameChoice = getRandomNumber();
    if (gameChoice === 0) {
        computerChoice = "Rock";
    } else if (gameChoice === 1) {
        computerChoice = "Paper";
    } else {
        computerChoice = "Scissor";
    };
};

getComputerChoice();

function getHumanChoice() {
    let userPrompt = prompt("Choose Rock, Paper, Scissor: ", "Paper")
    if (userPrompt == "Rock") {
        humanChoice = "Rock";
    } else if (userPrompt == "Paper") {
        humanChoice = "Paper";
    } else if (userPrompt == "Scissor") {
        humanChoice = "Scissor";
    } else {
        window.alert("Nao deixa em branco ou escreve errado!!");
        location.reload();
    };
};

getHumanChoice();

function startGame() {
    if (computerChoice === humanChoice) {
        console.log("Human " + " - " + humanChoice + " - " + playerScore +"/"+ computerScore + " - " + computerChoice + " - " + " Computer");
        getComputerChoice();
        getHumanChoice();
        startGame()
    } else if (humanChoice == "Rock" & computerChoice == "Paper") {
        computerScore++
        console.log("Human " + " - " + humanChoice + " - " + playerScore +"/"+ computerScore + " - " + computerChoice + " - " + " Computer");
        getComputerChoice();
        getHumanChoice();
        startGame()
    } else if (humanChoice == "Paper" & computerChoice == "Rock") {
        playerScore++
        console.log("Human " + " - " + humanChoice + " - " + playerScore +"/"+ computerScore + " - " + computerChoice + " - " + " Computer");
        getComputerChoice();
        getHumanChoice();
        startGame()
    } else if (humanChoice == "Rock" & computerChoice == "Scissor") {
        playerScore++
        console.log("Human " + " - " + humanChoice + " - " + playerScore +"/"+ computerScore + " - " + computerChoice + " - " + " Computer");
        getComputerChoice();
        getHumanChoice();
        startGame()
    } else if (humanChoice == "Scissor" & computerChoice == "Rock") {
        computerScore++
        console.log("Human " + " - " + humanChoice + " - " + playerScore +"/"+ computerScore + " - " + computerChoice + " - " + " Computer");
        getComputerChoice();
        getHumanChoice();
        startGame()
    } else if (humanChoice == "Paper" & computerChoice == "Scissor") {
        computerScore++
        console.log("Human " + " - " + humanChoice + " - " + playerScore +"/"+ computerScore + " - " + computerChoice + " - " + " Computer");
        getComputerChoice();
        getHumanChoice();
        startGame()
    } else if (humanChoice == "Scissor" & computerChoice == "Paper") {
        playerScore++
        console.log("Human " + " - " + humanChoice + " - " + playerScore +"/"+ computerScore + " - " + computerChoice + " - " + " Computer");
        getComputerChoice();
        getHumanChoice();
        startGame()
    };
};

// Gaming start
startGame()