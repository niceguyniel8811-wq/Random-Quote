let quote = document.getElementById('quote');
let autor = document.getElementById('autor');

async function getQuote() {

    try {

        quote.style.opacity = "0";
        autor.style.opacity = "0";

        let result = await fetch('https://dummyjson.com/quotes/random');

        let data = await result.json();

        setTimeout(() => {

            quote.innerHTML = data.quote;
            autor.innerHTML = data.author;

            quote.style.opacity = "1";
            autor.style.opacity = "1";

        }, 500);

    } catch (error) {

        console.log("Error : " + error);

    }

}