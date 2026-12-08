
// ======================================
// K-TRINE APARTMENTS - WEBSITE JAVASCRIPT
// ======================================

// APARTMENT INFORMATION
const apartments = [
  {
    title: "4-Bedroom Luxury Duplex",
    location: "GRA Ikeja, Lagos",
    description: "Experience spacious luxury in this beautifully designed duplex. Enjoy elegant interiors, comfortable living spaces and a relaxing atmosphere.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "2-Bedroom Luxury Apartment",
    location: "Aguda, Surulere",
    description: "A beautiful two-bedroom apartment designed for comfort, relaxation and privacy. Enjoy a stylish interior and welcoming atmosphere.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "2-Bedroom Shortlet",
    location: "Oslo Way, Lagos",
    description: "Discover modern apartment living with beautiful interiors and comfortable spaces for your next stay.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
  }
];

const WHATSAPP_NUMBER = "2349019178779";

// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");

  menuToggle.textContent = nav.classList.contains("open")
    ? "✕"
    : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// ======================================
// STICKY HEADER
// ======================================

const header = document.getElementById("header");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
  backTop.classList.toggle("show", window.scrollY > 400);
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ======================================
// AUTOMATIC COPYRIGHT YEAR
// ======================================

document.getElementById("year").textContent =
  new Date().getFullYear();

// ======================================
// APARTMENT FILTERING
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");
const apartmentCards = document.querySelectorAll(".apartment-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const filter = button.dataset.filter;

    apartmentCards.forEach(card => {
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });

  });
});

// ======================================
// FAVOURITE APARTMENTS
// ======================================

document.querySelectorAll(".favorite-btn").forEach(button => {

  button.addEventListener("click", () => {

    button.classList.toggle("active");

    button.textContent =
      button.classList.contains("active") ? "♥" : "♡";

  });

});

// ======================================
// APARTMENT DETAILS MODAL
// ======================================

const apartmentModal =
  document.getElementById("apartmentModal");

const modalClose =
  document.getElementById("modalClose");

const modalImage =
  document.getElementById("modalImage");

const modalTitle =
  document.getElementById("modalTitle");

const modalLocation =
  document.getElementById("modalLocation");

const modalDescription =
  document.getElementById("modalDescription");

const modalBook =
  document.getElementById("modalBook");

function openApartment(index) {

  const apartment = apartments[index];

  if (!apartment) return;

  modalImage.src = apartment.image;
  modalTitle.textContent = apartment.title;
  modalLocation.textContent = "📍 " + apartment.location;
  modalDescription.textContent = apartment.description;

  modalBook.onclick = (event) => {
    event.preventDefault();

    const message =
      `Hello K-Trine Apartments, I am interested in booking the ${apartment.title} at ${apartment.location}. Please provide availability and pricing.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  apartmentModal.classList.add("show");
  document.body.classList.add("no-scroll");

}

document.querySelectorAll(".view-btn").forEach(button => {

  button.addEventListener("click", () => {

    const index = Number(button.dataset.apartment);

    openApartment(index);

  });

});

function closeApartmentModal() {

  apartmentModal.classList.remove("show");
  document.body.classList.remove("no-scroll");

}

modalClose.addEventListener("click", closeApartmentModal);

apartmentModal.addEventListener("click", event => {

  if (event.target === apartmentModal) {
    closeApartmentModal();
  }

});

// ======================================
// GALLERY LIGHTBOX
// ======================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-img").forEach(image => {

  image.addEventListener("click", () => {

    lightboxImage.src = image.src;
    lightbox.classList.add("show");
    document.body.classList.add("no-scroll");

  });

});

function closeLightbox() {

  lightbox.classList.remove("show");
  document.body.classList.remove("no-scroll");

}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {
    closeLightbox();
  }

});

// ======================================
// KEYBOARD ESCAPE SUPPORT
// ======================================

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeApartmentModal();
    closeLightbox();

    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  }

});

// ======================================
// WHATSAPP BOOKING SEARCH
// ======================================

const bookingForm = document.getElementById("bookingForm");

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const guests = document.getElementById("guests");

// Prevent past check-in dates
const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

checkin.min = todayString;
checkout.min = todayString;

checkin.addEventListener("change", () => {

  checkout.min = checkin.value || todayString;

  if (checkout.value && checkout.value <= checkin.value) {
    checkout.value = "";
  }

});

bookingForm.addEventListener("submit", event => {

  event.preventDefault();

  if (!checkin.value || !checkout.value) {
    alert("Please select your check-in and check-out dates.");
    return;
  }

  if (checkout.value <= checkin.value) {
    alert("Check-out must be after check-in.");
    return;
  }

  const message =
    `Hello K-Trine Apartments! I would like to make a booking enquiry.\n\nCheck-in: ${checkin.value}\nCheck-out: ${checkout.value}\nGuests: ${guests.value}\n\nPlease confirm availability and pricing.`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

});

// ======================================
// SCROLL REVEAL ANIMATIONS
// ======================================

const revealElements = document.querySelectorAll(
  ".section-heading, .apartment-card, .gallery-img, .amenity, .about-image, .about-content, .why-card, .testimonial-card, .faq-list details, .final-cta"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.animate(
          [
            {
              opacity: 0,
              transform: "translateY(25px)"
            },
            {
              opacity: 1,
              transform: "translateY(0)"
            }
          ],
          {
            duration: 650,
            easing: "ease-out",
            fill: "both"
          }
        );

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

}

console.log("K-Trine Apartments website loaded successfully!");
