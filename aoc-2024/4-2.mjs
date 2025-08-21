import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/4.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const horizontals = input.split("\n").map((rowString) => rowString.split(""));
  let ans = 0;
  for (let i = 1; i < horizontals.length - 1; i++) {
    const row = horizontals[i];
    const prevRow = horizontals[i - 1];
    const nextRow = horizontals[i + 1];
    for (let j = 1; j < row.length - 1; j++) {
      const char = row[j];
      if (char === "A") {
        if (
          prevRow[j - 1] === "M" &&
          nextRow[j + 1] === "S" &&
          prevRow[j + 1] === "M" &&
          nextRow[j - 1] === "S"
        ) {
          ans++;
        } else if (
          prevRow[j - 1] === "M" &&
          nextRow[j + 1] === "S" &&
          prevRow[j + 1] === "S" &&
          nextRow[j - 1] === "M"
        ) {
          ans++;
        } else if (
          prevRow[j - 1] === "S" &&
          nextRow[j + 1] === "M" &&
          prevRow[j + 1] === "M" &&
          nextRow[j - 1] === "S"
        ) {
          ans++;
        } else if (
          prevRow[j - 1] === "S" &&
          nextRow[j + 1] === "M" &&
          prevRow[j + 1] === "S" &&
          nextRow[j - 1] === "M"
        ) {
          ans++;
        }
      }
    }
  }
  console.log({ ans });
}

solve();
/**
 * AB
CD

AC
BD

Diagonals 10-4 = C, AD, B
1,0 -> 1,0
0,0 -> 1,1
0,1 -> 0,1

Diagonals 2-8 = A, BC, D
0,0 -> 0,0
0,1 -> 1,0
1,1 -> 1,1

ABC
DEF
GHI

Diagonals 10-4 = G, DH, AEI, BF, C
2,0 -> 2,0
1,0 -> 2,1
0,0 -> 2,2
0,1 -> 1,2
0,2 -> 0,2

Diagnoals 2-8 = A, BD, CEG, FH, I
0,0 -> 0,0
0,1 -> 1,0
0,2 -> 2,0
1,2 -> 2,1
2,2 -> 2,2

 */
