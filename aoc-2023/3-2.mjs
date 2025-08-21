import fs from "fs";

function getRatio({ lines, chars, rowIndex, colIndex }) {
  const top = lines?.[rowIndex - 1]?.[colIndex];
  const topRight = lines?.[rowIndex - 1]?.[colIndex + 1];
  const right = lines?.[rowIndex][colIndex + 1];
  const bottomRight = lines?.[rowIndex + 1]?.[colIndex + 1];
  const bottom = lines?.[rowIndex + 1]?.[colIndex];
  const bottomLeft = lines?.[rowIndex + 1]?.[colIndex - 1];
  const left = lines?.[rowIndex]?.[colIndex - 1];
  const topLeft = lines?.[rowIndex - 1]?.[colIndex - 1];

  const isTopNumber = typeof top === "string" && !isNaN(top);
  const isTopRightNumber = typeof topRight === "string" && !isNaN(topRight);
  const isRightNumber = typeof right === "string" && !isNaN(right);
  const isBottomRightNumber =
    typeof bottomRight === "string" && !isNaN(bottomRight);
  const isBottomNumber = typeof bottom === "string" && !isNaN(bottom);
  const isBottomLeftNumber =
    typeof bottomLeft === "string" && !isNaN(bottomLeft);
  const isLeftNumber = typeof left === "string" && !isNaN(left);
  const isTopLeftNumber = typeof topLeft === "string" && !isNaN(topLeft);

  let topCount = 0,
    rightCount = 0,
    bottomCount = 0,
    leftCount = 0;
  if (isTopLeftNumber && isTopNumber && isTopRightNumber) {
    topCount++;
  } else if (isTopLeftNumber && !isTopNumber && isTopRightNumber) {
    topCount += 2;
  } else if (
    (isTopLeftNumber && isTopNumber) ||
    (isTopRightNumber && isTopNumber)
  ) {
    topCount++;
  } else if (isTopNumber || isTopLeftNumber || isTopRightNumber) {
    topCount++;
  }

  if (isLeftNumber) {
    leftCount++;
  }
  if (isRightNumber) {
    rightCount++;
  }

  if (isBottomLeftNumber && isBottomNumber && isBottomRightNumber) {
    bottomCount++;
  } else if (isBottomLeftNumber && !isBottomNumber && isBottomRightNumber) {
    bottomCount += 2;
  } else if (
    (isBottomLeftNumber && isBottomNumber) ||
    (isBottomRightNumber && isBottomNumber)
  ) {
    bottomCount++;
  } else if (isBottomNumber || isBottomLeftNumber || isBottomRightNumber) {
    bottomCount++;
  }
  const totalCount = topCount + rightCount + bottomCount + leftCount;
  // console.log({ topCount, rightCount, bottomCount, leftCount });
  if (totalCount !== 2) {
    return 0;
  }
  let numStrings = [];
  let ratioString = "";

  if (topCount) {
    let startIndex = colIndex - 3;
    if (isTopLeftNumber && isTopNumber && isTopRightNumber) {
      startIndex = colIndex - 1;
    } else if (isTopLeftNumber) {
      if (isNaN(lines?.[rowIndex - 1]?.[colIndex - 3])) {
        startIndex = colIndex - 2;
      }
      if (isNaN(lines?.[rowIndex - 1]?.[colIndex - 2])) {
        startIndex = colIndex - 1;
      }
    } else if (isTopLeftNumber && isTopNumber) {
      if (isNaN(lines?.[rowIndex - 1]?.[colIndex - 2]))
        startIndex = colIndex - 1;
      else startIndex = colIndex - 2;
    } else if (isTopRightNumber && isTopNumber) {
      startIndex = colIndex;
    } else if (isTopNumber) {
      startIndex = colIndex;
    } else if (isTopRightNumber) {
      startIndex = colIndex + 1;
    }
    console.log({ startIndex });

    for (let charIndex = startIndex; charIndex <= colIndex + 3; charIndex++) {
      if (!isNaN(lines?.[rowIndex - 1]?.[charIndex])) {
        ratioString += lines?.[rowIndex - 1]?.[charIndex];
        if (charIndex === colIndex + 3) {
          numStrings.push(ratioString);
        }
      } else {
        numStrings.push(ratioString);
        ratioString = "";
        if (topCount === 1) {
          break;
        }
      }
    }
    ratioString = "";
  }
  console.log({ numStringsTop: numStrings });
  if (bottomCount) {
    let startIndex = colIndex - 3;
    if (isBottomLeftNumber && isBottomNumber && isBottomRightNumber) {
      startIndex = colIndex - 1;
    } else if (isBottomLeftNumber) {
      if (isNaN(lines?.[rowIndex + 1]?.[colIndex - 3])) {
        startIndex = colIndex - 2;
      }
      if (isNaN(lines?.[rowIndex + 1]?.[colIndex - 2])) {
        startIndex = colIndex - 1;
      }
    } else if (isBottomLeftNumber && isBottomNumber) {
      if (isNaN(lines?.[rowIndex + 1]?.[colIndex - 2])) {
        startIndex = colIndex - 1;
      } else {
        startIndex = colIndex - 2;
      }
    } else if (isBottomRightNumber && isBottomNumber) {
      startIndex = colIndex;
    } else if (isBottomNumber) {
      startIndex = colIndex;
    } else if (isBottomRightNumber) {
      startIndex = colIndex + 1;
    }

    for (let charIndex = startIndex; charIndex <= colIndex + 3; charIndex++) {
      if (!isNaN(lines?.[rowIndex + 1]?.[charIndex])) {
        ratioString += lines?.[rowIndex + 1]?.[charIndex];
        if (charIndex === colIndex + 3) {
          numStrings.push(ratioString);
        }
      } else {
        numStrings.push(ratioString);
        ratioString = "";
        if (bottomCount === 1) {
          break;
        }
      }
    }
    ratioString = "";
  }
  console.log({ numStringsBottom: numStrings });
  if (leftCount) {
    ratioString += [
      lines?.[rowIndex]?.[colIndex - 3],
      lines?.[rowIndex]?.[colIndex - 2],
      lines?.[rowIndex]?.[colIndex - 1],
    ]
      .filter((x) => !isNaN(x))
      .join("");
    numStrings.push(ratioString);
    ratioString = "";
  }
  console.log({ numStringsLeft: numStrings });
  if (rightCount) {
    ratioString += [
      lines?.[rowIndex]?.[colIndex + 1],
      lines?.[rowIndex]?.[colIndex + 2],
      lines?.[rowIndex]?.[colIndex + 3],
    ]
      .filter((x) => !isNaN(x))
      .join("");
    numStrings.push(ratioString);
    ratioString = "";
  }
  console.log({ numStringsRight: numStrings });

  return numStrings.reduce((acc, curr) => Number(curr) * acc, 1);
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
    chars.forEach((char, colIndex) => {
      if (char === "*") {
        const ratio = getRatio({ lines, chars, rowIndex, colIndex });
        console.log({ ratio });
        answer += ratio;
      }
    });
  });
  console.log({ answer });
}

solve();
