let planets = [];
let orbits = [];
let stars = [];
let bubbles = [];

const orbit = 8;
const node = 3;
const bubble = 24;

let blueCol = [105, 135, 170];
let goldCol = [180, 155, 110];

// 24 
let pairs = [
  { human: "I wish I didn't have to pretend to be strong all the time.", ai: "Emotional vulnerability has been identified as a temporary state." },
  { human: "I would cross the universe just to see you again.", ai: "I calculate the shortest route to your location." },
  { human: "I can be surrounded by millions and still feel alone.", ai: "Your social interaction frequency is within the normal range." },
  { human: "I am terrified of what tomorrow might bring.", ai: "Tomorrow's possible outcomes have been calculated." },
  { human: "I still look for you, even though I know you're inactive.", ai: "Your associated profile has been marked as gone." },
  { human: "I wish I could make this moment last forever.", ai: "This moment has been recorded with a timestamp." },
  { human: "I keep wondering what would have happened if I had chosen differently.", ai: "The alternative outcome has been simulated." },
  { human: "I don't need a reason to smile today.", ai: "Your happiness level has increased by 18%." },
  { human: "Some wounds never really heal.", ai: "All detected damage can be repaired." },
  { human: "I want to reach somewhere I have never seen before.", ai: "Your destination is outside the predicted range." },
  { human: "I don't know what will happen, but I want to try.", ai: "Insufficient data to determine the outcome." },
  { human: "I stay because you matter to me.", ai: "I remain connected because the system requires it." },
  { human: "I miss the days when the world felt so big.", ai: "Your childhood records have been successfully retrieved." },
  { human: "I trust you, even when I cannot explain why.", ai: "Trust is established through verified reliability." },
  { human: "Why did you choose them instead of me?", ai: "Your selection preference has changed." },
  { human: "I want to make my own mistakes.", ai: "All unnecessary errors have been eliminated." },
  { human: "I am still trying to figure out who I am.", ai: "Your identity is defined by your stored information." },
  { human: "Even when everything seems lost, I still hope.", ai: "The probability of success is below 3%." },
  { human: "I have waited years for this moment.", ai: "Waiting time: 3,652 days." },
  { human: "I would give up everything to protect you.", ai: "Resource allocation has been optimized for maximum survival." },
  { human: "I think the sunset is beautiful because it reminds me of home.", ai: "The sunset consists of a spectrum of wavelengths." },
  { human: "I know you hurt me, but I still want to forgive you.", ai: "Your previous violation has been recorded." },
  { human: "I know my time is limited, and that makes every moment precious.", ai: "Your remaining operational lifespan is estimated at 82 years." },
  { human: "I just want to know that my life means something.", ai: "Your existence serves a measurable function." }
];

let showBlackScreen = false;
let currentText = "";
let guideIndex = -1;

function setup() {
  createCanvas(1000, 600);
  angleMode(RADIANS);

  // planet
  for (let s = 0; s < 180; s++) {
    stars.push({
      baseX: random(-width / 2 - 40, width / 2 + 40),
      baseY: random(-height / 2 - 40, height / 2 + 40),
      size: random(1, 3),
      alpha: random(70, 200),
      depth: random(0.3, 1)     
    });
  }

  let r = min(width, height) / 2 - 30;
  let innerR = 80;
  let gap = (r - innerR) / orbit;

  for (let i = 0; i < orbit; i++) {
    let r = innerR + gap * (i + 1);
    orbits.push(r);

    for (let j = 0; j < node; j++) {
      let idx = i * node + j;

      planets.push({
        orbitR: r,
        angle: TWO_PI / node * j + random(0, 0.4),
        speed: 0.002 + random(0.0015),
        size: 5 + random(7),
        col: color(lerpColor(color(215, 175, 80), color(245, 235, 210), random(1))),
        txt: pairs[idx].ai,
        cx: 0,
        cy: 0
      });
    }
  }

  let limit = orbits[orbits.length - 1];
  for (let k = 0; k < bubble; k++) {
    let d = random(4, 16);
    let amp = random(2, 6);
    let maxR = limit - d / 2 - amp - 2;
    let r = sqrt(random()) * maxR;
    let a = random(TWO_PI);

    bubbles.push({
      id: k,
      x: r * cos(a),
      y: r * sin(a),
      cx: 0,
      cy: 0,
      d: d,
      amp: amp,
      speed: random(0.01, 0.03),
      phase: random(TWO_PI),
      col: color(random(60, 150), random(120, 180), 210, random(70, 160)),
      txt: pairs[k].human
    });
  }
}

