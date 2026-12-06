let gallery, blip, rainSound;

async function setup() {
  let canvas = createCanvas(900, 560);
  canvas.parent("canvasHolder");
  textFont("Helvetica");
  blip = await loadSound("assets/blip.wav");
  rainSound = await loadSound("assets/rain.wav");
  rainSound.setVolume(0.18);
  gallery = new Gallery();
}

function draw() {
  if (gallery) gallery.draw();
}

function mousePressed() {
  if (gallery) gallery.mousePressed();
}

function playBlip() {
  if (blip && !blip.isPlaying()) blip.play();
}

function startRain() {
  if (rainSound && !rainSound.isPlaying()) rainSound.loop();
}

function stopRain() {
  if (rainSound) rainSound.stop();
}

class Gallery {
  constructor() {
    this.exhibits = [new TypingBubble(), new OnePercent(), new RainOnGlass()];
    this.titles = ["001 / THE TYPING BUBBLE", "002 / ONE PERCENT", "003 / RAIN ON GLASS"];
    this.current = -1;
  }

  open(index) {
    this.current = index;
    this.exhibits[index].start();
    if (index == 2) startRain();
  }

  close() {
    if (this.current == 2) stopRain();
    this.current = -1;
  }

  draw() {
    if (this.current == -1) {
      this.drawCollection();
    } else {
      this.exhibits[this.current].draw();
      this.drawNavigation();
    }
  }

  drawCollection() {
    background(244, 240, 230);
    noStroke(); fill(179, 64, 42); textAlign(LEFT, TOP); textSize(12);
    text("ARCHIVE OF ORDINARY EXPERIENCE / COLLECTION 2026", 45, 42);
    fill(28, 26, 22); textSize(38); textStyle(BOLD); text("How It Felt", 45, 78);
    textStyle(NORMAL); textSize(15); fill(90, 83, 70);
    text("Three ordinary feelings from 2026, preserved for 3026.", 45, 130);

    let names = ["The Typing Bubble", "One Percent", "Rain on Glass"];
    let actions = ["WAIT", "HOLD STILL", "WIPE"];
    for (let i = 0; i < 3; i++) {
      let x = 45 + i * 290;
      stroke(28, 26, 22); strokeWeight(1.5); fill(250, 247, 239); rect(x, 190, 230, 240);
      noStroke(); fill(179, 64, 42); textSize(12); text("EXHIBIT 00" + (i + 1), x + 20, 215);
      fill(28, 26, 22); textSize(21); text(names[i], x + 20, 255);
      textSize(14); fill(90, 83, 70); text(actions[i], x + 20, 310);
      fill(179, 64, 42); textSize(12); text("ENTER", x + 20, 395);
    }
    noStroke(); fill(90, 83, 70); textAlign(CENTER, CENTER); textSize(14);
    text("Choose an exhibit. Each one is played, not read.", width / 2, 490);
  }

  drawNavigation() {
    noStroke(); fill(244, 240, 230); rect(0, 0, width, 78);
    fill(179, 64, 42); textAlign(LEFT, CENTER); textSize(12); text("BACK", 35, 38);
    fill(28, 26, 22); textAlign(CENTER, CENTER); text(this.titles[this.current], width / 2, 38);
  }

  mousePressed() {
    userStartAudio();
    if (this.current == -1 && mouseY > 190 && mouseY < 430) {
      for (let i = 0; i < 3; i++) {
        let x = 45 + i * 290;
        if (mouseX > x && mouseX < x + 230) this.open(i);
      }
    } else if (this.current != -1 && mouseX < 130 && mouseY < 78) {
      this.close();
    } else if (this.current != -1) {
      this.exhibits[this.current].mousePressed();
    }
  }
}

class TypingBubble {
  start() {
    this.startFrame = frameCount;
    this.nudges = 0;
    this.done = false;
  }

  bubble(x, y, w, words, mine) {
    noStroke();
    if (mine) {
      fill(28, 26, 22);
    } else {
      fill(250, 247, 239);
    }
    if (!mine) { stroke(200, 193, 175); strokeWeight(1.5); }
    rect(x, y, w, 44, 12);
    noStroke();
    if (mine) {
      fill(244, 240, 230);
    } else {
      fill(28, 26, 22);
    }
    textAlign(LEFT, CENTER); textSize(15); text(words, x + 16, y + 23);
  }

