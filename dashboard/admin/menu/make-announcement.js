let announcements = [];

const form = document.getElementById("announcementForm");
const announcementList = document.getElementById("announcementList");
const previewModal = document.getElementById("previewModal");
const previewTitle = document.getElementById("previewTitle");
const previewContent = document.getElementById("previewContent");
const previewCategory = document.getElementById("previewCategory");
const previewImage = document.getElementById("previewImage");
const previewExpiry = document.getElementById("previewExpiry");
const closeModal = document.querySelector(".close");
const previewBtn = document.getElementById("previewBtn");

// Render Cards
function renderAnnouncements() {
  announcementList.innerHTML = "";

  // Pinned first
  const sorted = [...announcements].sort((a,b) => b.pinned - a.pinned);

  sorted.forEach((ann, index) => {
    const card = document.createElement("div");
    card.className = "announcement-card-item";
    card.innerHTML = `
      <h3>${ann.title}</h3>
      <p><strong>Category:</strong> ${ann.category}</p>
      <p><strong>Expiry:</strong> ${ann.expiry || "-"}</p>
      <p><strong>Status:</strong> ${ann.published ? "Published" : "Unpublished"}</p>
      ${ann.image ? `<img src="${ann.image}" alt="image">` : ""}
      <div class="card-actions">
        <button class="edit-btn" onclick="editAnnouncement(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteAnnouncement(${index})">Delete</button>
        <button class="${ann.published ? 'unpublish-btn' : 'publish-btn'}" onclick="togglePublish(${index})">${ann.published ? "Unpublish" : "Publish"}</button>
        <button class="pin-btn" onclick="togglePin(${index})">${ann.pinned ? "Unpin" : "Pin"}</button>
      </div>
    `;
    announcementList.appendChild(card);
  });
}

// Add Announcement
form.addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const category = document.getElementById("category").value;
  const expiry = document.getElementById("expiry").value;
  const imageInput = document.getElementById("image");
  const image = imageInput.files[0] ? URL.createObjectURL(imageInput.files[0]) : null;

  announcements.push({title, content, category, expiry, image, published:false, pinned:false});
  form.reset();
  renderAnnouncements();
});

// Edit/Delete/Publish/Pin
function editAnnouncement(index) {
  const ann = announcements[index];
  document.getElementById("title").value = ann.title;
  document.getElementById("content").value = ann.content;
  document.getElementById("category").value = ann.category;
  document.getElementById("expiry").value = ann.expiry;
  announcements.splice(index,1);
  renderAnnouncements();
}

function deleteAnnouncement(index) {
  if(confirm("Delete this announcement?")){
    announcements.splice(index,1);
    renderAnnouncements();
  }
}

function togglePublish(index){
  announcements[index].published = !announcements[index].published;
  renderAnnouncements();
}

function togglePin(index){
  announcements[index].pinned = !announcements[index].pinned;
  renderAnnouncements();
}

// Preview
previewBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const category = document.getElementById("category").value;
  const expiry = document.getElementById("expiry").value;
  const imageInput = document.getElementById("image");
  const image = imageInput.files[0] ? URL.createObjectURL(imageInput.files[0]) : null;

  previewTitle.textContent = title;
  previewContent.textContent = content;
  previewCategory.textContent = "Category: " + category;
  previewExpiry.textContent = expiry ? "Expires on: " + expiry : "";
  if(image){
    previewImage.src = image;
    previewImage.style.display="block";
  } else {
    previewImage.style.display="none";
  }
  previewModal.style.display="block";
});

// Close Modal
closeModal.addEventListener("click", () => previewModal.style.display="none");
window.addEventListener("click", e => { if(e.target===previewModal) previewModal.style.display="none"; });

// Initial render
renderAnnouncements();
