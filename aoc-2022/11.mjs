import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/11.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  // After inspect (operation), need to divide worry by 3 and round to nearest integer
  // const monkeys = Array(8).fill({
  //   items: [62, 92, 50, 63, 62, 93, 73, 50],
  //   operation: (old) => old * 7,
  //   test: (worry) => worry % 2 === 0 ? 7 : 1,
  // });
  const monkeys = [];
  const lines = input.split("\n");
  for (let line of lines) {
    if (line.charAt(0) === "M") {
      monkeys.push({});
    } else if (line.includes("Starting")) {
      monkeys[monkeys.length - 1].items = line
        .split(": ")[1]
        .split(", ")
        .map((x) => +x);
    } else if (line.includes("Operation:")) {
      switch (monkeys.length - 1) {
        case 0:
          monkeys[0].operation = (old) => Math.floor((old * 7) / 3);
          break;
        case 1:
          monkeys[1].operation = (old) => Math.floor((old + 3) / 3);
          break;
        case 2:
          monkeys[2].operation = (old) => Math.floor((old + 4) / 3);
          break;
        case 3:
          monkeys[3].operation = (old) => Math.floor((old + 5) / 3);
          break;
        case 4:
          monkeys[4].operation = (old) => Math.floor((old * 5) / 3);
          break;
        case 5:
          monkeys[5].operation = (old) => Math.floor((old * old) / 3);
          break;
        case 6:
          monkeys[6].operation = (old) => Math.floor((old + 8) / 3);
          break;
        case 7:
          monkeys[7].operation = (old) => Math.floor((old + 1) / 3);
          break;
      }
    } else if (line.includes("Test:")) {
      let [, divisor] = line.split("by ");
      divisor = +divisor;
      monkeys[monkeys.length - 1].divisor = divisor;
    } else if (line.includes("true:")) {
      let [, target] = line.split("monkey ");
      monkeys[monkeys.length - 1].trueTarget = +target;
    } else if (line.includes("false:")) {
      let [, target] = line.split("monkey ");
      monkeys[monkeys.length - 1].falseTarget = +target;
    }
  }
  const monkeyBusinesses = Array(monkeys.length).fill(0);

  for (let round = 1; round <= 20; round++) {
    let monkeyIndex = 0;
    for (const monkey of monkeys) {
      if (monkey.items.length === 0) {
        monkeyIndex++;
        continue;
      }
      for (const worryLevel of monkey.items) {
        const worryFinal = monkey.operation(worryLevel);
        const testResult = worryFinal % monkey.divisor === 0;
        if (testResult) {
          monkeys[monkey.trueTarget].items.push(worryFinal);
        } else {
          monkeys[monkey.falseTarget].items.push(worryFinal);
        }
      }
      // console.log(`MONKEY ${monkeyIndex}: ${monkey.items.length}`);
      monkeyBusinesses[monkeyIndex] += monkey.items.length;
      monkeys[monkeyIndex].items = [];
      // console.log(`${monkeyIndex}: ${monkey.items.join(",")}`);
      monkeyIndex++;
    }
    // if (round === 20) {
    //   break;
    // }
  }

  monkeyBusinesses.sort((a, b) => b - a);
  console.log(monkeyBusinesses);
  console.log(monkeyBusinesses[0] * monkeyBusinesses[1]);
}

solve();

// AC: 90882
// WA: 3114032, 595752, 11984, 111192
