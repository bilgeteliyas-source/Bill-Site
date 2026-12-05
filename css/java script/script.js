
                        // =================================
                           // 1. MOBILE NAVIGATION MENU
                        // =================================

// Get the menu button from HTML

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Create mobile sidebar backdrop
const backdrop = document.createElement("div");
backdrop.className = "nav-backdrop";
document.body.appendChild(backdrop);

if (menuToggle && navLinks) {

    // Open and close the mobile sidebar
    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");
        backdrop.classList.toggle("active");

        // Change hamburger icon
        if (navLinks.classList.contains("active")) {
            menuToggle.textContent = "✕";
            // Prevent body scroll when sidebar is open
            document.body.style.overflow = "hidden";
        } else {
            menuToggle.textContent = "☰";
            document.body.style.overflow = "";
        }

    });

    // Close sidebar when clicking backdrop
    backdrop.addEventListener("click", function() {
        navLinks.classList.remove("active");
        backdrop.classList.remove("active");
        menuToggle.textContent = "☰";
        document.body.style.overflow = "";
    });

    // Close sidebar after clicking a link
    const links = navLinks.querySelectorAll("a");

    links.forEach(function(link) {

        link.addEventListener("click", function() {
            navLinks.classList.remove("active");
            backdrop.classList.remove("active");
            menuToggle.textContent = "☰";
            document.body.style.overflow = "";
        });

    });

}




                            // =================================
                                // 2. CONTACT FORM VALIDATION
                            // =================================

// Get the contact form
const contactForm = document.getElementById("contactForm");

// Get the feedback message element
const formMessage = document.getElementById("formMessage");

// Check if the contact form exists
if (contactForm && formMessage) {

    // Listen for form submission
    contactForm.addEventListener("submit", function(event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get values from the form
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Check for empty fields
        if (name === "" || email === "" || subject === "" || message === "") {

            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";

        }

        // Check email format
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "red";

        }

        // If all fields are valid
        else {

            formMessage.textContent = "Your form is valid! Message sending is not connected yet.";
            formMessage.style.color = "#8b5cf6";

            contactForm.reset();

        }

    });

}
