let loginForm = document.getElementById("loginForm");
let emailError = document.getElementById("emailError");
let passError = document.getElementById("passError");

document.getElementById("email").addEventListener("input", function () {
    emailError.textContent = "";
});

document.getElementById("password").addEventListener("input", function () {
    passError.textContent = "";
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let isValid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "Enter a valid email";
        emailError.style.color = "#f87171";
        isValid = false;
    }

    if (!/^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(password)) {
        passError.textContent = "Password must be at least 6 characters with letters & numbers";
        passError.style.color = "#f87171";
        isValid = false;
    }

    if (!isValid) return;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let loggedInUser = users.find(
        (user) => user.email === email && user.password === password
    );

    if (loggedInUser) {
        localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
        alert("Login Successful");
        window.location.href = "expense.html";
    } else {
        alert("Invalid Email or Password");
    }
});