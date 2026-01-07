// call method
const pInfo = {
  pDetails : function(rating, price) {
    return this.pId + "  " + this.pName + "   " + rating + "  " + price;
  }
}
const product = {
  pId   : "P101",
  pName : "Mobile"
}
console.log(pInfo.pDetails.call(product, 4.5, 20000));    
