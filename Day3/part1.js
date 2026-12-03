// Part 1 TLDR: from each tree as top-left corner, try every size and count squares with trees on all 4 corners

const fs = require("fs");
const grid = fs.readFileSync("Day3/input.txt", "utf8").trim().split(/\r?\n/);

const isTree = (r, c) => grid[r]?.[c] === "#";

let count = 0;
for (let r = 0; r < grid.length; r++) {
  for (let c = 0; c < grid[r].length; c++) {
    if (!isTree(r, c)) continue;

    for (let size = 1; r + size < grid.length; size++) {
      if (isTree(r, c + size) && isTree(r + size, c) && isTree(r + size, c + size)) {
        count++;
      }
    }
  }
}

console.log(count); // My answer: 405