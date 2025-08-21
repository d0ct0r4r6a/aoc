import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/test-2.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let safe = 0;

  const reports = input.split("\n").forEach((line) => {
    let levels = line.split(" ");
    levels = levels.map((level) => +level);
    let type = undefined;
    let isSafe = true;
    console.log({ levels });
    for (let i = 1; i < levels.length; i++) {
      console.log({ type });
      if (levels[i] > levels[i - 1]) {
        const diff = levels[i] - levels[i - 1];
        if (type == "-" || diff > 3) {
          isSafe = false;
          break;
        }
        if (typeof type === "undefined") {
          type = "+";
        }
      } else if (levels[i] < levels[i - 1]) {
        const diff = levels[i - 1] - levels[i];
        if (type == "+" || diff > 3) {
          isSafe = false;
          break;
        }
        if (typeof type === "undefined") {
          type = "-";
        }
      } else {
        isSafe = false;
        break;
      }
    }
    if (isSafe) safe++;
  });

  console.log({ safe });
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
