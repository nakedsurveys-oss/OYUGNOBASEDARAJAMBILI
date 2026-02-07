function renderRules() {
  const { rules } = getData();
  const container = document.getElementById("rulesContainer");
  container.innerHTML = "";

  rules.forEach(rule => {
    container.innerHTML += `
      <div class="card p-5 hover:border-yellow-400 border transition">
        ${rule}
      </div>
    `;
  });
}
