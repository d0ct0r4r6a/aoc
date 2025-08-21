import fs from "fs";

// 7215 (low)

// cell DS
/**
 * {
 * char: '.' | '/' | '\' | '-' | '|',
 * U: boolean, // true if light moving up in this cell
 * D: boolean, // true if light moving down in this cell
 * L: boolean, // true if light moving left in this cell
 * R: boolean, // true if light moving right in this cell
 * }
 */

function solve() {
  const input = fs.readFileSync("./inputs/16.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  const DIMENSION = lines.length;
  const original = Array(DIMENSION)
    .fill("")
    .map((_, index) =>
      lines[index]
        .split("")
        .map((char) => ({ char, U: false, D: false, L: false, R: false }))
    );
  const startingPositions = getStartingPositions(original);
  // const startingPositions = [{ pos: [0, 35], dir: "D" }];
  let answer = -Infinity;
  let answerStart = null;
  const powerList = [];
  startingPositions.forEach((pos, posIndex) => {
    const grid = JSON.parse(JSON.stringify(original));
    const todoStack = [pos];
    // printStack(todoStack);
    let moves = 0;
    while (todoStack.length) {
      // console.log(`MOVE: ${moves++}`);
      // printStack(todoStack);
      const next = todoStack.pop();
      // console.log({ next });
      const cell = grid[next.pos[0]][next.pos[1]];
      const nextDir = next.dir;
      if (cell[nextDir]) {
        continue;
      }
      cell[nextDir] = true;
      let todoCol, todoRow;
      if (nextDir == "U") {
        todoCol = next.pos[1];
        todoRow = next.pos[0] - 1;
      } else if (nextDir == "R") {
        todoCol = next.pos[1] + 1;
        todoRow = next.pos[0];
      } else if (nextDir == "L") {
        todoCol = next.pos[1] - 1;
        todoRow = next.pos[0];
      } else if (nextDir == "D") {
        todoCol = next.pos[1];
        todoRow = next.pos[0] + 1;
      }
      if (
        todoCol < 0 ||
        todoRow < 0 ||
        todoCol >= DIMENSION ||
        todoRow >= DIMENSION
      ) {
        continue;
      }
      const todoCell = grid[todoRow][todoCol];
      const pos = [todoRow, todoCol];

      if (todoCell.char == ".") {
        todoStack.push({
          dir: nextDir,
          pos,
        });
      } else if (todoCell.char == "-") {
        if (nextDir == "L" || nextDir == "R") {
          todoStack.push({
            dir: nextDir,
            pos,
          });
        } else {
          todoStack.push(
            {
              dir: "L",
              pos,
            },
            {
              dir: "R",
              pos,
            }
          );
        }
      } else if (todoCell.char == "|") {
        if (nextDir == "U" || nextDir == "D") {
          todoStack.push({
            dir: nextDir,
            pos,
          });
        } else {
          todoStack.push(
            {
              dir: "U",
              pos,
            },
            {
              dir: "D",
              pos,
            }
          );
        }
      } else if (todoCell.char == "/") {
        if (nextDir == "U") {
          todoStack.push({
            dir: "R",
            pos,
          });
        } else if (nextDir == "R") {
          todoStack.push({
            dir: "U",
            pos,
          });
        } else if (nextDir == "D") {
          todoStack.push({
            dir: "L",
            pos,
          });
        } else if (nextDir == "L") {
          todoStack.push({
            dir: "D",
            pos,
          });
        }
      } else if (todoCell.char == "\\") {
        if (nextDir == "U") {
          todoStack.push({
            dir: "L",
            pos,
          });
        } else if (nextDir == "R") {
          todoStack.push({
            dir: "D",
            pos,
          });
        } else if (nextDir == "D") {
          todoStack.push({
            dir: "R",
            pos,
          });
        } else if (nextDir == "L") {
          todoStack.push({
            dir: "U",
            pos,
          });
        }
      }
      // if (moves == 2) {
      //   break;
      // }
    }
    // if (posIndex == 0 || posIndex == 1) {

    // }
    const power = countPower(grid);
    powerList.push(power);
    if (power > answer) {
      // console.log({ power, pos });
      answer = power;
      answerStart = pos;
    }
  });
  // print(grid);
  console.log("powerList", powerList.join(","));
  console.log({ answer, answerStart });
}

function getStartingPositions(grid) {
  const positions = [];
  // top-most
  const topMostRow = grid[0];
  for (let i = 0; i < grid.length; i++) {
    const cell = topMostRow[i];
    let dir = ["D"];
    if (cell.char == "/") {
      dir = ["L"];
    } else if (cell.char == "\\") {
      dir = ["R"];
    } else if (cell.char == "-") {
      dir = ["L", "R"];
    }
    positions.push(
      ...dir.map((d) => ({
        pos: [0, i],
        dir: d,
      }))
    );
  }

  // bottom-most
  const bottomMostRow = grid[grid.length - 1];
  for (let i = 0; i < grid.length; i++) {
    const cell = bottomMostRow[i];
    let dir = ["U"];
    if (cell.char == "/") {
      dir = ["R"];
    } else if (cell.char == "\\") {
      dir = ["L"];
    } else if (cell.char == "-") {
      dir = ["L", "R"];
    }
    positions.push(
      ...dir.map((d) => ({
        pos: [grid.length - 1, i],
        dir: d,
      }))
    );
  }

  // left-most
  for (let i = 0; i < grid.length; i++) {
    const cell = grid[i][0];
    let dir = ["R"];
    if (cell.char == "/") {
      dir = ["U"];
    } else if (cell.char == "\\") {
      dir = ["D"];
    } else if (cell.char == "|") {
      dir = ["U", "D"];
    }
    positions.push(
      ...dir.map((d) => ({
        pos: [i, 0],
        dir: d,
      }))
    );
  }

  // right-most
  for (let i = 0; i < grid.length; i++) {
    const cell = grid[i][grid.length - 1];
    let dir = ["L"];
    if (cell.char == "/") {
      dir = ["D"];
    } else if (cell.char == "\\") {
      dir = ["U"];
    } else if (cell.char == "|") {
      dir = ["U", "D"];
    }
    positions.push(
      ...dir.map((d) => ({
        pos: [i, grid.length - 1],
        dir: d,
      }))
    );
  }
  return positions;
}

function countPower(grid) {
  let power = 0;
  grid.forEach((row) => {
    row.forEach((cell) => {
      power += Object.entries(cell).filter(
        ([, val]) => typeof val === "boolean" && val
      ).length
        ? 1
        : 0;
    });
  });
  return power;
}

function printStack(stack) {
  console.log("STACK:");
  stack.forEach((elem) => {
    console.log(`${elem.dir}: ${elem.pos.join(",")}`);
  });
  console.log("=====");
}

function print(grid) {
  grid.forEach((row) => {
    console.log(
      row
        .map((cell) =>
          Object.entries(cell).filter(
            ([, val]) => typeof val === "boolean" && val
          ).length
            ? "#"
            : "."
        )
        .join("")
    );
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
