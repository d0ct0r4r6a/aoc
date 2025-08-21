import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/1.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const firstArr = [];
  const sArr = [];
  console.log(input.split("\n").at(-1));
  const numbers = input
    .split("\n")
    .slice(0, -1)
    .map((line) => {
      const [f, s] = line.split("   ");

      firstArr.push(+f);
      sArr.push(+s);
      return [f, s];
    });
  console.log({ numbers });
  firstArr.sort();
  sArr.sort();
  let ans = 0;
  firstArr.forEach((v, i) => {
    ans += Math.abs(v - sArr[i]);
    // console.log(i, v);
  });
  console.log({ f: firstArr.length, sArr: sArr.length, ans });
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
