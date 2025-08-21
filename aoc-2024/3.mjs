import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/3.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const filtered = input.replaceAll(/[^mul\(\),\d]/g, "");
  const toFind = new RegExp(/mul\(\d{1,3},\d{1,3}\)/g);
  let ans = 0;
  filtered.match(toFind).forEach((ins) => {
    const numbersRegex = new RegExp(/(\d{1,3}),(\d{1,3})/);
    const regexMatch = ins.match(numbersRegex);
    ans += +regexMatch[1] * +regexMatch[2];
  });
  console.log({ ans });
}

solve();
