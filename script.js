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

// Inputs
const signupUsername = document.getElementById("signupUsername");
const signupPIN = document.getElementById("signupPIN");
const signinUsername = document.getElementById("signinUsername");
const signinPIN = document.getElementById("signinPIN");

// Welcome
const welcomeUsername = document.getElementById("welcomeUsername");

// Switch views
goToSignIn.addEventListener("click", () => switchView("signIn"));
goToSignUp.addEventListener("click", () => switchView("signUp"));
logoutBtn.addEventListener("click", () => {
    switchView("signUp");
    signinUsername.value = "";
    signinPIN.value = "";
});

// Sign Up logic
signUpBtn.addEventListener("click", () => {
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
signInBtn.addEventListener("click", () => {
    const username = signinUsername.value.trim();
    const pin = signinPIN.value.trim();

    if (!username || !pin) {
        showMessage(signInMessage, "error", "Please enter both username and PIN.");
        return;
    }

    const storedPIN = localStorage.getItem(username);

    if (storedPIN && storedPIN === pin) {
        welcomeUsername.textContent = username;
        switchView("welcome");
    } else {
        showMessage(signInMessage, "error", "Username or PIN not found. Please sign up.");
        switchView("signUp");
    }

    signinUsername.value = "";
    signinPIN.value = "";
});

// Utility functions
function switchView(view) {
    signUpView.classList.remove("active");
    signInView.classList.remove("active");
    welcomeView.classList.remove("active");

    if (view === "signUp") signUpView.classList.add("active");
    if (view === "signIn") signInView.classList.add("active");
    if (view === "welcome") welcomeView.classList.add("active");

    // Clear messages
    signUpMessage.style.display = "none";
    signInMessage.style.display = "none";
}

function showMessage(element, type, text) {
    element.className = `message-box ${type}`;
    element.textContent = text;
}
