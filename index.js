;//The <canvas> tag defines a drawing surface in the HTML
const canvas = document.getElementById("my-canvas");
// The Javascript context (2d OR webgl) provides the actual drawing tools
// 2d is two-dimentional
const ctx = canvas.getContext("2d"); //now ctx is our paintbrush

//This sets the canvas size to match the browser's window's size:
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//Creating a class for the points (blueprint for making points on the canvas):
class Point {
    constructor(x, y){
        this.x = x;
        this.y = y;
        this.radius = 2;
    }
    //Draw point circle function:
drawPoint() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0 , Math.PI * 2);
    ctx.fill();
}
}

//First point at the top:
const triangleTop = new Point(window.innerWidth / 2, 50);
triangleTop.drawPoint();

//Point Bottom left:
const triangleBottomLeft = new Point(50, window.innerHeight - 50);
triangleBottomLeft.drawPoint();

//Point Bottom right:
const triangleBottomRight = new Point(window.innerWidth - 50, window.innerHeight - 50);
triangleBottomRight.drawPoint();

//Triangle array with coordinates:
const triangle = [triangleTop, triangleBottomLeft, triangleBottomRight];

function getRandomInteger(min, max){
    return Math.floor(Math.random() * (max - min)) + min;
}
function drawRest(prevPoint){
    let randomCorner, middlePoint;
    for(let i = 0; i < 100000; i++){
        //pich random corner
        randomCorner = triangle[getRandomInteger(0,3)]
        
        //calculate and draw middle point:

        middlePoint = new Point((prevPoint.x + randomCorner.x) / 2, (prevPoint.y + randomCorner.y) / 2);
        middlePoint.drawPoint();
        prevPoint = middlePoint;
    }
}
//event listener to get uer's click on the canvas:
canvas.addEventListener("click", function(e){
    const firstPoint = new Point(e.x, e.y);
    firstPoint.drawPoint();
    drawRest(firstPoint);
},
{ once: true})
