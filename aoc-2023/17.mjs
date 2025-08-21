import fs from "fs";
// 1124 (x), 1312 (x)
function solve() {
  const input = fs.readFileSync("./inputs/17.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  const grid = lines.map((line) => line.split(""));
  let answer = 0;
  const END_ROW_INDEX = grid.length - 1;
  const END_COL_INDEX = grid[0].length - 1;
  let row = 0,
    col = 0;
  let straightCount = 0;
  while (row != END_ROW_INDEX || col != END_COL_INDEX) {
    let move = [straightCount % 2, +!(straightCount % 2)];
    if (row == END_ROW_INDEX) {
      move = [0, 1];
    } else if (col == END_COL_INDEX) {
      move = [1, 0];
    }
    straightCount++;
    row += move[0];
    col += move[1];
    const currentVal = +grid[row][col];
    grid[row][col] = "#";
    console.log({ row, col, currentVal });
    answer += currentVal;
  }
  print(grid);
  console.log({ answer });
}

function print(grid) {
  grid.forEach((row) => {
    console.log(row.join(""));
  });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D1-1
 *
 *
 *
 * 1. Split input by newline char ("\n") to get array of each line
 * - Map over each line:
 * 2. Get the digits using regex
 * - If number of digits is 1
 *  3a. Concat that digit with itself i.e. 8 -> 88. Type cast the result string to number
 * - else
 *  3b. Concat the first digit found with the last digit found. Type cast the result string to number
 * 4. Sum all the result number of every line
 */
