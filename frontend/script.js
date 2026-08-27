// Netlify serves this site as static files only, so there is no backend to
// call. The quotes live here and are picked in the browser.
const quotes = [
  { quote: "Either write something worth reading or do something worth writing.", author: "Benjamin Franklin" },
  { quote: "I should have been more kind.", author: "Clive James" },
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
];

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");

function randomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

function showQuote() {
  const data = randomQuote();
  quoteText.textContent = `"${data.quote}"`;
  quoteAuthor.textContent = `— ${data.author}`;
}

showQuote();
newQuoteBtn.addEventListener("click", showQuote);
