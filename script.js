const bott = document.getElementById("bott");
const dayInput = document.getElementById("dayInput");
const result = document.getElementById("result");
const loadingText = document.getElementById("loadingText");

const funnySteps = [
  "🔬 Calculating quantum mechanics…",
  "🧠 Asking Einstein for help…",
  "🛰️ Hacking into NASA…",
  "👽 Contacting aliens…",
  "⌛ Bending space-time…",
  "🤯 Overthinking the problem…",
  "✅ Almost done…"
];

let loadingInterval;

const days = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday'
];

function dis() {
  const day = dayInput.value.toLowerCase().trim();

  // reset output
  result.textContent = "";

  // show loader
  bott.classList.remove("hidden");

  if (!day) {
    bott.classList.add("hidden");
    result.textContent = "❌ Please enter a day";
    result.style.color = "red";
    return;
  }

  if (!days.includes(day)) {
    bott.classList.add("hidden");
    result.textContent = "❌ Please enter a valid day";
    result.style.color = "red";
    return;
  }
  let i = 0;
  loadingText.textContent = funnySteps[i];

  loadingInterval = setInterval(() => {
    i = (i + 1) % funnySteps.length;
    loadingText.textContent = funnySteps[i];
  }, 1000);

  setTimeout(() => {
    clearInterval(loadingInterval);
    const index = days.indexOf(day);
    const nextDay = days[(index + 1) % days.length];

    bott.classList.add("hidden");

    result.textContent = `✅ Next day is: ${nextDay}`;
    result.style.color = "green";
  }, 7000);
}
