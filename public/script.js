// Load all coffees when the page opens
async function loadCoffees() {
    try {
        const response = await fetch("/coffees");
        const coffees = await response.json();

        displayCoffees(coffees);
        displayLeaderboard(coffees);

    } catch (error) {
        console.error("Error loading coffees:", error);
    }
}


// Display coffee cards
function displayCoffees(coffees) {

    const coffeeGrid = document.getElementById("coffee-grid");

    coffeeGrid.innerHTML = "";

    coffees.forEach(coffee => {

        const card = document.createElement("div");

        card.className = "coffee-card";

        card.innerHTML = `
            <div class="coffee-icon">☕</div>

            <h3>${coffee.name}</h3>

            <p>${coffee.description}</p>

            <div class="votes">
                Votes: <span>${coffee.votes}</span>
            </div>

            <button
                class="vote-button"
                onclick="voteForCoffee(${coffee.id})"
            >
                ☕ Vote
            </button>
        `;

        coffeeGrid.appendChild(card);
    });
}


// Send vote to backend
async function voteForCoffee(id) {

    try {

        const response = await fetch(`/coffees/${id}/vote`, {
            method: "POST"
        });

        const updatedCoffees = await response.json();

        displayCoffees(updatedCoffees);
        displayLeaderboard(updatedCoffees);

    } catch (error) {

        console.error("Error voting:", error);

    }
}


// Display leaderboard
function displayLeaderboard(coffees) {

    const leaderboard = document.getElementById("leaderboard");

    leaderboard.innerHTML = "";

    const sortedCoffees = [...coffees]
        .sort((a, b) => b.votes - a.votes);

    sortedCoffees.forEach((coffee, index) => {

        const item = document.createElement("div");

        item.className = "leaderboard-item";

        item.innerHTML = `
            <span class="rank">
                #${index + 1}
            </span>

            <span class="leaderboard-name">
                ${coffee.name}
            </span>

            <span class="leaderboard-votes">
                ${coffee.votes} votes
            </span>
        `;

        leaderboard.appendChild(item);
    });
}


// Load data when page starts
loadCoffees();