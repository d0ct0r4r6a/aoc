import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/11x.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const monkeys = [];
  const lines = input.split("\n");
  for (let line of lines) {
    if (line.charAt(0) === "M") {
      monkeys.push({});
    } else if (line.includes("Starting")) {
      monkeys[monkeys.length - 1].items = line
        .split(": ")[1]
        .split(", ")
        .map((x) => BigInt(x));
    } else if (line.includes("Operation:")) {
      switch (monkeys.length - 1) {
        case 0:
          monkeys[0].operation = (old) => old * BigInt(19);
          break;
        case 1:
          monkeys[1].operation = (old) => old + BigInt(6);
          break;
        case 2:
          monkeys[2].operation = (old) => old * old;
          break;
        case 3:
          monkeys[3].operation = (old) => old + BigInt(3);
          break;
        case 4:
          monkeys[4].operation = (old) => old * 5;
          break;
        case 5:
          monkeys[5].operation = (old) => old * old;
          break;
        case 6:
          monkeys[6].operation = (old) => old + 8;
          break;
        case 7:
          monkeys[7].operation = (old) => old + 1;
          break;
      }
    } else if (line.includes("Test:")) {
      let [, divisor] = line.split("by ");
      divisor = BigInt(divisor);
      monkeys[monkeys.length - 1].divisor = divisor;
    } else if (line.includes("true:")) {
      let [, target] = line.split("monkey ");
      monkeys[monkeys.length - 1].trueTarget = +target;
    } else if (line.includes("false:")) {
      let [, target] = line.split("monkey ");
      monkeys[monkeys.length - 1].falseTarget = +target;
    }
  }
  const inspections = Array(monkeys.length).fill(0);

  for (let round = 1; round <= 20; round++) {
    let monkeyIndex = 0;
    console.log(`====== ROUND ${round} ======`);
    for (const monkey of monkeys) {
      if (monkey.items.length === 0) {
        console.log(`MONKEY ${monkeyIndex} itemCount: ${monkey.items.length}`);
        console.log(
          `MONKEY ${monkeyIndex} inspectionCount: ${inspections[monkeyIndex]}`
        );
        monkeyIndex++;
        continue;
      }
      for (const worryLevel of monkey.items) {
        const worryFinal = monkey.operation(worryLevel);
        const testResult = worryFinal % monkey.divisor === 0;

        if (testResult) {
          if (round == 19 && monkeyIndex < 2) {
            console.log(worryLevel, monkey.operation);
            console.log("TEST RESULT", worryFinal);
          }
          monkeys[monkey.trueTarget].items.push(worryFinal);
        } else {
          monkeys[monkey.falseTarget].items.push(worryFinal);
        }
      }
      inspections[monkeyIndex] += monkey.items.length;
      if (round == 18) {
        console.log(`MONKEY ${monkeyIndex} items:`, monkey.items);
      }
      console.log(`MONKEY ${monkeyIndex} itemCount: ${monkey.items.length}`);
      console.log(
        `MONKEY ${monkeyIndex} inspectionCount: ${inspections[monkeyIndex]}`
      );
      monkeys[monkeyIndex].items = [];
      monkeyIndex++;
    }
  }

  inspections.sort((a, b) => b - a);
  console.log(inspections[0] * inspections[1]);
}

solve();

// AC:
// WA: 32_306_467_519,32_190_280_362
