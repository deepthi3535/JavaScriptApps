//datatypes in javascript (single line comments)
var empid = 1001;
console.log(typeof(empid));//number
var emobilenumber = 9555356564;
console.log(typeof(emobilenumber));
var esalary = 45000.99;
console.log(typeof(esalary));
var ename = "deepu";
console.log(typeof(ename));
var isperm = true;
console.log(typeof(isperm));
var cemployee=true;
console.log(typeof(cemployee));
let a;
console.log(typeof(a));//undefined
var esi=null;
console.log(typeof(esi));//object
var desg=["developer","HR","manager"];
console.log(typeof(desg));//object
var customerinfo={
  cid:2001,
  cname:"deepu",
caddress:"guntur"
};
console.log(typeof(customerinfo));//object
//advanced data types(ES6)
var tcs_turnover=BigInt(42391478738658463876483);
console.log(typeof(tcs_turnover));//bigint
var pname=Symbol("samsung");
var pname1=Symbol("samsung");
console.log(typeof(pname));//symbol
console.log(pname===pname1);