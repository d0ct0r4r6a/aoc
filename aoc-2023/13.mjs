import fs from "fs";
// 8783 (low), 27676 (low), 34189 (high), 39238 (x), 31382(x), 29846 (x), 24883 (x)
/**
 * That's not the right answer.
 * Curiously, it's the right answer for someone else;
 * you might be logged in to the wrong account or just unlucky.
 * In any case, you need to be using your puzzle input.
 * If you're stuck, make sure you're using the full input data;
 * there are also some general tips on the about page, or you can ask for hints on the subreddit.
 * Because you have guessed incorrectly 6 times on this puzzle, please wait 5 minutes before trying again. [Return to Day 13]
 */
function solve() {
  const input = fs.readFileSync("./inputs/13.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const patterns = input.split("\n\n");
  let answer = 0;
  patterns.forEach((pattern, pIndex) => {
    const lines = pattern.split("\n");
    const totalHorizontal = lines.length;
    const totalVertical = lines[0].length;
    let horizontalIndices = findShouldBeHorizontalIndex(lines);
    let verticalIndices = findShouldBeVerticalIndex(lines);
    const formations = Array(lines[0].length)
      .fill("")
      .map(() => []);
    lines.forEach((line) => {
      for (let i = 0; i < line.length; i++) {
        formations[i] += line.charAt(i);
      }
    });
    horizontalIndices = horizontalIndices.filter((index) => {
      const count = checkHorizontal(lines, index);
      return typeof count === "number";
    });
    verticalIndices = verticalIndices.filter((index) => {
      const count = checkHorizontal(formations, index);
      return typeof count === "number";
    });

    let value = 0;
    console.log(`Pattern #${pIndex + 1}`);
    print(lines);
    // if (
    //   horizontalIndices.length > 0 &&
    //   typeof verticalIndices === "number"
    // ) {
    //   // if (
    //   //   Math.min(
    //   //     Math.abs(totalHorizontal - horizontalIndex + 1),
    //   //     horizontalIndex + 1
    //   //   ) >
    //   //   Math.min(
    //   //     Math.abs(totalVertical - verticalIndex + 1),
    //   //     verticalIndex + 1
    //   //   )
    //   // ) {
    //   //   value += (horizontalIndex + 1) * 100;
    //   // } else {
    //   //   value += verticalIndex + 1;
    //   // }
    //   console.log("HORIZONTAL");
    //   const horizontalMirrorCount = checkHorizontal(lines, horizontalIndices);
    //   const formations = Array(lines[0].length)
    //     .fill("")
    //     .map(() => []);
    //   lines.forEach((line) => {
    //     for (let i = 0; i < line.length; i++) {
    //       formations[i] += line.charAt(i);
    //     }
    //   });
    //   console.log("VERTICAL");
    //   const verticalMirrorCount = checkHorizontal(formations, verticalIndices);
    //   if (horizontalMirrorCount === false) {
    //     value = verticalIndices + 1;
    //   } else if (verticalMirrorCount === false) {
    //     value = (horizontalIndices + 1) * 100;
    //   } else {
    //     if (horizontalMirrorCount >= verticalMirrorCount) {
    //       value += (horizontalIndices + 1) * 100;
    //     } else {
    //       value += verticalIndices + 1;
    //     }
    //   }
    //   console.log({ horizontalMirrorCount, verticalMirrorCount });
    // } else if (typeof horizontalIndices === "number") {
    //   const horizontalMirrorCount = checkHorizontal(lines, verticalIndices);
    //   console.log("A", { horizontalMirrorCount });

    //   value = (horizontalIndices + 1) * 100;
    // } else if (typeof verticalIndices === "number") {
    //   const formations = Array(lines[0].length)
    //     .fill("")
    //     .map(() => []);
    //   lines.forEach((line) => {
    //     for (let i = 0; i < line.length; i++) {
    //       formations[i] += line.charAt(i);
    //     }
    //   });
    //   const verticalMirrorCount = checkHorizontal(formations, verticalIndices);
    //   // console.log("A", { verticalMirrorCount });
    //   value = verticalIndices + 1;
    // }
    if (horizontalIndices.length) {
      value = (horizontalIndices[0] + 1) * 100;
    } else if (verticalIndices.length) {
      value = verticalIndices[0] + 1;
    }
    console.log(`Pattern #${pIndex + 1}`, {
      // totalHorizontal,
      // totalVertical,
      horizontalIndex: horizontalIndices,
      verticalIndex: verticalIndices,
      value,
    });
    answer += value;
  });
  console.log({ answer });
}

function checkHorizontal(lines, horizontalIndex) {
  let checkIndex = horizontalIndex;
  let check2Index = horizontalIndex + 1;
  let counter = 0;
  while (checkIndex >= 0) {
    console.log(checkIndex, lines[checkIndex]);
    console.log(check2Index, lines[check2Index]);
    if (lines[checkIndex] == lines[check2Index]) {
      counter++;
    } else {
      break;
    }
    if (
      lines[checkIndex] == lines[check2Index] &&
      (checkIndex == 0 || check2Index == lines.length - 1)
    ) {
      return counter;
    }
    checkIndex--;
    check2Index++;
  }
  return false;
}

function print(lines) {
  lines.forEach((line) => {
    console.log(line);
  });
  console.log("========");
}

/**
 *
 * @param {string[]} lines
 */
function findShouldBeHorizontalIndex(lines) {
  const possibleIndices = [];
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i] == lines[i + 1]) {
      possibleIndices.push(i);
    }
  }
  return possibleIndices;
}

/**
 *
 * @param {string[]} lines
 */
function findShouldBeVerticalIndex(lines) {
  const formations = Array(lines[0].length)
    .fill("")
    .map(() => []);
  lines.forEach((line) => {
    for (let i = 0; i < line.length; i++) {
      formations[i] += line.charAt(i);
    }
  });
  const possibleIndices = [];
  for (let i = 0; i < formations.length - 1; i++) {
    if (formations[i] == formations[i + 1]) {
      possibleIndices.push(i);
    }
  }
  return possibleIndices;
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
