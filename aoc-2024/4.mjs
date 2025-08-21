import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/4.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const horizontals = input.split("\n").map((rowString) => rowString.split(""));
  const verticals = [];
  for (let i = 0; i < horizontals.length; i++) {
    const arr = [];
    horizontals.forEach((rowArr) => {
      arr.push(rowArr[i]);
    });
    verticals.push(arr);
  }
  const twoEightDiagonals = [];
  const sCoords = new Array(horizontals.length).fill(1).map((_, i) => [0, i]);
  sCoords.push(
    ...new Array(horizontals.length - 1)
      .fill(1)
      .map((_, i) => [i + 1, horizontals.length - 1])
  );
  const eCoords = sCoords.map(([x, y]) => [y, x]);
  for (let i = 0; i < sCoords.length; i++) {
    let start = sCoords[i];
    let end = eCoords[i];
    let j = 0;
    const arr = [];
    while (start[0] + j <= end[0]) {
      arr.push(horizontals[start[0] + j][start[1] - j]);
      j++;
    }
    twoEightDiagonals.push(arr);
  }

  const tenFourDiagonals = [];
  const startCoords = new Array(horizontals.length)
    .fill(1)
    .map((_, i) => [i, 0]);
  startCoords.push(...startCoords.slice(1).map(([x, y]) => [y, x]));
  const endCoords = new Array(horizontals.length)
    .fill(1)
    .map((_, i) => [horizontals.length - 1, horizontals.length - 1 - i]);
  endCoords.push(...endCoords.slice(1).map(([x, y]) => [y, x]));

  for (let i = 0; i < startCoords.length; i++) {
    let start = startCoords[i];
    let end = endCoords[i];
    let j = 0;
    const arr = [];
    while (start[0] + j <= end[0]) {
      arr.push(horizontals[start[0] + j][start[1] + j]);
      j++;
    }
    tenFourDiagonals.push(arr);
  }
  // console.log({ horizontals, verticals, twoEightDiagonals, tenFourDiagonals });
  let ans = 0;
  horizontals.forEach((row) => {
    let str = row.join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
    str = row.reverse().join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
  });
  verticals.forEach((row) => {
    let str = row.join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
    str = row.reverse().join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
  });
  twoEightDiagonals.forEach((row) => {
    let str = row.join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
    str = row.reverse().join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
  });
  tenFourDiagonals.forEach((row) => {
    let str = row.join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
    str = row.reverse().join("");
    ans += str.match(/XMAS/g)?.length ?? 0;
  });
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
