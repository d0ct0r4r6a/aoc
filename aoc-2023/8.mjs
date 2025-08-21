import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/8.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let answer = 0;
  const lines = input.split("\n\n");

  const instructions = lines[0];
  const directions = lines[1];
  const directionDict = directions.split("\n").reduce((acc, curr) => {
    let [key, optionString] = curr.split(" = ");
    const options = optionString.replace("(", "").replace(")", "").split(", ");
    acc[key] = options;
    return acc;
  }, {});
  let pastStep = "XQA";
  let currentIndex = 0;
  while (!pastStep.endsWith("Z")) {
    const currentInstruction =
      instructions[currentIndex++ % instructions.length];
    const options = directionDict[pastStep];
    if (currentInstruction == "L") {
      pastStep = options[0];
    } else {
      pastStep = options[1];
    }
    answer++;
  }

  console.log({ answer });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D8-2
 * Find all starting locations. in my case only 6
 * Go through part 1 solution with each starting location, but modify stop logic to check for Z ending
 * After finding all 6 answers, find the least common multiple of all, and that's the answer
 */
