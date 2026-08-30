// Contact form: client-side validation + LocalStorage persistence (Task 2 & 3).
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formMsg = document.getElementById("formMsg");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setInvalid(fieldId, invalid) {
    const field = document.getElementById(fieldId);
    field.classList.toggle("invalid", invalid);
  }

  function showMessage(text, type) {
    formMsg.textContent = text;
    formMsg.className = "form-msg show " + type;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let hasError = false;

    setInvalid("nameField", !name);
    if (!name) hasError = true;

    const emailValid = email && emailPattern.test(email);
    setInvalid("emailField", !emailValid);
    if (!emailValid) hasError = true;

    setInvalid("messageField", !message);
    if (!message) hasError = true;

    if (hasError) {
      showMessage("Please fix the highlighted fields before submitting.", "error");
      return;
    }

    // Save to LocalStorage.
    const submissions = JSON.parse(localStorage.getItem("contacts")) || [];
    submissions.push({
      name,
      email,
      message,
      submittedAt: new Date().toISOString(),
    });
    localStorage.setItem("contacts", JSON.stringify(submissions));

    showMessage("Message sent! Thanks, " + name + " — we'll be in touch.", "success");
    form.reset();
    ["nameField", "emailField", "messageField"].forEach((id) => setInvalid(id, false));
  });
});
