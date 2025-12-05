// Dice Roller Program

function rollDice(){
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = []; // storing dice rolls (numbers)
    const images = []; // will be for the images of the dice

    for(let i = 0; i < numOfDice; i++)
    {
        const value = Math.floor(Math.random() * 6) + 1; // random num between 1 and 6
        //console.log(value); // temp test to make sure random works
        values.push(value);
        images.push(`<img src="dice_images/${value}.png" alt="Dice ${value}">`);
    }

    diceResult.textContent = `Dice: ${values.join(', ')}`;
    diceImages.innerHTML = images.join('');
}