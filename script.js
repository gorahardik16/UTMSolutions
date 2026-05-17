const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".faq-item").forEach((item) => {
  const button = item.querySelector(".faq-question");

  if (!button) {
    return;
  }

  const syncFaqState = (open) => {
    item.setAttribute("data-open", String(open));
    button.setAttribute("aria-expanded", String(open));
  };

  syncFaqState(item.getAttribute("data-open") === "true");

  button.addEventListener("click", () => {
    const isOpen = item.getAttribute("data-open") === "true";
    syncFaqState(!isOpen);
  });
});

document.querySelectorAll(".js-email-form").forEach((form) => {
  const note = form.querySelector(".form-note");
  const subject = form.dataset.emailSubject || "UTM Solutions Inc. Website Inquiry";
  const successMessage =
    form.dataset.successMessage ||
    "Opening your email app with this inquiry addressed to jatinarora6007@gmail.com.";
  const recipient = "jatinarora6007@gmail.com";

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const bodyLines = [];

    formData.forEach((value, key) => {
      const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
      bodyLines.push(`${formattedKey}: ${String(value).trim()}`);
    });

    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join("\n")
    )}`;

    if (note) {
      note.textContent = successMessage;
    }

    window.location.href = mailtoUrl;
  });
});
