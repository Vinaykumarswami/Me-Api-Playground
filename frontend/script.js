const API = "http://localhost:3000";

fetch(`${API}/profile`)
  .then(res => res.json())
  .then(data => {
    document.getElementById("profile").innerText =
      JSON.stringify(data, null, 2);
  });

function search() {
  const skill = document.getElementById("skill").value;
  fetch(`${API}/projects?skill=${skill}`)
    .then(res => res.json())
    .then(data => {
      const ul = document.getElementById("projects");
      ul.innerHTML = "";
      data.forEach(p => {
        const li = document.createElement("li");
        li.innerText = p.title + " - " + p.description;
        ul.appendChild(li);
      });
    });
}
