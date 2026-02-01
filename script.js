const noBtn = document.getElementById("noBtn");

noBtn.onmouseover = function () {
  noBtn.style.left = Math.random() * 300 + "px";
  noBtn.style.top = Math.random() * 300 + "px";
};

function yesClicked() {
  document.getElementById("msg").innerHTML =
    "💖 Yayyy! You’re my Valentine 💖";
}
