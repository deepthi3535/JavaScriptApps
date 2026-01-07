// apply metho
const studentInfo = {
  sDetails : function(qualification, pNumber) {
    return this.rollNo + " " + this.sname + " " + qualification + " " + pNumber;
  }
}
const student = {
  rollNo : 45,
  sname : "Taluri Raga"
}
console.log(studentInfo.sDetails.apply(student, ["B.Tech", "9876543210"]));