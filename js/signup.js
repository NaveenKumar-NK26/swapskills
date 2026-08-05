const togglePassword = document.getElementById("togglePassword");

const password = document.getElementById("password");

togglePassword.addEventListener("click",function(){

    if(password.type==="password"){

        password.type="text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    }

    else{

        password.type="password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});

const signupForm = document.getElementById("signupForm");

const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const passwordValue = password.value;

    const confirmValue = confirmPassword.value;

    if (!fullName || !email || !passwordValue || !confirmValue) {

        showMessage("Please fill in all fields.", "error");

        return;

    }

    if (passwordValue.length < 6) {

        showMessage("Password must be at least 6 characters.", "error");

        return;

    }

    if (passwordValue !== confirmValue) {

        showMessage("Passwords do not match.", "error");

        return;

    }

    showMessage("Account created! Redirecting to login...", "success");

    setTimeout(function () {

        window.location.href = "login.html";

    }, 1200);

});

function showMessage(text, type) {

    formMessage.textContent = text;

    formMessage.className = "form-message " + type;

}

const toggleConfirm = document.getElementById("toggleConfirm");

const confirmPassword = document.getElementById("confirmPassword");

toggleConfirm.addEventListener("click",function(){

    if(confirmPassword.type==="password"){

        confirmPassword.type="text";

        toggleConfirm.classList.remove("fa-eye");

        toggleConfirm.classList.add("fa-eye-slash");

    }

    else{

        confirmPassword.type="password";

        toggleConfirm.classList.remove("fa-eye-slash");

        toggleConfirm.classList.add("fa-eye");

    }

});