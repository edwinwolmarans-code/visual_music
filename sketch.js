var song;
var button;

function preload(){
song = loadSound('sparky_-_Push.mp3');
}

function setup() {
  createCanvas(400, 400);
  // song = loadSound('sparky_-_Push.mp3');
  button = createButton('Play');
  button.mousePressed(togglePlay)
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
}
