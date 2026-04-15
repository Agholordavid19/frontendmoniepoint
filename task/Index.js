const array = [];
const arr = new Array(3);

arr[6] = "chinedu";
console.log(arr);

const items = [1,2,3,4,5,6,7]
items.pop();
console.log(items)
items.shift();
console.log(items)
items.unshift(20)
console.log(items)
console.log(items.slice(2,4))
 let newArray = []
let result = items.forEach((number) => {
    let answer = number * 2
    newArray.push(answer)
})

console.log(newArray)

result = items.map((number)=> {
return number*2;
})
console.log(result)

result = items.filter((number)=> number % 2 ==0)
console.log(result)

newArray = items.reduce((accumulator, currentValue) => {
    return accumulator += currentValue}
)
console.log(newArray)

