import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/6.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let a = "";
  let b = "";
  let c = "";
  let d = "";
  let index = 0;
  for (let char of input) {
    if (!a) {
      a = char;
    } else if (!b) {
      b = char;
    } else if (!c) {
      c = char;
    } else if (!d) {
      d = char;
    } else {
      if (a != b && a != c && a != d && b != c && b != d && c != d) {
        console.log(index);
        break;
      }
      a = b;
      b = c;
      c = d;
      d = char;
    }
    index++;
  }
}

function solve2() {
  const input = fs.readFileSync("./inputs/6.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let markChars = Array(14).fill("");
  let index = 0;
  for (let char of input) {
    if (markChars.some((x) => x === "")) {
      const emptyIndex = markChars.findIndex((x) => x === "");
      markChars[emptyIndex] = char;
      index++;
      continue;
    }
    const charSet = new Set(markChars);
    if (charSet.size === markChars.length) {
      console.log(index);
      break;
    }
    for (let i = 0; i < markChars.length - 1; i++) {
      markChars[i] = markChars[i + 1];
    }
    markChars[markChars.length - 1] = char;
    index++;
  }
}

solve2();
