// let submit = $("#submit")

// submit.click(function(event){
//   event.preventDefault();

//   let name = $("#name").val();
//   // console.log("Name: " + name)
//   let email = $("#email").val();
//   // console.log("Email: " + email)
//   let password = $("#password").val();
//   // console.log("Password: " + password)
//   let confirmPassword = $("#confirmPassword").val();
//   // console.log("ConfirmPassword: " + confirmPassword)
//   let age = $("#age").val();
//   // console.log("Age: " + age)
//   let gender = $(".gender").val();
//   // console.log("Gender: " + gender)
//   let terms = $("#terms").is(":checked");
//   // console.log("Terms: " + terms)

//   let nameErrorMsg = $("#nameErrorMsg")
//   let emailErrorMsg = $("#emailErrorMsg")
//   let passwordErrorMsg = $("#passErrorMsg")
//   let passCErrorMsg = $("#passCErrorMsg")
//   let ageErrorMsg = $("#ageErrorMsg")
//   let termsErrorMsg = $("#termsErrorMsg")

//   let nameValidation = false;
//   let emailValidation = false;
//   let passwordValidation = false;
//   let cPasswordValidation = false;
//   let ageValidation = false;
//   let termsValidation = false;

//   if (name == "") {
//     nameErrorMsg.html("* Name cannot be empty!")
//     nameErrorMsg.css("display", "block")
//   } else if (!(name.length > 5)) {
//     nameErrorMsg.html("* Name must be longer than 5 letters!")
//     nameErrorMsg.css("display", "block")
//   } else {
//     console.log("Name Validated")
//     nameErrorMsg.css("display", "none")
//     nameValidation = true
//   }

//   if(email == "") {
//     emailErrorMsg.html("* Email cannot be empty!")
//     emailErrorMsg.css("display", "block")
//   } else if (!email.includes("@")) {
//     emailErrorMsg.html("* Email must include '@'!")
//     emailErrorMsg.css("display", "block")
//   } else if (!(email.length > 7)) {
//     emailErrorMsg.html("* Email must be longer than 7 characters!")
//     emailErrorMsg.css("display", "block")
//   } else if (!(email.includes(".com")) && !(email.includes(".ac.id"))) {
//     emailErrorMsg.html("* Email is not valid!")
//     emailErrorMsg.css("display", "block")
//   } else {
//     console.log("Email Validated")
//     emailErrorMsg.css("display", "none")
//     emailValidation = true
//   }

//   if (password == "") {
//     passwordErrorMsg.html("* Password cannot be empty!")
//     passwordErrorMsg.css("display", "block")
//   } else if (!(password.length > 7)) {
//     passwordErrorMsg.html("* Password must be longer than 7 characters!")
//     passwordErrorMsg.css("display", "block")
//   } else {
//     console.log("Password Validated")
//     passwordErrorMsg.css("display", "none")
//     passwordValidation = true
//   }

//   if (!(confirmPassword == password)) {
//     passCErrorMsg.html("* Passwords don't match!")
//     passCErrorMsg.css("display", "block")
//   } else {
//     console.log("Password validated")
//     passCErrorMsg.css("display", "none")
//     cPasswordValidation = true
//   }
  
//   if (age == "") {
//     ageErrorMsg.html("* Age cannot be empty!")
//     ageErrorMsg.css("display", "block")
//   } else if (!(age > 5)) {
//     ageErrorMsg.html("* Age must be older than 5!")
//     ageErrorMsg.css("display", "block")
//   } else if (!(age <= 99)) {
//     ageErrorMsg.html("* Age cannot be older than 99!")
//     ageErrorMsg.css("display", "block")
//   } else {
//     console.log("Age Validated")
//     ageErrorMsg.css("display", "none")
//     ageValidation = true
//   }

//   if (!(terms == true)) {
//     termsErrorMsg.html("* You must agree to the terms and conditions to continue!")
//     termsErrorMsg.css("display", "block")
//     termsErrorMsg.css("margin", "0px 0px 0px 5px")
//   } else {
//     console.log("Terms Validated")
//     termsErrorMsg.css("display", "none")
//     termsValidation = true
//   }

//   if (
//     nameValidation && emailValidation && passwordValidation && cPasswordValidation && cPasswordValidation && ageValidation && termsValidation
//   ) {
//     console.log("Redirected")
//     window.location.href = "Home.html"
//   }

// })