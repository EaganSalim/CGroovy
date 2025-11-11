const submit = document.getElementById("submit");

submit.addEventListener("click", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  // console.log("Name: " + name)
  const email = document.getElementById("email").value;
  // console.log("Email: " + email)
  const password = document.getElementById("password").value;
  // console.log("Password: " + password)
  const confirmPassword = document.getElementById("confirmPassword").value;
  // console.log("ConfirmPassword: " + confirmPassword)
  const age = document.getElementById("age").value;
  // console.log("Age: " + age)
  const gender = document.querySelectorAll(".gender");
  // console.log("Gender: " gender)
  const terms = document.getElementById("terms").checked;
  // console.log("Terms: " + terms)

  const nameErrorMsg = document.getElementById("nameErrorMsg");
  const emailErrorMsg = document.getElementById("emailErrorMsg");
  const passwordErrorMsg = document.getElementById("passErrorMsg");
  const passCErrorMsg = document.getElementById("passCErrorMsg");
  const ageErrorMsg = document.getElementById("ageErrorMsg");
  const termsErrorMsg = document.getElementById("termsErrorMsg");

  let nameValidation = false;
  let emailValidation = false;
  let passwordValidation = false;
  let cPasswordValidation = false;
  let ageValidation = false;
  let termsValidation = false;

  if (name === "") {
    nameErrorMsg.innerHTML = "* Name cannot be empty!";
    nameErrorMsg.style.display = "block";
  } else if (!(name.length > 5)) {
    nameErrorMsg.innerHTML = "* Name must be longer than 5 letters!";
    nameErrorMsg.style.display = "block";
  } else {
    console.log("Name Validated");
    nameErrorMsg.style.display = "none";
    nameValidation = true;
  }

  if(email === "") {
    emailErrorMsg.innerHTML = "* Email cannot be empty!";
    emailErrorMsg.style.display = "block";
  } else if (!email.includes("@")) {
    emailErrorMsg.innerHTML = "* Email must include '@'!";
    emailErrorMsg.style.display = "block";
  } else if (!(email.length > 7)) {
    emailErrorMsg.innerHTML = "* Email must be longer than 7 characters!";
    emailErrorMsg.style.display = "block";
  } else if (!(email.includes(".com") || email.includes(".ac.id"))) {
    emailErrorMsg.innerHTML = "* Email is not valid!";
    emailErrorMsg.style.display = "block";
  } else {
    console.log("Email Validated");
    emailErrorMsg.style.display = "none";
    emailValidation = true;
  }

  if (password === "") {
    passwordErrorMsg.innerHTML = "* Password cannot be empty!";
    passwordErrorMsg.style.display = "block";
  } else if (!(password.length > 7)) {
    passwordErrorMsg.innerHTML = "* Password must be longer than 7 characters!";
    passwordErrorMsg.style.display = "block";
  } else {
    console.log("Password Validated");
    passwordErrorMsg.style.display = "none";
    passwordValidation = true;
  }

  if (confirmPassword !== password) {
    passCErrorMsg.innerHTML = "* Passwords don't match!";
    passCErrorMsg.style.display = "block";
  } else {
    console.log("Password validated");
    passCErrorMsg.style.display = "none";
    cPasswordValidation = true;
  }

  if (age === "") {
    ageErrorMsg.innerHTML = "* Age cannot be empty!";
    ageErrorMsg.style.display = "block";
  } else if (!(age > 5)) {
    ageErrorMsg.innerHTML = "* Age must be older than 5!";
    ageErrorMsg.style.display = "block";
  } else if (!(age <= 99)) {
    ageErrorMsg.innerHTML = "* Age cannot be older than 99!";
    ageErrorMsg.style.display = "block";
  } else {
    console.log("Age Validated");
    ageErrorMsg.style.display = "none";
    ageValidation = true;
  }

  if (terms !== true) {
    termsErrorMsg.innerHTML = "* You must agree to the terms and conditions to continue!";
    termsErrorMsg.style.display = "block";
    termsErrorMsg.style.margin = "0px 0px 0px 5px";
  } else {
    console.log("Terms Validated");
    termsErrorMsg.style.display = "none";
    termsValidation = true;
  }

  if (
    nameValidation && emailValidation && passwordValidation && cPasswordValidation && ageValidation && termsValidation
  ) {
    console.log("Redirected");
    window.location.href = "Home.html";
  }
});
