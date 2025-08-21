import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/14.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  /**
   * @type string[]
   */
  const formations = Array(lines.length).fill("");
  lines.forEach((line) => {
    for (let i = 0; i < line.length; i++) {
      formations[i] += line.charAt(i);
    }
  });
  let answer = 0;
  formations.forEach((formation, index) => {
    let newFormation = formation.split("");
    newFormation = newFormation.reduce((acc, curr, index) => {
      if (curr == "O" || curr == "#") {
        return acc + curr;
      }
      // current index is '.' and potentially can be filled with 'O'
      const nextOIndex = newFormation
        .slice(index)
        .findIndex((char) => char === "O");
      const nextSquareIndex = newFormation
        .slice(index)
        .findIndex((char) => char === "#");
      if (nextOIndex == -1) {
        return acc + curr;
      }
      if (nextSquareIndex == -1) {
        newFormation[nextOIndex + index] = ".";
        return acc + "O";
      }
      if (nextOIndex < nextSquareIndex) {
        newFormation[nextOIndex + index] = ".";
        return acc + "O";
      }
      return acc + curr;
    }, "");
    formations[index] = newFormation;
  });
  formations.forEach((formation) => {
    console.log({ formation });
  });

  lines.forEach((line, index) => {
    let rockCounter = 0;
    formations.forEach((formation) => {
      if (formation.charAt(index) == "O") {
        rockCounter++;
      }
    });
    answer += rockCounter * (lines.length - index);
  });
  console.log({ answer });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D14-1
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
