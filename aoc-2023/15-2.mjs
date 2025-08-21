import fs from "fs";

function print(boxes) {
  boxes.forEach((box, index) => {
    if (box.length > 0) {
      console.log({ index, box });
    }
  });
}

function solve() {
  const input = fs.readFileSync("./inputs/15.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const strings = input.split(",");
  const boxes = Array(256)
    .fill("")
    .map(() => []);
  // const strings = ["HASH"];
  let answer = 0;
  strings.forEach((string) => {
    const splitChar = string.includes("-") ? "-" : "=";
    const label = string.split(splitChar)[0];
    const focal = string.split(splitChar)[1];
    const hash = HASH(label);
    const box = boxes[hash];
    if (splitChar === "=") {
      const existingLens = box.map((lens) => lens.split(" ")[0]);
      const found = existingLens.findIndex((lens) => lens == label);
      const toStore = `${label} ${focal}`;
      if (found >= 0) {
        box[found] = toStore;
      } else {
        box.push(toStore);
      }
    } else if (splitChar === "-") {
      const existingLens = box.map((lens) => lens.split(" ")[0]);
      const found = existingLens.findIndex((lens) => lens == label);
      console.log({ found });
      if (found >= 0) {
        boxes[hash] = box.filter((lens) => lens.indexOf(label) == -1);
      }
    }
    console.log("after ", string);
    print(boxes);
  });
  boxes.forEach((box, index) => {
    box.forEach((lens, lensIndex) => {
      answer += (index + 1) * (lensIndex + 1) * Number(lens.split(" ")[1]);
    });
  });
  console.log({ answer });
}

/**
 *
 * @param {string} str
 */
function HASH(str) {
  let value = 0;
  str.split("").forEach((char) => {
    const ascii = char.charCodeAt(0);
    value += ascii;
    value *= 17;
    value %= 256;
  });
  return value;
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
