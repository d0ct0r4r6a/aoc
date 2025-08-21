import fs from "fs";
// 26501365 steps
// infinite grid
let grid;

function solve() {
  const input = fs.readFileSync("./inputs/21.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  let startCoord;
  grid = lines.map((line, lineIndex) => {
    if (line.includes("S")) {
      startCoord = [lineIndex, line.indexOf("S")];
    }
    return line.split("");
  });
  // print(grid);
  const possibilities = getPossibilities(64, startCoord);
  console.log(possibilities.length);
}

function getPossibilities(steps, startCoord) {
  if (steps == 0) {
    return [startCoord];
  }
  return Array.from(
    new Set(
      getPossibilities(steps - 1, startCoord)
        .flatMap(getPossibleCoordinates)
        .map((coord) => coord.join(","))
    )
  ).map(parseCoord);
}

function getPossibleCoordinates(coord) {
  return [
    [coord[0] - 1, coord[1]], // top
    [coord[0] + 1, coord[1]], // bottom
    [coord[0], coord[1] - 1], // left
    [coord[0], coord[1] + 1], // right
  ].filter((coord) => {
    const char = grid[coord[0]]?.[coord[1]];
    return (
      grid[coord[0]]?.[coord[1]] === "S" || grid[coord[0]]?.[coord[1]] === "."
    );
  });
}

function parseCoord(coordStr) {
  return coordStr.split(",").map(Number);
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
