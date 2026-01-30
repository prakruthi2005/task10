const btn = document.getElementById("btn");
const quote = document.getElementById("quote");
const author = document.getElementById("author");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

btn.addEventListener("click", fetchQuote);

async function fetchQuote() {
    loading.style.display = "block";
    quote.innerText = "";
    author.innerText = "";
    error.innerText = "";

    try {
        const response = await fetch("https://api.quotable.io/random");

        if (!response.ok) {
            throw new Error("API error");
        }

        const data = await response.json();

        // 👇 THIS IS WHAT DISPLAYS THE QUOTE
        quote.innerText = `"${data.content}"`;
        author.innerText = `— ${data.author}`;

    } catch (err) {
        error.innerText = "Failed to load quote. Check internet!";
    } finally {
        loading.style.display = "none";
    }
}
