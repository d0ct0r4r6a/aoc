import fs from "fs";

function parseCommand(command) {
  const [[, b, c, d]] = command.matchAll(/move (\d+) from (\d+) to (\d+)/g);
  return [+b, +c, +d];
}

function solve() {
  const input = fs.readFileSync("./inputs/5.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const commands = input.split("\n").slice(10);
  const stacks = [
    ["Q", "G", "P", "R", "L", "C", "T", "F"],
    ["J", "S", "F", "R", "W", "H", "Q", "N"],
    ["Q", "M", "P", "W", "H", "B", "F"],
    ["F", "D", "T", "S", "V"],
    ["Z", "F", "V", "W", "D", "L", "Q"],
    ["S", "L", "C", "Z"],
    ["F", "D", "V", "M", "B", "Z"],
    ["B", "J", "T"],
    ["H", "P", "S", "L", "G", "B", "N", "Q"],
  ];
  for (const command of commands) {
    const [qty, from, to] = parseCommand(command);
    const removedFrom = stacks[from - 1].splice(0, qty);
    stacks[to - 1].unshift(...removedFrom);
  }
  console.log(stacks.map((stack) => stack[0]).join(""));
}

solve();
