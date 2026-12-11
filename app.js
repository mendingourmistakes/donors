// Set this to your hosted donation processor link (e.g., Stripe Payment Link, PayPal Giving Fund, Zeffy) when ready.
const DONATION_CHECKOUT_BASE_URL = "";

function renderNotice(el, text, isAlert = false) {
  if (!el) return;
  el.hidden = false;
  el.textContent = text;
  el.style.backgroundColor = isAlert ? "#fdf2f2" : "#f4f6f8";
  el.style.borderColor = isAlert ? "#e2a7a8" : "#c8d0d8";
  el.style.color = isAlert ? "#7d1f20" : "#222629";
}

document.addEventListener("DOMContentLoaded", () => {
  const freqBtns = document.querySelectorAll(".toggle-btn");
  const amtBtns = document.querySelectorAll(".amt-pill");
  const customInput = document.getElementById("custom-amount");
  const giveForm = document.getElementById("quick-give-form");
  const giveNotice = document.getElementById("give-notice");

  let selectedFrequency = "One-Time";
  let selectedAmount = 50;

  freqBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      freqBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedFrequency = btn.dataset.freq || "One-Time";
    });
  });

  amtBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      amtBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedAmount = Number(btn.dataset.amount || 50);
      if (customInput) customInput.value = "";
    });
  });

  if (customInput) {
    customInput.addEventListener("input", () => {
      const val = Number(customInput.value);
      if (val > 0) {
        amtBtns.forEach((b) => b.classList.remove("active"));
        selectedAmount = val;
      }
    });
  }

  if (giveForm) {
    giveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fund = document.getElementById("fund-select")?.value || "General Stability Fund";
      const customVal = customInput ? Number(customInput.value) : 0;
      const amount = customVal > 0 ? customVal : selectedAmount;

      if (!amount || amount < 1) {
        renderNotice(giveNotice, "Please choose or enter an amount of at least $1.", true);
        return;
      }

      if (DONATION_CHECKOUT_BASE_URL) {
        const target = new URL(DONATION_CHECKOUT_BASE_URL);
        target.searchParams.set("amount", String(amount));
        target.searchParams.set("frequency", selectedFrequency);
        target.searchParams.set("fund", fund);
        window.location.href = target.toString();
        return;
      }

      renderNotice(
        giveNotice,
        `Contribution summary ready: $${amount} (${selectedFrequency}) toward "${fund}". Live online payment processing is not yet connected here—email admin@mendingourmistakes.org or call (501) 249-2987 to complete your gift under 501(c)(3) EIN 39-4100221.`
      );
    });
  }

  const params = new URLSearchParams(window.location.search);
  const prefill = params.get("item");
  const itemField = document.getElementById("pledge-item");
  if (prefill && itemField) {
    itemField.value = prefill;
  }

  const pledgeForm = document.getElementById("pledge-form");
  const pledgeNotice = document.getElementById("pledge-notice");
  if (pledgeForm) {
    pledgeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("donor-name")?.value || "").trim();
      const email = (document.getElementById("donor-email")?.value || "").trim();
      const item = (document.getElementById("pledge-item")?.value || "").trim();
      const notes = (document.getElementById("pledge-notes")?.value || "").trim();

      if (!name || !email) {
        renderNotice(pledgeNotice, "Please enter your name and email address so our team can respond.", true);
        return;
      }

      const subject = encodeURIComponent(`M.O.M. Donor / Sponsorship Pledge: ${item || "General Support"}`);
      const body = [
        `Name / Organization: ${name}`,
        `Email: ${email}`,
        `Selected Option: ${item || "General Support"}`,
        `Notes: ${notes || "None"}`,
        `Organization: Mending Our Mistakes, Inc. (501(c)(3) | EIN 39-4100221)`
      ].join("
");

      const mailHref = `mailto:admin@mendingourmistakes.org?subject=${subject}&body=${encodeURIComponent(body)}`;

      renderNotice(
        pledgeNotice,
        `Pledge summary prepared for "${item || "General Support"}". Use the button below to send it via email to admin@mendingourmistakes.org.`
      );

      let linkWrap = document.getElementById("pledge-mailto-wrap");
      if (!linkWrap) {
        linkWrap = document.createElement("p");
        linkWrap.id = "pledge-mailto-wrap";
        linkWrap.style.marginTop = "0.6rem";
        pledgeNotice.parentNode.insertBefore(linkWrap, pledgeNotice.nextSibling);
      }
      linkWrap.innerHTML = `<a class="btn btn-outline-dark btn-sm" href="${mailHref}">Email Pledge to admin@mendingourmistakes.org</a>`;
    });
  }
});
