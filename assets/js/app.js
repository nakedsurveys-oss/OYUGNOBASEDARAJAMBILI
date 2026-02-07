const STORAGE_KEY = "oyugnoData";

function getData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    members: {},
    blockedUsers: []
  };
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

<script>
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("hidden");
  });
</script>
