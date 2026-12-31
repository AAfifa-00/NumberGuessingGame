const message = document.getElementById("message");
const guessInput = document.getElementById("guessInput");
const submitButton = document.getElementById("submitButton");
const resetButton = document.getElementById("resetButton");
const attemptText = document.getElementById("attemptText")
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

submitButton.addEventListener("click", function(){
    const guess = Number(guessInput.value);
    
    if (guess === randomNumber) {
        message.textContent = "Correct!👍";
    } else if (guess > randomNumber) {
        message.textContent = "Too high!";
        attempts++;
        attemptText.textContent = `Your attempt: ${attempts}`;
    } else {
        message.textContent = "Too low!";
        attempts++;
        attemptText.textContent = `Your attempt: ${attempts}`;
    }

    if(attempts > 1){
        message.textContent = "Nooo, maybe your luck was not in your favor."
        attemptText.textContent = `You have exceeded the attempts `
    }
});

resetButton.addEventListener("click", function(){
    randomNumber = Math.floor(Math.random() * 100) + 1;
    guessInput.value = "";
    attempts = 0;
    attemptText.textContent = "Your attempt: 0";
    message.textContent = "Try to guess a number!"
})