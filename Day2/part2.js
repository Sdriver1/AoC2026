// Part 2 TLDR: rearrange the letters so every move is the longest one available and sum the distances
const fs = require("fs");
const COLORS = "roygbv";

function distance(program) {
    const counts = [0, 0, 0, 0, 0, 0];
    for (const ch of program.trim()) counts[COLORS.indexOf(ch)]++;

    let pos = 0;
    let total = 0;
    let left = program.trim().length;
    while (left--) {
        for (let d = 6; d >= 1; d--) {
            const target = (pos + d) % 6;
            if (counts[target] > 0) {
                counts[target]--;
                total += d;
                pos = target;
                break;
            }
        }
    }
    return total;
}

const answer = distance(fs.readFileSync("Day2/input.txt", "utf8"));
console.log(answer); // My answer: 5581