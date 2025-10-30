let count = 0;

let countDisplay = document.getElementById("count");
let incrementBtn = document.getElementById("incrementBtn");
let resetBtn = document.getElementById("resetBtn");

incrementBtn.addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = count;
})