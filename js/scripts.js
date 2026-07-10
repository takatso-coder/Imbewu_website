const ADMIN_EMAIL = "admin@imbewu.com";
const ADMIN_PASSWORD = "Admin123!";

function isAdminSession() {
    return localStorage.getItem("imbewuAdminSession") === "true";
}

function setAdminSession(isAdmin) {
    localStorage.setItem("imbewuAdminSession", isAdmin ? "true" : "false");
}

function getAdminDashboardPath() {
    return window.location.pathname.includes("/pages/")
        ? "admin-dashboard.html"
        : "pages/admin-dashboard.html";
}

function getAccountPath() {
    return window.location.pathname.includes("/pages/")
        ? "../account.html"
        : "account.html";
}

function updateAdminLinks() {
    document.querySelectorAll('a[href*="admin-dashboard.html"]').forEach(link => {
        link.style.display = isAdminSession() ? "" : "none";
    });
}

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("show");
    });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    const isDashboardSidebarLink = link.closest('.sidebar-nav');

    if (isDashboardSidebarLink) {
        return;
    }

    link.addEventListener("click", e => {

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});

const loginBtn = document.querySelector("#loginBtn");
const registerBtn = document.querySelector("#registerBtn");

const loginForm = document.querySelector("#loginForm");
const registerForm = document.querySelector("#registerForm");

if (loginBtn && registerBtn) {

    registerForm.style.display = "none";

    loginBtn.onclick = () => {
        loginForm.style.display = "block";
        registerForm.style.display = "none";
    };

    registerBtn.onclick = () => {
        loginForm.style.display = "none";
        registerForm.style.display = "block";
    };

}

const search = document.querySelector("#search");
const businesses = document.querySelectorAll(".business");

if (search) {

    search.addEventListener("keyup", () => {

        const value = search.value.toLowerCase();

        businesses.forEach(card => {

            card.style.display =
                card.textContent.toLowerCase().includes(value)
                    ? "block"
                    : "none";

        });

    });

}

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", e => {

        e.preventDefault();

        alert("Thank you for contacting Imbewu. We'll get back to you soon.");

        contactForm.reset();

    });

}

const signup = document.querySelector("#registerForm");

if (signup) {

    signup.addEventListener("submit", function(e){

        e.preventDefault();

        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        const saPhoneRegex = /^0[6-8][0-9]{8}$/;

        if (!saPhoneRegex.test(phone)) {

            alert("Please enter a valid South African cellphone number (e.g. 0821234567).");
            return;

        }

        if (password !== confirmPassword) {

            alert("Passwords do not match.");
            return;

        }

        alert("Registration successful!");

        signup.reset();

        businessInfo.style.display = "none";

        window.location.href = "funder-dashboard.html";

    });

}

const signin = document.querySelector("#loginForm");

if (signin) {

    signin.addEventListener("submit", e => {

        e.preventDefault();

        const email = document.getElementById("login-email")?.value.trim().toLowerCase();
        const password = document.getElementById("login-password")?.value;

        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            setAdminSession(true);
            updateAdminLinks();
            alert("Admin login successful.");
            window.location.href = getAdminDashboardPath();
            return;
        }

        setAdminSession(false);
        updateAdminLinks();
        alert("Login successful!");
        signin.reset();
        window.location.href = "funder-dashboard.html";

    });

}

const topBtn = document.querySelector("#topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        topBtn.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    topBtn.onclick = () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

}

const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

if (window.location.pathname.includes("admin-dashboard.html")) {
    if (!isAdminSession()) {
        alert("Access denied. Only the admin can view this dashboard.");
        window.location.replace(getAccountPath());
    }
}

updateAdminLinks();

const role = document.getElementById("role");
const businessInfo = document.getElementById("businessInfo");

if(role){

    role.addEventListener("change", function(){

        if(this.value === "entrepreneur"){
            businessInfo.style.display = "block";
        }else{
            businessInfo.style.display = "none";
        }

    });

}



const password = document.getElementById("password");
const strength = document.getElementById("strength");

if (password && strength) {

    password.addEventListener("input", function () {

        const value = this.value;

        const hasLength = value.length >= 8;
        const hasUpper = /[A-Z]/.test(value);
        const hasLower = /[a-z]/.test(value);
        const hasNumber = /[0-9]/.test(value);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);

        
        document.getElementById("length").textContent =
            hasLength ? "✅ At least 8 characters" : "❌ At least 8 characters";

        document.getElementById("uppercase").textContent =
            hasUpper ? "✅ One uppercase letter" : "❌ One uppercase letter";

        document.getElementById("lowercase").textContent =
            hasLower ? "✅ One lowercase letter" : "❌ One lowercase letter";

        document.getElementById("number").textContent =
            hasNumber ? "✅ One number" : "❌ One number";

        document.getElementById("special").textContent =
            hasSpecial ? "✅ One special character" : "❌ One special character";

        

        let score = 0;

        if (hasLength) score++;
        if (hasUpper) score++;
        if (hasLower) score++;
        if (hasNumber) score++;
        if (hasSpecial) score++;

        if (value === "") {

            strength.textContent = "";

        }

        else if (score <= 2) {

            strength.textContent = "❌ Weak Password";
            strength.style.color = "#e63946";

        }

        else if (score <= 4) {

            strength.textContent = "⚠️ Medium Password";
            strength.style.color = "#F4C542";

        }

        else {

            strength.textContent = "✅ Strong Password";
            strength.style.color = "#00C389";

        }

    });

}

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function(e){

        e.preventDefault();

        alert("Password recovery will be available once authentication is connected.");

    });

}