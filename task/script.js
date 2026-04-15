// function calculate(firstNumber, secondNumber, callBack) {
//    return callBack(firstNumber, secondNumber)
// }

// function add(numberOne, numberTwo) {
//     return numberOne + numberTwo;
// }

// calculate(add(3, 4, add))

function processGreet(name, callBack) {
    return callBack(name)
    
}

function greet(userName) {
    return `Hi ${userName}`
}


console.log(processGreet("david", greet))


function calculate() {
    return {
        getSum: (digitOne, digitTwo) => (digitOne + digitTwo),
        subtract:(firstNumber, secondNumber)=> (firstNumber - secondNumber)
    }  
}

module.exports = calculate