// Part 2 TLDR: find the 3 least common IDs and multiply them together

const fs = require("fs");

function solve(text) {
    const ids = text.split(/\s+/).filter(Boolean).map(Number);

    const counts = new Map();
    for (const id of ids) counts.set(id, (counts.get(id) || 0) + 1);

    const sorted = [...counts.entries()].sort((a, b) => a[1] - b[1]); // Only real change is changing how we get counts

    const bottom3 = sorted.slice(0, 3);

    return bottom3.reduce((acc, [id]) => acc * id, 1);
}

const answer = solve(fs.readFileSync("Day1/input.txt", "utf8"))
console.log(answer); // My answer: 539944710
