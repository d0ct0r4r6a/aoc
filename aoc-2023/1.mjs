import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/1.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const numbers = input
    .split("\n")
    .map((line) => {
      const foundDigits = line.match(/\d/g);
      if (foundDigits.length === 1) {
        return Number(`${foundDigits[0]}${foundDigits[0]}`);
      }
      return Number(`${foundDigits[0]}${foundDigits[foundDigits.length - 1]}`);
    })
    .reduce((acc, num) => acc + num, 0);
  console.log({ numbers });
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
