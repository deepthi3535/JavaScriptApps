//this keyword
const empInfo = {
  eFirstname : "Raga Deepthi",
  eLastname  : "Taluri",
  fullName : function() {
    return this.eFirstname + " " + this.eLastname;
  }
}
console.log(empInfo.fullName());