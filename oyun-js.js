const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let words = ["Tall","Slim","Curly","Friendly","Shy","Hardworking","Generous","Selfish","Cheerful","Serious"];
let fallingWords = [];
let score = 0;
let level = 1;
let targetWord = "Friendly";

function spawnWord(){
  const word = words[Math.floor(Math.random()*words.length)];
  fallingWords.push({text:word, x:Math.random()*750, y:0, speed:2+level});
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#38bdf8";
  ctx.font="20px Poppins";
  fallingWords.forEach(w=>{
    ctx.fillText(w.text,w.x,w.y);
    w.y += w.speed;
  });
}

function update(){
  draw();
  fallingWords.forEach((w,i)=>{
    if(w.y>500){
      fallingWords.splice(i,1);
    }
  });
}

function gameLoop(){
  update();
  requestAnimationFrame(gameLoop);
}

canvas.addEventListener("click", e=>{
  const clickX = e.offsetX;
  const clickY = e.offsetY;
  fallingWords.forEach((w,i)=>{
    if(clickX>w.x && clickX<w.x+80 && clickY>w.y-20 && clickY<w.y){
      if(w.text===targetWord){
        score+=10;
        alert("Correct! 🎉 +10 points");
        level++;
        targetWord = words[Math.floor(Math.random()*words.length)];
        document.getElementById("level").textContent=`Level: ${level}`;
        document.getElementById("target").textContent=`Target: ${targetWord}`;
      } else {
        score-=5;
        alert("Wrong! ❌ -5 points");
      }
      document.getElementById("score").textContent=`Score: ${score}`;
      fallingWords.splice(i,1);
    }
  });
});

setInterval(spawnWord,1500);
gameLoop();