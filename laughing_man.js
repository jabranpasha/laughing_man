const SQUARE_COUNT=3;
const TIMER_SPEED=100;
const SPEED=6;
//Made consts for the box width and height and square size to check for collisions
const BOX_WIDTH=500;
const BOX_HEIGHT=400;
const SQUARE_SIZE=50;

const firstSquare= document.querySelector("#square");

firstSquare.style.left="225px"; //width/2 - bowwidth/2
firstSquare.style.top= "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLCIKED ME");
});

// Change color on mouseover for the first square
firstSquare.addEventListener("mouseover", ()=>{
    firstSquare.style.backgroundColor=getColor();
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
    //Adding the event listener to change the image on mouseover
    //We do this in the for loop so it applies for each new square
    square.addEventListener("mouseover", ()=>{
        square.src="Orochimaru.jpg";
    });
    //Adding the event listener to change the image back to the original on mouseout 
    square.addEventListener("mouseout", ()=>{
        square.src="laughing_man.jpg";
    });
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
            //This if statement just checks if the square is touching the border by seeing if the x-value is touching the left border (x = 0)
            //or the right border of the box (by subtracting box width by square size to see when the RIGHT edge is hitting the border).
            if (x <= 0 || x >= BOX_WIDTH - SQUARE_SIZE) {
                //We negate the dx value to make it go the opposite direction when it hits the border and then change the color
                dx = -dx;
                element.style.backgroundColor = getColor();
                element.style.borderColor = getColor();
        }
            //This does the same as the other one but for the y-value instead
            if (y <= 0 || y >= BOX_HEIGHT - SQUARE_SIZE) {
                //We negate the dy value to make it go the opposite direction when it hits the border and then change the color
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