function handleCredentialResponse(response) {
  const credential = response.credential;

  fetch("/api/auth/google", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ credential: credential }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Успішний вхід:", data);
      window.location.href = "/dashboard";
    })
    .catch((error) => {
      console.error("Помилка:", error);
    });
}

//==========================================

//Validation

const loginForm = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const buttonEye = document.querySelector(".button-eye");
const formErrorEmail = document.querySelector(".form-error__email");
const formErrorPassword = document.querySelector(".form-error__password");

const addActive = (el) => el.classList.add("active");
const removeActive = (el) => el.classList.remove("active");

email.addEventListener("focus", () => addActive(email));
email.addEventListener("blur", () => removeActive(email));
password.addEventListener("focus", () => addActive(password));
password.addEventListener("blur", () => removeActive(password));

buttonEye.addEventListener("click", () => {
  const iconEye = document.querySelector(".icon-eye");

  if (password.type === "password") {
    password.type = "text";

    iconEye.src = "../img/icons/open eye.svg";
    iconEye.alt = "Hide eye";
  } else {
    password.type = "password";

    iconEye.src = "../img/icons/close eye.svg";
    iconEye.alt = "Close eye";
  }
});

// Validation form

const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

email.addEventListener("blur", () => {
  if (!regex.test(email.value.trim())) {
    formErrorEmail.textContent = "Введите корректную почту";
  } else {
    formErrorEmail.textContent = "";
  }
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();
  const confirmPasswordValue = confirmPassword.value.trim();

  let isValid = true;

  if (!regex.test(emailValue)) {
    formErrorEmail.textContent = "Введите корректную почту";
    formErrorEmail.style.padding = "100px 0px";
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

  if (isValid) {
    email.value = "";
    password.value = "";
  }
});
