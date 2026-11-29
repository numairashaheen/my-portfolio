
// Update the footer year automatically
document.addEventListener("DOMContentLoaded", function () {
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            "© " + new Date().getFullYear() +
            " Numaira. All Rights Reserved.";
    }

    // Smooth navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener("click", function () {
            console.log("Navigation:", this.textContent);
        });
    });
});
