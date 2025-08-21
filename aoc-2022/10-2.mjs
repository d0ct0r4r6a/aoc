import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/10.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let cycle = 1;
  let X = 1;
  const crtLines = [];
  const inputs = input.split("\n");
  let crtLineIndex = Math.ceil(cycle / 40) - 1;
  for (const instruction of inputs) {
    if (instruction === "noop") {
      crtLineIndex = Math.ceil(cycle / 40) - 1;
      const curPixel = ((cycle - crtLineIndex * 40) % 41) - 1;
      if ([X - 1, X, X + 1].includes(curPixel)) {
        if (crtLines[crtLineIndex]) {
          crtLines[crtLineIndex] += "#";
        } else {
          crtLines[crtLineIndex] = "#";
        }
      } else {
        if (crtLines[crtLineIndex]) {
          crtLines[crtLineIndex] += ".";
        } else {
          crtLines[crtLineIndex] = ".";
        }
      }
      cycle++;
    } else {
      let [, change] = instruction.split(" ");
      change = +change;
      crtLineIndex = Math.ceil(cycle / 40) - 1;
      let curPixel = ((cycle - crtLineIndex * 40) % 41) - 1;
      if ([X - 1, X, X + 1].includes(curPixel)) {
        if (crtLines[crtLineIndex]) {
          crtLines[crtLineIndex] += "#";
        } else {
          crtLines[crtLineIndex] = "#";
        }
      } else {
        if (crtLines[crtLineIndex]) {
          crtLines[crtLineIndex] += ".";
        } else {
          crtLines[crtLineIndex] = ".";
        }
      }
      cycle++;

      crtLineIndex = Math.ceil(cycle / 40) - 1;
      curPixel = ((cycle - crtLineIndex * 40) % 41) - 1;
      if ([X - 1, X, X + 1].includes(curPixel)) {
        if (crtLines[crtLineIndex]) {
          crtLines[crtLineIndex] += "#";
        } else {
          crtLines[crtLineIndex] = "#";
        }
      } else {
        if (crtLines[crtLineIndex]) {
          crtLines[crtLineIndex] += ".";
        } else {
          crtLines[crtLineIndex] = ".";
        }
      }
      cycle++;
      X += change;
    }
  }
  for (let crtLine of crtLines) {
    console.log(crtLine);
  }
}

solve();

// WA:
