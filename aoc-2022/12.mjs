import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/12.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const rows = input.split("\n");
  const shortestDistanceArr = [];
  let startPos = null;
  let endPos = null;
  let rowIndex = 0;
  function availableDir(curPos) {
    const [curY, curX] = curPos;
    const currChar = curPos === startPos ? 97 : rows[curY].charCodeAt(curX);
    let rightChar, leftChar, upChar, downChar;
    if (curY + 1 < rows.length) {
      downChar = rows[curY + 1].charCodeAt(curX);
    }
    if (curY - 1 >= 0) {
      upChar = rows[curY - 1].charCodeAt(curX);
    }
    if (curX + 1 < rows[0].length) {
      rightChar = rows[curY].charCodeAt(curX + 1);
    }
    if (curX - 1 >= 0) {
      leftChar = rows[curY].charCodeAt(curX - 1);
    }
    const dirs = [];
    if ([currChar - 1, currChar, currChar + 1].includes(upChar)) {
      dirs.push([curY - 1, curX]);
    }
    if ([currChar - 1, currChar, currChar + 1].includes(rightChar)) {
      dirs.push([curY, curX + 1]);
    }
    if ([currChar - 1, currChar, currChar + 1].includes(downChar)) {
      dirs.push([curY + 1, curX]);
    }
    if ([currChar - 1, currChar, currChar + 1].includes(leftChar)) {
      dirs.push([curY, curX - 1]);
    }
    return dirs;
  }

  for (const row of rows) {
    shortestDistanceArr.push(Array(row.length).fill(Infinity));
    const startIndex = row.split("").findIndex((char) => char === "S");
    if (startIndex >= 0) startPos = [rowIndex, startIndex];
    const endIndex = row.split("").findIndex((char) => char === "E");
    if (endIndex >= 0) endPos = [rowIndex, endIndex];
    rowIndex++;
  }
  shortestDistanceArr[startPos[0]][startPos[1]] = 0;
  console.log("START", startPos, "END", endPos);
  const checkingPos = [startPos];
  while (checkingPos.length) {
    const dirs = availableDir(checkingPos[0]);
    let curPos = startPos;
    for (const dir of dirs) {
      console.log("DIR", dir);
      let nextDest = shortestDistanceArr[dir[0]][dir[1]];
      let currentShortest = shortestDistanceArr[curPos[0]][curPos[1]];
      console.log(currentShortest, nextDest);
      if (currentShortest + 1 <= nextDest) {
        shortestDistanceArr[dir[0]][dir[1]] = currentShortest + 1;
        checkingPos.push(dir);
      }
    }
    if (checkingPos[0] === endPos) {
      break;
    }
    checkingPos.shift();
  }
  console.log(shortestDistanceArr[endPos[0]][endPos[1]]);
  // for (const shortest of shortestDistanceArr) {
  //   console.log(shortest);
  // }
}

solve();
