// bind method
const movieInfo = {
  movieDetails : function() {
    return this.heroname + "  " + this.villanname;
  }
}
const pushpa = {
  heroname  : "Allu Arjun",
  villanname : "Fahadh Faasil"
}
const res = movieInfo.movieDetails.bind(pushpa);
console.log(res());