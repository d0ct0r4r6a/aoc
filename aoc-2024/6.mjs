import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/6.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const obstPerRow = {};
  const obstPerCol = {};
  const posDict = {};
  let dir = "up";
  let pos = [undefined, undefined];
  const rows = input.split("\n");
  const dimension = rows.length;
  rows.forEach((row, rowI) => {
    row.split("").forEach((col, colI) => {
      if (col === "#") {
        if (rowI in obstPerRow) {
          obstPerRow[rowI].push(colI);
        } else {
          obstPerRow[rowI] = [colI];
        }
        if (colI in obstPerCol) {
          obstPerCol[colI].push(rowI);
        } else {
          obstPerCol[colI] = [rowI];
        }
      } else if (col === "^") {
        posDict[toKey(rowI, colI)] = 1;
        pos = [rowI, colI];
      }
    });
  });
  const uniquePos = [];
  uniquePos.push(pos);
  while (
    (pos[0] !== 0 && dir === "up") ||
    (pos[0] !== rows.length - 1 && dir === "down") ||
    (pos[1] !== 0 && dir === "left") ||
    (pos[1] !== rows.length - 1 && dir === "right")
  ) {
    const currRow = pos[0];
    const currCol = pos[1];
    let obst = [];
    if (dir === "up") {
      obst = obstPerCol[currCol] ?? [];
      obst = obst.filter((obs) => obs < currRow);
      if (obst.length) {
        const targetRow = obst.at(-1) + 1;
        uniquePos.push(
          ...Array(Math.abs(targetRow - currRow))
            .fill(1)
            .map((_, i) => [currRow - 1 - i, currCol])
        );
        pos = [targetRow, currCol];
        dir = "right";
      } else {
        console.log({
          dimension,
          currRow,
        });
        uniquePos.push(
          ...Array(Math.abs(dimension - 1 - currRow))
            .fill(1)
            .map((_, i) => [currRow - 1 - i, currCol])
        );
        break;
      }
    } else if (dir === "right") {
      obst = obstPerRow[currRow] ?? [];
      obst = obst.filter((obs) => obs > currCol);
      if (obst.length) {
        const targetCol = obst[0] - 1;
        uniquePos.push(
          ...Array(Math.abs(targetCol - currCol))
            .fill(1)
            .map((_, i) => [currRow, currCol + 1 + i])
        );
        pos = [currRow, targetCol];
        dir = "down";
      } else {
        uniquePos.push(
          ...Array(Math.abs(dimension - 1 - currCol))
            .fill(1)
            .map((_, i) => [currRow, currCol + 1 + i])
        );
        break;
      }
    } else if (dir === "down") {
      obst = obstPerCol[currCol] ?? [];
      obst = obst.filter((obs) => obs > currRow);
      if (obst.length) {
        const targetRow = obst[0] - 1;
        uniquePos.push(
          ...Array(Math.abs(targetRow - currRow))
            .fill(1)
            .map((_, i) => [currRow + 1 + i, currCol])
        );
        pos = [targetRow, currCol];
        dir = "left";
      } else {
        uniquePos.push(
          ...Array(Math.abs(dimension - 1 - currRow))
            .fill(1)
            .map((_, i) => [currRow + 1 + i, currCol])
        );
        break;
      }
    } else if (dir === "left") {
      obst = obstPerRow[currRow] ?? [];
      obst = obst.filter((obs) => obs < currCol);
      if (obst.length) {
        const targetCol = obst.at(-1) + 1;
        uniquePos.push(
          ...Array(Math.abs(currCol - targetCol))
            .fill(1)
            .map((_, i) => [currRow, currCol - 1 - i])
        );
        pos = [currRow, targetCol];
        dir = "up";
      } else {
        uniquePos.push(
          ...Array(Math.abs(dimension - 1 - currCol))
            .fill(1)
            .map((_, i) => [currRow, currCol - 1 - i])
        );
        break;
      }
    }
  }
  const uniqueKeys = uniquePos.map((pos) => toKey(...pos));
  const keySet = new Set(uniqueKeys);
  console.log(keySet.size);
}

solve();

//4549 too high

function toKey(rowI, colI) {
  return `${rowI}-${colI}`;
}
