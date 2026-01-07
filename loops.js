// loops in javascript
//for loop
for(let i = 1; i <= 10;  i++){
    console.log(i);
}
//while loop
let j = 1;
while(j <= 10){
    console.log(j);
    j++;
}
//do while loop
let k = 1;
do{
    console.log(k);
    k++;
}while(k <= 10);
// new loops in ES6
// "for in" loop and "for of" loop
// these loops are used to retrive data from iterablese like strings, arrays, objects
// for of is used to taking strings
let pnames = ["samsung", "realme", "oneplus", "vivo "];
for(let names of pnames){
    console.log(names);
}
// for in is used to taking objects
for (let names in pnames) {
  console.log(pnames[names]);
}
let empinfo = {
  eid : 1001,
  ename : "deepthi",
  esalary : 100000
}
for (let info in empinfo) {
    console.log(empinfo[info]);
} 
// how to retrive from string
let collegename = "Vignan";
for (let name of collegename) {
    console.log(name);
}
