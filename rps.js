function generate(userMove){
    const value = Math.random();
    
    let computerMove = '';
    
    let result = '';
    
    if( value <= 1/3){
        computerMove = 'Rock';
    }else if(value <= 2/3 ){
        computerMove = 'Paper';
    }else if(value <= 1){
        computerMove = 'Scissors';
    }
    if(userMove === 'Rock'){
        if(computerMove === 'Rock'){
            result = 'Its a Tie!';
        }else if(computerMove === 'Paper'){
            result = 'You Lost!';
        }else if(computerMove === 'Scissors'){
            result = 'You Won!'
        }
    }
    
    if(userMove === 'Scissors'){
        if(computerMove === 'Rock'){
            result = 'You Lost!';
        }else if(computerMove === 'Paper'){
            result = 'You won!';
        }else if(computerMove === 'Scissors'){
            result = 'Its a Tie!'
        }
    }
    
    if(userMove === 'Paper'){
        if(computerMove === 'Rock'){
            result = 'You Won!';
        }else if(computerMove === 'Paper'){
            result = 'Its a Tie!';
        }else if(computerMove === 'Scissors'){
            result = 'You Lost!'
        }
    }
    
    
    
    alert(`You chose ${userMove} The computer chose ${computerMove} so, ${result}`);
}

