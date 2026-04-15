const{getSum, subtract} = require("./script")()

   const digitOne = 10;
    const digitTwo = 5;
    

test("sum two numbers", () => {
    const result =getSum(digitOne, digitTwo);
    expect(result).toBe(15);
})


test("subtract two numbers", () =>{
    const result =subtract(digitOne, digitTwo)
    expect(result).toBe(5);
})