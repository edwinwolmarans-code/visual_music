var song;
var amp;
var button;
var volumeHistory = []

function preload(){
song = loadSound('sparky_-_Push.mp3');
}

function setup() {
  createCanvas(400, 400, WEBGL);
  colorMode(HSL);
  button = createButton('Play');
  button.mousePressed(togglePlay);
  angleMode("degrees");
  amp = new p5.Amplitude();
}

function togglePlay(){
  if (!song.isPlaying()){
    song.play();
    button.html("Pause");
  } else {
    song.pause();
    button.html("Play");
  }
}

function draw() {
    background(237, 74, 8);
    var volume = amp.getLevel();
    volumeHistory.push(volume);
    var lineColour = 8

    // translate(width/2, height/2);
    beginShape();
    for (var i = 0; i < 360; i++) {
      var colorMix = map(volumeHistory[i], 0, 1, 256, 8); 
      lineColour = colorMix;
      stroke(lineColour, 50, 50);
      strokeWeight(2);
      noFill();
      var r = map(volumeHistory[i], 0, 1, 30, 300);
      var x = r * cos(i);
      var y = r * sin(i);
      var z = 5;
      vertex(x, y, z);
    }
    endShape();

    if (volumeHistory.length > 360) {
      volumeHistory.splice(0,1);
    }
}
