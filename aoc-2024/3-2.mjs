import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/3.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const toFind = new RegExp(/do\(\)|don\'t\(\)|mul\(\d{1,3},\d{1,3}\)/g);
  let ans = 0;
  let enabled = true;
  input.match(toFind).forEach((ins) => {
    if (ins.match(new RegExp(/do\(\)/))) {
      enabled = true;
      return;
    } else if (ins.match(new RegExp(/don\'t\(\)/))) {
      enabled = false;
      return;
    }
    if (enabled) {
      const numbersRegex = new RegExp(/(\d{1,3}),(\d{1,3})/);
      const regexMatch = ins.match(numbersRegex);
      ans += +regexMatch[1] * +regexMatch[2];
    }
  });
  console.log({ ans });
}

solve();
