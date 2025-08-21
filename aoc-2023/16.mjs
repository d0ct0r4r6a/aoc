import fs from "fs";

// 6975 (low)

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
  const grid = Array(DIMENSION)
    .fill("")
    .map((_, index) =>
      lines[index]
        .split("")
        .map((char) => ({ char, U: false, D: false, L: false, R: false }))
    );
  const todoStack = [
    {
      pos: [0, 0],
      dir: "D",
    },
  ];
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
  print(grid);

  // console.log(countPower(grid));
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
