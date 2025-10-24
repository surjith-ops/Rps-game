function generate(userMove){
    const value = Math.random();
    
    let computerMove = '';
    
    let result = '';
    
    if( value <= 1/3){
        computerMove = '✊';
    }else if(value <= 2/3 ){
        computerMove = '✋';
    }else if(value <= 1){
        computerMove = '✌️';
    }
    if(userMove === '✊'){
        if(computerMove === '✊'){
            result = 'Its a Tie!';
        }else if(computerMove === '✋'){
            result = 'You Lost!';
        }else if(computerMove === '✌️'){
            result = 'You Won!'
        }
    }
    
    if(userMove === '✌️'){
        if(computerMove === '✊'){
            result = 'You Lost!';
        }else if(computerMove === '✋'){
            result = 'You won!';
        }else if(computerMove === '✌️'){
            result = 'Its a Tie!'
        }
    }
    
    if(userMove === '✋'){
        if(computerMove === '✊'){
            result = 'You Won!';
        }else if(computerMove === '✋'){
            result = 'Its a Tie!';
        }else if(computerMove === '✌️'){
            result = 'You Lost!'
        }
    }
    
    document.querySelector('.js-result').innerText = `${result}`;
    
    document.querySelector('.js-usermove').innerText = `${userMove}`;
    
    document.querySelector('.js-computermove').innerText = `${computerMove}`;
}

    
