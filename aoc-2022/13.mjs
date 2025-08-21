import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/13.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const inputs = input.split("\n");
  let rowIndex = 0;
  const packetPairs = [];
  for (const row of inputs) {
    if (rowIndex % 3 == 0) {
      packetPairs.push({
        left: JSON.parse(row),
      });
    } else if (rowIndex % 3 == 1) {
      packetPairs[packetPairs.length - 1].right = JSON.parse(row);
    }
    rowIndex++;
  }
  function compareElem(left, right) {
    while (left.length || right.length) {
      if (left.length && !right.length) {
        return false;
      } else if (!left.length && right.length) {
        return true;
      }
      if (Array.isArray(left[0]) && Array.isArray(right[0])) {
        const compareResult = compareElem(left[0], right[0]);
        if (typeof compareResult === "undefined") {
          left.shift();
          right.shift();
        } else {
          return compareResult;
        }
      } else if (Number.isInteger(left[0]) && Number.isInteger(right[0])) {
        if (left[0] < right[0]) {
          return true;
        } else if (left[0] > right[0]) {
          return false;
        } else {
          left.shift();
          right.shift();
        }
      } else if (Number.isInteger(left[0]) && Array.isArray(right[0])) {
        left[0] = [left[0]];
      } else if (Array.isArray(left[0]) && Number.isInteger(right[0])) {
        right[0] = [right[0]];
      }
    }
  }
  for (const packetPair of packetPairs) {
    const { left, right } = packetPair;
    packetPair.isRight = compareElem(left, right);
  }
}

solve();
