
// MOBILE MENU

function toggleMenu() {
    const navbar = document.getElementById("navbar");
    navbar.classList.toggle("show");
}

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = formData.get("name");
        const phone = formData.get("phone");
        const email = formData.get("email");
        const industry = formData.get("industry");
        const website = formData.get("website");
        const service = formData.get("service");
        const message = formData.get("message");

        const subject = encodeURIComponent(
            "New Enquiry - GARGI WEBIT"
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nPhone: " + phone +
            "\nEmail: " + email +
            "\nBusiness Category: " + industry +
            "\nWebsite Category: " + website +
            "\nService Required: " + service +
            "\nProject Details: " + message
        );

        // CHANGE THIS TO YOUR OFFICIAL EMAIL ADDRESS

        window.location.href =
            "mailto:your-email@example.com?subject=" +
            subject + "&body=" + body;

    });
}
