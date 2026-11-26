
// MENU NAVIGASI
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});

// MENUTUP MENU SETELAH DIKLIK
const menuLinks = document.querySelectorAll(".nav-menu a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });
});

// FORM CONTACT
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const pesan = document.getElementById("pesan").value;

    alert(
        "Terima kasih " + nama +
        "! Formulir berhasil diisi.\n\n" +
        "Email: " + email +
        "\nPesan: " + pesan
    );

    contactForm.reset();
});
