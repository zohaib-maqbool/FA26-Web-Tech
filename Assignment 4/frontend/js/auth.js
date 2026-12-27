// Read the saved account information from browser storage.
function readSavedUser() {
    // Convert the saved JSON text back into a JavaScript object.
    try {
        return JSON.parse(localStorage.getItem("savyUser")) || null;
    } catch (error) {
        // Return null if the stored value is damaged or is not valid JSON.
        return null;
    }
}

// Save the token and safe user details after successful registration or login.
function saveLoginSession(result) {
    // Save the signed token so protected API calls can authenticate the user.
    localStorage.setItem("savyToken", result.token);
    // Save only the user's public details, not their password or password hash.
    localStorage.setItem("savyUser", JSON.stringify(result.user));
}

// Remove the saved login information when the user logs out.
function clearLoginSession() {
    // Remove the signed token from browser storage.
    localStorage.removeItem("savyToken");
    // Remove the saved display name and email from browser storage.
    localStorage.removeItem("savyUser");
}

// Show a short message on the authentication page.
function showAuthMessage(message, isError) {
    // Find the message area used by both the login and register forms.
    const messageBox = document.getElementById("auth-message");
    // Stop when the current page does not contain an authentication form.
    if (!messageBox) return;
    // Display the server message as plain text rather than HTML.
    messageBox.textContent = message;
    // Use a CSS class to show errors in red and success messages in green.
    messageBox.className = isError ? "status-message error" : "status-message success";
}

// Update the account link in the shared website header.
function updateAccountLink() {
    // Find the account link if the current page contains one.
    const accountLink = document.getElementById("account-link");
    // Stop when the current page does not have the shared account link.
    if (!accountLink) return;
    // Read the token and public user details from browser storage.
    const token = localStorage.getItem("savyToken");
    const user = readSavedUser();
    // Show a logout link when both the token and user details exist.
    if (token && user) {
        // Use the user's first name as a small account greeting.
        accountLink.textContent = "HI, " + user.name.split(" ")[0] + " / LOGOUT";
        // Prevent navigation because clicking this link logs the user out.
        accountLink.href = "#logout";
        // Attach the logout behavior to the account link.
        accountLink.onclick = function (event) {
            // Stop the browser from navigating to the placeholder URL.
            event.preventDefault();
            // Remove the saved login information.
            clearLoginSession();
            // Refresh the account link so it shows the login option again.
            updateAccountLink();
            // Display a simple confirmation message.
            alert("You have been logged out.");
        };
    } else {
        // Show the login link when no active user is saved.
        accountLink.textContent = "LOGIN / REGISTER";
        // Direct the visitor to the login page.
        accountLink.href = "login.html";
        // Remove a previous logout click handler if the session ended.
        accountLink.onclick = null;
    }
}

// Decide where to go after login or registration.
function getNextPage() {
    // Read the optional next query string from the current URL.
    const requestedPage = new URLSearchParams(window.location.search).get("next");
    // Allow only the cart page as a redirect target for this assignment.
    return requestedPage === "cart.html" ? "cart.html" : "index.html";
}

// Send the new account details to the registration API.
async function submitRegistration(event) {
    // Stop the browser from reloading the page when the form is submitted.
    event.preventDefault();
    // Read and clean the values entered by the visitor.
    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    // Check the minimum values before sending the request to the server.
    if (!name || !email || password.length < 8) {
        showAuthMessage("Enter your name, a valid email, and a password of at least 8 characters.", true);
        return;
    }
    // Show feedback while the server creates the new account.
    showAuthMessage("Creating your account...", false);
    try {
        // Send the form values to the real Express registration endpoint.
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: name, email: email, password: password })
        });
        // Convert the JSON response into a JavaScript object.
        const result = await response.json();
        // Display the error returned by the API when registration fails.
        if (!response.ok) {
            showAuthMessage(result.message || "Registration failed.", true);
            return;
        }
        // Save the token and public user details returned by the server.
        saveLoginSession(result);
        // Show a success message before changing pages.
        showAuthMessage("Account created. Opening the store...", false);
        // Open the cart after registration when checkout sent the visitor here.
        window.location.href = getNextPage();
    } catch (error) {
        // Explain that the server may not be running or reachable.
        showAuthMessage("Could not contact the server. Start the backend and try again.", true);
    }
}

// Send the existing account credentials to the login API.
async function submitLogin(event) {
    // Stop the browser from reloading the page when the form is submitted.
    event.preventDefault();
    // Read and clean the login values entered by the visitor.
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    // Check that the visitor supplied both login fields.
    if (!email || !password) {
        showAuthMessage("Enter your email address and password.", true);
        return;
    }
    // Show feedback while the server checks the account credentials.
    showAuthMessage("Checking your account...", false);
    try {
        // Send the login values to the real Express login endpoint.
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, password: password })
        });
        // Convert the JSON response into a JavaScript object.
        const result = await response.json();
        // Display the error returned by the API when login fails.
        if (!response.ok) {
            showAuthMessage(result.message || "Login failed.", true);
            return;
        }
        // Save the token and public user details returned by the server.
        saveLoginSession(result);
        // Open the cart after login when checkout sent the visitor here.
        window.location.href = getNextPage();
    } catch (error) {
        // Explain that the backend may not be running or reachable.
        showAuthMessage("Could not contact the server. Start the backend and try again.", true);
    }
}

// Run shared authentication setup after the page has finished loading.
document.addEventListener("DOMContentLoaded", function () {
    // Update the account link on pages that include the shared header.
    updateAccountLink();
    // Find the registration form if the current page is register.html.
    const registerForm = document.getElementById("register-form");
    // Attach the registration handler when that form exists.
    if (registerForm) registerForm.addEventListener("submit", submitRegistration);
    // Find the login form if the current page is login.html.
    const loginForm = document.getElementById("login-form");
    // Attach the login handler when that form exists.
    if (loginForm) loginForm.addEventListener("submit", submitLogin);
    // Keep the checkout return address when a visitor switches between auth pages.
    const nextPage = new URLSearchParams(window.location.search).get("next");
    // Find the link that changes from login to registration or back.
    const authSwitchLink = document.querySelector(".auth-switch a");
    // Add the cart return address only when it is the allowed redirect target.
    if (nextPage === "cart.html" && authSwitchLink) {
        authSwitchLink.href += "?next=cart.html";
    }
});
