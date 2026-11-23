
/* Feature 1: Display current year */

document.addEventListener("DOMContentLoaded", function () {

    var yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});


/* Feature 2: Open and close navigation menu */

function toggleMenu() {

    var nav = document.getElementById("mainNav");

    var button = document.querySelector(".menu-toggle");

    nav.classList.toggle("show");

    button.setAttribute(
        "aria-expanded",
        nav.classList.contains("show") ? "true" : "false"
    );

}


/* Feature 3: Show and hide project details */

function toggleDetails(elementId, button) {

    var details = document.getElementById(elementId);

    details.hidden = !details.hidden;
    button.setAttribute("aria-expanded", details.hidden ? "false" : "true");

    if (details.hidden) {
        button.textContent = "Show project details +";
    } else {
        button.textContent = "Hide project details -";
    }

}


/* Feature 4 and 5: Validate contact form and display message */

function handleContactForm(event) {

    event.preventDefault();

    var name = document.getElementById("visitorName").value.trim();

    var email = document.getElementById("visitorEmail").value.trim();

    var topic = document.getElementById("messageTopic").value;

    var message = document.getElementById("visitorMessage").value.trim();

    var result = document.getElementById("formResult");


    if (!name || !email || !topic || !message) {

        result.style.color = "red";

        result.textContent = "Please complete all fields.";

        return;
    }


    if (!email.includes("@") || !email.includes(".")) {

        result.style.color = "red";

        result.textContent = "Please enter a valid email address.";

        return;
    }


    result.style.color = "green";

    result.textContent =
        "Thank you, " + name +
        ". Your message about " + topic +
        " has been recorded.";

    event.target.reset();

}
