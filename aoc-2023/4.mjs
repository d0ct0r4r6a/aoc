import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/4.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let answer = 0;
  input.split("\n").forEach((line) => {
    const numbers = line.split(": ")[1];
    const winningNumbers = numbers.split(" | ")[0].split(" ").filter(Boolean);
    const ourNumbers = numbers.split(" | ")[1].split(" ").filter(Boolean);
    let hit = 0;
    ourNumbers.forEach((ourNumber) => {
      if (winningNumbers.includes(ourNumber)) {
        hit++;
      }
    });
    if (hit) {
      answer += Math.pow(2, hit - 1);
    }
  });
  console.log({ answer });
}

solve();
