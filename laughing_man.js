const SQUARE_COUNT=3;
const TIMER_SPEED=100;
const SPEED=6;
const BOX_WIDTH=500;
const BOX_HEIGHT=400;
const SQUARE_SIZE=50;

const firstSquare= document.querySelector("#square");

firstSquare.style.left="225px"; //width/2 - bowwidth/2
firstSquare.style.top= "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLCIKED ME");
});

const box = document.querySelector("#box");
// All other Squares
for(let i=0; i<SQUARE_COUNT; i++){
    let square= document.createElement("img");
    square.src="laughing_man.jpg";
    square.alt="Catch the laughing man";
    square.className="square";
    square.style.left="225px";
    square.style.top="175px";
    box.appendChild(square);
}

Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED * (Math.random()*2-1);
        let dy = SPEED * (Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(()=>{
            x = x + dx;
            y = y + dy;
            element.style.left = x + "px";
            element.style.top = y + "px";
            if (x <= 0 || x >= BOX_WIDTH - SQUARE_SIZE) {
            dx = -dx;
            element.style.backgroundColor = getColor();
            element.style.borderColor = getColor();
        }
            if (y <= 0 || y >= BOX_HEIGHT - SQUARE_SIZE) {
                dy = -dy;
                element.style.backgroundColor = getColor();
                element.style.borderColor = getColor();
            }
        },TIMER_SPEED);
    }
);

function getColor(){
    let possibleLetters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i<6;i++){
        let position = parseInt(Math.random() * 
        possibleLetters.length);
        color+=possibleLetters.charAt(position);
    }
    return color;
}