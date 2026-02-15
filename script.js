const btn = document.getElementById("loadBtn");
const output = document.getElementById("output");

btn.addEventListener("click", loadUsers);

async function loadUsers() {
  output.innerHTML = "Loading data...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Network response failed");
    }

    const users = await response.json();

    output.innerHTML = "";

    users.forEach(user => {
      const div = document.createElement("div");
      div.className = "user";

      div.innerHTML = `
        <strong>${user.name}</strong><br>
        Email: ${user.email}<br>
        Phone: ${user.phone}<br>
        Company: ${user.company.name}
      `;

      output.appendChild(div);
    });

  } catch (error) {
    output.innerHTML = <p class="error">Something went wrong while fetching data.</p>;
    console.error(error);
  }
}