import fs from "fs";
const chunk = (arr, chunkSize = 1, cache = []) => {
  const tmp = [...arr];
  if (chunkSize <= 0) return cache;
  while (tmp.length) cache.push(tmp.splice(0, chunkSize));
  return cache;
};

function convertToPriority(type) {
  const charCode = type.charCodeAt();
  if (charCode >= 97) {
    return charCode - 96;
  } else {
    return charCode - 38;
  }
}

function solve() {
  const input = fs.readFileSync("./inputs/3.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const rucksacks = input.split("\n");
  const duplicateTypes = [];
  rucksacks.forEach((rucksack) => {
    const c1 = rucksack.slice(0, rucksack.length / 2);
    const c2 = rucksack.slice(rucksack.length / 2);
    for (let item1 of c1) {
      for (let item2 of c2) {
        if (item1 === item2) {
          duplicateTypes.push(item1);
          return;
        }
      }
    }
  });
  console.log(
    duplicateTypes.map(convertToPriority).reduce((acc, curr) => acc + curr, 0)
  );
}

function solve2() {
  const input = fs.readFileSync("./inputs/3.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const rucksacks = input.split("\n");
  const chunkedRucksacks = chunk(rucksacks, 3);
  const badgeTypes = [];
  for (let groupRucksacks of chunkedRucksacks) {
    const [r1, r2, r3] = groupRucksacks;
    loop1: for (let item1 of r1) {
      for (let item2 of r2) {
        for (let item3 of r3) {
          if (item1 === item2 && item2 === item3) {
            badgeTypes.push(item1);
            break loop1;
          }
        }
      }
    }
  }
  console.log(
    badgeTypes.map(convertToPriority).reduce((acc, curr) => acc + curr, 0)
  );
}

solve2();
