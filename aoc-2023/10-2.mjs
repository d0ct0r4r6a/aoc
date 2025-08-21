import fs from "fs";

// 58 (x), 750 (x)

const PIPE_DICT = {
  "|": "NS",
  "-": "EW",
  L: "NE",
  J: "NW",
  7: "SW",
  F: "SE",
  ".": "G",
};

function solve() {
  const input = fs.readFileSync("./inputs/10.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let answer = 0;
  let step = 0;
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

  // const nonPaths = getNonPaths(nextPaths);
  // nonPaths.forEach((nonPath) => {
  //   const nonPathCoord = getNextCoord(startCoord, nonPath);
  //   markGround(rowsOfCols, nonPathCoord, "O");
  // });

  // Swipe left-most ground
  for (let i = 0; i < rowsOfCols.length; i++) {
    for (let j = 0; j < rowsOfCols[0].length; j++) {
      const coord = getCoord(i, j);
      const char = getChar(rowsOfCols, coord);
      if (char != ".") {
        break;
      }
      markGround(rowsOfCols, coord);
    }
  }
  // Swipe right-most ground
  for (let i = 0; i < rowsOfCols.length; i++) {
    for (let j = rowsOfCols[0].length - 1; j >= 0; j--) {
      const coord = getCoord(i, j);
      const char = getChar(rowsOfCols, coord);
      if (char != ".") {
        break;
      }
      markGround(rowsOfCols, coord);
    }
  }
  // Swipe top-most ground
  for (let j = 0; j < rowsOfCols[0].length; j++) {
    for (let i = 0; i < rowsOfCols.length; i++) {
      const coord = getCoord(i, j);
      const char = getChar(rowsOfCols, coord);
      if (char != ".") {
        break;
      }
      markGround(rowsOfCols, coord);
    }
  }
  // Swipe bottom-most ground
  for (let j = 0; j < rowsOfCols[0].length; j++) {
    for (let i = rowsOfCols.length - 1; i >= 0; i--) {
      const coord = getCoord(i, j);
      const char = getChar(rowsOfCols, coord);
      if (char != ".") {
        break;
      }
      markGround(rowsOfCols, coord);
    }
  }
  let currentChar = "L"; // real input
  // let currentChar = "7"; // test input

  const nextPaths = possiblePaths(currentChar);

  nextPaths.forEach((nextPath, index) => {
    if (index == 0) {
      nextCoordA = getNextCoord(startCoord, nextPath);
    } else {
      nextCoordB = getNextCoord(startCoord, nextPath);
    }
  });

  while (nextCoordA) {
    visitedCoords.push(nextCoordA);
    const posPathsA = possiblePaths(getChar(rowsOfCols, nextCoordA));
    // const posPathsB = possiblePaths(getChar(rowsOfCols, nextCoordB));

    nextCoordA = posPathsA
      .map((path) => getNextCoord(nextCoordA, path))
      .filter((coord) => !visitedCoords.includes(coord))[0];
    // nextCoordB = posPathsB
    //   .map((path) => getNextCoord(nextCoordB, path))
    //   .filter((coord) => !visitedCoords.includes(coord))[0];
    step++;
  }
  let direction = "W"; // real input
  // let direction = "W"; // test input
  let possiblyOut = "O"; // CCW mode, swap with 'I'  for CW mode
  let possiblyIn = "I"; // CCW mode, swap with 'O' for CW mode
  // visitedCoords.reverse();
  // console.log({ visitedCoords });
  // return;
  visitedCoords.forEach((coord, index) => {
    if (index == 0) {
      return;
    } else {
      // console.log({ coord });
      currentChar = getChar(rowsOfCols, coord);

      if (currentChar == "O" || currentChar == "I") {
        return;
      }
      // console.log("currentDir", { direction, currentChar, coord });
      if (currentChar == "F") {
        if (direction == "W") {
          direction = "S";
        } else if (direction == "N") {
          direction = "E";
        }
      } else if (currentChar == "7") {
        if (direction == "E") {
          direction = "S";
        } else if (direction == "N") {
          direction = "W";
        }
      } else if (currentChar == "J") {
        if (direction == "E") {
          direction = "N";
        } else if (direction == "S") {
          direction = "W";
        }
      } else if (currentChar == "L") {
        if (direction == "W") {
          direction = "N";
        } else if (direction == "S") {
          direction = "E";
        }
      }
      // console.log("nextDir", direction);
      const nonPathDirections = nonPathDict[currentChar];
      nonPathDirections.forEach((nonPathDirection) => {
        const nonPathCoord = getNextCoord(coord, nonPathDirection);
        if (visitedCoords.includes(nonPathCoord)) {
          return;
        }
        const nonPathRow = row(nonPathCoord);
        const nonPathCol = col(nonPathCoord);
        if (!rowsOfCols[nonPathRow]?.[nonPathCol]) {
          return;
        }

        if (nonPathDirection[0] == -1 && nonPathDirection[1] == 0) {
          // top
          if (currentChar == "-") {
            if (direction == "E") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            } else if (direction == "W") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            }
          } else if (currentChar == "7") {
            if (direction == "S") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            } else if (direction == "W") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            }
          } else if (currentChar == "F") {
            if (direction == "S") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            } else if (direction == "E") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            }
          }
        } else if (nonPathDirection[0] == 1 && nonPathDirection[1] == 0) {
          // bottom
          if (currentChar == "-") {
            if (direction == "E") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            } else if (direction == "W") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            }
          } else if (currentChar == "L") {
            if (direction == "E") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            } else if (direction == "N") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            }
          } else if (currentChar == "J") {
            if (direction == "W") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            } else if (direction == "N") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            }
          }
        } else if (nonPathDirection[0] == 0 && nonPathDirection[1] == -1) {
          // left
          if (currentChar == "|") {
            if (direction == "N") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            } else if (direction == "S") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            }
          } else if (currentChar == "L") {
            if (direction == "E") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            } else if (direction == "N") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            }
          } else if (currentChar == "F") {
            if (direction == "S") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            } else if (direction == "E") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            }
          }
        } else if (nonPathDirection[0] == 0 && nonPathDirection[1] == 1) {
          // right
          if (currentChar == "|") {
            if (direction == "N") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            } else if (direction == "S") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            }
          } else if (currentChar == "J") {
            if (direction == "W") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            } else if (direction == "N") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            }
          } else if (currentChar == "7") {
            if (direction == "S") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyIn;
            } else if (direction == "W") {
              rowsOfCols[nonPathRow][nonPathCol] = possiblyOut;
            }
          }
        }
        // console.log({ nonPathCoord });
      });

      // console.log("nextDir", direction);
    }
  });
  rowsOfCols.forEach((row) => {
    answer += row.filter((char) => char == "I").length;
    console.log(row.join(""));
  });
  console.log({ answer });
}

