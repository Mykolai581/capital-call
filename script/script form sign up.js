// Validation form

const signupForm = document.getElementById("signup-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const formErrorEmail = document.querySelector(".form-error__email");
const formErrorPassword = document.querySelector(".form-error__password");
const formErrorConfirmPassword = document.querySelector(
  ".form-error__confirmPassword"
);

const addActive = (el) => el.classList.add("active");
const removeActive = (el) => el.classList.remove("active");

email.addEventListener("focus", () => addActive(email));
email.addEventListener("blur", () => removeActive(email));

password.addEventListener("focus", () => addActive(password));
password.addEventListener("blur", () => removeActive(password));

confirmPassword.addEventListener("focus", () => addActive(confirmPassword));
confirmPassword.addEventListener("blur", () => removeActive(confirmPassword));

const buttonEyes = document.querySelectorAll(".button-eye");

buttonEyes.forEach((buttonEye) => {
  buttonEye.addEventListener("click", () => {
    const formPassword = buttonEye.closest(".form-password");
    const passwordInput = formPassword.querySelector("input");

    const iconEye = buttonEye.querySelector(".icon-eye");

    if (passwordInput.type === "password") {
      passwordInput.type = "text";

      iconEye.src = "../img/icons/open eye.svg";
      iconEye.alt = "Open eye";
    } else {
      passwordInput.type = "password";

      iconEye.src = "../img/icons/close eye.svg";
      iconEye.alt = "Close eye";
    }
  });
});

const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

email.addEventListener("blur", () => {
  if (!regex.test(email.value.trim())) {
    formErrorEmail.textContent = "Введите корректную почту";
  } else {
    formErrorEmail.textContent = "";
  }
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();
  const confirmPasswordValue = confirmPassword.value.trim();

  let isValid = true;

  if (!regex.test(emailValue)) {
    formErrorEmail.textContent = "Введите корректную почту";
    isValid = false;
  } else {
    formErrorEmail.textContent = "";
  }

  if (passwordValue.length < 8) {
    formErrorPassword.textContent = "Пароль должен быть минимум 8 символов";
    isValid = false;
  } else {
    formErrorPassword.textContent = "";
  }

  if (passwordValue !== confirmPasswordValue) {
    formErrorConfirmPassword.textContent = "Пароли не совпадают";
    isValid = false;
  } else {
    formErrorConfirmPassword.textContent = "";
  }

  if (isValid) {
    email.value = "";
    password.value = "";
    confirmPassword.value = "";
  }
});
