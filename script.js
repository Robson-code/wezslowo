let quotes = []; 

const btn = document.getElementById("draw-btn");
const introText = document.getElementById("intro-text");
const quoteWrapper = document.getElementById("quote-wrapper");
const quoteContainer = document.getElementById("quote-container");
const referenceContainer = document.getElementById("reference");
const dateContainer = document.getElementById("current-date");

const sermonBtn = document.getElementById("sermon-btn");
const sermonContainer = document.getElementById("sermon-container");

const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
};
let currentDateStr = new Date().toLocaleDateString("pl-PL", options);
currentDateStr = currentDateStr.charAt(0).toUpperCase() + currentDateStr.slice(1);
dateContainer.innerText = currentDateStr;

function displayQuote(quote) {
  quoteContainer.innerText = '"' + quote.text + '"';
  referenceContainer.innerText = quote.ref;
  sermonContainer.innerText = quote.kazanie;

  introText.innerText = "Oto Słowo dla Ciebie na ten dzień:";
  btn.innerText = "To Twoje Słowo na dziś. Wróć jutro!";
  btn.disabled = true;

  setTimeout(() => {
    quoteWrapper.classList.add("visible");
    sermonBtn.style.display = "inline-block"; 
  }, 100);
}

function initApp() {
  const today = new Date().toLocaleDateString();
  const savedDate = localStorage.getItem("quoteDate");
  const savedQuoteIndex = localStorage.getItem("quoteIndex");

  if (savedDate === today && savedQuoteIndex !== null) {
      displayQuote(quotes[parseInt(savedQuoteIndex)]);
  } else {
      introText.innerText = "Pokój z Tobą! Zatrzymaj się na chwilę i przyjmij werset przygotowany na ten dzień.";
      btn.disabled = false; 
  } 
}

async function loadQuotes() {
  try {
    // Pamiętaj, by upewnić się, że to dobra nazwa pliku JSON
    const response = await fetch("cytaty.json"); 
    if (!response.ok) {
      throw new Error("Nie udało się załadować pliku.");
    }
    quotes = await response.json();
    initApp(); 
  } catch (error) {
    console.error("Błąd podczas pobierania cytatów:", error);
    introText.innerText = "Przepraszamy, nie udało się połączyć z bazą cytatów.";
  }
}

// Funkcja sprawdzająca porę dnia
function checkTimeAndApplyTheme() {
  const currentHour = new Date().getHours(); // Pobiera obecną godzinę (0-23)
  
  // Jeśli jest po 20:00 (>= 20) LUB przed 6:00 rano (< 6)
  if (currentHour >= 20 || currentHour < 6) {
    document.body.classList.add("dark-mode"); // Włącz tryb nocny
  } else {
    document.body.classList.remove("dark-mode"); // Włącz tryb jasny
  }
}

// Co ma się wydarzyć, gdy strona się ładuje:
window.onload = () => {
  checkTimeAndApplyTheme(); // Najpierw sprawdź godzinę i ustaw kolory
  loadQuotes(); // Potem załaduj cytaty
};

btn.addEventListener("click", () => {
  if (quotes.length === 0) return; 

  const today = new Date().toLocaleDateString();
  const randomIndex = Math.floor(Math.random() * quotes.length);

  localStorage.setItem("quoteDate", today);
  localStorage.setItem("quoteIndex", randomIndex);

  quoteWrapper.classList.remove("visible");
  sermonContainer.classList.remove("sermon-visible");

  setTimeout(() => {
    displayQuote(quotes[randomIndex]);
  }, 50);
});

sermonBtn.addEventListener("click", () => {
  sermonContainer.classList.add("sermon-visible"); 
  sermonBtn.style.display = "none"; 
});