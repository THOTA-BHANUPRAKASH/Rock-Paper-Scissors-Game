function rockpaperscissorsgame(){
    console.log("getting started with the rock,paper and scissors game");
    const userchoice=prompt("Enter rock,paper or scissors");
    const uservalue=userchoice.toLowerCase();

    let computerchoice;
    const randomnumber=Math.floor(Math.random()*3)+1;

    if(randomnumber ===1){
        computerchoice="rock"
    }else if(randomnumber === 2){
        computerchoice="paper"
    }else{
        computerchoice="scissors"
    }

    console.log("user value",uservalue)
    console.log("computer value",computerchoice)

    if((uservalue==="paper" && computerchoice==="rock") ||
        (uservalue==="rock" && computerchoice==="scissors")||
        (uservalue==="scissors" && computerchoice==="paper"))
        {
            console.log("you are win,yay!!!!!.....")
        }
    else if(uservalue===computerchoice){
        console.log("its an tie!.......")
    }
    else if((computerchoice==="rock"&& uservalue==="scissors")||
        (computerchoice==="paper"&& uservalue==="rock")||
        (computerchoice==="scissors"&& uservalue==="paper"))
        {
        console.log("sorry you lose the game!........");
        }
    else {
        console.log("please enter valid value....")
    };
     

    const playagainprompt=prompt("do you want to play again?")
    const playagain=playagainprompt ? playagainprompt.toLowerCase():"no";

    if(playagain==="yes"){
        rockpaperscissorsgame()
    }
    else{
        console.log("thanks for playing game! see you next time")
    }
};

rockpaperscissorsgame()