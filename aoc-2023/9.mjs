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
    let exp = diffArrs.reduce((acc, curr) => {
      const last = curr[curr.length - 1];
      return acc + last;
    }, 0);
    console.log({ steps });
    exp += +originalSteps[originalSteps.length - 1];
    exps.push(exp);
  });
  console.log({ exps });
  console.log({
    answer: exps.reduce((acc, curr) => acc + curr, 0),
  });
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
