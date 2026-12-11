// Configure this URL once you connect a hosted donation processor (e.g., Stripe Payment Link, PayPal Giving Fund, Zeffy, etc.)
const DONATION_CHECKOUT_BASE_URL = "";

function setStatus(el, message, isWarning = false) {
  if (!el) return;
  el.hidden = false;
  el.textContent = message;
  el.style.backgroundColor = isWarning ? "#fff8eb" : "#edf6f2";
  el.style.borderColor = isWarning ? "#e4be78" : "#a9cfc0";
  el.style.color = isWarning ? "#5c3c00" : "#12382c";
}

document.addEventListener("DOMContentLoaded", () => {
  const freqButtons = document.querySelectorAll(".freq-btn");
  const amtButtons = document.querySelectorAll(".amt-btn");
  const customAmtInput = document.getElementById("custom-amount");
  const quickGiveForm = document.getElementById("quick-give-form");
  const giveStatus = document.getElementById("give-status");

  let selectedFrequency = "One-Time";
  let selectedAmount = 50;

  freqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      freqButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedFrequency = btn.dataset.freq || "One-Time";
    });
  });

  amtButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      amtButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedAmount = Number(btn.dataset.amount || 50);
      if (customAmtInput) {
        customAmtInput.value = "";
      }
    });
  });

  if (customAmtInput) {
    customAmtInput.addEventListener("input", () => {
      const val = Number(customAmtInput.value);
      if (val > 0) {
        amtButtons.forEach((b) => b.classList.remove("active"));
        selectedAmount = val;
      }
    });
  }

  if (quickGiveForm) {
    quickGiveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fundSelect = document.getElementById("fund-designation");
      const fundLabel = fundSelect ? fundSelect.value : "General Stability Fund";
      const enteredCustom = customAmtInput ? Number(customAmtInput.value) : 0;
      const finalAmount = enteredCustom > 0 ? enteredCustom : selectedAmount;

      if (!finalAmount || finalAmount < 1) {
        setStatus(giveStatus, "Please select or enter a contribution amount of at least $1.", true);
        return;
      }

      if (DONATION_CHECKOUT_BASE_URL) {
        const url = new URL(DONATION_CHECKOUT_BASE_URL);
        url.searchParams.set("amount", String(finalAmount));
        url.searchParams.set("frequency", selectedFrequency);
        url.searchParams.set("fund", fundLabel);
        window.location.href = url.toString();
        return;
      }

      setStatus(
        giveStatus,
        `Pledge summary prepared: $${finalAmount} (${selectedFrequency}) for "${fundLabel}". Online checkout is not yet wired to a live payment URL—contact admin@mendingourmistakes.org or call 501-249-2987 to complete your contribution under EIN 39-4100221.`,
        true
      );
    });
  }

  // Handle sponsorship & wish-list pledge forms with prefill support from URL query params
  const params = new URLSearchParams(window.location.search);
  const prefillItem = params.get("item");
  const itemInput = document.getElementById("pledge-item");
  if (prefillItem && itemInput) {
    itemInput.value = prefillItem;
  }

  const pledgeForm = document.getElementById("pledge-form");
  const pledgeStatus = document.getElementById("pledge-status");
  if (pledgeForm) {
    pledgeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("donor-name")?.value || "").trim();
      const email = (document.getElementById("donor-email")?.value || "").trim();
      const item = (document.getElementById("pledge-item")?.value || "").trim();
      const notes = (document.getElementById("pledge-notes")?.value || "").trim();

      if (!name || !email) {
        setStatus(pledgeStatus, "Please provide your name and email address so our team can follow up.", true);
        return;
      }

      const subject = encodeURIComponent(`Donor / Sponsorship Pledge: ${item || "Support M.O.M."}`);
      const bodyLines = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Selected Item / Tier: ${item || "General Support"}`,
        `Notes: ${notes || "None"}`,
        `Organization: Mending Our Mistakes, Inc. (EIN 39-4100221)`
      ];
      const mailtoLink = `mailto:admin@mendingourmistakes.org?subject=${subject}&body=${encodeURIComponent(bodyLines.join("
"))}`;

      setStatus(
        pledgeStatus,
        `Your pledge request for "${item || "General Support"}" is ready to send to admin@mendingourmistakes.org. Click below if your email app does not open automatically.`
      );

      let actionRow = document.getElementById("mailto-fallback");
      if (!actionRow) {
        actionRow = document.createElement("p");
        actionRow.id = "mailto-fallback";
        actionRow.style.marginTop = "0.6rem";
        pledgeStatus.parentNode.insertBefore(actionRow, pledgeStatus.nextSibling);
      }
      actionRow.innerHTML = `<a class="btn btn-secondary btn-sm" href="${mailtoLink}">Open Email to admin@mendingourmistakes.org</a>`;
    });
  }
});
