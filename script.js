// ================================
// JobConnect - JavaScript
// ================================


// ================================
// Search Button
// ================================

const searchButton = document.querySelector(".search-box button");

if (searchButton) {
    searchButton.addEventListener("click", function () {

        const job = document.querySelectorAll(".search-box input")[0].value.trim();
        const location = document.querySelectorAll(".search-box input")[1].value.trim();

        if (job === "" || location === "") {
            alert("Please enter Job Title and Location.");
        } else {
            window.location.href = "jobs.html";
        }

    });
}


// ================================
// Apply Now Buttons
// ================================

const applyButtons = document.querySelectorAll(".apply-btn");

applyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert("Application Submitted Successfully!");

    });

});


// ================================
// Login Form
// ================================

const loginForm = document.querySelector(".login-box form");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.querySelector(".login-box input[type='email']").value.trim();
        const password = document.querySelector(".login-box input[type='password']").value;

        const savedEmail = localStorage.getItem("userEmail");
        const savedPassword = localStorage.getItem("userPassword");

        if (email === savedEmail && password === savedPassword) {

            alert("Login Successful!");

            window.location.href = "index.html";

        } else {

            alert("Invalid Email or Password!");

        }

    });

}



// ================================
// Register Form
// ================================

const registerForm = document.querySelector(".register-box form");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.querySelectorAll(".register-box input")[0].value.trim();
        const email = document.querySelectorAll(".register-box input")[1].value.trim();
        const mobile = document.querySelectorAll(".register-box input")[2].value.trim();
        const password = document.querySelectorAll(".register-box input")[3].value;
        const confirmPassword = document.querySelectorAll(".register-box input")[4].value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Save user data
        localStorage.setItem("userName", name);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userMobile", mobile);
        localStorage.setItem("userPassword", password);

        alert("Registration Successful! Please Login.");

        window.location.href = "login.html";

    });

}


// ================================
// Contact Form
// ================================

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Message Sent Successfully!");

    });

}


// ================================
// Newsletter Form
// ================================

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Subscribed Successfully!");

    });

}
// ================================
// Logout
// ================================

const logoutButton = document.querySelector(".logout-btn");

if (logoutButton) {

    logoutButton.addEventListener("click", function () {

        localStorage.clear();

        alert("Logged Out Successfully!");

        window.location.href = "login.html";

    });

}