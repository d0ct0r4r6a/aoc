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
    if (ID == 2) {
      console.log({ gameInfo });
    }
    const picks = gameInfo.split("; ");
    const isImpossible = picks.some((pick) => {
      let red = 0,
        green = 0,
        blue = 0;
      const ballQuantities = pick.split(", ");
      let impossible = false;
      if (ID == 2) {
        // console.log({ ballQuantities });
      }
      ballQuantities.forEach((ballQuantity) => {
        const quantity = Number(ballQuantity.split(" ")[0]);
        if (ID == 2) {
          // console.log({ ballQuantity, quantity });
        }
        if (ballQuantity.includes("red")) {
          red = quantity;
          if (quantity > QTY_RCUBES) {
            impossible = true;
          }
        } else if (ballQuantity.includes("green")) {
          green = quantity;
          if (quantity > QTY_GCUBES) {
            impossible = true;
          }
        } else if (ballQuantity.includes("blue")) {
          blue = quantity;
          if (quantity > QTY_BCUBES) {
            impossible = true;
          }
        }
      });
      return impossible;
    });
    console.log({ ID, isImpossible });
    if (!isImpossible) {
      answer += ID;
    }
  });

  console.log({ answer });
}

solve();
