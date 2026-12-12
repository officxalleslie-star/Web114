/*
  Name: Leslie Romero
  Date: 12/9/2026
  Project: Random Quote Generator
*/

// This is my array of quote objects with text and their author names
const quoteList = [
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "True happiness is to enjoy the present, without anxious dependence upon the future, not to amuse ourselves with either hopes or fears but to rest satisfied with what we have, which is sufficient, for he that is so wants nothing. The greatest blessings of mankind are within us and within our reach. A wise man is content with his lot, whatever it may be, without wishing for what he has not.", author: "Seneca" },
  { text: "You are in danger of living a life so comfortable and soft, that you will die without ever realizing your true potential.", author: "David Goggins" },
  { text: "You have power over your mind-not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" }
];

// List of colors for the quote background card
const cardColors = ["#ffffff", "#fce8e6", "#e6f4ea", "#e8f0fe", "#fff8d6"];

// I put this to help track the index of what color is displayed and quote 
let activeQuoteIndex = -1;
let colorIndex = 0;

//  This helped me to get elements from the HTML page by using the querySelector
const quoteTextEl = document.querySelector("#quote");
const quoteAuthorEl = document.querySelector("#author");
const quoteCardEl = document.querySelector("#quote-card");
const newQuoteBtn = document.querySelector("#new-quote-btn");
const colorBtn = document.querySelector("#color-btn");

// I customized this function so it can show a random quote and update the website as well.
function renderRandomQuote() {
  console.log("New quote clicked");
  let randomIndex = Math.floor(Math.random() * quoteList.length);

  // This makes sure that a quote doesnt get repeated twice
  if (randomIndex === activeQuoteIndex && quoteList.length > 1) {
    randomIndex = (randomIndex + 1) % quoteList.length;
  }

  activeQuoteIndex = randomIndex;
  const selectedQuote = quoteList[activeQuoteIndex];

  quoteTextEl.textContent = `"${selectedQuote.text}"`;
  quoteAuthorEl.textContent = `— ${selectedQuote.author}`;
  quoteCardEl.classList.add("highlighted-card");
}

/* A Customized function made that changes the quote card color when clicked */
function changeCardColor() {
  colorIndex = colorIndex + 1;

  if (colorIndex >= cardColors.length) {
    colorIndex = 0;
  } else {
    colorIndex = colorIndex;
  }

  console.log("clicked", colorIndex, cardColors[colorIndex]);
  quoteCardEl.style.backgroundColor = cardColors[colorIndex];
}

// This loops quotes into the console when the page loads 
for (let i = 0; i < quoteList.length; i++) {
  console.log(`Quote ${i + 1}: ${quoteList[i].text}`);
}

// two buttons with its own event listeners so the quotes and card colors are seperated.
newQuoteBtn.addEventListener("click", renderRandomQuote);
colorBtn.addEventListener("click", changeCardColor);

renderRandomQuote();

/* I started this project by first getting the quotes, then the html elements,figuring out the functions for every button. I used array of quotes objects and variables to be able to keep in order of the quotes and colors and two functions like renderRandomQuote and changeCardColor to connects my buttons with the event listeners.At the end i tested everything with console.log. */
