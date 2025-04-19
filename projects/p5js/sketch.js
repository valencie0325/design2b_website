var raindrops;
var slider;

function setup() {
  createCanvas(400,400);
  slider = createSlider(5,100, 5);
  frameRate(5);
}

function draw() {
  background(0);
  fill("lightblue");
  raindrops= slider.value();
  for(var i=0; i<raindrops; i++) {
   
    ellipse(random(width), random(height),3,10);
    ellipse(random(width), random(height),2,15);
    
  }
}
