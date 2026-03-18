let playerScore=0;
let computerScore=0;

// function play (){
//     console.log("clicked!")

// let choices=['rock','paper','scisscor']
//     let playerchoice =choice 
//     let computerchoise =matchMedia.floor(Math.random() *3)

// }let playerScore = 0;
// let computerScore = 0;

function play(choice){
    // console.log(choice)

const drawSound=new Audio(
    "https://www.soundjay.com/buttons_c2026/sounds/button-7.mp3",
   );
   const winSound=new Audio(
    "https://www.soundjay.com/buttons_c2026/sounds/button-10.mp3",
   );
   const loseSound=new Audio(
    "https://www.soundjay.com/buttons_c2026/sounds/button-5.mp3",
   );



    let choices=['rock','paper','scissor']
    let playerChoice= choice;
    let computerChoice= choices[Math.floor(Math.random()*3)]
    
    console.log(playerChoice, computerChoice)

    if(playerChoice == computerChoice)
    {
        document.getElementById("result").innerText = "It's a Draw"
    }
    else if((playerChoice == 'rock' && computerChoice == 'scissor')
        || (playerChoice == 'paper' && computerChoice == 'rock')
        || (playerChoice == 'scissor' && computerChoice == 'paper'))

    {
        playerScore++;
        document.getElementById("result").innerText = "You Win!";
    }
    else{
        computerScore++;
        document.getElementById("result").innerText = "Computer Win!";
    }

    
    document.getElementById("player").innerText = playerScore
    document.getElementById("computer").innerText = computerScore


}



