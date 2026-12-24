// ================= COUNTDOWN TIMER =================

// Set your event date and time here
const eventDate = new Date("December 31, 2026 10:00:00").getTime();

const countdown = setInterval(function () {
  const now = new Date().getTime();

  const distance = eventDate - now;

  // Calculate time
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );

  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Display values
  document.getElementById("days").innerText = String(days).padStart(2, "0");

  document.getElementById("hours").innerText = String(hours).padStart(2, "0");

  document.getElementById("minutes").innerText = String(minutes).padStart(
    2,
    "0",
  );

  document.getElementById("seconds").innerText = String(seconds).padStart(
    2,
    "0",
  );

  // When countdown ends
  if (distance < 0) {
    clearInterval(countdown);

    document.getElementById("days").innerText = "00";
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";
  }
}, 1000);

const tabs = document.querySelectorAll(".schedule-tabs .nav-link");

tabs.forEach((tab) => {
  tab.addEventListener("click", function () {
    // Active tab switch
    tabs.forEach((btn) => btn.classList.remove("active"));
    this.classList.add("active");

    // Open only first accordion
    const firstAccordion = document.getElementById("scheduleOne");

    firstAccordion.classList.add("show");

    // Update accordion button state
    const firstBtn = document.querySelector('[data-bs-target="#scheduleOne"]');

    firstBtn.classList.remove("collapsed");
    firstBtn.setAttribute("aria-expanded", "true");
  });
})
