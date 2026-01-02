fetch("../data/data.json")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("card-container");

    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <button onclick="alert('Enrolled in ${item.title}')">
          Enroll
        </button>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => console.error("Error loading data:", error));
