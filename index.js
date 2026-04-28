//let document.getElementById("homescore")
//homescore.textContent= 0
//let document.getElementById("guestscore")
//guestscore.textContent= 0

let home = 0
let guest = 0

function increment1h(){
  home += 1
  document.getElementById("homescore")
  homescore.textContent = home
  checkScore()
}
function increment2h(){
   home += 2
  document.getElementById("homescore")
  homescore.textContent = home
  checkScore()
}
function increment3h(){
   home += 3
  document.getElementById("guestscore")
  homescore.textContent = home
  checkScore()
}
function increment1g(){
  guest += 1
  document.getElementById("guestscore")
  guestscore.textContent = guest
  checkScore()
}
function increment2g(){
   guest += 2
  document.getElementById("guestscore")
  guestscore.textContent = guest
  checkScore()
}
function increment3g(){
   guest += 3
  document.getElementById("homescore")
  guestscore.textContent = guest
  checkScore()
}


function zero(){
  home = 0
  document.getElementById("homescore")
  homescore.textContent = home
  guest = 0
  document.getElementById("guestscore")
  guestscore.textContent= guest
  checkScore()
  homeBox = document.getElementById('hSDiv');
 guestBox = document.getElementById('gSDiv');
 homeBox.style.borderColor = 'black';
  guestBox.style.borderColor = 'black';
}

function checkScore(){
 homeBox = document.getElementById('hSDiv');
 guestBox = document.getElementById('gSDiv');

if (home === guest) {
  homeBox.style.borderColor = '#fb8500';
  guestBox.style.borderColor = '#fb8500';
} else if (home > guest){
  homeBox.style.borderColor = '#fb8500';
  guestBox.style.borderColor = 'black';
} else {
  homeBox.style.borderColor = 'black';
  guestBox.style.borderColor = '#fb8500';
}
}