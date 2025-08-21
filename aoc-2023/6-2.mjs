import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/6.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const [timeRow, distanceRow] = input.split("\n");
  const raceTime = Number(
    timeRow
      .split("Time: ")[1]
      .split(" ")
      .filter(Boolean)
      .reduce((acc, curr) => acc + curr, "")
  );
  const recordDistance = Number(
    distanceRow
      .split("Distance: ")[1]
      .split(" ")
      .filter(Boolean)
      .reduce((acc, curr) => acc + curr, "")
  );
  let beatableCount = 0;
  for (let duration = 0; duration <= raceTime; duration++) {
    const totalDistance = (raceTime - duration) * duration;
    if (totalDistance > recordDistance) {
      beatableCount++;
    }
  }
  console.log({ beatableCount });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D1-1
 *
 *
 *
 */
