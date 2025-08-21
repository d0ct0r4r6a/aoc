import fs from "fs";

function isOverlap({ s1, e1, s2, e2 }) {
  // 1st condition
  const a = +s1 >= +s2 && +s1 <= +e2;
  // 2nd condition
  const b = +e1 <= +e2 && +e1 >= +s2;
  const c = +s2 >= +s1 && +s2 <= +e1;
  const d = +e2 <= +e1 && +e2 >= +s1;
  return a || b || c || d;
}

function solve() {
  const input = fs.readFileSync("./inputs/4.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const assignmentPairs = input.split("\n");
  let count = 0;
  let index = 0;
  for (let assignmentPair of assignmentPairs) {
    const [p1, p2] = assignmentPair.split(",");
    const [s1, e1] = p1.split("-");
    const [s2, e2] = p2.split("-");
    if (isOverlap({ s1, e1, s2, e2 })) {
      count++;
    }
  }
  console.log(count);
}

solve();
