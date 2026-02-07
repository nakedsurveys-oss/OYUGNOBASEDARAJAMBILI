const loansPagePassword = "loans20";
const adminPassword = "admin2026";
let failedAttempts = 0;
let blocked = false;

// Load members data from admin localStorage
function loadMembers() {
  const data = JSON.parse(localStorage.getItem("oyugnoData"));
  if (!data || !data.members) {
    alert("No members found. Admin must set up members first.");
    return [];
  }
  // Map admin structure to loan structure
  return data.members.map(m => ({
    id: m.id,
    name: m.name,
    saved: m.savings || 0,
    loan: m.loan || 0,
    outstanding: m.outstanding || 0
  }));
}

let members = loadMembers();

const memberSelect = document.getElementById("memberSelect");
const loanCards = document.getElementById("loanCards");

// Populate dropdown
function populateMembers() {
  memberSelect.innerHTML = "<option value=''>Select Member</option>";
  members.forEach(m => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = m.name || "Member " + m.id;
    memberSelect.appendChild(opt);
  });
}

// Render loan cards
function renderLoanCards() {
  loanCards.innerHTML = "";
  members.forEach(m => {
    const card = document.createElement("div");
    card.className = "loan-card card p-4 rounded shadow bg-white";
    card.innerHTML = `
      <div class="font-bold mb-2">${m.name || 'Member ' + m.id}</div>
      <p>Saved: Ksh ${m.saved}</p>
      <p>Eligible Loan: Ksh ${Math.floor(m.saved * 0.33)}</p>
      <p>Outstanding Loan: Ksh ${m.outstanding || 0}</p>
      <button class="clearLoan mt-2 px-3 py-1 bg-green-700 text-white rounded hover:bg-yellow-400 hover:text-green-900">Clear Loan</button>
    `;
    loanCards.appendChild(card);

    // Clear loan button
    card.querySelector(".clearLoan").addEventListener("click", () => {
      if (blocked) { alert("Action blocked due to multiple wrong attempts"); return; }

      const pwd = prompt("Enter admin password to clear loan:");
      if (pwd !== adminPassword) {
        failedAttempts++;
        alert(`Wrong password! Attempt ${failedAttempts} of 3`);
        if (failedAttempts >= 3) {
          blocked = true;
          alert("Admin notified: clearance blocked");
        }
        return;
      }
      failedAttempts = 0;

      m.loan = 0;
      m.outstanding = 0;

      // Update admin data in localStorage
      const adminData = JSON.parse(localStorage.getItem("oyugnoData"));
      const memAdmin = adminData.members.find(x => x.id === m.id);
      memAdmin.loan = 0;
      memAdmin.outstanding = 0;
      localStorage.setItem("oyugnoData", JSON.stringify(adminData));

      renderLoanCards();
      alert(`Loan cleared for ${m.name}`);
    });
  });
}

// Submit loan
document.getElementById("submitLoan").addEventListener("click", () => {
  if (blocked) { alert("Submission blocked due to too many wrong attempts"); return; }

  const selectedId = parseInt(memberSelect.value);
  const loanAmount = parseInt(document.getElementById("loanAmount").value);

  if (!selectedId || isNaN(loanAmount) || loanAmount <= 0) {
    alert("Select member and enter a valid amount");
    return;
  }

  const pwd = prompt("Enter admin password to approve loan:");
  if (pwd !== adminPassword) {
    failedAttempts++;
    alert(`Wrong password! Attempt ${failedAttempts} of 3`);
    if (failedAttempts >= 3) {
      blocked = true;
      alert("Admin notified: submission blocked");
    }
    return;
  }
  failedAttempts = 0;

  const member = members.find(m => m.id === selectedId);
  const maxLoan = Math.floor(member.saved * 0.33);

  if (loanAmount > maxLoan) {
    alert(`Loan exceeds eligible limit (33% of saved: Ksh ${maxLoan})`);
    return;
  }

  member.loan = loanAmount;
  member.outstanding = loanAmount;

  // Update admin localStorage
  const adminData = JSON.parse(localStorage.getItem("oyugnoData"));
  const memAdmin = adminData.members.find(x => x.id === selectedId);
  memAdmin.loan = loanAmount;
  memAdmin.outstanding = loanAmount;
  localStorage.setItem("oyugnoData", JSON.stringify(adminData));

  renderLoanCards();
  alert(`Loan of Ksh ${loanAmount} approved for ${member.name}`);
});

// Initialize
populateMembers();
renderLoanCards();