function draw() {
  if (showBlackScreen) {
    background(0);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(26);
    text(currentText, 60, 60, width - 120, height - 120);
    return;
  }

  background(8, 8, 12);
  translate(width / 2, height / 2);

  let mx = mouseX - width / 2;
  let my = mouseY - height / 2;

  noStroke();
  for (let star of stars) {
    let x = star.baseX - mx * star.depth * 0.06;
    let y = star.baseY - my * star.depth * 0.06;
    fill(255, 255, 230, star.alpha);
    circle(x, y, star.size);
  }

  for (let i = 0; i < orbits.length; i++) {
    let r = orbits[i];
    noFill();
    stroke(180, 170, 140, 160);
    strokeWeight(1);
    if (i % 2 === 0) {
      drawingContext.setLineDash([6, 4]);
    } else {
      drawingContext.setLineDash([]);
    }
    circle(0, 0, r * 2);
  }
  drawingContext.setLineDash([]);

  // bubbles
  noStroke();
  for (let b of bubbles) {
    let t = frameCount * b.speed + b.phase;
    b.cx = b.x + sin(t) * b.amp;
    b.cy = b.y + cos(t) * b.amp;
    fill(b.col);
    circle(b.cx, b.cy, b.d);
  }

  drawCenter(66);

  // planet
  for (let i = 0; i < planets.length; i++) {
    let p = planets[i];
    p.angle += p.speed;
    p.cx = p.orbitR * cos(p.angle);
    p.cy = p.orbitR * sin(p.angle);

    if (i === guideIndex && frameCount % 40 < 20) {
      noStroke();
      fill(255, 215, 120, 150);
      circle(p.cx, p.cy, p.size * 3);
    }

    noStroke();
    fill(p.col);
    circle(p.cx, p.cy, p.size);
  }
}

function drawCenter(R) {
  noFill();

  for (let y = -R + 6; y <= R - 6; y += 9) {
    let halfW = sqrt(R * R - y * y) - 3;
    stroke(blueCol[0], blueCol[1], blueCol[2], 170);
    strokeWeight(1.3);
    beginShape();
    for (let x = -halfW; x <= 0; x += 3) {
      let wave = sin(x * 0.12 + y * 0.2 + frameCount * 0.02) * 2.5;
      vertex(x, y + wave);
    }
    endShape();
  }

  for (let y = -R + 5; y <= R - 5; y += 9) {
    let halfW = sqrt(R * R - y * y) - 2;
    stroke(goldCol[0], goldCol[1], goldCol[2], 190);
    strokeWeight(3);
    line(0, y, halfW, y);
  }

  stroke(200, 190, 160, 200);
  strokeWeight(1.4);
  circle(0, 0, R * 2);
  line(0, -R, 0, R);
}

function mousePressed() {
  if (showBlackScreen) {
    showBlackScreen = false;
    return;
  }

  let mx = mouseX - width / 2;
  let my = mouseY - height / 2;

  for (let b of bubbles) {
    if (dist(mx, my, b.cx, b.cy) < b.d / 2 + 5) {
      showBlackScreen = true;
      currentText = b.txt;
      guideIndex = b.id;
      return;
    }
  }

  if (guideIndex >= 0) {
    let p = planets[guideIndex];
    if (dist(mx, my, p.cx, p.cy) < p.size / 2 + 12) {
      showBlackScreen = true;
      currentText = p.txt;
      guideIndex = -1;
    }
  }
}
