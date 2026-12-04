
// =====================================
// THE NAIL ATELIER
// JAVASCRIPT
// =====================================

console.log("The Nail Atelier website loaded successfully!");

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


/* =====================================
   INTERACTIVE NAIL COLOUR STUDIO
===================================== */

// DEFAULT SELECTIONS

let selectedNailColour = "#9C394C";
let selectedColourName = "Classic Burgundy";
let selectedNailShape = "Almond";

const nailDisplay = document.getElementById("nailDisplay");
const selectedColourText = document.getElementById("selectedColour");
const selectedShapeText = document.getElementById("selectedShape");

const summaryColour = document.getElementById("summaryColour");
const summaryShape = document.getElementById("summaryShape");

const colourSwatches = document.querySelectorAll(".colour-swatch");
const shapeButtons = document.querySelectorAll(".shape-btn");
const nailPolishes = document.querySelectorAll(".nail-polish");

// CHANGE NAIL COLOUR

colourSwatches.forEach(function (swatch) {

    swatch.addEventListener("click", function () {

        selectedNailColour = swatch.dataset.colour;
        selectedColourName = swatch.dataset.name;

        // Update all five nail previews

        nailPolishes.forEach(function (nail) {
            nail.style.background = selectedNailColour;
        });

        // Update selected colour text

        selectedColourText.textContent = selectedColourName;
        summaryColour.textContent = selectedColourName;

        // Update active swatch

        colourSwatches.forEach(function (item) {
            item.classList.remove("active");
        });

        swatch.classList.add("active");

    });

});

// CHANGE NAIL SHAPE

shapeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedNailShape = button.dataset.shape;

        // Remove previous shape

        nailDisplay.classList.remove(
            "shape-almond",
            "shape-square",
            "shape-coffin",
            "shape-oval"
        );

        // Apply new shape

        nailDisplay.classList.add("shape-" + selectedNailShape);

        // Update shape information

        const shapeName = selectedNailShape.charAt(0).toUpperCase()
            + selectedNailShape.slice(1);

        selectedShapeText.textContent = shapeName;
        summaryShape.textContent = shapeName;

        // Update active button

        shapeButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

    });

});

// WHATSAPP BOOKING

const bookDesign = document.getElementById("bookDesign");

// REPLACE WITH THE SALON'S REAL WHATSAPP NUMBER
const salonWhatsAppNumber = "27000000000";

bookDesign.addEventListener("click", function (event) {

    event.preventDefault();

    const message =
        "Hello The Nail Atelier! I would like to enquire about booking a manicure.\n\n" +
        "My chosen nail colour: " + selectedColourName + "\n" +
        "My chosen nail shape: " + selectedNailShape + "\n\n" +
        "Please let me know your available appointments.";

    const whatsappURL =
        "https://wa.me/" + salonWhatsAppNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});

console.log("Nail Colour Studio loaded successfully!");


// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});
