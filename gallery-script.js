document.getElementById("ellie-check").addEventListener("click", toggleEllie);
document.getElementById("sam-check").addEventListener("click", toggleSam);

function toggleEllie(){
  var ellie = document.getElementById("ellie-check");
  if(ellie.checked){
    document.getElementById("ellie1").hidden = false;
    document.getElementById("ellie2").hidden = false;
    document.getElementById("ellie3").hidden = false;
  }
  else{
    document.getElementById("ellie1").hidden = true;
    document.getElementById("ellie2").hidden = true;
    document.getElementById("ellie3").hidden = true;
  }
}

function toggleSam(){
  var sam = document.getElementById("sam-check");
  if(sam.checked){
    document.getElementById("sam1").hidden = false;
    document.getElementById("sam2").hidden = false;
    document.getElementById("sam3").hidden = false;
  }
  else{
    document.getElementById("sam1").hidden = true;
    document.getElementById("sam2").hidden = true;
    document.getElementById("sam3").hidden = true;
  }
}