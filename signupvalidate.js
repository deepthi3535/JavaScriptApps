// signupvalidate.js

function validate() {

  let user_name = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let confirm_password = document.getElementById("cnfpass").value;
  let email = document.getElementById("email").value;

  let gender = document.querySelector('input[name="gender"]:checked');
  let mobile_no = document.getElementById("mobile").value;
  let dob = document.getElementById("dob").value;
  let address = document.getElementById("address").value;
  let qualification = document.getElementById("qualification").value;
  let skills = document.getElementById("skills").selectedOptions;
  let shift = document.querySelectorAll('input[name="shift"]:checked');
  let resume = document.querySelector('input[type="file"]').value;

  let passRegex = /^(?=.*[a-z])(?=.*[A-Z])/;
  let mobileRegex = /^[0-9]{10}$/;

  if (user_name === "") {
    alert("please enter username");
    return false;
  }

  if (password === "") {
    alert("please enter password");
    return false;
  }

  if (password.length < 8 || password.length > 12) {
    alert("password must be 8 to 12 characters");
    return false;
  }

  if (!passRegex.test(password)) {
    alert("password must contain uppercase and lowercase letters");
    return false;
  }

  if (confirm_password !== password) {
    alert("password not matched");
    return false;
  }

  if (email === "") {
    alert("please enter email");
    return false;
  }

  if (!email.includes(".com")) {
    alert("enter valid email");
    return false;
  }

  if (!gender) {
    alert("please select gender");
    return false;
  }

  if (!mobileRegex.test(mobile_no)) {
    alert("mobile number must be 10 digits");
    return false;
  }

  if (dob === "") {
    alert("please select date of birth");
    return false;
  }

  if (address === "") {
    alert("please enter address");
    return false;
  }

  if (qualification === "") {
    alert("please select qualification");
    return false;
  }

  if (skills.length === 0) {
    alert("please select at least one skill");
    return false;
  }

  if (shift.length === 0) {
    alert("please select preferred shift");
    return false;
  }

  if (resume === "") {
    alert("please upload resume");
    return false;
  }

  return true;
}
function togglePassword() {
  let pass = document.getElementById("password");
  pass.type = (pass.type === "password") ? "text" : "password";
}
function togglePassword() {
  let pass = document.getElementById("cnfpass");
  pass.type = (pass.type === "password") ? "text" : "password";
}

