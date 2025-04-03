const ui = document.getElementById("ui");
const out = document.getElementById("out");

ui.innerHTML =
  '<input id="start" type="time" value="09:00" />' +
  '<textarea id="tasks">Planning,30\nCoding,90\nBreak,15\nReview,45</textarea>' +
  '<button id="build">Build Schedule</button>';

function addMinutes(time, minutes) {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  return `${String(nh).padStart(2, "0")}:${String(nm).padStart(2, "0")}`;
}

function run() {
  const start = document.getElementById("start").value;
  const rows = document
    .getElementById("tasks")
    .value.split("\n")
    .map((r) => r.trim())
    .filter(Boolean);

  let current = start;
  let lines = ["Time Block Plan", "----------------"]; 
  let total = 0;

  for (const row of rows) {
    const [name, minsRaw] = row.split(",");
    const mins = Number(minsRaw);
    if (!name || Number.isNaN(mins)) continue;
    const end = addMinutes(current, mins);
    lines.push(`${current} - ${end}  ${name.trim()} (${mins}m)`);
    current = end;
    total += mins;
  }

  lines.push("----------------");
  lines.push(`Total planned: ${total} minutes`);
  out.textContent = lines.join("\n");
}

ui.addEventListener("click", (e) => {
  if (e.target.id === "build") run();
});

run();
