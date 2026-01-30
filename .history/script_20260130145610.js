// Function to fetch quote from public API
async function getQuote() {

    const loading = document.getElementById("loading");
    const quote = document.getElementById("quote");
    const author = document.getElementById("author");
    const error = document.getElementById("error");

    // Show loading indicator
    loading.style.display = "block";
    quote.innerText = "";
    author.innerText = "";
    error.innerText = "";

    try {
        // Fetch data from API (asynchronous operation)
        const response = await fetch("https://api.quotable.io/random");

        // Check if response is successful
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        // Convert response to JSON
        const data = await response.json();

        // Display data dynamically
        quote.innerText = `"${data.content}"`;
        author.innerText = `— ${data.author}`;

    } catch (err) {
        // Error handling
        error.innerText = "Something went wrong. Please try again!";
    } finally {
        // Hide loading indicator
        loading.style.display = "none";
    }
}
