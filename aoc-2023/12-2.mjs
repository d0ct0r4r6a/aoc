import fs from "fs";
import * as $C from "./combinatorics.js";

function solve() {
  const input = fs.readFileSync("./inputs/0.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let answer = 0;
  const lines = input.split("\n");
  lines.forEach((line, lineIndex) => {
    let [record, strGroups] = line.split(" ");
    record = Array(5).fill(record).join("?");
    strGroups = Array(5).fill(strGroups).join(",");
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
      record,
      strGroups,
      smallestValidString,
      unknownIndices,
      unknownBrokenCount,
    });
    if (smallestValidString.length === record.length) {
      answer++;
      return;
    }
    if (unknownBrokenCount == unknownIndices.length) {
      answer++;
      return;
    }
    let subAnswer = 0;
    const possibleIndices = generatePossibleIndices(
      unknownBrokenCount,
      unknownIndices
    );
    for (let possibleIndiceArr of possibleIndices) {
      let checkerStringArr = record.split("");
      possibleIndiceArr.forEach((possibleIndex) => {
        const brokenIndex = unknownIndices[+possibleIndex];
        checkerStringArr.splice(brokenIndex, 1, "#");
      });
      const possibleString = checkerStringArr.join("").replaceAll("?", ".");
      const isPossible = checkPossibleValidString(
        possibleString,
        record,
        groups
      );
      if (isPossible) {
        console.log({ isPossible, possibleString });
        subAnswer++;
      }
    }
    answer += subAnswer;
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
