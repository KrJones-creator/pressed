// -------- Button & Klick-Zähler --------
const button = document.getElementById("pressBtn");
const countText = document.getElementById("count");
const statementElement = document.getElementById("statement");
const countdownElement = document.getElementById("countdown");

let count = 0;

button.addEventListener("click", () => {
  count++;
  countText.textContent = count;

  // kleine Klick-Animation
  button.classList.add("pressed");
  setTimeout(() => button.classList.remove("pressed"), 150);
});

// -------- Statements --------
const statements = [
  "Die meisten Regeln existieren nur, um uns aufzuhalten.",
  "Produktivität ≠ Erfolg.",
  "Perfektion ist eine Lüge.",
  "Likes sind keine Währung.",
  "Follower ≠ Freunde.",
  "Die App weiß mehr über dich als du selbst.",
  "Hausaufgaben ändern niemanden.",
  "Montage sollten verboten werden.",
  "Mein Zimmer ist ein paralleles Universum.",
  "Kaffee ist mein Spirit Animal."
];

// -------- Countdown & Statement-Wechsel --------
let currentIndex = 0;
let countdownEnd; // Zeitstempel, wann das nächste Statement kommt

function nextStatement() {
  // nächstes Statement auswählen
  currentIndex = (currentIndex + 1) % statements.length;
  statementElement.textContent = statements[currentIndex];

  // Countdown zurücksetzen
  countdownEnd = new Date().getTime() + 3 * 24 * 60 * 60 * 1000; // TEST: 10 Sekunden
  // Wenn du auf 3 Tage ändern willst, ersetze 10 * 1000 durch:
  // 3 * 24 * 60 * 60 * 1000
}

function updateCountdown() {
  const now = new Date().getTime();
  let distance = countdownEnd - now;

  if (distance <= 0) {
    nextStatement();
    distance = countdownEnd - now;
  }

  // Umrechnung in Tage, Stunden, Minuten, Sekunden
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownElement.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

// -------- Start --------
statementElement.textContent = statements[currentIndex];
countdownEnd = new Date().getTime() + 3 * 24 * 60 * 60 * 1000; // TEST: 10 Sekunden
// Wenn du auf 3 Tage ändern willst, ersetze 10 * 1000 durch:
// 3 * 24 * 60 * 60 * 1000

// Countdown jede Sekunde aktualisieren
setInterval(updateCountdown, 1000);
updateCountdown();
