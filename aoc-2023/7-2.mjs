import fs from "fs";

const comboValue = {
  fiveAKind: 7,
  fourAKind: 6,
  fullHouse: 5,
  threeAKind: 4,
  twoPair: 3,
  pair: 2,
};

const cardValue = {
  A: 14,
  K: 13,
  Q: 12,
  T: 10,
  9: 9,
  8: 8,
  7: 7,
  6: 6,
  5: 5,
  4: 4,
  3: 3,
  2: 2,
  J: 1,
};

function compareHands(line1, line2) {
  let [hand1] = line1.split(" ");
  let [hand2] = line2.split(" ");

  const hand1Value = countValue(hand1);
  console.log({ hand1, hand1Value });
  const hand2Value = countValue(hand2);
  if (hand1Value != hand2Value) {
    return hand2Value - hand1Value;
  }
  for (let i = 0; i < hand1.length; i++) {
    const card1Value = cardValue[hand1[i]];
    const card2Value = cardValue[hand2[i]];
    if (card1Value == card2Value) {
      continue;
    }
    return card2Value - card1Value;
  }
}

function countValue(hand) {
  const counter = {};
  hand.split("").forEach((card) => {
    if (card in counter) {
      counter[card]++;
    } else {
      counter[card] = 1;
    }
  });
  const frequencies = Object.values(counter);
  if (frequencies.length == 1) {
    return 7;
  }
  if (frequencies.length == 2) {
    if ("J" in counter) {
      return 7;
    }
    if (frequencies.some((frequency) => frequency == 4)) {
      return 6;
    }
    return 5;
  }
  if (frequencies.length == 3) {
    if (frequencies.some((frequency) => frequency == 3)) {
      return "J" in counter ? 6 : 4;
    }
    if (counter["J"] == 2) {
      return 6;
    } else if (counter["J"] == 1) {
      return 5;
    }
    return 3;
  }
  if (frequencies.length == 4) {
    return "J" in counter ? 4 : 2;
  }
  if ("J" in counter) {
    return 2;
  }
  return 1;
}

246699343;
247079162;
247233408;
247386128;
247899149;

function solve() {
  const input = fs.readFileSync("./inputs/7.txt", {
    encoding: "utf-8",
    flag: "r",
  });

  let answer = 0;
  const lines = input.split("\n");
  lines.sort(compareHands);
  lines.reverse();
  console.log({ lines });
  lines.forEach((line, index) => {
    let [hand, bid] = line.split(" ");
    bid = Number(bid);
    answer += bid * (index + 1);
  });
  console.log({ answer });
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
