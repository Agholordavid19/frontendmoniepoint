const expression = document.getElementById("expression-display");


const number = document.querySelectorAll(".digit");
number.forEach(button => {
    buttonEventListenerForEachNumberAdded(button);
})

function buttonEventListenerForEachNumberAdded(button) {
    button.addEventListener("click", (e) => {
        let inputValue = e.target.textContent
        expression.textContent += inputValue;
    })
}

const operator = document.querySelectorAll(".operator")
operator.forEach(button =>{
    buttonEventListenerForEachOperatorAdded(button);
})

function buttonEventListenerForEachOperatorAdded(button) {
    button.addEventListener("click", (e) => {
        let operatorSign = e.target.dataset.op || e.target.textContent;
        expression.textContent += operatorSign;
    })
}

const getAction = document.querySelectorAll(".action")
getAction.forEach(button => {
    buttonForClearingAllOrLastDigitAdded(button);
})

function buttonForClearingAllOrLastDigitAdded(button) {
    button.addEventListener("click", (e) => {
        let action = e.target.textContent;
        if (action === "AC") {
            expression.textContent = "";
        } else {
            expression.textContent = expression.textContent.slice(0, -1);
        }
    })
}

const result = document.querySelector(".equals");
const displayResult = document.getElementById("result-display")
result.addEventListener("click", () =>{
    handleArithmeticExpression();
})
function handleArithmeticExpression() {
    let expr = expression.textContent
        .replace(/\u200B/g, "");
    displayResult.textContent = eval(expr)
}


