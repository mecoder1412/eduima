// --- Selectors ---
const signUpView = document.getElementById("signUpView");
const signInView = document.getElementById("signInView");
const welcomeView = document.getElementById("welcomeView");
const signUpMessage = document.getElementById("signUpMessage");
const signInMessage = document.getElementById("signInMessage");
const signUpBtn = document.getElementById("signUpBtn");
const signInBtn = document.getElementById("signInBtn");
const goToSignIn = document.getElementById("goToSignIn");
const goToSignUp = document.getElementById("goToSignUp");
const logoutBtn = document.getElementById("logoutBtn");
const navbarSignOut = document.getElementById("navbarSignOut");
const signupUsername = document.getElementById("signupUsername");
const signupPIN = document.getElementById("signupPIN");
const signinUsername = document.getElementById("signinUsername");
const signinPIN = document.getElementById("signinPIN");
const welcomeUsername = document.getElementById("welcomeUsername");

// --- Helper Functions ---
function switchView(view) {
    if (signUpView) signUpView.classList.remove("active");
    if (signInView) signInView.classList.remove("active");
    if (welcomeView) welcomeView.classList.remove("active");

    const activeView = document.getElementById(view + "View");
    if (activeView) activeView.classList.add("active");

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

function updateNavbar() {
    const loggedInUser = localStorage.getItem("loggedInUser");
    const signOutLink = document.getElementById("navbarSignOut");
    if (signOutLink) {
        signOutLink.style.display = loggedInUser ? "inline-block" : "none";
    }
}

// --- Event Listeners & Logic ---

// Run this on every page load
window.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    // Update navbar visibility immediately
    updateNavbar();

    // Handle Login Page Views (only if they exist on the current page)
    if (loggedInUser) {
        if (welcomeUsername) welcomeUsername.textContent = loggedInUser;
        if (welcomeView) switchView("welcome");
    } else {
        if (signUpView) switchView("signUp");
    }
});

// Navigation between Sign In/Sign Up
if (goToSignIn) goToSignIn.addEventListener("click", () => switchView("signIn"));
if (goToSignUp) goToSignUp.addEventListener("click", () => switchView("signUp"));

// Sign Up Logic
if (signUpBtn) signUpBtn.addEventListener("click", () => {
    const username = signupUsername.value.trim();
    const pin = signupPIN.value.trim();

    if (!username || !pin) {
        showMessage(signUpMessage, "error", "Please enter both username and PIN.");
        return;
    }
    if (localStorage.getItem(username)) {
        showMessage(signUpMessage, "error", "Username already exists.");
        return;
    }

    localStorage.setItem(username, pin);
    showMessage(signUpMessage, "success", "Account created! You can now sign in.");
    signupUsername.value = "";
    signupPIN.value = "";
});

// Sign In Logic
if (signInBtn) signInBtn.addEventListener("click", () => {
    const username = signinUsername.value.trim();
    const pin = signinPIN.value.trim();
    const storedPIN = localStorage.getItem(username);

    if (storedPIN && storedPIN === pin) {
        localStorage.setItem("loggedInUser", username); // Set session
        updateNavbar();

        if (welcomeView) {
            if (welcomeUsername) welcomeUsername.textContent = username;
            switchView("welcome");
        } else {
            window.location.href = "home.html";
        }
    } else {
        showMessage(signInMessage, "error", "Invalid Username or PIN.");
    }
});

// Home page Logout button (if applicable)
if (logoutBtn) logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    updateNavbar();
    switchView("signUp");
});