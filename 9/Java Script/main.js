const arrayOfquotes = [
  { quote: "The best revenge is massive success.", author: "Frank Sinatra" },
  { quote: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { quote: "Do not let making a living prevent you from making a life.", author: "John Wooden" },
  { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { quote: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" }
];

function generatequotes() {
  const random = Number.parseInt(Math.random() * arrayOfquotes.length);
  document.querySelector('#textOutput').textContent = `"${arrayOfquotes[random].quote}"`;
  document.querySelector('#authorOutput').textContent = `-- ${arrayOfquotes[random].author}`;
}

document.getElementById("new-quote").addEventListener("click", generatequotes);