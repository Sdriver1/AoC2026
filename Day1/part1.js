// Part 1 TLDR: find the 3 most common IDs and multiply them together

const fs = require("fs");

function solve(text) {
    const ids = text.split(/\s+/).filter(Boolean).map(Number);

    const counts = new Map();
    for (const id of ids) counts.set(id, (counts.get(id) || 0) + 1);

    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);

    const top3 = sorted.slice(0, 3);

    return top3.reduce((acc, [id]) => acc * id, 1);
}

const answer = solve(fs.readFileSync("Day1/input.txt", "utf8"))
console.log(answer); // My answer: 399060480
