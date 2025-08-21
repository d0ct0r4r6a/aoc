import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/6.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const [timeRow, distanceRow] = input.split("\n");
  const times = timeRow
    .split("Time: ")[1]
    .split(" ")
    .filter(Boolean)
    .map(Number);
  const distances = distanceRow
    .split("Distance: ")[1]
    .split(" ")
    .filter(Boolean)
    .map(Number);
  let answer = 1;
  for (let i = 0; i < times.length; i++) {
    const raceTime = times[i];
    const recordDistance = distances[i];
    let beatableCount = 0;
    for (let duration = 0; duration <= raceTime; duration++) {
      const totalDistance = (raceTime - duration) * duration;
      if (totalDistance > recordDistance) {
        beatableCount++;
      }
    }
    answer *= beatableCount;
  }
  console.log({ answer });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D1-1
 *
 *
 *
 */
