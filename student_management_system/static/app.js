const rows = document.getElementById("studentRows");
const modal = document.getElementById("modalBackdrop");
const form = document.getElementById("studentForm");
const message = document.getElementById("formMessage");
let editingId = null;
let students = [];

async function api(url, options = {}) {
  const response = await fetch(url, {
    headers: {"Content-Type": "application/json"},
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

async function loadStats() {
  const stats = await api("/api/stats");
  document.getElementById("totalStudents").textContent = stats.total_students;
  document.getElementById("totalCourses").textContent = stats.total_courses;
  document.getElementById("firstYear").textContent = stats.first_year_students;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

async function loadStudents() {
  const query = document.getElementById("searchInput").value.trim();
  rows.innerHTML = '<tr><td colspan="5" class="empty">Loading students...</td></tr>';
  try {
    students = await api("/api/students?search=" + encodeURIComponent(query));
    document.getElementById("recordCount").textContent =
      `${students.length} record${students.length === 1 ? "" : "s"}`;
    if (!students.length) {
      rows.innerHTML = '<tr><td colspan="5" class="empty">No students found. Add a student to get started.</td></tr>';
      return;
    }
    rows.innerHTML = students.map(student => `
      <tr>
        <td><div class="student-cell"><span class="student-avatar">${escapeHtml(student.full_name.charAt(0).toUpperCase())}</span>${escapeHtml(student.full_name)}</div></td>
        <td>${escapeHtml(student.student_number)}</td>
        <td>${escapeHtml(student.course)}</td>
        <td>Year ${student.year_level}</td>
        <td><button class="action-btn" data-edit="${student.id}">Edit</button><button class="action-btn delete" data-delete="${student.id}">Delete</button></td>
      </tr>`).join("");
  } catch (error) {
    rows.innerHTML = `<tr><td colspan="5" class="empty">${escapeHtml(error.message)}</td></tr>`;
  }
}

function openModal(student = null) {
  editingId = student ? student.id : null;
  form.reset();
  message.textContent = "";
  document.getElementById("modalTitle").textContent = student ? "Edit student" : "Add student";
  document.getElementById("saveButton").textContent = student ? "Save changes" : "Save student";
  if (student) {
    for (const [key, value] of Object.entries(student)) {
      if (form.elements[key]) form.elements[key].value = value;
    }
  }
  modal.hidden = false;
  form.elements.student_number.focus();
}

function closeModal() {
  modal.hidden = true;
  editingId = null;
}

document.getElementById("addButton").addEventListener("click", () => openModal());
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelButton").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.getElementById("searchInput").addEventListener("input", loadStudents);

rows.addEventListener("click", async event => {
  const editButton = event.target.closest("[data-edit]");
  const deleteButton = event.target.closest("[data-delete]");
  if (editButton) {
    const student = students.find(item => item.id === Number(editButton.dataset.edit));
    if (student) openModal(student);
  }
  if (deleteButton) {
    const id = Number(deleteButton.dataset.delete);
    const student = students.find(item => item.id === id);
    if (!student || !confirm(`Delete ${student.full_name}? This cannot be undone.`)) return;
    try {
      await api(`/api/students/${id}`, {method: "DELETE"});
      await refresh();
    } catch (error) {
      alert(error.message);
    }
  }
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  message.textContent = "";
  const data = Object.fromEntries(new FormData(form).entries());
  data.year_level = Number(data.year_level);
  try {
    await api(editingId ? `/api/students/${editingId}` : "/api/students", {
      method: editingId ? "PUT" : "POST",
      body: JSON.stringify(data)
    });
    closeModal();
    await refresh();
  } catch (error) {
    message.textContent = error.message;
  }
});

async function refresh() {
  await Promise.all([loadStudents(), loadStats()]);
}

refresh();
