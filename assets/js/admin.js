function renderAdmin() {
  const data = getData();
  const container = document.getElementById("adminContainer");
  container.innerHTML = "";

  data.members.forEach(member => {
    container.innerHTML += `
      <div class="card p-6 mb-6">
        <h3 class="font-bold text-lg mb-2">${member.name}</h3>

        <!-- SAVINGS -->
        <label class="block text-sm mt-2">Savings (Ksh)</label>
        <input 
          type="number"
          value="${member.savings}"
          class="border rounded p-2 w-full"
          onchange="updateSavings(${member.id}, this.value)"
        />

        <!-- PAYOUT -->
        <div class="flex items-center gap-4 mt-4">
          <button 
            onclick="markReceived(${member.id})"
            class="px-4 py-2 bg-green-600 text-white rounded hover:bg-yellow-400 transition">
            Mark Payout Received
          </button>

          <span class="text-sm text-gray-600">
            Received: Ksh ${member.received}
          </span>
        </div>

        <!-- FINES -->
        <div class="mt-4">
          <label class="block text-sm">Add Fine</label>
          <div class="flex gap-2">
            <input 
              type="text"
              placeholder="Reason"
              id="fineReason-${member.id}"
              class="border p-2 rounded w-full"
            />
            <input 
              type="number"
              placeholder="Amount"
              id="fineAmount-${member.id}"
              class="border p-2 rounded w-32"
            />
            <button 
              onclick="addFine(${member.id})"
              class="bg-red-600 text-white px-3 rounded hover:bg-yellow-400 transition">
              Add
            </button>
          </div>
        </div>

        <!-- STATUS -->
        <div class="mt-4">
          <label class="block text-sm">Status</label>
          <select 
            class="border p-2 rounded w-full"
            onchange="updateStatus(${member.id}, this.value)">
            <option value="green" ${member.status==='green'?'selected':''}>Green (Paid)</option>
            <option value="orange" ${member.status==='orange'?'selected':''}>Orange (Missed once)</option>
            <option value="red" ${member.status==='red'?'selected':''}>Red (Missed twice)</option>
            <option value="removed" ${member.status==='removed'?'selected':''}>Removed</option>
          </select>
        </div>
      </div>
    `;
  });
}

function updateSavings(id, amount) {
  const data = getData();
  const member = data.members.find(m => m.id === id);
  member.savings = Number(amount);
  saveData(data);
}

function markReceived(id) {
  const data = getData();
  data.members.forEach(m => {
    if (m.id === id) m.received = 2000;
  });
  saveData(data);
  alert("Payout marked successfully");
}

function addFine(id) {
  const reason = document.getElementById(`fineReason-${id}`).value;
  const amount = Number(document.getElementById(`fineAmount-${id}`).value);

  if (!reason || !amount) {
    alert("Enter fine reason and amount");
    return;
  }

  const data = getData();
  const member = data.members.find(m => m.id === id);
  member.fines.push({ reason, amount, paid: false });

  saveData(data);
  renderAdmin();
}

function updateStatus(id, status) {
  const data = getData();
  const member = data.members.find(m => m.id === id);
  member.status = status;
  saveData(data);
}
