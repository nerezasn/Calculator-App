// Связь с HTML елементами
const screen = document.querySelector(".result");
const btnNumber = document.querySelectorAll(".cal-btn");

// переменние на которих держиться весь калькулятор
let buffer = "0";
let runningTotal = 0;
let operator = null;

function handleNumber(value) {
    if (buffer === "0") {
        buffer = value;
    }
    else {
        buffer += value;
    }
}
function render() { 
    screen.innerText = buffer;
}

function handleSymbol(value) {
        switch (value) {
            case "c":
                buffer = "0";
                runningTotal = 0;
                operator = null;
                break;
            case "←":
                if (buffer.length === 1) {
                    buffer = "0";
                } else {
                    buffer = buffer.slice(0, -1);
                }
                break;
            case "=":
                if (operator === null) {
                    return
                }
                    flushOperation(parseInt(buffer))
                    operator = null;
                    buffer = "" + runningTotal;
                    runningTotal = 0;
                break;
            case "+":
            case "-":
            case "×":
            case "÷":
                processingMath(value);
                break;
        }
    }
    

function processingMath(value) { 
    if (buffer === "0") { 
        return;
    }
    const intBuffer = parseInt(buffer);
    if (runningTotal === 0) {
        runningTotal = intBuffer;
    }
    else { 
        flushOperation(intBuffer);
    }
    operator = value;
    buffer = "0";
}
function flushOperation(intBuffer){ 
    switch (operator) { 
        case "+":
            runningTotal += intBuffer;
            break;
        case "-":
            runningTotal -= intBuffer;
            break;
        case "÷":
            if (intBuffer === 0) { 
                return; 
            }else{
            runningTotal /= intBuffer;}
            break;
        case "×":
            runningTotal *= intBuffer;
            break;
    }
    console.log(runningTotal);
}


for (let i = 0; i < btnNumber.length; i++){
    btnNumber[i].addEventListener("click", function (event) { 
        const value = event.target.innerText;//переменная которая собирает значение при нажатии кнопок
        if (isNaN(parseInt(value))) {
            handleSymbol(value);
        }
        else { 
            handleNumber(value);
        }
        render();
    });
    }
