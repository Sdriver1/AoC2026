// Part 1 TLDR: walk a repeating roygbv loop, sum the distance to each next color (1-6)

const fs = require("fs");
const COLORS = "roygbv";

function distance(program) {
    let pos = 0;
    let total = 0;
    for (const ch of program.trim()) {
        const target = COLORS.indexOf(ch);
        const d = ((target - pos + 6) % 6) || 6;
        total += d;
        pos = target;
    }
    return total;
}

const answer = distance(fs.readFileSync("Day2/input.txt", "utf8"));
console.log(answer); // My answer: 3457