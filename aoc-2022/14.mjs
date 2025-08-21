import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/14.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const rows = input.split("\n");
  const wall = Array(172).fill(Array(535).fill("."));
  for (const row of rows) {
    const coordinates = row.split(" -> ");
    for (let i = 0; i < coordinates.length - 1; i++) {
      const curCoord = coordinates[i];
      const nextCoord = coordinates[i + 1];
      let [curX, curY] = curCoord.split(",");
      let [nextX, nextY] = nextCoord.split(",");
      curX = +curX;
      curY = +curY;
      nextX = +nextX;
      nextY = +nextY;
      if (curX == nextX) {
        if (nextY < curY) {
          for (let j = curY; j >= nextY; j--) {
            wall[j][curX] = "#";
          }
        } else {
          for (let j = curY; j <= nextY; j++) {
            wall[j][curX] = "#";
          }
        }
      } else if (curY == nextY) {
        if (nextX < curX) {
          for (let j = curX; j >= nextX; j--) {
            wall[curY][j] = "#";
          }
        } else {
          for (let j = curX; j <= nextX; j++) {
            wall[curY][j] = "#";
          }
        }
      }
    }
  }
  let sandCount = 0;
  loop1: while (true) {
    let sandX = 500;
    let sandY = 0;
    for (let y = 1; y <= 172; y++) {
      if (y == 172) {
        break loop1;
      }
      // if (wall[sandY + y] === undefined) {
      //   console.log(sandY, y);
      //   console.log(wall[sandY + y]);
      // }
      if (["#", "o"].includes(wall[sandY + y][sandX])) {
        if (["#", "o"].includes(wall[sandY + y][sandX - 1])) {
          if (["#", "o"].includes(wall[sandY + y][sandX + 1])) {
            wall[sandY][sandX] = "o";
            sandCount++;
          }
        }
      } else {
        continue;
      }
    }
  }
  console.log(sandCount);
}

solve();

// WA: 171
