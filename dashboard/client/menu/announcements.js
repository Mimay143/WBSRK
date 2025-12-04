// Sample Announcements Data
const announcements = [
    {
        title: "System Maintenance Schedule",
        content: "The kiosk system will undergo maintenance on Dec 5 from 1:00 PM to 5:00 PM.",
        date: "2025-12-01",
        isNew: true,
        pinned: true,
        expires: "2025-12-06"
    },
    {
        title: "Holiday Office Closure",
        content: "The office will be closed on December 24-25 in observance of the holidays.",
        date: "2025-11-28",
        isNew: false,
        pinned: false,
        expires: "2025-12-26"
    },
    {
        title: "New Document Requirements",
        content: "Updated guidelines for processing permits are now available at the information desk.",
        date: "2025-12-02",
        isNew: true,
        pinned: false,
        expires: ""
    }
];

const list = document.getElementById("announcementList");

function renderAnnouncements(data) {
    list.innerHTML = "";

    // Pinned announcements first
    const sorted = [...data].sort((a, b) => b.pinned - a.pinned);

    sorted.forEach((a, index) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.onclick = () => openModal(a);

        card.innerHTML = `
            <div class="card-header">
                <span class="card-title">${a.title}</span>

                <div>
                    ${a.pinned ? `<span class="badge badge-pin">📌 Pinned</span>` : ""}
                    ${a.isNew ? `<span class="badge badge-new">NEW</span>` : ""}
                </div>
            </div>

            <p class="card-date">${formatDate(a.date)}</p>
            <p class="card-content">${a.content.substring(0, 100)}...</p>
        `;

        list.appendChild(card);
    });
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toDateString();
}

renderAnnouncements(announcements);

// Search Filter
document.getElementById("searchBar").addEventListener("input", function () {
    const keyword = this.value.toLowerCase();

    const filtered = announcements.filter(a =>
        a.title.toLowerCase().includes(keyword) ||
        a.content.toLowerCase().includes(keyword)
    );

    renderAnnouncements(filtered);
});


// Modal Functions
function openModal(item) {
    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("modalTitle").innerText = item.title;
    document.getElementById("modalContent").innerText = item.content;
    document.getElementById("modalDate").innerText = "Posted: " + formatDate(item.date);

    document.getElementById("modalExpiry").innerText =
        item.expires ? "Expires: " + formatDate(item.expires) : "";
}

function closeModal() {
    document.getElementById("modal").classList.add("hidden");
}
