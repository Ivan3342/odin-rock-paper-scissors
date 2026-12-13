const rockButton = document.querySelector('#rock-button');
const paperButton = document.querySelector('#paper-button');
const scissorsButton = document.querySelector('#scissors-button');
const resultDisplay = document.querySelector('#result-display')

const computerChoices = ['rock', 'paper', 'scissors'];

let humanScore = 0;
let computerScore = 0;

rockButton.addEventListener('click', (e) => {
    playRound('rock')
})
paperButton.addEventListener('click', (e) => {
    playRound('paper')
})
scissorsButton.addEventListener('click', (e) => {
    playRound('scissors')
})


function getComputerChoice() {
    const choiceNumber = Math.floor(Math.random() * 3);
    return computerChoices[choiceNumber];
}

function getHumanChoice() {
    const humanChoice = prompt('Enter your move: rock, paper, scissors?');

    if(humanChoice) {
        if(humanChoice.toLowerCase() === 'rock' || humanChoice.toLowerCase() === 'paper' || humanChoice.toLowerCase() === 'scissors') {
            return humanChoice.toLowerCase();
        }
        else {
            console.log('Error: Wrong input!');
        }
    }
    else {
        console.log('Error: User\'s choice is null!');
    }
}

function gameLogic(humanChoice, computerChoice) {

    if(humanChoice == computerChoice) {
        return['Draw!', `Current score:\nHuman: ${humanScore}\nComputer: ${computerScore}`];
    }
    else if (humanChoice === 'rock' && computerChoice === 'scissors') {
        humanScore += 1;
        return['Human wins!', `Current score:\nHuman: ${humanScore}\nComputer: ${computerScore}`];
    }
    else if (humanChoice === 'paper' && computerChoice === 'rock') {
        humanScore += 1;
        return['Human wins!', `Current score:\nHuman: ${humanScore}\nComputer: ${computerScore}`];
    }
    else if (humanChoice === 'scissors' && computerChoice === 'paper') {
        humanScore += 1;
        return['Human wins!', `Current score:\nHuman: ${humanScore}\nComputer: ${computerScore}`];
    }
    else if (computerChoice === 'rock' && humanChoice === 'scissors') {
        computerScore += 1;
        return['Computer wins!', `Current score:\nHuman: ${humanScore}\nComputer: ${computerScore}`];
    }
    else if (computerChoice === 'paper' && humanChoice === 'rock') {
        computerScore += 1;
        return['Computer wins!', `Current score:\nHuman: ${humanScore}\nComputer: ${computerScore}`];
    }
    else if (computerChoice === 'scissors' && humanChoice === 'paper') {
        computerScore += 1;
        return['Computer wins!', `Current score:\nHuman: ${humanScore}\nComputer: ${computerScore}`];
    }

}

function playRound(humanChoice) {
    const computerChoice = getComputerChoice();

    const [result, score] = gameLogic(humanChoice, computerChoice);
    let formattedOutput = `
        <p>Computer's choice: <i>${computerChoice}</i></p>
        <p><strong>${result}</strong></p>
        <p>${score}</p>
    `

    if (humanScore >= 5) {
        formattedOutput = `
            <p>${score}</p>
            <h2>Human is the winner of this game! Congratulations!</h2>
            <p>pick one to start a new game &UpArrow;</p>
        `
        humanScore = 0
        computerScore = 0
    }
    else if (computerScore >= 5) {
        formattedOutput = `
            <p>${score}</p>
            <h2>Computer is the winner of this game! Congratulations!</h2>
            <p>pick one to start a new game &UpArrow;</p>
        `
        humanScore = 0
        computerScore = 0
    }
    
    resultDisplay.innerHTML = formattedOutput
}
/*
function playGame() {
    for(let i = 0; i < 5; i++) {
        playRound();
    }

    console.log(`Final score: \nHuman: ${humanScore}\nComputer: ${computerScore}`);
    if(humanScore > computerScore) {
        console.log('Human WINS!!!');
    }
    else if (humanScore < computerScore){
        console.log('Computer WINS!!!');
    }
    else {
        console.log('It\'s a DRAW!!!');
    }
}
*/

//playGame();
