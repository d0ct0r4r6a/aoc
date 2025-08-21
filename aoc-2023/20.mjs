import fs from "fs";

// 546750000 (low)

function solve() {
  const input = fs.readFileSync("./inputs/20.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const lines = input.split("\n");
  /**
   * @type {Record<string, Module>}
   */
  const moduleDict = {};
  const conModuleNames = [];
  const modules = lines.map((line) => {
    const module = new Module(line);
    moduleDict[module.name] = module;
    if (module.type == "con") {
      conModuleNames.push(module.name);
    }
    return module;
  });
  modules.forEach((module) => {
    module.outputs.forEach((output) => {
      if (conModuleNames.includes(output)) {
        moduleDict[output].initializeInput(module.name);
      }
    });
  });
  let highPulses = 0;
  let lowPulses = 0;
  let pulseCount = 0;
  /**
   * @type {Pulse[]}
   */
  const pulseQueue = [];
  let buttonPress = 1000;
  while (buttonPress--) {
    lowPulses++;
    const broadcastOutputs = moduleDict["broadcaster"].outputs;
    for (let i = 0; i < broadcastOutputs.length; i++) {
      pulseQueue.push(
        new Pulse({
          destinationName: broadcastOutputs[i],
          state: false,
          sourceName: "broadcaster",
        })
      );
    }
    while (pulseQueue.length) {
      const earliestPulse = pulseQueue.shift();
      // console.log(++pulseCount, earliestPulse);
      // console.log("==QUEUE==:", pulseQueue);
      if (earliestPulse.state) {
        highPulses++;
      } else {
        lowPulses++;
      }
      const pulseDestinationModule = moduleDict[earliestPulse.destinationName];
      let newPulseState = false;
      if (!pulseDestinationModule) {
        continue;
      }

      if (pulseDestinationModule.type === "ff") {
        if (earliestPulse.state) {
          continue;
        } else {
          const newState = pulseDestinationModule.toggleState();
          newPulseState = newState;
        }
      } else if (pulseDestinationModule.type === "con") {
        pulseDestinationModule.inputDict[earliestPulse.sourceName] =
          earliestPulse.state;
        if (pulseDestinationModule.isAllInputHigh()) {
          newPulseState = false;
        } else {
          newPulseState = true;
        }
      }
      pulseQueue.push(
        ...pulseDestinationModule.outputs.map((output) => {
          return new Pulse({
            destinationName: output,
            sourceName: pulseDestinationModule.name,
            state: newPulseState,
          });
        })
      );
    }
    console.log("pressRemaining", buttonPress);
  }
  console.log({ highPulses, lowPulses });
  // print(modules);
}

function print(arr) {
  arr.forEach((elem) => {
    console.log(elem);
  });
}

class Pulse {
  /**
   * @type {boolean}
   */
  state;
  /**
   * @type {string}
   */
  destinationName = "";
  /**
   *
   * @type {string}
   */
  sourceName = "";

  constructor({ state, destinationName, sourceName }) {
    this.state = state;
    this.destinationName = destinationName;
    this.sourceName = sourceName;
  }
}

class Module {
  /**
   * @type {string}
   */
  name = "";
  /**
   * @type {'cast' | 'ff' | 'con'}
   */
  type = "cast";
  /**
   * @type {string[]}
   */
  outputs = [];
  /**
   * for flip-flop module
   * @type {boolean}
   */
  state = false;
  /**
   * @type {Record<string, boolean>}
   */
  inputDict = {};
  /**
   *
   * @param {string} moduleStr
   */
  constructor(moduleStr) {
    const [typeName, outputStr] = moduleStr.split(" -> ");
    this.outputs = outputStr.split(", ");
    if (typeName === "broadcaster") {
      this.name = "broadcaster";
      this.type = "cast";
    } else {
      this.type = typeName.split("")[0] === "%" ? "ff" : "con";
      this.name = typeName.split("").slice(1).join("");
    }
  }

  toggleState() {
    this.state = !this.state;
    return this.state;
  }

  initializeInput(name) {
    this.inputDict[name] = false;
  }

  updateInput(name, value) {
    this.inputDict[name] = value;
  }

  isAllInputHigh() {
    return Object.values(this.inputDict).every(Boolean);
  }
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D1-1
 *
 *
 *
 * 1. Split input by newline char ("\n") to get array of each line
 * - Map over each line:
 * 2. Get the digits using regex
 * - If number of digits is 1
 *  3a. Concat that digit with itself i.e. 8 -> 88. Type cast the result string to number
 * - else
 *  3b. Concat the first digit found with the last digit found. Type cast the result string to number
 * 4. Sum all the result number of every line
 */
