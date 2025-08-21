import fs from "fs";

function countSize(item) {
  // int name
  // dir dirName
  const [a, b] = item.split(" ");
  if (Number.isInteger(Number(a))) {
    return Number(a);
  } else {
  }
}

const TOTAL_SPACE = 70_000_000;
const MIN_UNUSED_SPACE = 30_000_000;

function solve() {
  const input = fs.readFileSync("./inputs/7.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const dirSizeDict = {};
  const allDirs = [];
  const lines = input.split("\n");
  const currentDirs = [];
  let x = false;
  function execute(line, index = 0) {
    const [a, b, c] = line.split(" ");

    if (a === "$") {
      if (b === "cd" && c === "..") {
        currentDirs.pop();
      } else if (b === "cd") {
        const baseDirKey = currentDirs.join("");
        const currDirKey = baseDirKey + c;
        if (!(currDirKey in dirSizeDict)) {
          dirSizeDict[currDirKey] = 0;
        }
        allDirs.push(currDirKey);
        currentDirs.push(currDirKey);
      } else if (b === "ls") {
        return;
      }
    } else if (Number.isInteger(Number(a))) {
      if (!x) {
        // console.log(a, b, c);
        // console.log(currentDirs);
        x = true;
      }
      for (const currentDir of currentDirs) {
        dirSizeDict[currentDir] += Number(a);
      }
    }
    if (index === 20) {
      // console.log(dirSizeDict);
    }
  }
  let index = 0;
  for (const line of lines) {
    execute(line, index);
    index++;
  }
  const totalUsedSpace = Object.values(dirSizeDict)[0];
  const totalUnusedSpace = TOTAL_SPACE - totalUsedSpace;
  const sortedSizes = Object.values(dirSizeDict).sort((a, b) => a - b);
  // console.log(sortedSizes);
  for (const size of sortedSizes) {
    if (totalUnusedSpace + size >= MIN_UNUSED_SPACE) {
      console.log(size);
      break;
    }
  }
  // console.log(Object.keys(dirSizeDict).length);
  // console.log(Object.values(dirSizeDict).filter((size) => size <= 100000));
  // console.log(allDirs);
  // console.log(dirSizeDict);
  // console.log(
  //   Object.values(dirSizeDict)
  //     .filter((size) => size <= 100000)
  //     .reduce((acc, prev) => acc + prev, 0)
  // );
}

solve();

// AC
// 1743217
// WA
// 1488737

// WA
// 11327531
