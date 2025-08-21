import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/5.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const [firstIn, secondIn] = input.split("\n\n");
  const rules = firstIn.split("\n");
  const updates = secondIn.split("\n");
  const rulesDict = {};

  rules.forEach((rule) => {
    const [x, y] = rule.split("|");
    if (x in rulesDict) {
      rulesDict[x].next.push(y);
    } else {
      rulesDict[x] = { next: [y], prev: [] };
    }
    if (y in rulesDict) {
      rulesDict[y].prev.push(x);
    } else {
      rulesDict[y] = { prev: [x], next: [] };
    }
  });

  let ans = 0;
  let incorrect = 0;
  updates.forEach((update) => {
    const pages = update.split(",");
    for (let i = 1; i < pages.length; i++) {
      const page = pages[i];
      for (let j = 0; j < i; j++) {
        const prevPage = pages[j];
        if (!rulesDict[page].prev.includes(prevPage)) {
          if (incorrect == 0) {
            console.log(update);
          }
          const toSortPages = update.split(",");
          toSortPages.sort((a, b) => (rulesDict[a].prev.includes(b) ? -1 : 1));
          console.log(toSortPages);
          ans += Number(toSortPages.at((toSortPages.length - 1) / 2));
          incorrect++;
          return;
        }
      }
    }
    // ans += Number(pages.at((pages.length - 1) / 2));
  });
  console.log({ incorrect, ans });
}

solve();
