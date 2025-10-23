function generate(userMove){
    const value = Math.random();
    
    let computerMove = '';
    
    let result = '';
    
    if( value < 1/3){
        computerMove = 'rock';
    }else if(value < 2/3 ){
        computerMove = 'paper';
    }else if(value <= 1){
        computerMove = 'scissor';
    }
    if(userMove === 'rock'){
        if(computerMove === 'rock'){
            result = 'tie';
        }else if(computerMove === 'paper'){
            result = 'you lost!';
        }else if(computerMove === 'scissor'){
            result = 'you won!'
        }
    }
    
    if(userMove === 'scissor'){
        if(computerMove === 'rock'){
            result = 'you lost!';
        }else if(computerMove === 'paper'){
            result = 'you won!';
        }else if(computerMove === 'scissor'){
            result = 'its a tie!'
        }
    }
    
    if(userMove === 'paper'){
        if(computerMove === 'rock'){
            result = 'you won!';
        }else if(computerMove === 'paper'){
            result = 'its a tie!';
        }else if(computerMove === 'scissor'){
            result = 'you lost!'
        }
    }
    
    
    
    alert(`you chose ${userMove} the computer chose ${computerMove} so ${result}`);
}

