document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Dark / Light Mode Switcher
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    });
  }

  // 3. Interactive Tuition Estimator (Yingpo Hsiao's Code Component)
  const residencySelect = document.getElementById("residency");
  const unitsSlider = document.getElementById("units");
  const unitDisplay = document.getElementById("unitDisplay");
  const parkingCheckbox = document.getElementById("parkingPass");
  const unitCostEl = document.getElementById("unitCost");
  const feeCostEl = document.getElementById("feeCost");
  const totalCostEl = document.getElementById("totalCost");

  function updateTuitionEstimate() {
    if (!residencySelect || !unitsSlider) return;

    const ratePerUnit = parseFloat(residencySelect.value);
    const units = parseInt(unitsSlider.value, 10);
    const baseFees = 56; // Estimated basic quarterly health/student fees
    const parkingFee = parkingCheckbox && parkingCheckbox.checked ? 45 : 0;

    const tuition = ratePerUnit * units;
    const totalFees = baseFees + parkingFee;
    const grandTotal = tuition + totalFees;

    unitDisplay.textContent = units;
    unitCostEl.textContent = `$${tuition.toFixed(2)}`;
    feeCostEl.textContent = `$${totalFees.toFixed(2)}`;
    totalCostEl.textContent = `$${grandTotal.toFixed(2)}`;
  }

  if (residencySelect && unitsSlider && parkingCheckbox) {
    residencySelect.addEventListener("change", updateTuitionEstimate);
    unitsSlider.addEventListener("input", updateTuitionEstimate);
    parkingCheckbox.addEventListener("change", updateTuitionEstimate);
    updateTuitionEstimate(); // Run on initial page load
  }

  // 4. Interactive First-Week Checklist with Progress Bar
  const checkboxes = document.querySelectorAll(".task-check");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const resetChecklistBtn = document.getElementById("resetChecklist");

  function updateChecklistProgress() {
    const total = checkboxes.length;
    const completed = Array.from(checkboxes).filter((cb) => cb.checked).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressText) {
      progressText.textContent = `${completed} of ${total} completed (${percent}%)`;
    }
  }

  checkboxes.forEach((cb) => {
    cb.addEventListener("change", updateChecklistProgress);
  });

  if (resetChecklistBtn) {
    resetChecklistBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => (cb.checked = false));
      updateChecklistProgress();
    });
  }

  // 5. Chatbot Helper Prompt Button
  const openChatPrompt = document.getElementById("openChatPrompt");
  if (openChatPrompt) {
    openChatPrompt.addEventListener("click", () => {
      // Trigger Voiceflow widget if loaded, otherwise show helpful tip
      if (window.voiceflow && window.voiceflow.chat && typeof window.voiceflow.chat.open === "function") {
        window.voiceflow.chat.open();
      } else {
        alert(
          "Click the AI chat bubble in the bottom-right corner of your screen to ask questions about De Anza College, MyPortal, Canvas, or your first week!"
        );
      }
    });
  }
});