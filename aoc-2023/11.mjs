import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/11.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  const expandedRowIndices = [];
  const expandedColIndices = [];
  const galaxyCoords = [];
  lines.forEach((line, index) => {
    if (line.replaceAll(".", "").length === 0) {
      expandedRowIndices.push(index);
    }
  });
  for (let colIndex = 0; colIndex < lines.length; colIndex++) {
    const column = [];
    for (let rowIndex = 0; rowIndex < lines.length; rowIndex++) {
      const currentChar = lines[rowIndex].charAt(colIndex);
      column.push(currentChar);
      if (currentChar == "#") {
        galaxyCoords.push([rowIndex, colIndex]);
      }
    }
    if (column.every((char) => char == ".")) {
      expandedColIndices.push(colIndex);
    }
  }
  const combinations = [];
  for (let i = 0; i < galaxyCoords.length - 1; i++) {
    const sliced = galaxyCoords.slice(i + 1);
    sliced.forEach((sliceGalaxy) => {
      combinations.push([galaxyCoords[i], sliceGalaxy]);
    });
  }
  let answer = 0;
  combinations.forEach((combination, index) => {
    const [firstCoord, secondCoord] = combination;
    let distance =
      Math.abs(secondCoord[0] - firstCoord[0]) +
      Math.abs(secondCoord[1] - firstCoord[1]);

    if (index == 35) {
      console.log({ distance });
    }

    let initialRows =
      firstCoord[0] < secondCoord[0]
        ? [firstCoord[0], secondCoord[0]]
        : [secondCoord[0], firstCoord[0]];
    for (let row = initialRows[0] + 1; row < initialRows[1]; row++) {
      if (index === 35) {
        console.log({ row });
      }
      if (expandedRowIndices.includes(row)) {
        distance += 999_999;
      }
    }

    let initialCols =
      firstCoord[1] < secondCoord[1]
        ? [firstCoord[1], secondCoord[1]]
        : [secondCoord[1], firstCoord[1]];
    for (let col = initialCols[0] + 1; col < initialCols[1]; col++) {
      if (expandedColIndices.includes(col)) {
        distance += 999_999;
      }
    }
    if (index == 35) {
      console.log({
        firstCoord,
        secondCoord,
        expandedColIndices,
        expandedRowIndices,
        distance,
      });
    }
    answer += distance;
  });
  console.log({ answer });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D11-1
 *
 *
 *
 */
