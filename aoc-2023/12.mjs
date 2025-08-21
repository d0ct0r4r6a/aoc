import fs from "fs";
import * as $C from "./combinatorics.js";

function solve() {
  const input = fs.readFileSync("./inputs/12.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let answer = 0;
  const lines = input.split("\n");
  // let combinations = $C.Combination.of("01234567", 4);
  // for (let combination of combinations) {
  //   console.log({ combination });
  // }
  lines.forEach((line, lineIndex) => {
    const [record, strGroups] = line.split(" ");
    const groups = strGroups.split(",").map(Number);
    const brokenCount = groups.reduce((ac, cu) => ac + cu, 0);
    const visibleBroken = record.split("").filter((char) => char == "#").length;
    let unknownBrokenCount = brokenCount - visibleBroken;
    let mutableRecord = record;
    const unknownIndices = record
      .split("")
      .flatMap((char, index) => (char == "?" ? index : []));
    const smallestValidString = getSmallestValidString(groups);
    console.log({
      line,
      groups,
      smallestValidString,
      unknownIndices,
      unknownBrokenCount,
    });
    if (smallestValidString.length === record.length) {
      console.log("a", { lineIndex, subAnswer: 1 });
      answer++;
      return;
    }
    if (unknownBrokenCount == unknownIndices.length) {
      console.log("b", { lineIndex, subAnswer: 1 });
      answer++;
      return;
    }
    let subAnswer = 0;
    const possibleIndices = generatePossibleIndices(
      unknownBrokenCount,
      unknownIndices
    );
    // if (lineIndex == 1) {
    console.log(possibleIndices.length);
    // for (let possibleIndiceArr of possibleIndices) {
    //   console.log(possibleIndiceArr.join(","));
    // }
    for (let possibleIndiceArr of possibleIndices) {
      // console.log({ possibleIndiceArr });
      let checkerStringArr = record.split("");
      possibleIndiceArr.forEach((possibleIndex) => {
        const brokenIndex = unknownIndices[+possibleIndex];
        checkerStringArr.splice(brokenIndex, 1, "#");
      });
      const possibleString = checkerStringArr.join("").replaceAll("?", ".");
      // console.log({ possibleString });
      const isPossible = checkPossibleValidString(
        possibleString,
        record,
        groups
      );
      // console.log({ possibleString, isPossible });
      if (isPossible) {
        // console.log({ groups, record, possibleString });
        subAnswer++;
      }
    }
    answer += subAnswer;
    console.log({ lineIndex, subAnswer, record });
    // }
  });
  console.log({ answer });
}
/**
 *
 * @param {number} brokenCount
 * @param {number[]} unknownIndices
 */
function generatePossibleIndices(brokenCount, unknownIndices) {
  const indicesListString = unknownIndices.map((_, index) => String(index));
  console.log({ indicesListString });
  return $C.Combination.of(indicesListString, brokenCount);
}

function getSmallestValidString(groups) {
  return groups.map((group) => Array(group).fill("#").join("")).join(".");
}

/**
 *
 * @param {string} str
 * @param {string} record
 * @param {string[]} groups
 * @returns {boolean}
 */
function checkPossibleValidString(str, record, groups) {
  // Check string length equal to record length
  if (str.length != record.length) return false;
  let strGroups = str.split(".").filter(Boolean);
  if (strGroups.length != groups.length) return false;
  // console.log({ strGroups, str, record, groups });
  /**
   * Check every # group length
   */
  for (let i = 0; i < groups.length; i++) {
    if (strGroups[i].length != groups[i]) {
      return false;
    }
  }
  /**
   * Check every character in str matches as close as possible with record
   */
  const characters = str.split("");
  for (let i = 0; i < str.length; i++) {
    if (record.charAt(i) == "?") {
      continue;
    }
    if (record.charAt(i) != characters[i]) {
      return false;
    }
  }
  return true;
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D12-1
 *
 *
 */
