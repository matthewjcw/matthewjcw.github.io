document.getElementById('color-button').addEventListener("click", makeMenuBlue);
function makeMenuBlue() {
  var head = document.getElementById('head');
  var p = document.getElementById('button-text');
  head.innerHTML="About Matt's Cats (but blue now) :)";
  head.style.color="blue";

  p.innerHTML += "Thanks for clicking the button!";
}