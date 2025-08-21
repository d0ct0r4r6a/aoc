import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/8.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const rows = input.split("\n");
  const MAX_COL = 99;
  const MAX_ROW = 99;
  let visibleCount = MAX_COL * 2 + 97 * 2;
  function countLeft({ rowIndex, colIndex, height }) {
    const row = rows[rowIndex];
    let treeCount = 0;
    for (let checkIndex = colIndex - 1; checkIndex >= 0; checkIndex--) {
      treeCount++;
      if (Number(row.charAt(checkIndex)) >= height) {
        return treeCount;
      }
    }
    return treeCount;
  }
  function countRight({ rowIndex, colIndex, height }) {
    const row = rows[rowIndex];
    let treeCount = 0;
    for (
      let checkIndex = colIndex + 1;
      checkIndex <= MAX_COL - 1;
      checkIndex++
    ) {
      treeCount++;
      if (Number(row.charAt(checkIndex)) >= height) {
        return treeCount;
      }
    }
    return treeCount;
  }
  function countUp({ rowIndex, colIndex, height }) {
    let treeCount = 0;
    for (let checkIndex = rowIndex - 1; checkIndex >= 0; checkIndex--) {
      treeCount++;
      const checkRow = rows[checkIndex];
      if (Number(checkRow.charAt(colIndex)) >= height) {
        return treeCount;
      }
    }
    return treeCount;
  }
  function countDown({ rowIndex, colIndex, height }) {
    let treeCount = 0;
    for (
      let checkIndex = rowIndex + 1;
      checkIndex <= MAX_ROW - 1;
      checkIndex++
    ) {
      treeCount++;
      const checkRow = rows[checkIndex];
      if (Number(checkRow.charAt(colIndex)) >= height) {
        return treeCount;
      }
    }
    return treeCount;
  }
  let maxScore = -Infinity;
  for (let rowIndex = 1; rowIndex < MAX_ROW - 1; rowIndex++) {
    for (let colIndex = 1; colIndex < MAX_COL - 1; colIndex++) {
      const height = Number(rows[rowIndex].charAt(colIndex));
      const treeUp = countUp({ colIndex, rowIndex, height });
      const treeLeft = countLeft({ colIndex, rowIndex, height });
      const treeRight = countRight({ colIndex, rowIndex, height });
      const treeDown = countDown({ colIndex, rowIndex, height });
      const score = treeUp * treeDown * treeLeft * treeRight;
      if (score > maxScore) {
        maxScore = score;
      }
    }
  }
  console.log(maxScore);
}

solve();
