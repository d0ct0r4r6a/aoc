import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/4.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  const cardsDict = Object.fromEntries(lines.map((_, index) => [index, 1]));

  lines.forEach((line, index) => {
    const numbers = line.split(": ")[1];
    const winningNumbers = numbers.split(" | ")[0].split(" ").filter(Boolean);
    const ourNumbers = numbers.split(" | ")[1].split(" ").filter(Boolean);
    let hit = 0;
    ourNumbers.forEach((ourNumber) => {
      if (winningNumbers.includes(ourNumber)) {
        hit++;
      }
    });
    for (let count = 0; count < cardsDict[index]; count++) {
      for (let i = 1; i <= hit; i++) {
        cardsDict[index + i]++;
      }
    }
  });
  console.log({
    answer: Object.values(cardsDict).reduce((acc, curr) => acc + curr, 0),
  });
}

solve();
