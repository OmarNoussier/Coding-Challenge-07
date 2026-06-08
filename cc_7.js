// cc_7.js
// 1. Select the input, button, and CTA <h2> using the DOM API
const headlineInput = document.querySelector("#headline-input");
const updateBtn = document.querySelector("#update-btn");
const ctaHeadline = document.querySelector("#cta-headline");

// 2. Function that reads the input and updates the headline
function updateHeadline() {
  const newText = headlineInput.value.trim();

  // Only update if the user actually typed something
  if (newText !== "") {
    ctaHeadline.textContent = newText;
    headlineInput.value = ""; // clear the input after updating
  }
}

// 3. Run the update when the button is clicked
updateBtn.addEventListener("click", updateHeadline);

// Bonus: also update when the user presses Enter in the input
headlineInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    updateHeadline();
  }
});
