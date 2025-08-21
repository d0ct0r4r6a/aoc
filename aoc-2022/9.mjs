import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/9.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const moves = input.split("\n");
  let visitCount = 1;
  function getNextHeadPosition(dir, curPos) {
    let [x, y] = curPos.split(",");
    x = Number(x);
    y = Number(y);
    if (dir === "L") {
      return `${x - 1},${y}`;
    } else if (dir === "R") {
      return `${x + 1},${y}`;
    } else if (dir === "U") {
      return `${x},${y + 1}`;
    } else {
      return `${x},${y - 1}`;
    }
  }
  function isAdj(hPos, tPos) {
    let [hX, hY] = hPos.split(",");
    let [tX, tY] = tPos.split(",");
    hX = +hX;
    hY = +hY;
    tX = +tX;
    tY = +tY;
    const isLR = tY === hY && (hX === tX + 1 || hX === tX - 1 || hX === tX);
    const isUD = tX === hX && (hY === tY + 1 || hY === tY - 1 || hY === tY);
    const isDiag =
      (hX === tX + 1 && hY === tY + 1) ||
      (hX === tX + 1 && hY === tY - 1) ||
      (hX === tX - 1 && hY === tY + 1) ||
      (hX === tX - 1 && hY === tY - 1);
    return isLR || isUD || isDiag;
  }
  function getNextTailPosition(hPos, tPos) {
    let [hX, hY] = hPos.split(",");
    let [tX, tY] = tPos.split(",");
    hX = +hX;
    hY = +hY;
    tX = +tX;
    tY = +tY;

    if (hX === tX) {
      if (hY === tY + 2) {
        console.log("mu");
        return `${tX},${tY + 1}`;
      } else if (hY === tY - 2) {
        console.log("md");
        return `${tX},${tY - 1}`;
      }
    } else if (hY === tY) {
      if (hX === tX + 2) {
        console.log("mr");
        return `${tX + 1},${tY}`;
      } else if (hX === tX - 2) {
        console.log("ml");
        return `${tX - 1},${tY}`;
      }
    } else if ((hX > tX + 1 && hY == tY + 1) || (hY > tY + 1 && hX == tX + 1)) {
      return `${tX + 1},${tY + 1}`;
    } else if ((hX > tX + 1 && hY == tY - 1) || (hY < tY - 1 && hX == tX + 1)) {
      return `${tX + 1},${tY - 1}`;
    } else if ((hX < tX - 1 && hY == tY + 1) || (hY > tY + 1 && hX == tX - 1)) {
      return `${tX - 1},${tY + 1}`;
    } else if ((hX < tX - 1 && hY == tY - 1) || (hY < tY - 1 && hX == tX - 1)) {
      return `${tX - 1},${tY - 1}`;
    }
  }
  const tPosDict = {
    "0,0": 1,
  };
  let hPos = "0,0";
  let tPos = "0,0";
  for (let move of moves) {
    let [dir, count] = move.split(" ");
    count = Number(count);
    for (let i = 1; i <= count; i++) {
      hPos = getNextHeadPosition(dir, hPos);
      const isAdjacent = isAdj(hPos, tPos);
      if (isAdjacent) {
        continue;
      } else {
        tPos = getNextTailPosition(hPos, tPos);
        if (!tPosDict[tPos]) {
          visitCount++;
          tPosDict[tPos] = 1;
        }
      }
      // if (!positionDict[position]) {
      //   positionDict[position] = 1;
      //   visitCount++;
      // } else {
      //   positionDict[position]++;
      // }
    }
  }

  console.log(visitCount);
}

solve();
// AC: 6406
// WA: 6405
