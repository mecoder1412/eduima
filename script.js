// Views
const signUpView = document.getElementById("signUpView");
const signInView = document.getElementById("signInView");
const welcomeView = document.getElementById("welcomeView");

// Messages
const signUpMessage = document.getElementById("signUpMessage");
const signInMessage = document.getElementById("signInMessage");

// Buttons
const signUpBtn = document.getElementById("signUpBtn");
const signInBtn = document.getElementById("signInBtn");
const goToSignIn = document.getElementById("goToSignIn");
const goToSignUp = document.getElementById("goToSignUp");
const logoutBtn = document.getElementById("logoutBtn");

// Navbar buttons
const navbarLogin = document.getElementById("navbarLogin");
const navbarSignOut = document.getElementById("navbarSignOut");

// Inputs
const signupUsername = document.getElementById("signupUsername");
const signupPIN = document.getElementById("signupPIN");
const signinUsername = document.getElementById("signinUsername");
const signinPIN = document.getElementById("signinPIN");

// Welcome
const welcomeUsername = document.getElementById("welcomeUsername");

// Check login state on page load
window.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
        // If user is logged in
        showNavbarLoggedIn();
        if (welcomeUsername) welcomeUsername.textContent = loggedInUser;
        switchView("welcome");
    } else {
        // If no user logged in
        showNavbarLoggedOut();
        switchView("signUp");
    }

    // CORRECTED: Remove click listener; navbar link points to signout.html
    // No JS needed here for logout, signout.html will handle removing loggedInUser
    if (navbarSignOut) {
        navbarSignOut.href = "signout.html"; // ensure it points to your signout page
    }
});

// Switch views buttons
if (goToSignIn) goToSignIn.addEventListener("click", () => switchView("signIn"));
if (goToSignUp) goToSignUp.addEventListener("click", () => switchView("signUp"));

// Logout button
if (logoutBtn) logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    showNavbarLoggedOut();
    switchView("signUp");
    if (signinUsername) signinUsername.value = "";
    if (signinPIN) signinPIN.value = "";
});

// Sign Up logic
if (signUpBtn) signUpBtn.addEventListener("click", () => {
    const username = signupUsername.value.trim();
    const pin = signupPIN.value.trim();

    if (!username || !pin) {
        showMessage(signUpMessage, "error", "Please enter both username and PIN.");
        return;
    }

    if (localStorage.getItem(username)) {
        showMessage(signUpMessage, "error", "Username already exists. Choose another.");
        return;
    }

    localStorage.setItem(username, pin);
    showMessage(signUpMessage, "success", "Account created! You can now sign in.");
    signupUsername.value = "";
    signupPIN.value = "";
});

// Sign In logic
if (signInBtn) signInBtn.addEventListener("click", () => {
    const username = signinUsername.value.trim();
    const pin = signinPIN.value.trim();

    if (!username || !pin) {
        showMessage(signInMessage, "error", "Please enter both username and PIN.");
        return;
    }

    const storedPIN = localStorage.getItem(username);

    if (storedPIN && storedPIN === pin) {
        localStorage.setItem("loggedInUser", username); // Set login state
        if (welcomeUsername) welcomeUsername.textContent = username;
        showNavbarLoggedIn();
        switchView("welcome");
        updateNavbar();
    } else {
        showMessage(signInMessage, "error", "Username or PIN not found. Please sign up.");
        switchView("signUp");
    }

    if (signinUsername) signinUsername.value = "";
    if (signinPIN) signinPIN.value = "";
});

// Utility functions
function switchView(view) {
    if (signUpView) signUpView.classList.remove("active");
    if (signInView) signInView.classList.remove("active");
    if (welcomeView) welcomeView.classList.remove("active");

    if (view === "signUp" && signUpView) signUpView.classList.add("active");
    if (view === "signIn" && signInView) signInView.classList.add("active");
    if (view === "welcome" && welcomeView) welcomeView.classList.add("active");

    // Clear messages
    if (signUpMessage) signUpMessage.style.display = "none";
    if (signInMessage) signInMessage.style.display = "none";
}

function showMessage(element, type, text) {
    if (element) {
        element.className = `message-box ${type}`;
        element.textContent = text;
        element.style.display = "block";
    }
}

// Navbar state functions
function showNavbarLoggedIn() {
    if (navbarLogin) navbarLogin.style.display = "none";
    if (navbarSignOut) navbarSignOut.style.display = "inline-block";
}

function showNavbarLoggedOut() {
    if (navbarLogin) navbarLogin.style.display = "inline-block";
    if (navbarSignOut) navbarSignOut.style.display = "none";
}

// Function to update navbar based on login state
function updateNavbar() {
    if (!navbarSignOut) return;
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
        navbarSignOut.style.display = "inline-block"; // show sign out
        navbarSignOut.href = "signout.html"; // ensure it points to signout page
    } else {
        navbarSignOut.style.display = "none"; // hide sign out
    }
}

// Call it when the page loads
window.addEventListener("load", updateNavbar);

// Update on sign in (already covered above)
// Update on logout (already covered above)
window.addEventListener("DOMContentLoaded", () => {
    // 1. ALWAYS check the navbar first
    const loggedInUser = localStorage.getItem("loggedInUser");
    const signOutLink = document.getElementById("navbarSignOut");

    if (signOutLink) {
        if (loggedInUser) {
            signOutLink.style.display = "inline-block";
            console.log("User detected: Showing Sign Out");
        } else {
            signOutLink.style.display = "none";
            console.log("No user: Hiding Sign Out");
        }
    }

    // 2. Wrap the login-page-specific code in a safety check
    try {
        const welcomeUsername = document.getElementById("welcomeUsername");
        if (loggedInUser && welcomeUsername) {
            welcomeUsername.textContent = loggedInUser;
            // Only call switchView if the function and views exist
            if (typeof switchView === "function" && document.getElementById("welcomeView")) {
                switchView("welcome");
            }
        }
    } catch (error) {
        console.log("Not on the login page; skipping login view logic.");
    }
});