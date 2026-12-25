// Get the HTML elements using their IDs
const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");

// Initial counter value
let count = 0;

// Display the value and change its color
function updateCounter() {
    countDisplay.textContent = count;

    if (count > 0) {
        countDisplay.style.color = "green";
    } else if (count < 0) {
        countDisplay.style.color = "red";
    } else {
        countDisplay.style.color = "black";
    }
}

// Increase counter by 1
incrementBtn.addEventListener("click", function () {
    count++;
    updateCounter();
});

// Decrease counter by 1
decrementBtn.addEventListener("click", function () {
    count--;
    updateCounter();
});

// Reset counter to 0
resetBtn.addEventListener("click", function () {
    count = 0;
    updateCounter();
});

// Show the initial value
updateCounter();
