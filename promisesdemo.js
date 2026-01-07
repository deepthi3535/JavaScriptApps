// proises logic in js
const movieRating = new Promise((resolve, reject) =>{
    let rating = 3.5;
    if(rating > 4){
      resolve("good Movie");
    }
    else{
      reject("Boss! waste of our time");
    }
})
// call promises
movieRating.then((result) => {
  console.log(result);
}).catch((result) => {
  console.log(result);
})