import fs from "fs";

const pickPoint = {
  X: 1,
  Y: 2,
  Z: 3,
};

const resultPoint = {
  "A X": 3,
  "A Y": 6,
  "A Z": 0,
  "B X": 0,
  "B Y": 3,
  "B Z": 6,
  "C X": 6,
  "C Y": 0,
  "C Z": 3,
};

const resultPoint2 = {
  "A X": 0,
  "A Y": 3,
  "A Z": 6,
  "B X": 0,
  "B Y": 3,
  "B Z": 6,
  "C X": 0,
  "C Y": 3,
  "C Z": 6,
};

const pickWhat = {
  // rock lose -> scissors
  "A X": "Z",
  // rock draw -> rock
  "A Y": "X",
  // rock win -> paper
  "A Z": "Y",
  // paper lose -> rock
  "B X": "X",
  // paper draw -> paper
  "B Y": "Y",
  // paper win -> scissors
  "B Z": "Z",
  // scissors lose -> paper
  "C X": "Y",
  // scissors draw -> draw
  "C Y": "Z",
  // scissors win -> rock
  "C Z": "X",
};

function solve() {
  const input = fs.readFileSync("./inputs/2.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const rows = input.split("\n");
  const points = rows.map((row) => {
    const us = row.split(" ")[1];
    return resultPoint[row] + pickPoint[us];
  });
  console.log(points.reduce((acc, num) => acc + num, 0));
}

function solve2() {
  const input = fs.readFileSync("./inputs/2.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const rows = input.split("\n");
  const points = rows.map((row) => {
    return resultPoint2[row] + pickPoint[pickWhat[row]];
  });
  console.log(points.reduce((acc, num) => acc + num, 0));
}

solve2();
