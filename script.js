
let applications = JSON.parse(
  localStorage.getItem("applications") || "[]"
);

function save() {
  localStorage.setItem("applications", JSON.stringify(applications));
  showApplications();
}

function addApplication() {
  const company = document.getElementById("company").value.trim();
  const role = document.getElementById("role").value.trim();
  const date = document.getElementById("date").value;
  const status = document.getElementById("status").value;

  if (!company || !role) {
    alert("Enter company and job role");
    return;
  }

  applications.push({ company, role, date, status });
  document.getElementById("company").value = "";
  document.getElementById("role").value = "";
  save();
}

function deleteApplication(index) {
  applications.splice(index, 1);
  save();
}

function showApplications() {
  const search = document.getElementById("search").value.toLowerCase();
  const container = document.getElementById("applications");

  container.innerHTML = "";

  applications.forEach((app, index) => {
    if (!(app.company + app.role).toLowerCase().includes(search)) return;

    const card = document.createElement("div");
    card.className = "application";

    const details = document.createElement("p");
    details.textContent =
      app.company + " — " + app.role + " | " + app.status +
      (app.date ? " | " + app.date : "");

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = () => deleteApplication(index);

    card.append(details, remove);
    container.appendChild(card);
  });

  document.getElementById("total").textContent = applications.length;
  document.getElementById("interviews").textContent =
    applications.filter(a => a.status === "Interview").length;
  document.getElementById("selected").textContent =
    applications.filter(a => a.status === "Selected").length;
}

showApplications();
