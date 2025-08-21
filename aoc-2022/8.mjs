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
  function checkLeft({ rowIndex, colIndex, height }) {
    const row = rows[rowIndex];
    for (let checkIndex = colIndex - 1; checkIndex >= 0; checkIndex--) {
      if (Number(row.charAt(checkIndex)) >= height) {
        return false;
      }
    }
    return true;
  }
  function checkRight({ rowIndex, colIndex, height }) {
    const row = rows[rowIndex];
    for (
      let checkIndex = colIndex + 1;
      checkIndex <= MAX_COL - 1;
      checkIndex++
    ) {
      if (Number(row.charAt(checkIndex)) >= height) {
        return false;
      }
    }
    return true;
  }
  function checkUp({ rowIndex, colIndex, height }) {
    for (let checkIndex = rowIndex - 1; checkIndex >= 0; checkIndex--) {
      const checkRow = rows[checkIndex];
      if (Number(checkRow.charAt(colIndex)) >= height) {
        return false;
      }
    }
    return true;
  }
  function checkDown({ rowIndex, colIndex, height }) {
    for (
      let checkIndex = rowIndex + 1;
      checkIndex <= MAX_ROW - 1;
      checkIndex++
    ) {
      const checkRow = rows[checkIndex];
      if (Number(checkRow.charAt(colIndex)) >= height) {
        return false;
      }
    }
    return true;
  }
  for (let rowIndex = 1; rowIndex < MAX_ROW - 1; rowIndex++) {
    for (let colIndex = 1; colIndex < MAX_COL - 1; colIndex++) {
      const height = Number(rows[rowIndex].charAt(colIndex));
      const isUpVisible = checkUp({ colIndex, rowIndex, height });
      const isLeftVisible = checkLeft({ colIndex, rowIndex, height });
      const isRightVisible = checkRight({ colIndex, rowIndex, height });
      const isDownVisible = checkDown({ colIndex, rowIndex, height });
      if (isUpVisible || isLeftVisible || isRightVisible || isDownVisible) {
        visibleCount++;
      }
    }
  }
  console.log(visibleCount);
}

solve();
