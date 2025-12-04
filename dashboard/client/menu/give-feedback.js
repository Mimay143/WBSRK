// Star rating logic
const stars = document.querySelectorAll(".star");
let selectedRating = 0;

stars.forEach(star => {
    star.addEventListener("click", () => {
        selectedRating = star.getAttribute("data-value");

        // Update active stars
        stars.forEach(s => s.classList.remove("active"));
        for (let i = 0; i < selectedRating; i++) {
            stars[i].classList.add("active");
        }
    });
});

// Submit feedback
function submitFeedback() {
    const category = document.getElementById("category").value;
    const comment = document.getElementById("comment").value;
    const successMessage = document.getElementById("successMessage");

    if (selectedRating === 0) {
        alert("Please select a rating.");
        return;
    }

    if (comment.trim() === "") {
        alert("Please enter your comments.");
        return;
    }

    // Simulated feedback saving
    console.log("Feedback Submitted:");
    console.log("Category:", category);
    console.log("Rating:", selectedRating);
    console.log("Comment:", comment);

    successMessage.classList.remove("hidden");

    // Clear fields
    selectedRating = 0;
    stars.forEach(s => s.classList.remove("active"));
    document.getElementById("comment").value = "";
}
