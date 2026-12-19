// 1. Billing Toggle (plans.html)
const billingToggle = document.getElementById("billingToggle");
if (billingToggle) {
  billingToggle.addEventListener("change", () => {
    const isYearly = billingToggle.checked;
    document.querySelectorAll(".price-value").forEach((el) => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
    });
    document.querySelectorAll(".price-period").forEach((el) => {
      el.textContent = isYearly ? "/mo (billed yearly)" : "/mo";
    });
  });
}

// 2. Mock Domain Checker (domains.html)
const domainForm = document.getElementById("domainForm");
if (domainForm) {
  const takenDomains = ["google.com", "github.com", "stratocloud.com", "example.com"];

  domainForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("domainInput").value.trim().toLowerCase();
    const resultBox = document.getElementById("domainResult");

    if (!input) return;

    const domain = input.includes(".") ? input : `${input}.com`;
    const isTaken = takenDomains.includes(domain) || domain.length < 6;

    resultBox.classList.remove("d-none", "alert-success", "alert-danger");
    if (isTaken) {
      resultBox.classList.add("alert-danger");
      resultBox.innerHTML = `<i class="fa-solid fa-circle-xmark me-2"></i><strong>${domain}</strong> is already taken. Try another name!`;
    } else {
      resultBox.classList.add("alert-success");
      resultBox.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i><strong>${domain}</strong> is available for <strong>$9.99/year</strong>!`;
    }
  });
}

// 3. Contact Form Confirmation (contact.html)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const alertBox = document.getElementById("contactSuccess");
    alertBox.classList.remove("d-none");
    contactForm.reset();
  });
}
