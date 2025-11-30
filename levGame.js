'use strict';






/**
 * ICS3UC Final Project S2 2021-22
 * 
 * Author: Jakub Warszewski
 * Description: Lights Out 5x5 challenge mode
 * 
 */

//The grid the user sees (gets filled in later)
let interfaceArr = [[[], [], [], [], []], [[], [], [], [], []], [[], [], [], [], []], [[], [], [], [], []], [[], [], [], [], []]];

//The js grid
let btsGrid = [[[0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0]]];

//Assorted counters/variables
let moves = 0;
let difficulty = 1;
let time = 0;
let timerVar;
let isGenerated = false;
let hasLost = false;
let level = 0;

//Various displays
let movesCounter = document.getElementById("movesCounter");
let winDisplay = document.getElementById("winDisplay");
let levDisplay = document.getElementById("levCounter");
let timer = document.getElementById("stopwatch");

//The buttons to start/reset the game
document.getElementById("resetBtn").addEventListener("click", fullReset);
document.getElementById("newGameBtn").addEventListener("click", startGame);

//Puts a location in each array space (defined above)
for (let x = 0; x < 5; x++) {
  for (let y = 0; y < 5; y++) {
    let tempLocation = (x.toString() + y.toString());
    interfaceArr[x][y] = document.getElementById(tempLocation);
    interfaceArr[x][y].addEventListener("click", clickEvent);
  }
}

//Starts the game 
function startGame() {
  fullReset()
  nextLevel();
}

//Starts the next level in the game - Basically resets everything and starts the timer
function nextLevel() {
  if (hasLost == false) {
    level++;
    levDisplay.innerText = level;
    time = 60;
    timer.innerText = time;


    if (level < 21) {
      difficulty = randInt(level, level + 1);
    } else {
      difficulty = randInt(15, 24);
    }

    //Hmm, I wonder what this could be? (Don't look at images yet to have the full experience. And I promise it's not a rickroll, you can give me a 0% if it is)
    if (level == 7) {
      document.getElementById("reward").hidden = false;
    }
    winnableGridMaker()
    moves = difficulty + randInt(3, 5);
    movesCounter.innerText = moves;

    timerVar = setInterval(timerTick, 1000);
  }

}

//When a grid space is clicked, calculates moves and runs the function that toggles the grid squares
function clickEvent() {
  if ((isGenerated == true) && (hasLost == false)) {
    moves--;
    movesCounter.innerText = moves;
    toggleGrid(Number(event.target.id[0]), Number(event.target.id[1]));

    checkWin();

    if (moves <= 0) {
      lose();
    }
  }
}

//The function countiong down from 60 seconds
function timerTick() {
  time = time - 1;
  timer.innerText = time;
  if (time <= 0) {
    lose();
  }
}

//Shows the losing text and stops you from continuing
function lose() {
  hasLost = true;
  winDisplay.hidden = false;
  clearInterval(timerVar);
}

//Toggles one specified space
function toggleSpace(xCoord, yCoord) {
  if (btsGrid[xCoord][yCoord] == 0) {
    interfaceArr[xCoord][yCoord].src = "images/yellow.jpg";
    btsGrid[xCoord][yCoord] = 1;
  } else {
    interfaceArr[xCoord][yCoord].src = "images/gray.jpg";
    btsGrid[xCoord][yCoord] = 0;
  }
}

//Toggles one grid space
function toggleGrid(executorX, executorY) {
  //Center
  toggleSpace(executorX, executorY);

  //Right
  if (executorX < 4) {
    toggleSpace(executorX + 1, executorY);
  }

  //Bottom
  if (executorY < 4) {
    toggleSpace(executorX, executorY + 1);
  }

  //Left
  if (executorX > 0) {
    toggleSpace(executorX - 1, executorY);
  }

  //Top
  if (executorY > 0) {
    toggleSpace(executorX, executorY - 1);
  }
}




//Completely resets the game - Like when starting a new game
function fullReset() {
  hasLost = false;
  level = 0;
  levDisplay.innerText = level;
  isGenerated = false;
  clearInterval(timerVar);
  time = 0;
  timer.innerText = time;
  moves = 0;
  movesCounter.innerText = moves;
  winDisplay.hidden = "true";
  for (let x = 0; x < 5; x++) {
    for (let y = 0; y < 5; y++) {
      btsGrid[x][y] = 0;
      interfaceArr[x][y].src = "images/gray.jpg";
    }
  }
}

//Resets the game partially - As in between levels
function resetGrid() {
  clearInterval(timerVar);
  time = 60;
  timer.innerText = time;
  movesCounter.innerText = moves;
  winDisplay.hidden = "true";
  for (let x = 0; x < 5; x++) {
    for (let y = 0; y < 5; y++) {
      btsGrid[x][y] = 0;
      interfaceArr[x][y].src = "images/gray.jpg";
    }
  }
}

//Checks if there are any lights still on
function checkWin() {
  if (isGenerated == true) {
    let checker = 0;
    for (let x = 0; x < 5; x++) {
      for (let y = 0; y < 5; y++) {
        if (btsGrid[x][y] == 1) {
          checker = 1;
        }
      }
    }
    //If no lights are left on, progress to the next level
    //(There is no pause between levels to maintain the stressful environment - it's a feature trust me)
    if (checker == 0) {
      clearInterval(timerVar);
      nextLevel();
    }
  }
}

//Makes a winnable grid by simulating clicks on the board. 
function winnableGridMaker() {
  resetGrid();
  let alreadyArr = [];

  for (let counter = 0; counter < difficulty; counter++) {
    let gridX = randInt(0, 4);
    let gridY = randInt(0, 4);

    let foundIt = 0;

    for (let i = 0; i < alreadyArr.length; i++) {
      if ((gridX.toString() + gridY.toString()) == alreadyArr[i]) {
        i = alreadyArr.length;
        foundIt = 1;
        counter--;

      }
    }

    if (foundIt != 1) {
      alreadyArr.push(gridX.toString() + gridY.toString());
      toggleGrid(gridX, gridY);
    }
  }

  isGenerated = true;
}

//Helper function taken from old project
function randInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}
