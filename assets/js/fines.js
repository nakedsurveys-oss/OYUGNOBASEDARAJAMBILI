// assets/js/fines.js
document.addEventListener("DOMContentLoaded", () => {
  const ADMIN_PW = "admin20";
  const STORAGE_KEY = "oyugnoData"; // uses oyugnoData to match your other pages
  const cardsWrap = document.getElementById("cardsWrap");
  const memberSelectTop = document.getElementById("memberSelectTop");
  const topReason = document.getElementById("topReason");
  const topAmount = document.getElementById("topAmount");
  const topAddBtn = document.getElementById("topAddBtn");

  // Load or initialize oyugnoData.members
  function loadData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // initialize structure with 20 members
      const init = { members: [] };
      for (let i = 1; i <= 20; i++) {
        init.members.push({
          id: i,
          name: `Member ${i}`,
          savings: 0,
          fines: [],     // array of {reason, amount, timestamp}
          finesTotal: 0
        });
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
      return init;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error("Invalid oyugnoData in localStorage, reinitializing.", e);
      localStorage.removeItem(STORAGE_KEY);
      return loadData();
    }
  }

  let data = loadData();

  // Populate top dropdown
  function populateTopSelect() {
    memberSelectTop.innerHTML = "";
    data.members.forEach(m => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = `${m.name}`;
      memberSelectTop.appendChild(opt);
    });
  }

  // Save data
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  // Render all 20 cards
  function renderCards() {
    cardsWrap.innerHTML = "";
    data.members.forEach(member => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div>
          <h4 class="text-lg font-bold mb-1">${member.name}</h4>
          <div class="text-sm text-gray-600 mb-2">Total Fines: <strong>Ksh ${member.finesTotal}</strong></div>
          <div class="mb-3 text-sm">
            <ul class="space-y-1">
              ${member.fines.length === 0 ? `<li class="text-gray-400">No fines</li>` : member.fines.map(f => `<li>${escapeHtml(f.reason)} — Ksh ${f.amount}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="mt-2">
          <button data-member="${member.id}" class="inline-block tiny-btn bg-green-700 text-white px-3 py-1 mr-2 hover:bg-yellow-400">Add fines</button>
          <button data-member-clear="${member.id}" class="inline-block tiny-btn border px-3 py-1 text-gray-700 hover:bg-gray-100">Clear fines</button>
        </div>
      `;
      cardsWrap.appendChild(card);
    });

    // Wire inline add buttons and clear buttons after DOM creation
    cardsWrap.querySelectorAll("[data-member]").forEach(btn => {
      btn.addEventListener("click", inlineAddHandler);
    });
    cardsWrap.querySelectorAll("[data-member-clear]").forEach(btn => {
      btn.addEventListener("click", clearMemberFinesHandler);
    });
  }

  // Basic HTML escape for reason text
  function escapeHtml(str) {
    if (!str) return "";
    return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  }

  // Add fine (common)
  function addFineToMember(memberId, reason, amount) {
    const mem = data.members.find(m => m.id === Number(memberId));
    if (!mem) return false;
    const entry = { reason: String(reason), amount: Number(amount), ts: Date.now() };
    mem.fines.push(entry);
    mem.finesTotal = (mem.finesTotal || 0) + Number(amount);
    save();
    renderCards();
    return true;
  }

  // Top panel add
  topAddBtn.addEventListener("click", () => {
    const memberId = Number(memberSelectTop.value);
    const reason = (topReason.value || "").trim();
    const amount = Number(topAmount.value);

    if (!memberId || !reason || !amount || amount <= 0) {
      alert("Select member and enter a valid reason and amount.");
      return;
    }

    const pw = prompt("Enter admin password to add fine:");
    if (pw !== ADMIN_PW) {
      alert("Wrong password. Fine not added.");
      return;
    }

    addFineToMember(memberId, reason, amount);
    topReason.value = "";
    topAmount.value = "";
    alert(`Fine added to Member ${memberId}`);
  });

  // Inline add handler (uses prompt to gather reason/amount quickly)
  function inlineAddHandler(e) {
    const memberId = Number(e.currentTarget.dataset.member);
    const pw = prompt("Enter admin password to add fine:");
    if (pw !== ADMIN_PW) { alert("Wrong password. Fine not added."); return; }

    const reason = prompt("Enter reason for fine (short):");
    if (!reason) { alert("No reason entered. Aborted."); return; }
    const amountS = prompt("Enter amount (Ksh):");
    const amount = Number(amountS);
    if (!amount || amount <= 0) { alert("Invalid amount. Aborted."); return; }

    addFineToMember(memberId, reason, amount);
    alert(`Fine (Ksh ${amount}) added to Member ${memberId}`);
  }

  // Clear fines for member (admin only)
  function clearMemberFinesHandler(e) {
    const memberId = Number(e.currentTarget.dataset.memberClear);
    const pw = prompt("Enter admin password to clear fines:");
    if (pw !== ADMIN_PW) { alert("Wrong password. Action aborted."); return; }

    const mem = data.members.find(m => m.id === memberId);
    if (!mem) return;
    mem.fines = [];
    mem.finesTotal = 0;
    save();
    renderCards();
    alert(`All fines cleared for Member ${memberId}`);
  }

  // Initialize UI
  populateTopSelect();
  renderCards();

  // Ensure functions used above exist in this scope
  function populateTopSelect() { populateTopSelectImpl(); }
  function populateTopSelectImpl() {
    memberSelectTop.innerHTML = "";
    data.members.forEach(m => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = `${m.name}`;
      memberSelectTop.appendChild(opt);
    });
  }
});
