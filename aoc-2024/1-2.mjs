import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/1.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const firstArr = [];
  const sArr = [];
  const fo = {};
  const so = {};
  const numbers = input
    .split("\n")
    .slice(0, -1)
    .map((line) => {
      const [f, s] = line.split("   ");
      if (f in fo) {
        fo[f]++;
      } else {
        fo[f] = 1;
      }
      if (s in so) {
        so[s]++;
      } else {
        so[s] = 1;
      }
      firstArr.push(+f);
      sArr.push(+s);
      return [f, s];
    });
  let ans = 0;
  firstArr.forEach((val) => {
    ans += val * (so[val] ?? 0);
  });
  console.log({ so, firstArr, ans });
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