function getSurroundingChars(rowsOfCols, coord) {
  const [row, col] = coord.split(",").map(Number);
  const top = rowsOfCols[row - 1]?.[col];
  const right = rowsOfCols[row]?.[col + 1];
  const bottom = rowsOfCols[row + 1]?.[col];
  const left = rowsOfCols[row]?.[col - 1];
  return [top, right, bottom, left].map(Boolean);
}

function markGround(rowsOfCols, coord, mark = "O") {
  const char = getChar(rowsOfCols, coord);
  if (char != ".") {
    return;
  }
  rowsOfCols[row(coord)][col(coord)] = mark;
}

function getNonPaths(paths) {
  if (!paths) return [];
  const possibleCoords = paths.map((path) => getCoord(path[0], path[1]));
  const all = [
    [-1, 0], // down
    [1, 0], // up
    [0, -1], // left
    [0, 1], // right
  ];
  return all.filter(
    (aPath) => !possibleCoords.includes(getCoord(aPath[0], aPath[1]))
  );
}

const nonPathDict = {
  "|": [
    [0, 1],
    [0, -1],
  ],
  "-": [
    [1, 0],
    [-1, 0],
  ],
  L: [
    [1, 0],
    [0, -1],
  ],
  J: [
    [1, 0],
    [0, 1],
  ],
  7: [
    [-1, 0],
    [0, 1],
  ],
  F: [
    [-1, 0],
    [0, -1],
  ],
};

function possiblePaths(pipe) {
  const pipes = Object.keys(PIPE_DICT).filter((char) => char != ".");
  for (let i = 0; i < pipes.length; i++) {
    if (pipe === pipes[i]) {
      switch (pipe) {
        case "|":
          return [
            [1, 0],
            [-1, 0],
          ];
        case "-":
          return [
            [0, 1],
            [0, -1],
          ];
        case "L":
          return [
            [0, 1],
            [-1, 0],
          ];
        case "J":
          return [
            [-1, 0],
            [0, -1],
          ];
        case "7":
          return [
            [0, -1],
            [1, 0],
          ];
        case "F":
          return [
            [1, 0],
            [0, 1],
          ];
      }
    }
  }
  return [];
}

function getNextCoord(coord, path) {
  return getCoord(row(coord) + path[0], col(coord) + path[1]);
}

function getChar(rowsOfCols, coord) {
  return rowsOfCols[row(coord)]?.[col(coord)];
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
 * Pseudocode D10-2
 *
 *
 *
 * 1. Iterate over all the edges to determine which side is outside and inside
 * 2. Go through all remaining ground to check if it's surrounded by other 'outside' or 'inside' grounds
 */
