document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("culturalForm");
    const notification = document.getElementById("notification");

    function showNotification(message) {
        notification.textContent = message;
        notification.style.display = "block";
        notification.classList.add("show");
        setTimeout(() => {
            notification.classList.remove("show");
            setTimeout(() => notification.style.display = "none", 300);
        }, 2500);
    }

    function validateContact(num) {
        return /^09\d{9}$/.test(num);
    }

    // Restrict contact input to numbers only
    document.getElementById("contact").addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "").slice(0, 11);
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const address = document.getElementById("address").value.trim();
        const contact = document.getElementById("contact").value.trim();
        const serviceType = document.getElementById("cultural-type").value;
        const purpose = document.getElementById("purpose").value.trim();
        const location = document.getElementById("location").value.trim();
        const groupSize = parseInt(document.getElementById("group-size").value.trim());
        const validId = document.getElementById("valid-id").value.trim();

        // Validation
        if (!validateContact(contact)) {
            showNotification("❗ Invalid contact number. Must start with 09 and contain 11 digits.");
            return;
        }

        if (groupSize <= 0 || isNaN(groupSize)) {
            showNotification("❗ Group size must be at least 1.");
            return;
        }

        const requestData = {
            id: "CSR-" + Date.now(),
            fullname,
            address,
            contact,
            serviceType,
            purpose,
            location,
            groupSize,
            validId,
            status: "Pending",
            dateSubmitted: new Date().toISOString() // ISO for chart sorting
        };

        // Save to localStorage
        let requests = JSON.parse(localStorage.getItem("cultural_requests")) || [];
        requests.push(requestData);
        localStorage.setItem("cultural_requests", JSON.stringify(requests));

        // Show notification and reset form
        showNotification("✅ Request submitted successfully!");
        form.reset();

        // 🔔 Trigger dashboard update (charts, stats, recent submissions/users)
        window.dispatchEvent(new Event("culturalRequestUpdated"));
    });
});
