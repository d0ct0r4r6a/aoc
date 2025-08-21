import fs from "fs";
// 15883 (low), 26710 (low)

function solve() {
  const input = fs.readFileSync("./inputs/13.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const patterns = input.split("\n\n");
  let answer = 0;
  patterns.forEach((pattern, pIndex) => {
    const lines = pattern.split("\n");
    let [horizontalIndices, newHorizontalIndices] =
      findPossibleMirrorIndices(lines);
    let [verticalIndices, newVerticalIndices] = findPossibleMirrorIndices(
      lines,
      "vertical"
    );
    const formations = swapRowCol(lines);
    // console.log("before filter", { horizontalIndices, verticalIndices });

    // horizontalIndices = horizontalIndices.filter((index) => {
    //   return checkMirrorIndex(lines, index);
    // });
    // verticalIndices = verticalIndices.filter((index) => {
    //   return checkMirrorIndex(formations, index);
    // });

    console.log("after filter", {
      horizontalIndices,
      verticalIndices,
      newHorizontalIndices,
      newVerticalIndices,
    });

    let value = 0;
    if (horizontalIndices.length || newHorizontalIndices.length) {
      value = ((newHorizontalIndices[0] ?? horizontalIndices[0]) + 1) * 100;
    } else if (verticalIndices.length || newVerticalIndices.length) {
      value = (newVerticalIndices[0] ?? verticalIndices[0]) + 1;
    }
    answer += value;
  });
  console.log({ answer });
}

function checkMirrorIndex(lines, index) {
  let checkIndex = index;
  let check2Index = index + 1;
  let counter = 0;
  while (checkIndex >= 0) {
    if (lines[checkIndex] == lines[check2Index]) {
      counter++;
      if (checkIndex == 0 || check2Index == lines.length - 1) {
        return true;
      }
    } else {
      break;
    }
    checkIndex--;
    check2Index++;
  }
  return false;
}

function looseCheckMirrorIndex(lines, index) {
  let checkIndex = index;
  let check2Index = index + 1;
  let counter = 0;
  let hasLooseChecked = false;
  while (checkIndex >= 0) {
    if (lines[checkIndex] == lines[check2Index]) {
      counter++;
      if (checkIndex == 0 || check2Index == lines.length - 1) {
        return true;
      }
    } else if (
      !hasLooseChecked &&
      lines[checkIndex] &&
      lines[check2Index] &&
      countStringDiff(lines[checkIndex], lines[check2Index]) == 1
    ) {
      hasLooseChecked = true;
      if (checkIndex == 0 || check2Index == lines.length - 1) {
        return true;
      }
    } else {
      break;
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
 * @param {string} str1
 * @param {string} str2
 */
function countStringDiff(str1, str2) {
  let count = 0;
  for (let i = 0; i < str1.length; i++) {
    if (str1.charAt(i) != str2.charAt(i)) {
      count++;
    }
  }
  return count;
}

/**
 *
 * @param {string[]} lines
 */
function findPossibleMirrorIndices(lines, orientation = "horizontal") {
  if (orientation == "vertical") {
    lines = swapRowCol(lines);
  }
  let possibleIndices = [];
  const newPossible = [];
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i] == lines[i + 1]) {
      possibleIndices.push(i);
    }
  }
  const checkedIndices = possibleIndices.filter((index) =>
    checkMirrorIndex(lines, index)
  );
  const looseCheckedIndices = possibleIndices.filter((index) =>
    looseCheckMirrorIndex(lines, index)
  );
  for (let i = 0; i < lines.length - 1; i++) {
    if (
      countStringDiff(lines[i], lines[i + 1]) === 1 &&
      looseCheckMirrorIndex(lines, i)
    ) {
      newPossible.push(i);
    }
  }
  return [
    looseCheckedIndices.filter(
      (looseIndex) => !checkedIndices.includes(looseIndex)
    ),
    newPossible,
  ];
}

function swapRowCol(lines) {
  const swapped = Array(lines[0].length)
    .fill("")
    .map(() => []);
  lines.forEach((line) => {
    for (let i = 0; i < line.length; i++) {
      swapped[i] += line.charAt(i);
    }
  });
  return swapped;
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