  draw() {
    background(244, 240, 230);
    if (!this.done && frameCount - this.startFrame > 420 + this.nudges * 120) {
      this.done = true;
      playBlip();
    }

    noStroke(); fill(140, 130, 110); textAlign(LEFT, TOP); textSize(12);
    text("THURSDAY, 11:38 PM", 60, 105);
    this.bubble(480, 140, 330, "hey, are you awake?", true);
    this.bubble(60, 205, 240, "yeah. whats up", false);
    this.bubble(330, 270, 480, "ok so i have to tell you something", true);

    if (this.done) {
      this.bubble(60, 340, 100, "ok", false);
      noStroke(); fill(90, 83, 70); textAlign(CENTER, TOP); textSize(14);
      text("after all that waiting, the reply was ok. click to wait again.", width / 2, 475);
    } else {
      noStroke(); fill(250, 247, 239); stroke(200, 193, 175); rect(60, 340, 92, 44, 12);
      for (let i = 0; i < 3; i++) {
        let bounce = sin(frameCount * 0.15 - i * 0.8) * 4;
        noStroke(); fill(120, 112, 96); circle(84 + i * 22, 362 + bounce, 9);
      }
      noStroke(); fill(179, 64, 42); textAlign(CENTER, TOP); textSize(14);
      text("click to send another question mark. it only makes the wait longer.", width / 2, 475);
    }
  }

  mousePressed() {
    if (this.done) {
      this.start();
    } else {
      this.nudges++;
      this.startFrame = frameCount;
      playBlip();
    }
  }
}

class OnePercent {
  start() {
    this.level = 1;
    this.survived = 0;
    this.dead = false;
    this.lastX = mouseX;
    this.lastY = mouseY;
  }

  draw() {
    if (this.dead) {
      background(10);
      noStroke(); fill(220); textAlign(CENTER, CENTER); textSize(24); text("the screen went dark", width / 2, 230);
      textSize(15); fill(150); text("you lasted " + nf(this.survived, 2, 1) + " seconds", width / 2, 285);
      text("click to try again", width / 2, 335);
      return;
    }

    let moved = dist(mouseX, mouseY, this.lastX, this.lastY);
    this.lastX = mouseX; this.lastY = mouseY;
    this.level -= 0.0006 + min(moved * 0.00008, 0.01);
    this.survived += 1 / 60;
    if (this.level <= 0) { this.level = 0; this.dead = true; playBlip(); }

    background(28, 30, 38);
    noFill(); stroke(230); strokeWeight(3); rect(290, 190, 320, 90, 10); rect(610, 215, 14, 40, 5);
    noStroke(); fill(200, 70, 50); rect(300, 200, max(4, 100 * this.level), 70, 6);
    fill(240); textAlign(CENTER, CENTER); textSize(62); text("1%", width / 2, 345);
    textSize(15); fill(150); text("survived: " + nf(this.survived, 2, 1) + " seconds", width / 2, 400);
    fill(220, 110, 85); textSize(14); text("every movement drains it faster. hold still.", width / 2, 465);
  }

  mousePressed() {
    if (this.dead) this.start();
  }
}

class RainOnGlass {
  constructor() {
    this.drops = [];
    this.wipes = [];
    for (let i = 0; i < 70; i++) {
      this.drops.push({ x: random(width), y: random(height), s: random(4, 9), len: random(10, 25) });
    }
  }

  start() {
    this.wipes = [];
  }

  draw() {
    background(24, 33, 46);
    for (let i = 0; i < 8; i++) {
      noStroke();
      if (i % 2 == 0) {
        fill(255, 190, 110, 80);
      } else {
        fill(140, 180, 230, 65);
      }
      circle(80 + i * 105, 180 + (i % 3) * 80, 65);
    }
    noStroke(); fill(38, 52, 72, 140); rect(0, 0, width, height);

    if (mouseIsPressed && mouseY > 80) {
      this.wipes.push({ x: mouseX, y: mouseY });
      if (this.wipes.length > 60) this.wipes.shift();
    }

    stroke(205, 222, 245, 190); strokeWeight(2);
    for (let i = 0; i < this.drops.length; i++) {
      let d = this.drops[i];
      d.y += d.s;
      if (d.y > height) { d.y = -20; d.x = random(width); }
      let inWipe = false;
      for (let j = 0; j < this.wipes.length; j++) {
        if (dist(d.x, d.y, this.wipes[j].x, this.wipes[j].y) < 60) {
          inWipe = true;
          break;
        }
      }
      if (!inWipe) line(d.x, d.y, d.x - 2, d.y - d.len);
    }

    for (let i = 0; i < this.wipes.length; i++) {
      let w = this.wipes[i];
      noStroke(); fill(210, 228, 248, 14); circle(w.x, w.y, 120);
    }
    if (mouseIsPressed) {
      noFill(); stroke(225, 238, 252, 150); strokeWeight(2); circle(mouseX, mouseY, 120);
    }
    noStroke(); fill(215, 222, 235); textAlign(CENTER, TOP); textSize(14);
    text("hold and drag to wipe a trail through the rain.", width / 2, 495);
  }

  mousePressed() {}
}
