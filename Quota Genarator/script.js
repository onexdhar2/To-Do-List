const quotes = [
  "Honesty is the best policy",
  "The only way to do great work is to love what you do.",
  "Do something today that your future self will thank you for.",
  "Success doesn’t come from what you do occasionally, it comes from what you do consistently.",
  "Dream big, start small, but most importantly, start.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Your only limit is your mind.",
  "Doubt kills more dreams than failure ever will.",
  "Discipline is choosing between what you want now and what you want most.",
  "Push yourself, because no one else is going to do it for you.",
  "Small progress is still progress.",
  "Hard work beats talent when talent doesn’t work hard.",
];

let button = document.querySelector("button");
let quote = document.querySelector("h1");

button.addEventListener("click", () => {
  let index = Math.floor(Math.random() * quotes.length);
  quote.innerText = quotes[index];
});
