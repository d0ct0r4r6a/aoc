import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/2.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const QTY_RCUBES = 12;
  const QTY_GCUBES = 13;
  const QTY_BCUBES = 14;

  let answer = 0;

  input.split("\n").forEach((line, index) => {
    const ID = index + 1;
    const gameInfo = line.split(": ")[1];
    let power = 0;
    const picks = gameInfo.split("; ");
    let red = 0,
      green = 0,
      blue = 0;
    picks.forEach((pick) => {
      const ballQuantities = pick.split(", ");
      if (ID == 2) {
        // console.log({ ballQuantities });
      }
      ballQuantities.forEach((ballQuantity) => {
        const quantity = Number(ballQuantity.split(" ")[0]);
        if (ID == 2) {
          // console.log({ ballQuantity, quantity });
        }
        if (ballQuantity.includes("red")) {
          if (quantity > red) {
            red = quantity;
          }
        } else if (ballQuantity.includes("green")) {
          if (quantity > green) {
            green = quantity;
          }
        } else if (ballQuantity.includes("blue")) {
          if (quantity > blue) {
            blue = quantity;
          }
        }
      });
    });
    power = red * green * blue;
    answer += power;
  });

  console.log({ answer });
}

solve();
