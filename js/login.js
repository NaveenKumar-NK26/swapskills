const togglePassword = document.getElementById("togglePassword");

const password = document.getElementById("password");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    }

    else {

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});

const loginForm = document.getElementById("loginForm");

const formMessage = document.getElementById("formMessage");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const passwordValue = password.value;

    if (!email || !passwordValue) {

        showMessage("Please enter your email and password.", "error");

        return;

    }

    showMessage("Login successful! Redirecting...", "success");

    setTimeout(function () {

        window.location.href = "index.html";

    }, 1200);

});

function showMessage(text, type) {

    formMessage.textContent = text;

    formMessage.className = "form-message " + type;

}