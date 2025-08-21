import fs from "fs";

function checkCountable({ lines, chars, rowIndex, colIndex }) {
  const top = lines?.[rowIndex - 1]?.[colIndex];
  const topRight = lines?.[rowIndex - 1]?.[colIndex + 1];
  const right = lines?.[rowIndex][colIndex + 1];
  const bottomRight = lines?.[rowIndex + 1]?.[colIndex + 1];
  const bottom = lines?.[rowIndex + 1]?.[colIndex];
  const bottomLeft = lines?.[rowIndex + 1]?.[colIndex - 1];
  const left = lines?.[rowIndex]?.[colIndex - 1];
  const topLeft = lines?.[rowIndex - 1]?.[colIndex - 1];

  const isTopCount = typeof top === "string" && top !== "." && isNaN(top);
  const isTopRightCount =
    typeof topRight === "string" && topRight !== "." && isNaN(topRight);
  const isRightCount =
    typeof right === "string" && right !== "." && isNaN(right);
  const isBottomRightCount =
    typeof bottomRight === "string" &&
    bottomRight !== "." &&
    isNaN(bottomRight);
  const isBottomCount =
    typeof bottom === "string" && bottom !== "." && isNaN(bottom);
  const isBottomLeftCount =
    typeof bottomLeft === "string" && bottomLeft !== "." && isNaN(bottomLeft);
  const isLeftCount = typeof left === "string" && left !== "." && isNaN(left);
  const isTopLeftCount =
    typeof topLeft === "string" && topLeft !== "." && isNaN(topLeft);

  return (
    isTopCount ||
    isTopRightCount ||
    isRightCount ||
    isBottomRightCount ||
    isBottomCount ||
    isBottomLeftCount ||
    isLeftCount ||
    isTopLeftCount
  );

  if (rowIndex == 0) {
    // first row
    if (colIndex == 0) {
      // first row, first char
    } else if (colIndex == chars.length - 1) {
      // first row, last char
    } else {
      // first row, in-between char
    }
  } else if (rowIndex == lines.length - 1) {
    // last row
    if (colIndex == 0) {
      // last row, first char
    } else if (colIndex == chars.length - 1) {
      // last row, last char
    } else {
      // last row, in-between char
    }
  } else {
    // in-between rows
    if (colIndex == 0) {
      // in-between rows, first char
    } else if (colIndex == chars.length - 1) {
      // in-between rows, last char
    } else {
      // in-between rows, in-between char
    }
  }
}

function solve() {
  const input = fs.readFileSync("./inputs/3.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let answer = 0;
  const lines = input.split("\n");

  lines.forEach((line, rowIndex) => {
    const chars = line.split("");
    let numString = "";
    let shouldCount = false;
    chars.forEach((char, colIndex) => {
      if (isNaN(char)) {
        if (shouldCount) {
          answer += Number(numString);
        }
        shouldCount = false;
        numString = "";
        return;
      }

      numString += char;
      shouldCount =
        shouldCount || checkCountable({ lines, chars, rowIndex, colIndex });

      if (colIndex == chars.length - 1) {
        if (shouldCount) {
          answer += Number(numString);
        }
        shouldCount = false;
        numString = "";
      }
      if (rowIndex == 0) {
        // first row
        if (colIndex == 0) {
          // first row, first char
        } else if (colIndex == chars.length - 1) {
          // first row, last char
        } else {
          // first row, in-between char
        }
      } else if (rowIndex == lines.length - 1) {
        // last row
        if (colIndex == 0) {
          // last row, first char
        } else if (colIndex == chars.length - 1) {
          // last row, last char
        } else {
          // last row, in-between char
        }
      } else {
        // in-between rows
        if (colIndex == 0) {
          // in-between rows, first char
        } else if (colIndex == chars.length - 1) {
          // in-between rows, last char
        } else {
          // in-between rows, in-between char
        }
      }
    });
  });
  console.log({ answer });
}

solve();
