import fs from "fs";

function getDestination(item, destination, source, range) {
  if (+item < +source || +item > +source + +range - 1) {
    return +item;
  }
  return +item + (+destination - +source);
}

function getSource(item, destination, source, range) {
  if (+item < +destination || +item > +destination + +range - 1) {
    return +item;
  }
  return +item - (+destination - +source);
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

function getFinalSource(item, maps) {
  let answer = +item;
  maps.forEach((map) => {
    const source = getSource(item, ...map.split(" "));
    if (source !== +item) {
      answer = source;
      return;
    }
  });
  return answer;
}

function getSeedBoundaries(seedRanges) {
  const boundaries = [];
  seedRanges.forEach((seedRange, index) => {
    if (index % 2 === 0) boundaries.push(+seedRange);
    else {
      boundaries.push(+seedRanges[index - 1] + +seedRange - 1);
    }
  });
  return boundaries;
}

function getSeedBoundaryTuples(seedRanges) {
  const tuples = [];
  let tuple = [];
  seedRanges.forEach((seedRange, index) => {
    if (index % 2 === 0) tuple.push(+seedRange);
    else {
      tuple.push(+seedRanges[index - 1] + +seedRange - 1);
      tuples.push(tuple);
      tuple = [];
    }
  });
  return tuples;
}

function getBoundaries(destination, source, range) {
  return {
    source: [+source, +source + +range - 1],
    destination: [+destination, +destination + +range - 1],
  };
}

/**
 * IDEA for later
 * sort maps ascending source
 * calculate boundary points
 * go to next source, repeat until end
 *
 */

function solve() {
  const input = fs.readFileSync("./inputs/5.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const seeds = [];
  const inputGroups = input.split("\n\n");
  const seedRanges = inputGroups[0].split(": ")[1].split(" ");
  const seedBoundaries = getSeedBoundaries(seedRanges);
  const seedBoundaryTuples = getSeedBoundaryTuples(seedRanges);
  console.log({ seedBoundaries, seedBoundaryTuples });
  const stsMap = inputGroups[1].split(":\n")[1].split("\n");
  const stfMap = inputGroups[2].split(":\n")[1].split("\n");
  const ftwMap = inputGroups[3].split(":\n")[1].split("\n");
  const wtlMap = inputGroups[4].split(":\n")[1].split("\n");
  const lttMap = inputGroups[5].split(":\n")[1].split("\n");
  const tthMap = inputGroups[6].split(":\n")[1].split("\n");
  const htlMap = inputGroups[7].split(":\n")[1].split("\n");
  function getLocation(seed) {
    const soil = getFinalDestination(seed, stsMap);
    const fertilizer = getFinalDestination(soil, stfMap);
    const water = getFinalDestination(fertilizer, ftwMap);
    const light = getFinalDestination(water, wtlMap);
    const temperature = getFinalDestination(light, lttMap);
    const humidity = getFinalDestination(temperature, tthMap);
    const location = getFinalDestination(humidity, htlMap);
    return location;
  }
  let lowestLocation = Infinity;
  const stsBoundaries = stsMap.map((map) => getBoundaries(...map.split(" ")));
  const stfBoundaries = stfMap.map((map) => getBoundaries(...map.split(" ")));
  const ftwBoundaries = ftwMap.map((map) => getBoundaries(...map.split(" ")));
  const wtlBoundaries = wtlMap.map((map) => getBoundaries(...map.split(" ")));
  const lttBoundaries = lttMap.map((map) => getBoundaries(...map.split(" ")));
  const tthBoundaries = tthMap.map((map) => getBoundaries(...map.split(" ")));
  const htlBoundaries = htlMap.map((map) => getBoundaries(...map.split(" ")));
  let boundaries = seedBoundaries;
  stsBoundaries.forEach((stsBoundary) => {
    boundaries.push(...stsBoundary.source);
  });
  stfBoundaries.forEach((stfBoundary) => {
    const soilSources = stfBoundary.source;
    soilSources.forEach((soilSource) => {
      const seedSource = getFinalSource(soilSource, stsMap);
      boundaries.push(seedSource);
    });
  });
  ftwBoundaries.forEach((ftwBoundary) => {
    const fertilizerSources = ftwBoundary.source;
    const soilSources = fertilizerSources.map((fSource) =>
      getFinalSource(fSource, stfMap)
    );
    soilSources.forEach((soilSource) => {
      const seedSource = getFinalSource(soilSource, stsMap);
      boundaries.push(seedSource);
    });
  });
  wtlBoundaries.forEach((wtlBoundary) => {
    const waterSources = wtlBoundary.source;
    const fertilizerSources = waterSources.map((wSource) =>
      getFinalSource(wSource, ftwMap)
    );
    const soilSources = fertilizerSources.map((fSource) =>
      getFinalSource(fSource, stfMap)
    );
    soilSources.forEach((soilSource) => {
      const seedSource = getFinalSource(soilSource, stsMap);
      boundaries.push(seedSource);
    });
  });
  lttBoundaries.forEach((lttBoundary) => {
    const lightSources = lttBoundary.source;
    const waterSources = lightSources.map((lSource) =>
      getFinalSource(lSource, wtlMap)
    );
    const fertilizerSources = waterSources.map((wSource) =>
      getFinalSource(wSource, ftwMap)
    );
    const soilSources = fertilizerSources.map((fSource) =>
      getFinalSource(fSource, stfMap)
    );
    soilSources.forEach((soilSource) => {
      const seedSource = getFinalSource(soilSource, stsMap);
      boundaries.push(seedSource);
    });
  });
  tthBoundaries.forEach((tthBoundary) => {
    const temperatureSources = tthBoundary.source;
    const lightSources = temperatureSources.map((tSource) =>
      getFinalSource(tSource, lttMap)
    );
    const waterSources = lightSources.map((lSource) =>
      getFinalSource(lSource, wtlMap)
    );
    const fertilizerSources = waterSources.map((wSource) =>
      getFinalSource(wSource, ftwMap)
    );
    const soilSources = fertilizerSources.map((fSource) =>
      getFinalSource(fSource, stfMap)
    );
    soilSources.forEach((soilSource) => {
      const seedSource = getFinalSource(soilSource, stsMap);
      boundaries.push(seedSource);
    });
  });
  htlBoundaries.forEach((htlBoundary) => {
    const humiditySources = htlBoundary.source;
    const temperatureSources = humiditySources.map((hSource) =>
      getFinalSource(hSource, tthMap)
    );
    const lightSources = temperatureSources.map((tSource) =>
      getFinalSource(tSource, lttMap)
    );
    const waterSources = lightSources.map((lSource) =>
      getFinalSource(lSource, wtlMap)
    );
    const fertilizerSources = waterSources.map((wSource) =>
      getFinalSource(wSource, ftwMap)
    );
    const soilSources = fertilizerSources.map((fSource) =>
      getFinalSource(fSource, stfMap)
    );
    soilSources.forEach((soilSource) => {
      const seedSource = getFinalSource(soilSource, stsMap);
      boundaries.push(seedSource);
    });
  });
  boundaries = boundaries.filter(
    (boundary) =>
      !seedBoundaryTuples.every(
        (boundaryTuple) =>
          boundary < boundaryTuple[0] || boundary > boundaryTuple[1]
      )
  );
  const locations = [];
  boundaries.forEach((boundary) => {
    locations.push(
      getLocation(boundary - 1),
      getLocation(boundary),
      getLocation(boundary + 1)
    );
  });
  console.log(Math.min(...locations));
  // console.log({ boundaries });
  // console.log({
  //   answer: lowestLocation,
  //   stsMap,
  // stsBoundaries: stsBoundaries[0],
  // stfBoundaries: stfBoundaries[0],
  // ftwBoundaries: ftwBoundaries[0],
  // wtlBoundaries: wtlBoundaries[0],
  // lttBoundaries: lttBoundaries[0],
  // tthBoundaries: tthBoundaries[0],
  // htlBoundaries: htlBoundaries[0],
  // });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D5-1
 *
 *
 *
 */
