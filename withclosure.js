// with closure
const counterRes = (() => {
  let counter = 0;     // local variable
  return function(){
    counter += 1;
    return counter;
  }
})();  //self-invoking function
console.log(counterRes());
console.log(counterRes());
console.log(counterRes());

