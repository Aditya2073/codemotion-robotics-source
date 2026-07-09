// Lightweight, no-backend contact form handler.
//
// This template ships without a server, so submitting the form opens the
// visitor's email client with the message pre-filled. To collect submissions
// directly instead, swap this out for a form backend such as Formspree,
// Netlify Forms, EmailJS, or a custom API endpoint and POST the FormData
// there rather than building a mailto: link.

const CONTACT_EMAIL = "mangesh.zagade@cmrobotic.com";

const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const subject = (data.get("subject") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      "",
      message
    ].filter((line) => line !== null);

    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject || "Website enquiry")}` +
      `&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailtoUrl;

    const note = document.getElementById("contactFormNote");
    if (note) {
      note.textContent = "Opening your email client to send this message…";
    }
  });
}
