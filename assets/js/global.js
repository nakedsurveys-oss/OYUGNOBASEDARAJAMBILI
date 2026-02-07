function navbar(active = "") {
  document.write(`
  <nav class="navbar fixed top-0 w-full z-50 bg-white shadow">
    <div class="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center">
      <h1 class="text-xl font-bold text-green-700">OYUGNO SELF DEV GROUP</h1>
      <div class="flex space-x-12 text-sm font-medium">
        <a href="index.html" class="nav-link ${active==='home'?'text-green-600':''}">Home</a>
        <a href="contributions.html" class="nav-link">Contributions</a>
        <a href="loans.html" class="nav-link">Loans</a>
        <a href="fines.html" class="nav-link">Fines</a>
        <a href="rules.html" class="nav-link">Rules</a>
        <a href="admin.html" class="nav-link">Admin</a>
      </div>
    </div>
  </nav>
  `);
}

function requirePassword(expected) {
  const input = prompt("Enter password");
  if (input !== expected) {
    alert("Access denied");
    window.location.href = "index.html";
  }
}
