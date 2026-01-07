// promises chaining
const bookTicket = () => {
  return new Promise((resolve, reject) => {
    resolve("Ticket Booked!");
  });
}
const popCorn = (msg) => {
  return new Promise((resolve,reject) => {
    resolve(msg + "Buy popCorn!");
  })
}
const cocaCola = (msg) => {
  return new Promise((resolve,reject) => {
    resolve(msg + "Buy CocaCola!");
  })
}
bookTicket().then((result) => {
  return popCorn(result);
}).then(result => {
  return cocaCola(result);
}).then(result => {
  console.log("wana to go movie " + result);
}).catch((error) => {
  console.log(error);
});