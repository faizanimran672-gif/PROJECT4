const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");


function showError(input, message) {
  const box = input.parentElement;
  box.className = "input-box error";
  const small = box.querySelector("small");
  small.innerText = message;
}


function showSuccess(input) {
  const box = input.parentElement;
  box.className = "input-box success";
  const small = box.querySelector("small");
  small.innerText = "";
}


function isValidEmail(emailValue) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
}


function validateInputs() {
  const nameValue = name.value.trim();
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();
  const confirmValue = confirmPassword.value.trim();

  let valid = true;

  if (nameValue === "") {
    showError(name, "Name is required");
    valid = false;
  } else {
    showSuccess(name);
  }

  if (emailValue === "") {
    showError(email, "Email is required");
    valid = false;
  } else if (!isValidEmail(emailValue)) {
    showError(email, "Invalid email format");
    valid = false;
  } else {
    showSuccess(email);
  }

  if (passwordValue === "") {
    showError(password, "Password is required");
    valid = false;
  } else if (passwordValue.length < 6) {
    showError(password, "Password must be at least 6 characters");
    valid = false;
  } else {
    showSuccess(password);
  }

  if (confirmValue === "") {
    showError(confirmPassword, "Confirm your password");
    valid = false;
  } else if (confirmValue !== passwordValue) {
    showError(confirmPassword, "Passwords do not match");
    valid = false;
  } else {
    showSuccess(confirmPassword);
  }

  return valid;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (validateInputs()) {
    alert("Form submitted successfully!");
    form.reset();

    document.querySelectorAll(".input-box").forEach(box => {
      box.className = "input-box";
    });
  }
});