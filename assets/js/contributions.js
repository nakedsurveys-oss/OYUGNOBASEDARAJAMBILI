function renderContributions() {
  const { members } = getData();
  const container = document.getElementById("contributionsContainer");
  container.innerHTML = "";

  members.forEach(member => {
    const progress = Math.min((member.contributions / 700) * 100, 100);
    const status =
      member.received > 0
        ? "Received"
        : member.id === 8
        ? "Next"
        : "Waiting";

    container.innerHTML += `
      <div class="card p-5 mb-4">
        <div class="flex justify-between items-center">
          <div>
            <h3 class="font-semibold">${member.name}</h3>
            <p class="text-sm text-gray-500">
              Contributed: Ksh ${member.contributions} |
              Received: Ksh ${member.received}
            </p>
          </div>
          <span class="badge-green">${status}</span>
        </div>

        <div class="progress-bar mt-3">
          <div class="progress" style="width:${progress}%"></div>
        </div>
      </div>
    `;
  });
}
