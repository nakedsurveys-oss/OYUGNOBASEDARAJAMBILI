if (!localStorage.getItem("oyugnoData")) {
  const members = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Member ${i + 1}`,
    contributions: 700,
    received: i < 7 ? 2000 : 0,
    savings: 0,
    fines: [],
    status: "green"
  }));

  const rules = [
    "Attendance is mandatory for all meetings",
    "Late payments attract penalties",
    "Respect all members",
    "Loans must be repaid on time",
    "Confidentiality must be upheld",
    "Disruptive behavior is fined",
    "Three missed payments leads to removal"
  ];

  localStorage.setItem(
    "oyugnoData",
    JSON.stringify({ members, rules })
  );
}

function getData() {
  return JSON.parse(localStorage.getItem("oyugnoData"));
}

function saveData(data) {
  localStorage.setItem("oyugnoData", JSON.stringify(data));
}
