import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/10.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let cycle = 0;
  let X = 1;
  let sum = 0;
  const inputs = input.split("\n");
  for (const instruction of inputs) {
    if (instruction === "noop") {
      cycle++;
      if ([20, 60, 100, 140, 180, 220].includes(cycle)) {
        console.log(cycle);
        sum += X * cycle;
      }
    } else {
      let [, change] = instruction.split(" ");
      change = +change;
      cycle++;
      if ([20, 60, 100, 140, 180, 220].includes(cycle)) {
        console.log(cycle);
        sum += X * cycle;
      }
      cycle++;
      if ([20, 60, 100, 140, 180, 220].includes(cycle)) {
        console.log(cycle);
        sum += X * cycle;
      }
      X += change;
    }
  }
  console.log(sum);
}

solve();

// WA: 3140, 3060
