let shapes = [];
let currentShape = 0;
let nextShape = 1;
let lerpAmt = 0;
let morphSpeed = 0.01;

let mic;
let vol = 0;

function setup() {
  createCanvas(1600, 1200);
  mic = new p5.AudioIn();
  mic.start();
  
  frameRate(60);

  // Basic + Space Shapes
  shapes.push(makeCircle(150, 60));
  shapes.push(makeSquare(150, 60));
  shapes.push(makeStar(150, 60));
  shapes.push(makeBlob(150, 60));
  shapes.push(makeCrescent(150, 60));
  shapes.push(makeSaturn(150, 60));
  shapes.push(makeUFO(150, 60));
  shapes.push(makeMeteor(150, 60));
  shapes.push(makeGalaxy(150, 60));
}

function draw() {
  background(10);
  translate(width / 2, height / 2);
  
  vol = mic.getLevel();
  let volumeMapped = map(vol, 0, 1, 1, 3); // pulse with sound

  let current = shapes[currentShape];
  let next = shapes[nextShape];
  let morphed = [];

  for (let i = 0; i < current.length; i++) {
    let x = lerp(current[i].x, next[i].x, lerpAmt);
    let y = lerp(current[i].y, next[i].y, lerpAmt);

    // Mouse distortion
    let d = dist(mouseX - width / 2, mouseY - height / 2, x, y);
    if (d < 100) {
      let force = (100 - d) / 100;
      let angle = atan2(y - (mouseY - height / 2), x - (mouseX - width / 2));
      x += cos(angle) * force * 20;
      y += sin(angle) * force * 20;
    }

    // Noise wiggle
    let n = noise(i * 0.1, frameCount * 0.01);
    x += map(n, 0, 1, -5, 5);
    y += map(n, 0, 1, -5, 5);

    morphed.push(createVector(x * volumeMapped, y * volumeMapped));
  }

  noFill();
  stroke(255);
  strokeWeight(2);
  beginShape();
  for (let v of morphed) {
    vertex(v.x, v.y);
  }
  endShape(CLOSE);

  lerpAmt += morphSpeed;
  if (lerpAmt >= 1) {
    lerpAmt = 0;
    currentShape = nextShape;
    nextShape = floor(random(shapes.length));
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('space_morph', 'png');
  }
}

// --------- Shape Creators ---------

function makeCircle(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let angle = TWO_PI * i / points;
    arr.push(polarToCartesian(r, angle));
  }
  return arr;
}

function makeSquare(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let t = i / points;
    let x, y;
    if (t < 0.25) x = lerp(-r, r, t * 4), y = -r;
    else if (t < 0.5) x = r, y = lerp(-r, r, (t - 0.25) * 4);
    else if (t < 0.75) x = lerp(r, -r, (t - 0.5) * 4), y = r;
    else x = -r, y = lerp(r, -r, (t - 0.75) * 4);
    arr.push(createVector(x, y));
  }
  return arr;
}

function makeStar(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let angle = TWO_PI * i / points;
    let radius = i % 2 == 0 ? r : r / 2;
    arr.push(polarToCartesian(radius, angle));
  }
  return arr;
}

function makeBlob(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let angle = TWO_PI * i / points;
    let offset = sin(i * 0.5 + frameCount * 0.05) * 30;
    arr.push(polarToCartesian(r + offset, angle));
  }
  return arr;
}

function makeCrescent(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let angle = TWO_PI * i / points;
    let x = r * cos(angle);
    let y = r * sin(angle);
    if (x > 0) x *= 0.5; // crescent clip
    arr.push(createVector(x, y));
  }
  return arr;
}

function makeSaturn(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let angle = TWO_PI * i / points;
    let ring = sin(angle * 3) * 20; // wavy ring
    let rad = r + (i % 2 === 0 ? ring : 0);
    arr.push(polarToCartesian(rad, angle));
  }
  return arr;
}

function makeUFO(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let angle = map(i, 0, points, -PI, PI);
    let x = r * cos(angle);
    let y = sin(angle) * r * 0.3 + (cos(angle * 3) * 10); // squashed ellipse w/ bumps
    arr.push(createVector(x, y));
  }
  return arr;
}

function makeMeteor(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let angle = map(i, 0, points, 0, PI);
    let x = -r + (i / points) * 2 * r;
    let y = sin(angle) * 50 + random(-5, 5);
    arr.push(createVector(x, y));
  }
  return arr;
}

function makeGalaxy(r, points) {
  let arr = [];
  for (let i = 0; i < points; i++) {
    let t = i / points * 4 * PI;
    let spiral = r * t / (4 * PI);
    let x = cos(t + frameCount * 0.01) * spiral;
    let y = sin(t + frameCount * 0.01) * spiral;
    arr.push(createVector(x, y));
  }
  return arr;
}

function polarToCartesian(radius, angle) {
  return createVector(radius * cos(angle), radius * sin(angle));
}

