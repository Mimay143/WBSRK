document.addEventListener("DOMContentLoaded", () => {
  // ==========================
  // ELEMENTS
  // ==========================
  const searchApplicant = document.getElementById("searchApplicant");
  const filterFrom = document.getElementById("filterFrom");
  const filterTo = document.getElementById("filterTo");
  const searchBtn = document.getElementById("searchBtn");
  const toggleFormBtn = document.getElementById("toggleFormBtn");
  const formCard = document.querySelector(".form-card");

  const keyboardModal = document.getElementById("keyboardModal");
  const keyboardInput = document.getElementById("keyboardInput");
  const closeKeyboard = document.getElementById("closeKeyboard");

  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  const serviceForm = document.getElementById("serviceForm");
  const servicesTableBody = document.querySelector("#servicesTable tbody");

  const officeForm = document.getElementById("officeForm");
  const homepageForm = document.getElementById("homepageForm");

  // ==========================
  // RENDER FUNCTION (Placeholder)
  // ==========================
  const render = () => {
    console.log("Rendering data...");
    // Add your dynamic rendering logic here
  };

  // ==========================
  // SEARCH FUNCTIONALITY
  // ==========================
  searchBtn?.addEventListener("click", render);

  // ==========================
  // TOGGLE FORM CARD
  // ==========================
  toggleFormBtn?.addEventListener("click", () => {
    const isHidden = formCard.style.display === "none" || formCard.style.display === "";
    formCard.style.display = isHidden ? "block" : "none";
    toggleFormBtn.textContent = isHidden ? "Hide" : "Show";
  });

  // ==========================
  // VIRTUAL TOUCHSCREEN KEYBOARD
  // ==========================
  const openKeyboard = targetInput => {
    if (!keyboardInput || !keyboardModal || !targetInput) return;
    keyboardInput.value = targetInput.value;
    keyboardInput.dataset.target = targetInput.id;
    keyboardModal.setAttribute("aria-hidden", "false");
  };

  [searchApplicant, filterFrom, filterTo].forEach(input => {
    input?.addEventListener("focus", () => openKeyboard(input));
  });

  closeKeyboard?.addEventListener("click", () => {
    keyboardModal?.setAttribute("aria-hidden", "true");
  });

  document.querySelectorAll(".key").forEach(k => {
    k.addEventListener("click", () => {
      if (!keyboardInput?.dataset.target) return;
      const target = document.getElementById(keyboardInput.dataset.target);
      if (!target) return;

      const key = k.dataset.key;
      if (key === "backspace") keyboardInput.value = keyboardInput.value.slice(0, -1);
      else if (key === "space") keyboardInput.value += " ";
      else keyboardInput.value += key;

      target.value = keyboardInput.value;
      render();
    });
  });

  // ==========================
  // TAB SWITCHING
  // ==========================
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(tc => tc.classList.remove("active"));

      btn.classList.add("active");
      const tab = document.getElementById(btn.dataset.tab);
      tab?.classList.add("active");
    });
  });

  // ==========================
  // MANAGE SERVICES
  // ==========================
  serviceForm?.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("serviceName").value.trim();
    const desc = document.getElementById("serviceDesc").value.trim();
    const reqs = document.getElementById("serviceRequirements").value.trim();
    const time = document.getElementById("serviceTime").value.trim();

    if (!name || !desc) return alert("Service Name and Description are required.");

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${name}</td>
      <td>${desc}</td>
      <td>${reqs}</td>
      <td>${time}</td>
      <td><button class="delete-btn">Delete</button></td>
    `;
    servicesTableBody.appendChild(tr);

    // Event delegation for delete
    tr.querySelector(".delete-btn")?.addEventListener("click", () => tr.remove());

    serviceForm.reset();
    document.getElementById("serviceName")?.focus();
  });

  // ==========================
  // OFFICE INFORMATION SUBMISSION
  // ==========================
  officeForm?.addEventListener("submit", e => {
    e.preventDefault();
    alert("Office information saved successfully!");
    render();
  });

  // ==========================
  // HOMEPAGE CONTENT SUBMISSION
  // ==========================
  homepageForm?.addEventListener("submit", e => {
    e.preventDefault();
    alert("Homepage content saved successfully!");
    render();
  });
});
