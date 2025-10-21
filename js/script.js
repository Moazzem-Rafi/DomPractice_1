let redBtn = document.querySelector(".redLight");
let greenBtn = document.querySelector(".greenLight");

redBtn.addEventListener("click", () => {
  document.body.style.background = "red";
});
greenBtn.addEventListener("click", () => {
  document.body.style.background = "green";
});

const inputname = document.querySelector("input");

inputname.addEventListener("keyup", () => {
  console.log(inputname.value);
});