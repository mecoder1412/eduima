// --------------------------
// REGISTRATION PAGE LOGIC (index.html)
// --------------------------
if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;
    let gender = document.querySelector("input[name='gender']:checked").value;

    // Save user info in localStorage
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    localStorage.setItem("userGender", gender);

    alert("Registration successful! Redirecting to Home Page...");
    window.location.href = "home.html"; // goes to homepage after register
  });
}

// --------------------------
// LOGIN PAGE LOGIC (login.html)
// --------------------------
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let savedEmail = localStorage.getItem("userEmail");
    let savedPassword = localStorage.getItem("userPassword");

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    // If no registration found
    if (!savedEmail || !savedPassword) {
      alert("You must register first before logging in.");
      window.location.href = "index.html"; // registration page is index now
      return;
    }

    // Correct login
    if (email === savedEmail && password === savedPassword) {
      alert("Login successful! Redirecting to Home Page...");
      window.location.href = "home.html";
    } else {
      alert("Incorrect email or password. Try again.");
    }
  });
}
// Pages that require registration/login
const protectedPages = ["home.html", "Physics.html", "Biology.html", "Chemistry.html"];

// Only run this check on protected pages
if (protectedPages.some(page => window.location.pathname.includes(page))) {
    let userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
        alert("You must register first!");
        window.location.href = "index.html"; // registration page
    }
}


