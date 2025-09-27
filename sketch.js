var song;
var amp;
var button;
var volumeHistory = []

function preload(){
song = loadSound('sparky_-_Push.mp3');
}

function setup() {
  createCanvas(400, 400);
  // song = loadSound('sparky_-_Push.mp3');
  button = createButton('Play');
  button.mousePressed(togglePlay)
  amp = new p5.Amplitude();
}

// function loaded() {
//   song.play()
// }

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
    beginShape();
    for (var i = 0; i < volumeHistory.length; i++) {
      var y = map(volumeHistory[i], 0, 1, height, 0);
      vertex(i,y);
    }
    endShape();

    if (volumeHistory.length > width) {
      volumeHistory.splice(0,1);
    }
}
