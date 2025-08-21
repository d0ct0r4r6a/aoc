import fs from "fs";

const PIPE_DICT = {
  "|": "NS",
  "-": "EW",
  L: "NE",
  J: "NW",
  7: "SW",
  F: "SE",
  ".": "G",
};

function possiblePaths(pipe) {
  const pipes = Object.keys(PIPE_DICT).filter((char) => char != ".");
  for (let i = 0; i < pipes.length; i++) {
    if (pipe === pipes[i]) {
      switch (pipe) {
        case "|":
          return [
            [-1, 0],
            [1, 0],
          ];
        case "-":
          return [
            [0, -1],
            [0, 1],
          ];
        case "L":
          return [
            [-1, 0],
            [0, 1],
          ];
        case "J":
          return [
            [-1, 0],
            [0, -1],
          ];
        case "7":
          return [
            [1, 0],
            [0, -1],
          ];
        case "F":
          return [
            [1, 0],
            [0, 1],
          ];
      }
    }
  }
}

function getNextCoord(coord, path) {
  return getCoord(row(coord) + path[0], col(coord) + path[1]);
}

function getChar(rowsOfCols, coord) {
  return rowsOfCols[row(coord)][col(coord)];
}

function getStartPipe(rowsOfCols, startCoord) {
  const [startRow, startCol] = startCoord.split(",").map(Number);
  const top = rowsOfCols[startRow - 1]?.[startCol];
  const right = rowsOfCols[startRow][startCol + 1];
  const bottom = rowsOfCols[startRow + 1]?.[startCol];
  const left = rowsOfCols[startRow][startCol - 1];
}

function solve() {
  const input = fs.readFileSync("./inputs/10.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let answer = 0;
  /**
   * coord is in the form of "rowIndex,colIndex"
   * so the first element in the grid has a coord of "0,0"
   * to the right of the first element has a coord of "0,1"
   * to the bottom of the first element has a coord of "1,0"
   */
  const visitedCoords = [];
  let nextCoordA = "";
  let nextCoordB = "";

  const lines = input.split("\n");
  const rowsOfCols = lines.map((line) => line.split(""));
  let startCoord = "";
  const rowIndex = rowsOfCols.findIndex((rowOfCols) => {
    const colIndex = rowOfCols.findIndex((col) => col === "S");
    if (colIndex >= 0) {
      startCoord = colIndex;
      return true;
    }
  });
  startCoord = rowIndex + "," + startCoord;
  visitedCoords.push(startCoord);
  const nextPaths = possiblePaths("L");
  // const nextCoords =
  nextPaths.forEach((nextPath, index) => {
    if (index == 0) {
      nextCoordA = getNextCoord(startCoord, nextPath);
    } else {
      nextCoordB = getNextCoord(startCoord, nextPath);
    }
  });
  console.log({ nextCoordA, nextCoordB });

  while (nextCoordA != nextCoordB) {
    visitedCoords.push(nextCoordA, nextCoordB);
    nextCoordA = possiblePaths(getChar(rowsOfCols, nextCoordA))
      .map((path) => getNextCoord(nextCoordA, path))
      .filter((coord) => !visitedCoords.includes(coord))[0];
    nextCoordB = possiblePaths(getChar(rowsOfCols, nextCoordB))
      .map((path) => getNextCoord(nextCoordB, path))
      .filter((coord) => !visitedCoords.includes(coord))[0];
    answer++;
  }
  answer++;
  console.log({ answer });
}

function row(coord) {
  return +coord.split(",")[0];
}

function col(coord) {
  return +coord.split(",")[1];
}

function getCoord(row, col) {
  return row + "," + col;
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
