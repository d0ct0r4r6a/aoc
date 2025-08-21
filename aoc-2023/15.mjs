import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/15.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const strings = input.split(",");
  // const strings = ["HASH"];
  let answer = 0;
  strings.forEach((string) => {
    answer += HASH(string);
  });
  console.log({ answer });
}

/**
 *
 * @param {string} str
 */
function HASH(str) {
  let value = 0;
  str.split("").forEach((char) => {
    const ascii = char.charCodeAt(0);
    value += ascii;
    value *= 17;
    value %= 256;
  });
  return value;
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
