let counter = 0;
const counterValueElement = document.getElementById('counterValue');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
    counterValueElement.textContent = counter;
}

incrementBtn.addEventListener('click', () => {
    counter++;
    updateDisplay();
});

decrementBtn.addEventListener('click', () => {
    counter--;
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    counter = 0;
    updateDisplay();
});