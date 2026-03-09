    const button = document.getElementById("getJokeBtn");
    const setupEl = document.getElementById("setup");
    const punchlineEl = document.getElementById("punchline");

    async function getJoke() {
      try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");

        if (!response.ok) {
          throw new Error("Kunde inte hämta skämt.");
        }

        const data = await response.json();

        setupEl.textContent = data.setup;
        punchlineEl.textContent = data.punchline;
      } catch (error) {
        setupEl.textContent = "Något gick fel.";
        punchlineEl.textContent = error.message;
      }
    }

    button.addEventListener("click", getJoke);