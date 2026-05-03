let display = document.getElementById("display");

function addToDisplay(value) {
    display.value = display.value + value;
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function clearDisplay() {
    display.value = "";
}


