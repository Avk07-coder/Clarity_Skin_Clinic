// Clarity Skin Clinic — interactive appointment request demo
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("bookingForm");
const steps = [...document.querySelectorAll(".booking-step")];
const labels = [...document.querySelectorAll(".step-labels span")];
const progressFill = document.getElementById("progressFill");
const dateInput = document.getElementById("appointmentDate");
const slotsContainer = document.getElementById("timeSlots");
let currentStep = 1;
let selectedSlot = "";
const slotTimes = ["10:00 AM","10:45 AM","11:30 AM","12:15 PM","2:00 PM","2:45 PM","3:30 PM","4:15 PM","5:00 PM"];

function localDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth()+1).padStart(2,"0");
  const d = String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}
dateInput.min = localDateString(new Date());
dateInput.addEventListener("change", () => {
  selectedSlot = "";
  renderSlots();
  clearError("dateError");
  clearError("timeError");
});
function renderSlots() {
  slotsContainer.innerHTML = "";
  if (!dateInput.value) {
    slotsContainer.innerHTML = '<span class="slot-placeholder">Select a date to see available times.</span>';
    return;
  }
  const chosenDate = new Date(`${dateInput.value}T12:00:00`);
  if (chosenDate.getDay() === 0) {
    slotsContainer.innerHTML = '<span class="slot-placeholder">The clinic is closed on Sundays. Please choose another date.</span>';
    return;
  }
  slotTimes.forEach(time => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "time-slot" + (selectedSlot === time ? " selected" : "");
    button.textContent = time;
    button.setAttribute("aria-pressed", String(selectedSlot === time));
    button.addEventListener("click", () => {
      selectedSlot = time;
      renderSlots();
      clearError("timeError");
    });
    slotsContainer.appendChild(button);
  });
}
function showStep(step) {
  currentStep = step;
  steps.forEach(el => el.classList.toggle("active", Number(el.dataset.step) === step));
  labels.forEach(el => el.classList.toggle("active", Number(el.dataset.label) <= step));
  progressFill.style.width = `${step * 33.333}%`;
}
function setError(id, message) { document.getElementById(id).textContent = message; }
function clearError(id) { setError(id, ""); }
function clearStepErrors() {
  ["treatmentError","dateError","timeError","nameError","phoneError","emailError","consentError"].forEach(clearError);
}
function validateStep(step) {
  clearStepErrors();
  if (step === 1) {
    if (!form.querySelector('input[name="treatment"]:checked')) {
      setError("treatmentError", "Please select a treatment to continue.");
      return false;
    }
  }
  if (step === 2) {
    if (!dateInput.value) {
      setError("dateError", "Please choose a preferred date.");
      return false;
    }
    const selectedDate = new Date(`${dateInput.value}T12:00:00`);
    if (dateInput.value < localDateString(new Date())) {
      setError("dateError", "Please choose today or a future date.");
      return false;
    }
    if (selectedDate.getDay() === 0) {
      setError("dateError", "The clinic is closed on Sundays. Please choose another day.");
      return false;
    }
    if (!selectedSlot) {
      setError("timeError", "Please select an available time slot.");
      return false;
    }
  }
  if (step === 3) {
    const name = document.getElementById("patientName").value.trim();
    const phone = document.getElementById("patientPhone").value.replace(/\D/g, "");
    const email = document.getElementById("patientEmail").value.trim();
    const consent = document.getElementById("consent").checked;
    let valid = true;
    if (name.length < 2) { setError("nameError", "Please enter your full name (at least 2 characters)."); valid = false; }
    if (!/^[6-9]\d{9}$/.test(phone)) { setError("phoneError", "Enter a valid 10-digit Indian mobile number."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("emailError", "Enter a valid email address."); valid = false; }
    if (!consent) { setError("consentError", "Please agree to be contacted about this request."); valid = false; }
    return valid;
  }
  return true;
}
document.querySelectorAll(".next-step").forEach(button => button.addEventListener("click", () => {
  if (validateStep(currentStep)) showStep(Math.min(3, currentStep + 1));
}));
document.querySelectorAll(".prev-step").forEach(button => button.addEventListener("click", () => {
  clearStepErrors();
  showStep(Math.max(1, currentStep - 1));
}));
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!validateStep(3)) return;
  const name = document.getElementById("patientName").value.trim();
  const phone = document.getElementById("patientPhone").value.trim();
  const email = document.getElementById("patientEmail").value.trim();
  const treatment = form.querySelector('input[name="treatment"]:checked').value;
  const date = new Date(`${dateInput.value}T12:00:00`);
  const dateText = date.toLocaleDateString("en-IN", {day:"numeric",month:"long",year:"numeric"});
  document.getElementById("confirmName").textContent = name.split(/\s+/)[0];
  document.getElementById("confirmTreatment").textContent = treatment;
  document.getElementById("confirmDate").textContent = `${dateText} · ${selectedSlot}`;
  document.getElementById("confirmContact").textContent = `${phone} · ${email}`;
  document.getElementById("confirmRef").textContent = "CL-" + Date.now().toString().slice(-7);
  steps.forEach(el => el.classList.remove("active"));
  document.querySelector(".step-labels").hidden = true;
  document.querySelector(".progress-track").hidden = true;
  document.querySelector(".booking-panel-top").hidden = true;
  document.getElementById("confirmation").hidden = false;
  document.querySelector(".booking-panel-bottom").hidden = true;
});
document.getElementById("newBooking").addEventListener("click", () => {
  form.reset();
  selectedSlot = "";
  renderSlots();
  clearStepErrors();
  document.getElementById("confirmation").hidden = true;
  document.querySelector(".step-labels").hidden = false;
  document.querySelector(".progress-track").hidden = false;
  document.querySelector(".booking-panel-top").hidden = false;
  document.querySelector(".booking-panel-bottom").hidden = false;
  showStep(1);
});

const reviews = [
  {quote:"The consultation felt calm and unhurried. I understood my options and left with a plan that felt right for me.",name:"Patient experience",initial:"P"},
  {quote:"I appreciated how clearly everything was explained. There was no pressure, just thoughtful advice and practical next steps.",name:"Patient experience",initial:"P"},
  {quote:"The team made me feel comfortable asking questions. The whole visit felt organised, kind and reassuring.",name:"Patient experience",initial:"P"}
];
let reviewIndex = 0;
function updateReview() {
  const review = reviews[reviewIndex];
  document.querySelector(".review-content blockquote").textContent = review.quote;
  document.querySelector(".review-byline strong").textContent = review.name;
  document.querySelector(".review-avatar").textContent = review.initial;
  document.querySelector(".review-controls>span").innerHTML = `0${reviewIndex+1} <i>/</i> 03`;
}
document.getElementById("prevReview").addEventListener("click", () => { reviewIndex = (reviewIndex + reviews.length - 1) % reviews.length; updateReview(); });
document.getElementById("nextReview").addEventListener("click", () => { reviewIndex = (reviewIndex + 1) % reviews.length; updateReview(); });
