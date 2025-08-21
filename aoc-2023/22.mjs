import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/test-22.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  let biggestX = -Infinity;
  let biggestY = -Infinity;
  let biggestZ = -Infinity;
  const brickCoords = lines.map((line) => {
    const coordStringPairs = line.split("~");
    const firstCoord = coordStringPairs[0].split(",").map(Number);
    const secondCoord = coordStringPairs[1].split(",").map(Number);
    if (secondCoord[0] > biggestX) {
      biggestX = secondCoord[0];
    }
    if (secondCoord[1] > biggestY) {
      biggestY = secondCoord[1];
    }
    if (secondCoord[2] > biggestZ) {
      biggestZ = secondCoord[2];
    }
    return [firstCoord, secondCoord];
  });
  // print(brickCoords);
  console.log({ biggestX, biggestY, biggestZ });
}

function print(coords) {
  coords.forEach((coord) => {
    console.log({ coord });
  });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D1-1
 *
 *
 *
 * 1. Split input by newline char ("\n") to get array of each line
 * - Map over each line:
 * 2. Get the digits using regex
 * - If number of digits is 1
 *  3a. Concat that digit with itself i.e. 8 -> 88. Type cast the result string to number
 * - else
 *  3b. Concat the first digit found with the last digit found. Type cast the result string to number
 * 4. Sum all the result number of every line
 */
