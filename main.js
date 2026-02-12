const trigger = document.querySelectorAll(".rating-trigger");
const result = document.querySelector(".result");
const submit = document.querySelector(".submit");
const ratingCard = document.querySelector(".rating-card");
const stateCard = document.querySelector(".state-card");
const ratingContainer = document.querySelector(".number-rating");

let selectedRating = null;

const showThankYouState = (rating) => {
  result.textContent = `You selected ${rating} out of ${trigger.length}`;
  ratingCard.style.display = "none";
  stateCard.style.display = "block";
  setTimeout(() => {
    stateCard.classList.add("fade-in");
  }, 10); 
};

window.addEventListener("DOMContentLoaded", () => {
  const savedRating = localStorage.getItem("rating");
  if (savedRating) {
    showThankYouState(savedRating);
  }
});

ratingContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".rating-trigger");
  if (!btn) return;
  trigger.forEach((el) => el.classList.remove("active"));
  btn.classList.add("active");

  selectedRating = btn.textContent;
  submit.disabled = false;
  submit.classList.add("active");
});
ratingContainer.addEventListener("blur", () => {
  window.location.reload(location.href);
});
submit.addEventListener("click", () => {
  if (selectedRating) {
    localStorage.setItem("rating", selectedRating);
    showThankYouState(selectedRating);
    submit.classList.remove("active");
  }
});
