// Mobile Navigation Menu

const menuIcon = document.getElementById("menuIcon");

const navLinks = document.getElementById("navLinks");


// Open and Close Menu

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close Menu After Clicking Navigation Links

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// Automatic Current Year in Footer

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// Welcome Message in Console

console.log("Welcome to Riza Fathima's Personal Portfolio!");


// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});