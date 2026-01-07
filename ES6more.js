//multi lines strings
//back tick
let desc = `Vignan's Lara Institute of Technology & Science Guntur is a 
     Private institute in Andhra Pradesh`;
console.log(desc);
//string interpolation
let firstName = "deepu";
let lastName = "taluri";
console.log(`${firstName} ${lastName}`);
// array destructuring
let pnames = ["realme", "LG", "vivo"];
let [brand1,brand2,brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructuring
const moveinfo = {
    moviename: "Dear Comrade",
    director: "Bharat Kamma",
    producer: "Yash Rangineni"
};
let {moviename,director,producer} = moveinfo;
console.log(moviename);
console.log(director);
console.log(producer);  
