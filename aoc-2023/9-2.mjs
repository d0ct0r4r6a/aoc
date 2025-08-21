import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/9.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const exps = [];
  input.split("\n").forEach((line) => {
    let diffArrs = [];
    const originalSteps = line.split(" ");
    let steps = originalSteps;
    while (true) {
      const diffArr = [];
      steps.forEach((step, index) => {
        if (index === 0) return;
        const diff = +step - +steps[index - 1];
        diffArr.push(diff);
      });
      diffArrs.push(diffArr);
      // console.log({ steps, diffArr });
      steps = diffArr;

      if (diffArr.every((diff) => diff === 0)) {
        break;
      }
    }
    diffArrs.reverse();
    let exp = diffArrs.reduce((acc, curr, currIndex) => {
      const first = curr[0];
      const returnVal = first - acc;
      console.log({ curr, acc, returnVal, first });
      return returnVal;
    }, 0);
    exp = +originalSteps[0] - exp;
    exps.push(exp);
  });
  console.log({ exps });
  console.log({
    answer: exps.reduce((acc, curr) => acc + curr, 0),
  });
}

solve();
/**
 * 1   3   6  10  15  21
    2   3   4   5   6
      1   1   1   1
      0  0   0   0
 *
 */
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
