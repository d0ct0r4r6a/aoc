import fs from "fs";
// 48010 (low), 58965 (high)

function getTrueInstructions(lines) {
  lines = lines.map((line) => {
    let [, , hex] = line.split(" ");
    hex = hex.replace("(", "").replace(")", "").replace("#", "");
    hex = hex.split("");
    let direction = "";
    const lastDigit = +hex[hex.length - 1];
    if (lastDigit == 0) {
      direction = "R";
    } else if (lastDigit == 1) {
      direction = "D";
    } else if (lastDigit == 2) {
      direction = "L";
    } else if (lastDigit == 3) {
      direction = "U";
    }
    hex.splice(hex.length - 1, 1);
    hex = hex.join("");
    hex = "0" + hex;
    return `${direction} ${parseInt(hex, 16)}`;
  });
  return lines;
}

function solve() {
  const input = fs.readFileSync("./inputs/test-18.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let lines = input.split("\n");
  lines = getTrueInstructions(lines);
  lines.forEach((line) => {
    console.log(line);
  });
  const grid = Array(100001)
    .fill(".")
    .map(() => Array(100001).fill("."));
  let currentRow = 50000;
  let currentCol = 50000;
  grid[currentRow][currentCol] = "#";
  let answer = 0;
  let right = "O";
  let left = "I";

  /**
   *
   * @param {string} direction
   * @param {number} step
   * @param {string} direction
   *
   */
  function move(direction, step, nextDir = ".") {
    if (direction == "R") {
      for (let i = 0; i < step; i++) {
        currentCol++;
        grid[currentRow][currentCol] = "#";
        // if (prevDirection == 'U') {
        if (grid[currentRow - 1][currentCol] == ".") {
          grid[currentRow - 1][currentCol] = "O";
        }
        if (grid[currentRow + 1][currentCol] == ".") {
          grid[currentRow + 1][currentCol] = "I";
        }
        if (i == step - 1) {
          if (nextDir == "U") {
            if (grid[currentRow][currentCol + 1] == ".") {
              grid[currentRow][currentCol + 1] = "I";
            }
          } else if (nextDir == "D") {
            if (grid[currentRow][currentCol + 1] == ".") {
              grid[currentRow][currentCol + 1] = "O";
            }
          }
        }
      }
    } else if (direction == "L") {
      for (let i = 0; i < step; i++) {
        currentCol--;
        grid[currentRow][currentCol] = "#";
        if (grid[currentRow - 1][currentCol] == ".") {
          grid[currentRow - 1][currentCol] = "I";
        }
        if (grid[currentRow + 1][currentCol] == ".") {
          grid[currentRow + 1][currentCol] = "O";
        }
        if (i == step - 1) {
          if (nextDir == "U") {
            if (grid[currentRow][currentCol - 1] == ".") {
              grid[currentRow][currentCol - 1] = "O";
            }
          } else if (nextDir == "D") {
            if (grid[currentRow][currentCol - 1] == ".") {
              grid[currentRow][currentCol - 1] = "I";
            }
          }
        }
      }
    } else if (direction == "U") {
      for (let i = 0; i < step; i++) {
        currentRow--;
        grid[currentRow][currentCol] = "#";
        if (grid[currentRow][currentCol + 1] == ".") {
          grid[currentRow][currentCol + 1] = "I";
        }
        if (grid[currentRow][currentCol - 1] == ".") {
          grid[currentRow][currentCol - 1] = "O";
        }
      }
    } else if (direction == "D") {
      for (let i = 0; i < step; i++) {
        currentRow++;
        grid[currentRow][currentCol] = "#";
        if (grid[currentRow][currentCol - 1] == ".") {
          grid[currentRow][currentCol - 1] = "I";
        }
        if (grid[currentRow][currentCol + 1] == ".") {
          grid[currentRow][currentCol + 1] = "O";
        }
      }
    }
  }
  lines.forEach((line, lineIndex) => {
    let [direction, step] = line.split(" ");
    let nextDir = ".";
    if (lines[lineIndex + 1]) {
      nextDir = lines[lineIndex + 1].split(" ")[0];
    }
    step = +step;
    move(direction, step, nextDir);
    // console.log({ currentRow, currentCol });
  });

  let isInside = false;
  let nextBlank = Infinity;
  let nextWall = Infinity;
  let nextI = Infinity;
  let nextO = Infinity;
  let inIndex = 0;
  grid.forEach((row, rowIndex) => {
    if (row.filter((char) => char != ".").length == 0) {
      return;
    }
    isInside = false;
    row.forEach((col, colIndex) => {
      let tempRow = [...grid[rowIndex]];
      if (col == "I" && grid[rowIndex][colIndex + 1] == ".") {
        const slicedRow = tempRow.slice(colIndex + 1);
        const nextI = slicedRow.findIndex((char) => char === "I");
        // console.log({
        //   slicedRow: slicedRow.join(""),
        //   startI: colIndex + 1,
        //   endI: colIndex + 1 + nextI,
        // });
        for (let i = colIndex + 1; i < colIndex + 1 + nextI; i++) {
          grid[rowIndex][i] = "I";
        }
      }

      // if (col == "#") {
      //   const slicedRow = tempRow.slice(colIndex + 1);
      //   const nextChar = slicedRow[0];
      //   nextBlank = slicedRow.findIndex((char) => char == ".");
      //   nextI = slicedRow.findIndex((char) => char == "I");
      //   nextO = slicedRow.findIndex((char) => char == "O");
      //   nextWall = slicedRow.findIndex((char) => char == "#");
      //   // if (nextChar == "I") {
      //   //   for (let i = colIndex + 1; i < colIndex + 1 + nextWall; i++) {
      //   //     grid[rowIndex][i] = "I";
      //   //   }
      //   // }
      //   // console.log({ slicedRow: slicedRow.join(""), nextBlank, nextWall });
      //   // for (
      //   //   let i = colIndex + 1 + nextBlank;
      //   //   i < colIndex + 1 + nextWall;
      //   //   i++
      //   // ) {
      //   //   grid[rowIndex][i] = "I";
      //   // }

      //   // if (
      //   //   (grid[rowIndex][colIndex - 1] == "." &&
      //   //     grid[rowIndex][colIndex + 1] == ".") ||
      //   //   (grid[rowIndex][colIndex + 1] == "." &&
      //   //     grid[rowIndex][colIndex - 1] == "#" &&
      //   //     nextWall > 0)
      //   // ) {
      //   //   inIndex++;
      //   // }

      //   // if (nextBlank == 0 && nextWall == -1) {
      //   //   isInside = false;
      //   //   return;
      //   // }

      //   // if (nextBlank == 0 && nextWall > 0) {
      //   //   if (isInside) {
      //   //     isInside = !isInside;
      //   //   }
      //   //   return;
      //   // }
      // }
      // if (inIndex % 2 == 1) {
      //   if (grid[rowIndex][colIndex] == ".") {
      //     grid[rowIndex][colIndex] = "I";
      //   }
      // }
    });
    // console.log(row.join(""));
  });
  grid.forEach((row) => {
    answer += row.filter((char) => char == "#" || char == "I").length;
  });
  console.log({ answer });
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
