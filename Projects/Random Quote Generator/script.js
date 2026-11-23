const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "In the middle of difficulty lies opportunity. - Albert Einstein",
    "It always seems impossible until it is done. - Nelson Mandela",
    "The future depends on what you do today. - Mahatma Gandhi",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Do what you can, with what you have, where you are. - Theodore Roosevelt",
    "The best way to predict the future is to invent it. - Alan Kay",
    "You miss 100% of the shots you don't take. - Wayne Gretzky",
    "Life is what happens when you're busy making other plans. - John Lennon",
    "No act of kindness, no matter how small, is ever wasted. - Aesop",
    "What we think, we become. - Buddha",
    "Stay hungry, stay foolish. - Steve Jobs",
    "The journey of a thousand miles begins with one step. - Lao Tzu",
    "If opportunity doesn't knock, build a door. - Milton Berle",
    "Well done is better than well said. - Benjamin Franklin",
    "Simplicity is the ultimate sophistication. - Leonardo da Vinci",
    "It does not matter how slowly you go as long as you do not stop. - Confucius",
    "Dream big and dare to fail. - Norman Vaughan",
    "Everything you've ever wanted is on the other side of fear. - George Addair"
];

const quote = document.getElementById("quotes");
const buttonClick = document.querySelector(".container .quote-generator-button")

buttonClick.addEventListener('click', ()=> {
    quoteNumber = Math.floor(Math.random()*20);
    quote.textContent = quotes[quoteNumber];
})