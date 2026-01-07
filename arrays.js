//arrays in js
// ways to create an array
let pnames = ["realme", "vivo", "samsung", "LG",];   //literal syntax
let prices = new Array(20000,30000,50000,40000);  //object syntax
//to get array values
console.log(pnames[1]);
for (let names of pnames)
{
  console.log(names);
}
//using for each method
let names = pnames.forEach(
  (val) => {
    console.log(val);
  }
)
// to add elements
// push and unshift and splice methods
pnames.push("oneplus");
for (let names of pnames)
{
  console.log(names);
}   
pnames.unshift("poco");
for (let names of pnames)
{
  console.log(names);
}
pnames.splice(2,0,"oppo","moto"); // (index position, how many elements to be deleted, element to be added)
for (let names of pnames)
{
  console.log(names);
}
// to remove elements
// pop,shift,splice, delete methods
pnames.pop();                       // removes last element
for (let names of pnames)
{
  console.log(names);
}
pnames.shift();                     // removes first element
for (let names of pnames)
{
  console.log(names);
}
pnames.splice(2,1);
for (let names of pnames)
{
  console.log(names);
}               
// delete pnames[3];     
//for (let names of pnames)
//{
 // console.log(names);
//}   

// portion of array
// slice method
console.log(pnames.slice(2,4));
console.log(pnames.slice(-4,-2)); 
// to search
// indexof, lastindexof, includes, find methods
console.log(pnames.indexOf("realme"));
// sort
console.log(pnames.sort());
// reverse
console.log(pnames.reverse());
// array advanced methods(ES6+)
// reduce
let sum = prices.reduce((total, val) => {
  return total + val;
})
console.log(sum);
// map
let offerPrice = prices.map((val) => {
  return val - 5000;
})
console.log(offerPrice);
// to concate
let pnames1 = ["poco", "oneplus"];
console.log(pnames.concat(pnames1));
// spread operator
let brands = [...pnames, ...pnames1];
console.log(brands);