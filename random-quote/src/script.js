// Quotes array con frases de esperanza
const quotes = [
  { text: "La esperanza es lo último que se pierde.", author: "Proverbio popular" },
  { text: "La vida es 10% lo que nos sucede y 90% cómo reaccionamos a ello.", author: "Charles R. Swindoll" },
  { text: "No importa lo lento que avances, siempre y cuando no te detengas.", author: "Confucio" },
  { text: "Todo lo que puedas imaginar es real.", author: "Pablo Picasso" },
  { text: "El único lugar donde el éxito viene antes que el trabajo es en el diccionario.", author: "Vidal Sassoon" },
  { text: "Cree que puedes y ya estás a medio camino.", author: "Theodore Roosevelt" },
  { text: "Ahora sé React y Redux!", author: "FreeCodeCamp User" },
  { text: "El futuro pertenece a quienes creen en la belleza de sus sueños.", author: "Eleanor Roosevelt" },
  { text: "Después de la tormenta siempre viene la calma.", author: "Proverbio" },
  { text: "No dejes que el miedo te impida intentar.", author: "Unknown" }
];

const textEl = document.getElementById("text");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");
const tweetQuote = document.getElementById("tweet-quote");

// Función para obtener una cita aleatoria
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

// Función para mostrar la cita
function displayQuote() {
  const quote = getRandomQuote();
  textEl.textContent = quote.text;
  authorEl.textContent = `- ${quote.author}`;
  tweetQuote.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quote.text + " - " + quote.author)}`;
}

// Carga inicial
displayQuote();

// Evento de nuevo mensaje
newQuoteBtn.addEventListener("click", displayQuote);
