var song;
var amp;
var button;
var volumeHistory = []

function preload(){
song = loadSound('sparky_-_Push.mp3');
}

function setup() {
  createCanvas(400, 400);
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
    background(220);
    var volume = amp.getLevel();
    volumeHistory.push(volume);
    stroke(255);
    noFill();

    translate(width/2, height/2);
    beginShape();
    for (var i = 0; i < 360; i++) {
      var r = map(volumeHistory[i], 0, 1, 30, 300);
      var x = r * cos(i);
      var y = r * sin(i);
      vertex(x, y);
    }
    endShape();

    if (volumeHistory.length > 360) {
      volumeHistory.splice(0,1);
    }
}
