import fs from "fs";

function getDestination(item, destination, source, range) {
  if (+item < +source || +item > +source + +range - 1) {
    return +item;
  }
  return +item + (+destination - +source);
}

function getFinalDestination(item, maps) {
  let answer = +item;
  maps.forEach((map) => {
    const destination = getDestination(item, ...map.split(" "));
    if (destination !== +item) {
      answer = destination;
      return;
    }
  });
  return answer;
}

function solve() {
  const input = fs.readFileSync("./inputs/5.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const inputGroups = input.split("\n\n");
  const seeds = inputGroups[0].split(": ")[1].split(" ");
  const stsMap = inputGroups[1].split(":\n")[1].split("\n");
  const stfMap = inputGroups[2].split(":\n")[1].split("\n");
  const ftwMap = inputGroups[3].split(":\n")[1].split("\n");
  const wtlMap = inputGroups[4].split(":\n")[1].split("\n");
  const lttMap = inputGroups[5].split(":\n")[1].split("\n");
  const tthMap = inputGroups[6].split(":\n")[1].split("\n");
  const htlMap = inputGroups[7].split(":\n")[1].split("\n");
  let lowestLocation = Infinity;
  seeds.forEach((seed) => {
    const soil = getFinalDestination(seed, stsMap);
    console.log({ soil });
    const location = getFinalDestination(
      getFinalDestination(
        getFinalDestination(
          getFinalDestination(
            getFinalDestination(
              getFinalDestination(getFinalDestination(seed, stsMap), stfMap),
              ftwMap
            ),
            wtlMap
          ),
          lttMap
        ),
        tthMap
      ),
      htlMap
    );
    console.log({ location });
    if (location < lowestLocation) {
      lowestLocation = location;
    }
  });
  console.log({
    answer: lowestLocation,
  });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D5-1
 *
 *
 *
 */
