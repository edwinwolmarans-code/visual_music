// var song;
var amp;
// var button;
var volumeHistory = []
var fft;
var graphOption;

function preload(){
songOne = loadSound('music/sparky_-_Push.mp3');
// songTwo = loadSound('music/Javolenus_-_Here_We_Go_Again_Riff.mp3');
songTwo = loadSound('music/Javolenus_-_Four_Circles.mp3');
}

function setup() {
  createCanvas(500, 500, WEBGL);
  colorMode(HSL);
  graphOption = createRadio();
  graphOption.class('Selector');
  graphOption.option('line');
  graphOption.option('wave');
  graphOption.selected('line');


  let buttonContainer = createDiv();
  buttonOne = createButton('Song One');
  buttonOne.mousePressed(togglePlayOne);
  buttonTwo = createButton('Song Two');
  buttonTwo.mousePressed(togglePlayTwo);
  buttonContainer.child(buttonOne);
  buttonContainer.child(buttonTwo);
  angleMode("degrees");
  amp = new p5.Amplitude();
  fft = new p5.FFT();
}

function togglePlayOne(){
  if (!songOne.isPlaying() && songTwo.isPlaying()) {
    songTwo.stop();
    songOne.play();
    buttonOne.html("Pause");
    buttonTwo.html("Song Two");
  } else if (!songOne.isPlaying()){
    songOne.play();
    buttonOne.html("Pause");
  } else {
    songOne.pause();
    buttonOne.html("Song One");
  }
}

function togglePlayTwo(){
  if (!songTwo.isPlaying() && songOne.isPlaying()){
    songOne.stop();
    songTwo.play();
    buttonTwo.html("Pause");
    buttonOne.html("Song One");
  } else if (!songTwo.isPlaying()){
    songTwo.play();
    buttonTwo.html("Pause");
  } else {
    songTwo.pause();
    buttonTwo.html("Song Two");
  }
}


function draw() { 
  background(237, 74, 8);
  let graph = graphOption.value();
  var volume = amp.getLevel();
  volumeHistory.push(volume);
  var lineColour = 8

  if (graph == 'line') {
    for (var t = -1; t <= 1; t += 2){
      beginShape();
        for (var i = 0; i < 360; i++) {
          var colorMix = map(volumeHistory[i], 0, 1, 256, 8); 
          lineColour = colorMix;
          stroke(lineColour, 50, 50);
          strokeWeight(2.5);
          noFill();
          var r = map(volumeHistory[i], 0, 1, 30, 300);
          var x = r * cos(i);
          var y = r * sin(i);
          vertex(x, y);
        };
      endShape();
    };
  } else {
    // translate(250, 250);

    for (var t = -1; t <= 1; t += 2){
      beginShape();
      stroke(225);
      strokeWeight(2.5);
      noFill();
      var wave = fft.waveform();

      for (var i = 0; i <= 180; i++){
        var index = floor(map(i, 0, width, 180, wave.length -1))
        var r = map(wave[index], -1, 1, 50, 180);

        var x = r * sin(i) * t;
        var y = r * cos(i);
        vertex(x, y)
      }
      endShape();
    };

  };

}

    if (volumeHistory.length > 360) {
      volumeHistory.splice(0,1);
    }
