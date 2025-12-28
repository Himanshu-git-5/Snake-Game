const board = document.querySelector('.board')
const startButton = document.querySelector('.btn-start')
const modal=document.querySelector('.modal')
const startGameModel=document.querySelector('.start-game')
const gameOverModal=document.querySelector('.game-over')
const restartButton=document.querySelector('.btn-restart')

const highScoreElement=document.querySelector("#high-score")
const scoreElement=document.querySelector("#score")
const timeElement=document.querySelector("#time")

const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem("HighScore") || 0 ;
let score = 0;
let time = `00:00`;

highScoreElement.innerText=highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalID = null;
let timeIntervalID=null;

//Food - Randomly Calculating
let food = {x: Math.floor(Math.random() * rows),y: Math.floor(Math.random() * cols)}

//Each Small Block
let blocks = [];

//Snake
let snake = [{x: 1,y: 3}]

//Snake Direction
let direction = 'right';

//Board
for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    const block = document.createElement('div');
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${i}-${j}`] = block
  }
}

//Snake function
function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 }
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 }
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y }
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y }
  }

  //Game Over or Wall Collision
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalID)
    modal.style.display='flex';
    startGameModel.style.display='none';
    gameOverModal.style.display='flex';
    return;
  }

  //Snake Movement
  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();

  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });

   //Food Eat Logic
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols)
    }
    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.unshift(head);

    score+=10;
    scoreElement.innerText = score;

    if(score> highScore){
      highScore = score;
      localStorage.setItem("HighScore", highScore.toString());
    }
  }
}

//Start Button
startButton.addEventListener("click", () => {
  modal.style.display ="none";
  intervalID = setInterval(() => { render() }, 200);

  timeIntervalID=setInterval(()=>{
    let [min,sec]=time.split(":").map(Number);

    if(sec == 59){
      min += 1;
      sec = 0;
    }else{
      sec += 1;
    }

    time=`${min}:${sec}`
    timeElement.innerText=time;

  },1000)

})

//Restart Button
restartButton.addEventListener("click",restartGame)

//Restart Game
function restartGame(){
  score=0;
  time=`00-00`;

  highScoreElement.innerText=highScore;
  scoreElement.innerText=score;
  timeElement.innerText=time;

  blocks[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  direction="down";

  modal.style.display='none';
  snake = [{x: 1,y: 3}]
  food = {x: Math.floor(Math.random() * rows),y: Math.floor(Math.random() * cols)}
  intervalID = setInterval(() => { render() }, 300);

}

//Snake Direction
addEventListener("keydown", (event) => {
  if (event.key == "ArrowRight") {
    direction = 'right';
  } else if (event.key == "ArrowLeft") {
    direction = 'left';
  } else if (event.key == 'ArrowUp') {
    direction = 'up';
  } else if (event.key == "ArrowDown") {
    direction = 'down';
  }
});