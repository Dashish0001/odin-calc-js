function calculate(operation) {

let num1 = Number(document.getElementById("num1").value);
let num2 = Number(document.getElementById("num2").value);


let result;
if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("result").innerText = "Result: Please enter valid numbers ❌";
        return;
}

if (operation === "+") {
    result = num1 + num2;
}
else if (operation === "-") {
    result = num1 - num2;
}
else if (operation === "*"){
    result =num1 * num2;
}
else if (operation === "/") {
    if (num2 === 0) {
        result = "cannot divide by zero";
    } else {
        result = num1 / num2;
    }
}


document.getElementById("result").innerText = "Result: " + result;
}
function clearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerText = "Result:";
    document.getElementById("num1").focus();
}