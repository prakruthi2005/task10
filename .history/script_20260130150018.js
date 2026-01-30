const btn = document.getElementById("btn");
const quote = document.getElementById("quote");
const author = document.getElementById("author");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

btn.addEventListener("click", fetchQuote);

async function fetchQuote() {
    loading.style.display = "block";
    error.innerText = "";

    try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        const data = await res.json();

        quote.innerText = `"${data.quote}"`;
        author.innerText = `— ${data.author}`;

    } catch {
        error.innerText = "Error fetching quote!";
    } finally {
        loading.style.display = "none";
    }
}
