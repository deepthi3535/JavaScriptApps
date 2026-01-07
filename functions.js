//functions in javascript

function showMessage() {
  console.log("hi");
}
showMessage();
// function with parameters[a,b are parameters and 10,20 are arguments]
function sumOfNumbers(a, b) {
  console.log("sum is:" + (a + b));
}
sumOfNumbers(10, 20);
// return a value from function
function mulOfNumbers(x, y) {
  return x * y;
}
let r = mulOfNumbers(10, 20);
console.log(r);
// ES6 new functions
// arrow functions without parameters
const arrowDemo = () => {
  console.log("arrow function demo");
}
arrowDemo();
// arrow function with parameters
const addNumbers = (a, b) => {
  console.log(a + b);  
}
addNumbers(100, 20);
//arrow function in a simple way in single line
const addNums1 = (a, b) => a + b;
let res = addNums1(200, 300);
console.log(res);
// with return
const mulNums2 = (x, y) => { return x * y}
console.log(mulNums2(5, 6));  
//without return
const mulOfNums1 = (x, y) => x * y;
let r1 = mulOfNums1(10, 20);
console.log(r1);
//rest parameters
const printNumbers = (a,b,...c) => {
  console.log(a);
  console.log(b);
  console.log(...c);
}
printNumbers(1,2,3,4,5,6);
//default parameters
const sumNumbers = (a, b=20) => 
  {
  console.log(a+b);
  }
sumNumbers(10,40); 