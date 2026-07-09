const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("show");
    });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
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

        // South African cellphone number validation
        const saPhoneRegex = /^0[6-8][0-9]{8}$/;

        if (!saPhoneRegex.test(phone)) {

            alert("Please enter a valid South African cellphone number (e.g. 0821234567).");
            return;

        }

        // Password validation
        if (password !== confirmPassword) {

            alert("Passwords do not match.");
            return;

        }

        alert("Registration successful!");

        signup.reset();

        businessInfo.style.display = "none";

    });

}

const signin = document.querySelector("#loginForm");

if (signin) {

    signin.addEventListener("submit", e => {

        e.preventDefault();

        alert("Login successful!");

        signin.reset();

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