//operators in JavaScript
//arithmetic operators
let a=10;
let b=20;
let c=20;//literal synatax
let d=new Number(20);//object syntax
console.log("addition:"+(a+b));
console.log("subtraction:"+(a-b));
console.log("multiplication:"+(a*b));  
console.log("division:"+(a/b));
console.log("modulus:"+(a%b));
//tricky
console.log((a+b+"hello"));
console.log(("hello"+a+b));
console.log("20"-"10");
console.log("20"*"10");
console.log("20"/"2");
console.log("20"/2);
console.log("30"/"hi")
//comparison operators
console.log(b==c);
console.log(b===c);
console.log(b==d);
console.log(b===d);