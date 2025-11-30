'use strict';






/**
 * ICS3UC Final Project S2 2021-22
 * 
 * Author: Jakub Warszewski
 * Description: Lights Out 9x9 random
 * 
 */

//The grid the user sees (gets filled in later)
let interfaceArr = [[[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], [], []]];

//The js grid
let btsGrid = [[[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]], [[0], [0], [0], [0], [0], [0], [0], [0], [0]]];

//Assorted counters/variables 
let moves = 0;
let difficulty = 0;
let time = 0;
let timerVar;
let isGenerated = false;

//Various displays
let timer = document.getElementById("stopwatch");
let movesCounter = document.getElementById("movesCounter");
let winDisplay = document.getElementById("winDisplay");

//The buttons to start/reset the game
document.getElementById("resetBtn").addEventListener("click", resetGrid);
document.getElementById("easy").addEventListener("click", easyDiff);
document.getElementById("medium").addEventListener("click", medDiff);
document.getElementById("hard").addEventListener("click", hardDiff);
document.getElementById("impossible").addEventListener("click", impDiff);

//Puts a location in each array space (defined above)
for (let x = 0; x < 9; x++) {
  for (let y = 0; y < 9; y++) {
    let tempLocation = (x.toString() + y.toString());
    interfaceArr[x][y] = document.getElementById(tempLocation);
    interfaceArr[x][y].addEventListener("click", clickEvent);
  }
}

//What happens when a square is clicked
function clickEvent() {
  if ((moves == 0) && (isGenerated == true)) {
    timerVar = setInterval(timerTick, 1000);
  }
  moves++;
  movesCounter.innerText = moves;
  toggleGrid(Number(event.target.id[0]), Number(event.target.id[1]));

  checkWin();
}

//Code that runs every second for the stopwatch
function timerTick() {
  time++;
  timer.innerText = time;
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

//Function that toggles the grid spaces when clicking/generating
function toggleGrid(executorX, executorY) {
  //Center
  toggleSpace(executorX, executorY);

  //Right
  if (executorX < 8) {
    toggleSpace(executorX + 1, executorY);
  }

  //Bottom
  if (executorY < 8) {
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

//Clears the grid and sets everything to it's base value
function resetGrid() {
  isGenerated = false;
  clearInterval(timerVar);
  time = 0;
  timer.innerText = time;
  moves = 0
  movesCounter.innerText = moves;
  winDisplay.hidden = "true";
  for (let x = 0; x < 9; x++) {
    for (let y = 0; y < 9; y++) {
      btsGrid[x][y] = 0;
      interfaceArr[x][y].src = "images/gray.jpg";
    }
  }
}

//Checks if any lights are on
function checkWin() {
  if (isGenerated == true) {
    let checker = 0;
    for (let x = 0; x < 9; x++) {
      for (let y = 0; y < 9; y++) {
        if (btsGrid[x][y] == 1) {
          checker = 1;
        }
      }
    }
    //If no lights found, runs the code for winning
    if (checker == 0) {
      winDisplay.hidden = false
      clearInterval(timerVar);
      isGenerated = false;
    }
  }
}

//All the difficulty functions - set a number clicks to simulate and run the generation code below
function easyDiff() {
  difficulty = randInt(6, 12);
  winnableGridMaker();
}

function medDiff() {
  difficulty = randInt(12, 20);
  winnableGridMaker();
}

function hardDiff() {
  difficulty = randInt(20, 35);
  winnableGridMaker();
}

function impDiff() {
  difficulty = randInt(40, 75);
  winnableGridMaker();
}

//Simulates a number of grid squares being clicked (based on difficulty)
function winnableGridMaker() {
  resetGrid();
  let alreadyArr = [];

  //Generates a click in a random location, and makes sure its not already clicked 
  for (let counter = 0; counter < difficulty; counter++) {
    let gridX = randInt(0, 8);
    let gridY = randInt(0, 8);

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

//Helper function taken from old code
function randInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}
