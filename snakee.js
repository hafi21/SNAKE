const gb=document.querySelector("#gameboard")
const ctx=gb.getContext("2d")
const scoretext=document.querySelector(".scoretext")
const resetbtn=document.querySelector("#resetbtn")
const gw=gb.width;
const gh=gb.height;
const boardbg="white";
const snakecolor="purple";
const snakeborder="black";
const foodcolor="yellow";
const unitsize=25;
let runn=false;
let xvel=unitsize;
let yvel=unitsize;
let foodx;
let foody;
let score = 1;
let snake=[
    {x:unitsize *4,y:0},
    {x:unitsize *3,y:0},
    {x:unitsize *2,y:0},
    {x:unitsize,y:0},
    {x:0,y:0}
]
window.addEventListener("keydown",changeDirection)
resetbtn.addEventListener("click",resetgame)
gamestart();
function gamestart(){
    runn=true;
    scoretext.textContent=score;
    createfood();
    drawfood();
    nexttick();
}
function nexttick(){
    if(runn){
        setTimeout(() => {
            clearboard();
            drawfood();
            movesnake();
            drawsnake();
            cgameover();
            nexttick();
        }, 75)
}
else{
    dgameover();
}
}
function clearboard(){
    ctx.fillStyle=boardbg;
    ctx.fillRect(0,0,gw,gh)
}
function createfood(){
    function ranfood(min, max){
        const randnum=Math.round((Math.random() * (max-min)+min) /unitsize)*unitsize;
        return randnum
    }
    foodx=ranfood(0,gw-unitsize)
    foody=ranfood(0,gw-unitsize)
}
function drawfood(){
    ctx.fillStyle=foodcolor;
    ctx.fillRect(foodx,foody,unitsize,unitsize)
}
function movesnake(){
    const head={x:snake[0].x+xvel,y:snake[0].y+yvel};
    snake.unshift(head);
    if(snake[0].x==foodx && snake[0].y==foody){
        score++;
        scoretext.textContent=score;
        createfood();
    }
    else{
        snake.pop()
    }
    
}
function drawsnake(){
    ctx.fillStyle=snakecolor;
    ctx.strokeStyle=snakeborder;
    snake.forEach(part=>{
        ctx.fillRect(part.x,part.y,unitsize,unitsize)
        ctx.strokeRect(part.x,part.y,unitsize,unitsize)
    })
}
function changeDirection(event){
    const keypressed=event.keyCode;
    const left=37;
    const up=38;
    const right=39;
    const down=40;

    const goingup=(yvel == -unitsize)
    const goingdown=(yvel == unitsize)
    const goingright=(xvel == unitsize)
    const goingleft=(xvel == -unitsize)

    switch(true){
        case(keypressed == left && !goingright):
        xvel=-unitsize;
        yvel=0;
        break
        case(keypressed == up && !goingdown):
        xvel=0;
        yvel=-unitsize;
        break
        case(keypressed == right && !goingleft):
        xvel=unitsize;
        yvel=0;
        break
        case(keypressed == down && !goingup):
        xvel=-0;
        yvel=unitsize;
        break
    }
}
function cgameover(){
    switch(true){
        case(snake[0].x<0):
        runn=false
        break;
        case(snake[0].x>=gw):
        runn=false;
        break
        case(snake[0].y<0):
        runn=false;
        break
        case(snake[0].y>=gh):
        runn=false;
        break
    }
    for(i=1;i<snake.length;i++){
        if(snake[i].x==snake[0].x && snake[i].y ==snake[0].y ){
            runn=false;
        }
    }
}
function dgameover(){
    ctx.font="50px MV Boli";
    ctx.fillStyle="black";
    ctx.textAlign="center";
    ctx.fillText("GAME OVER", gw/2,gh/2);
    runn=false
}
function resetgame(){
    score=0;
    xvel=unitsize;
    yvel=0;
    snake=[
        {x:unitsize *4,y:0},
        {x:unitsize *3,y:0},
        {x:unitsize *2,y:0},
        {x:unitsize,y:0},
        {x:0,y:0}
    ]
    gamestart();
}