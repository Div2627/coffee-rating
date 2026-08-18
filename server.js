const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// GET - Get all coffees
app.get("/coffees", (req, res) => {
    const data = fs.readFileSync("coffees.json", "utf-8");
    const coffees = JSON.parse(data);

    res.json(coffees);
});

// POST - Vote for a coffee
app.post("/coffees/:id/vote", (req, res) => {
    const data = fs.readFileSync("coffees.json", "utf-8");
    const coffees = JSON.parse(data);

    const coffeeId = Number(req.params.id);

    const coffee = coffees.find(item => item.id === coffeeId);

    if (!coffee) {
        return res.status(404).json({
            message: "Coffee not found"
        });
    }

    // Increment vote count
    coffee.votes++;

    // Save updated votes
    fs.writeFileSync(
        "coffees.json",
        JSON.stringify(coffees, null, 2)
    );

    // Return updated coffee list
    res.json(coffees);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});