const WHATSAPP_NUMBER = "923555766687";

function openBooking(serviceName, details = {}) {
  const message = [
    "Hello Kamil Hussain!",
    "",
    "I would like to enquire about your service.",
    `Service: ${serviceName}`,
    `Name: ${details.name || ""}`,
    `Phone: ${details.phone || ""}`,
    `Location: ${details.location || ""}`,
    `Details: ${details.message || ""}`,
    "",
    "Please let me know about availability and pricing.",
    "Thank you!"
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  document.querySelectorAll(".book-service").forEach(button => {
    button.addEventListener("click", () => openBooking(button.dataset.service));
  });

  const searchForm = document.querySelector("#service-search");
  const searchInput = document.querySelector("#search-input");
  const cards = [...document.querySelectorAll(".service-card")];
  const empty = document.querySelector("#search-empty");
  function filterServices(query) {
    let visible = 0;
    cards.forEach(card => {
      const match = (card.dataset.service + " " + card.innerText).toLowerCase().includes(query.toLowerCase());
      card.hidden = !match;
      if (match) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
    const section = document.querySelector("#services");
    if (section && query) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", event => {
      event.preventDefault();
      filterServices(searchInput.value.trim());
    });
    searchInput.addEventListener("input", () => {
      if (!searchInput.value.trim()) filterServices("");
    });
  }

  const contactForm = document.querySelector("#whatsapp-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      openBooking(data.get("service") || "General enquiry", {
        name: data.get("name"), phone: data.get("phone"),
        location: data.get("location"), message: data.get("message")
      });
    });
  }
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});