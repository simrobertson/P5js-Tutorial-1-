
function setup() {
  createCanvas(400, 400);
}

//function draw() {
 // background("Aqua");
 // circle(200,200,100)
//}
 function draw() {
if (mouseIsPressed === true) {
  fill(0);
} else {
  fill(225);
}
 circle(mouseX, mouseY, 100)
 }



 
