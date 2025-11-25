
onEvent("ruleButton", "click", function() {
  setScreen("screenrules");
});

onEvent("startButton", "click", function() {
  setScreen("screenRollDice");
  playSound("start_game.mp3"); 
});

onEvent("rollButton", "click", function() {
  var roll = randomNumber(1, 6);
  setText("lblResult", "You rolled a " + roll + "!");

  if (roll === 1) {
    setProperty("imgDice", "image", "assets/dice1.png");
  } else if (roll === 2) {
    setProperty("imgDice", "image", "assets/dice2.png");
  } else if (roll === 3) {
    setProperty("imgDice", "image", "assets/dice3.png");
  } else if (roll === 4) {
    setProperty("imgDice", "image", "assets/dice4.png");
  } else if (roll === 5) {
    setProperty("imgDice", "image", "assets/dice5.png");
  } else {
    setProperty("imgDice", "image", "assets/dice6.png");
  }

  playSound("dice_roll.mp3"); 
  if (roll === 6) {
    setText("lblOutcome", "Jackpot! 🎉");
  } else {
    setText("lblOutcome", "Try again!");
  }
});

onEvent("endButton", "click", function() {
  setScreen("screenEnd");
  playSound("end_game.mp3"); 
});
