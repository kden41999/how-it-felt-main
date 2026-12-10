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
    this.exhibits = [new LoadingBar(), new OnePercent(), new RainOnGlass(), new LastSlice()];
    this.titles = ["001 / THE LOADING BAR", "002 / ONE PERCENT", "003 / RAIN ON GLASS", "004 / THE LAST SLICE"];
    this.current = -1;
  }

  open(index) {
    if (this.current == 2) stopRain();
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
    text("Four ordinary feelings from 2026, preserved for 3026.", 45, 130);

    let names = ["The Loading Bar", "One Percent", "Rain on Glass", "The Last Slice"];
    let actions = ["BOOST", "HOLD STILL", "WIPE", "DIVIDE"];
    for (let i = 0; i < 4; i++) {
      let x = 45 + (i % 2) * 435;
      let y = 160 + floor(i / 2) * 170;
      stroke(28, 26, 22); strokeWeight(1.5); fill(250, 247, 239); rect(x, y, 405, 145);
      noStroke(); fill(179, 64, 42); textSize(11); text("EXHIBIT 00" + (i + 1), x + 20, y + 22);
      fill(28, 26, 22); textSize(20); text(names[i], x + 20, y + 52);
      textSize(13); fill(90, 83, 70); text(actions[i], x + 20, y + 88);
      fill(179, 64, 42); textSize(11); text("ENTER", x + 20, y + 122);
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
    if (this.current == -1) {
      for (let i = 0; i < 4; i++) {
        let x = 45 + (i % 2) * 435;
        let y = 160 + floor(i / 2) * 170;
        if (mouseX > x && mouseX < x + 405 && mouseY > y && mouseY < y + 145) this.open(i);
      }
    } else if (this.current != -1 && mouseX < 130 && mouseY < 78) {
      this.close();
    } else if (this.current != -1) {
      this.exhibits[this.current].mousePressed();
    }
  }
}

class LastSlice {
  start() {
    this.cut = random(0.7, 2.2);
    this.knifeX = width / 2;
    this.crumbs = [];
    for (let i = 0; i < 18; i++) {
      this.crumbs.push({ x: random(230, 670), y: random(170, 400), size: random(3, 8) });
    }
  }

  draw() {
    background(24, 33, 46);
    if (mouseIsPressed) {
      this.knifeX = lerp(this.knifeX, mouseX, 0.15);
      let target = map(this.knifeX, 250, 650, 0.5, 2.5);
      this.cut = lerp(this.cut, target, 0.08);
    }

    noStroke(); fill(249, 241, 222); ellipse(450, 310, 540);
    fill(220, 230, 235); ellipse(450, 310, 450);

    noStroke(); fill(238, 177, 73); arc(450, 285, 300, 300, this.cut, TWO_PI);
    noFill(); stroke(169, 112, 82); strokeWeight(18); arc(450, 285, 300, 300, this.cut, TWO_PI);
    for (let i = 0; i < 10; i++) {
      let a = map(i, 0, 9, this.cut + 0.25, TWO_PI - 0.25);
      let x = 450 + cos(a) * 92;
      let y = 285 + sin(a) * 92;
      noStroke(); fill(200, 70, 50); circle(x, y, 18);
      fill(80, 140, 90); triangle(x + 12, y - 5, x + 24, y - 12, x + 25, y + 6);
    }

    let dx = 60 * cos(this.cut / 2);
    let dy = 60 * sin(this.cut / 2);
    noStroke(); fill(238, 177, 73); arc(450 + dx, 285 + dy, 300, 300, 0, this.cut);
    noFill(); stroke(169, 112, 82); strokeWeight(18); arc(450 + dx, 285 + dy, 300, 300, 0, this.cut);
    noStroke(); fill(200, 70, 50); circle(450 + dx + cos(this.cut / 2) * 60, 285 + dy + sin(this.cut / 2) * 60, 20);
    fill(80, 140, 90); triangle(450 + dx + cos(this.cut / 2) * 35, 285 + dy + sin(this.cut / 2) * 35, 450 + dx + cos(this.cut / 2) * 45, 285 + dy + sin(this.cut / 2) * 25, 450 + dx + cos(this.cut / 2) * 30, 285 + dy + sin(this.cut / 2) * 45);

    for (let i = 0; i < this.crumbs.length; i++) {
      let c = this.crumbs[i];
      noStroke(); fill(238, 177, 73, 170); circle(c.x, c.y, c.size);
    }
    if (mouseIsPressed) {
      stroke(249, 241, 222); strokeWeight(4); line(mouseX, mouseY, 450, 285);
      noStroke(); fill(249, 241, 222); circle(mouseX, mouseY, 10);
    }

    let share = round(map(this.cut, 0.5, 2.5, 10, 40));
    noStroke(); fill(215, 222, 235); textAlign(CENTER, TOP); textSize(14);
    text("your slice: " + share + "%", 640, 455);
    text("the rest: " + (100 - share) + "%", 260, 455);
    text("drag the knife to take your slice", width / 2, 495);
  }

  mousePressed() {
    this.start();
    playBlip();
  }
}

class LoadingBar {
  start() {
    this.progress = 0;
    this.stalled = false;
  }

  draw() {
    if (!this.stalled) {
      if (this.progress < 99) {
        let step = map(this.progress, 0, 99, 0.8, 0.08);
        if (mouseIsPressed) step = step * 3;
        this.progress = min(99, this.progress + step);
      }
      if (this.progress >= 99) {
        this.stalled = true;
        playBlip();
      }
    }

    background(244, 240, 230);
    noStroke(); fill(90, 83, 70); textAlign(LEFT, TOP); textSize(12);
    text("THE LAST FILE WE EVER WAITED FOR", 60, 105);
    noFill(); stroke(28, 26, 22); strokeWeight(2); rect(150, 230, 600, 50, 8);
    noStroke(); fill(179, 64, 42); rect(155, 235, 590 * this.progress / 99, 40, 5);

    noStroke(); fill(28, 26, 22); textAlign(CENTER, CENTER); textSize(58);
    text(floor(this.progress) + "%", width / 2, 350);
    textSize(15);
    if (this.stalled) {
      text("the last 1% is thinking about it. click to believe again.", width / 2, 425);
    } else {
      text("hold to boost. release to watch it slow down.", width / 2, 425);
    }
  }

  mousePressed() {
    if (this.stalled) {
      this.start();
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
