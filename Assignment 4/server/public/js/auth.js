function readSavedUser() {
    try {
        return JSON.parse(localStorage.getItem("savyUser")) || null;
    } catch (error) {
        return null;
    }
}

function saveLoginSession(result) {
    localStorage.setItem("savyToken", result.token);
    localStorage.setItem("savyUser", JSON.stringify(result.user));
}

function clearLoginSession() {
    localStorage.removeItem("savyToken");
    localStorage.removeItem("savyUser");
}

function showAuthMessage(message, isError) {
    const messageBox = document.getElementById("auth-message");
    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.className = isError
        ? "status-message error"
        : "status-message success";
}

function updateAccountLink() {
    const accountLink = document.getElementById("account-link");
    if (!accountLink) return;

    const token = localStorage.getItem("savyToken");
    const user = readSavedUser();

    if (token && user) {
        accountLink.textContent = "HI, " + user.name.split(" ")[0] + " / LOGOUT";
        accountLink.href = "#logout";

        accountLink.onclick = function (event) {
            event.preventDefault();
            clearLoginSession();
            updateAccountLink();
            alert("You have been logged out.");
        };
    } else {
        accountLink.textContent = "LOGIN / REGISTER";
        accountLink.href = "/login";
        accountLink.onclick = null;
    }
}

function getNextPage() {
    const requestedPage = new URLSearchParams(window.location.search).get("next");
    return requestedPage === "/cart" ? "/cart" : "/";
}

async function submitRegistration(event) {
    event.preventDefault();

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;

    if (!name || !email || password.length < 8) {
        showAuthMessage("Enter your name, a valid email, and a password of at least 8 characters.", true);
        return;
    }

    showAuthMessage("Creating your account...", false);

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            showAuthMessage(result.message || "Registration failed.", true);
            return;
        }

        saveLoginSession(result);
        showAuthMessage("Account created. Opening the store...", false);
        window.location.href = getNextPage();
    } catch (error) {
        showAuthMessage("Could not contact the server. Start the backend and try again.", true);
    }
}

async function submitLogin(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    if (!email || !password) {
        showAuthMessage("Enter your email address and password.", true);
        return;
    }

    showAuthMessage("Checking your account...", false);

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            showAuthMessage(result.message || "Login failed.", true);
            return;
        }

        saveLoginSession(result);
        window.location.href = getNextPage();
    } catch (error) {
        showAuthMessage("Could not contact the server. Start the backend and try again.", true);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    updateAccountLink();

    const registerForm = document.getElementById("register-form");

    if (registerForm) {
        registerForm.addEventListener("submit", submitRegistration);
    }

    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", submitLogin);
    }

    const nextPage = new URLSearchParams(window.location.search).get("next");
    const authSwitchLink = document.querySelector(".auth-switch a");

    if (nextPage === "/cart" && authSwitchLink) {
        authSwitchLink.href += "?next=%2Fcart";
    }
});
