// Part 2 TLDR: same as part 1 but the top edge can tilt; rotate it 90° to find the other corners

const fs = require("fs");
const grid = fs.readFileSync("Day3/input.txt", "utf8").trim().split(/\r?\n/);

const isTree = (r, c) => grid[r]?.[c] === "#";

let count = 0;
for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
        if (!isTree(r, c)) continue;

        for (let across = 1; r + across < grid.length; across++) {
            for (let down = 0; r + across + down < grid.length; down++) {
                if (
                    isTree(r + down, c + across) &&
                    isTree(r + across, c - down) &&
                    isTree(r + across + down, c + across - down)
                ) {
                    count++;
                }
            }
        }
    }
}

console.log(count); // My answer: 2433