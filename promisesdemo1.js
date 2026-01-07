const bubbleGame = new Promise((resolve, reject) => {
  let bubbleNumber = Math.floor(Math.random() * 10) + 1;
  console.log("Generated bubble nuber:",bubbleNumber);
  if (bubbleNumber >=5) {
    resolve("High score");
  }
  else {
    reject("Low score");
  }

  // call promises
});
bubbleGame
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });