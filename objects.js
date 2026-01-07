//objects in js
const movieinfo = {
  title: "Dear Comrade",
  hero: "Vijay Devarakonda",
  heroine: "Rashmika Mandanna",
  director: "Bharat Kamma",
}
//how to get director name
console.log(movieinfo.director);    // dot property
console.log(movieinfo["hero"]);     // bracket notation
// for in loop
for (let info in movieinfo)
{            
  console.log(movieinfo[info]);    // to get values
}
// advanced methods
// Object.keys() method
Object.keys(movieinfo).forEach((key) =>{
  console.log(key);
})
// Object.values() method
Object.values(movieinfo).forEach((val) =>{
  console.log(val);
})
// Object.entries() method
Object.entries(movieinfo).forEach((entry) =>{
  console.log(entry[0] + " " + entry[1]);
});
// for in loop with objects
for(let [info, infoval] of Object.entries(movieinfo)){
  console.log(info + " " + infoval);
}
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  }

  console.log(myObj.cars[0].models);
  // cart object
  const cartitems = {
    product:[
      {pid:1001, pname:"drone", price:1500},
      {pid:1002, pname:"AC", price:30000},
    ],
    shippingaddress:{street:"MG Road",city:"Bangalore",pincode:560001},
    userinfo:{uid:501, name:"deepu"}
  }
 console.log(cartitems.userinfo.name);
 
