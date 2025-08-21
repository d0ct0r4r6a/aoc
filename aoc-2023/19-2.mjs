import fs from "fs";
import * as $C from "./combinatorics.js";

// 1291681 (low)
/**
 * @type {Record<string, Workflow>}
 */
const workflowDict = {};

function solve() {
  const input = fs.readFileSync("./inputs/19.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const [workflowLines, ratingLines] = input.split("\n\n");
  const workflows = workflowLines.split("\n").map((line) => new Workflow(line));
  const aConditions = [];
  const mConditions = [];
  const xConditions = [];
  const sConditions = [];
  let conditionCount = 0;
  workflows.forEach((workflow) => {
    workflowDict[workflow.name] = workflow;
    workflow.steps.forEach((step) => {
      if (typeof step.condition === "boolean") return;
      conditionCount++;
      if (step.condition.includes("a")) {
        aConditions.push(step.condition);
      } else if (step.condition.includes("m")) {
        mConditions.push(step.condition);
      } else if (step.condition.includes("s")) {
        sConditions.push(step.condition);
      } else if (step.condition.includes("x")) {
        xConditions.push(step.condition);
      }
    });
  });
  function sortCondition(firstCond, secondCond) {
    let firstValue = firstCond.split(/<|>/)[1];
    let secondValue = secondCond.split(/<|>/)[1];
    return +firstValue - +secondValue;
  }
  aConditions.sort(sortCondition);
  mConditions.sort(sortCondition);
  xConditions.sort(sortCondition);
  sConditions.sort(sortCondition);

  let loopCount = 0;
  for (const aCondition of aConditions.slice(0, 1)) {
    for (const mCondition of mConditions.slice(0, 1)) {
      for (const sCondition of sConditions.slice(0, 1)) {
        for (const xCondition of xConditions.slice(0, 1)) {
          const boundaryRating = generateRating({
            aCondition,
            mCondition,
            sCondition,
            xCondition,
          });
          const boundaryOutcome = getWorkflowOutput(
            workflowDict["in"],
            boundaryRating
          );
          const combinations = [
            [0, 0, 0, -1],
            [0, 0, -1, 0],
            [0, 0, -1, -1],
            [0, -1, 0, 0],
            [0, -1, 0, -1],
            [0, -1, -1, 0],
            [0, -1, -1, -1],
            [-1, 0, 0, 0],
            [-1, 0, 0, -1],
            [-1, 0, -1, 0],
            [-1, 0, -1, -1],
            [-1, -1, 0, 0],
            [-1, -1, 0, -1],
            [-1, -1, -1, 0],
            [-1, -1, -1, -1],
          ];
          for (let combination of combinations) {
            console.log({ combination });
          }
          console.log({ boundaryRating, boundaryOutcome, combinations });
        }
      }
    }
  }
  console.log({ loopCount });
  console.log(
    aConditions.length,
    mConditions.length,
    sConditions.length,
    xConditions.length
  );
  // print(aConditions);
  // print(mConditions);
  // print(sConditions);
  // print(xConditions);
  let answer = 0;

  console.log({ conditionCount, answer });
}

function generateRating({ aCondition, mCondition, sCondition, xCondition }) {
  const a = aCondition.split(/<|>/)[1];
  const m = mCondition.split(/<|>/)[1];
  const s = sCondition.split(/<|>/)[1];
  const x = xCondition.split(/<|>/)[1];
  console.log({ a, m, s, x });
  return new Rating(`a=${a},m=${m},s=${s},x=${x}`);
}

function print(arr) {
  arr.forEach((elem) => {
    console.log(elem);
  });
}

class Rating {
  x = 0;
  m = 0;
  a = 0;
  s = 0;
  /**
   *
   * @param {string} ratingString
   */
  constructor(ratingString) {
    ratingString
      .replace("{", "")
      .replace("}", "")
      .split(",")
      .forEach((ratingCategory) => {
        const [category, rating] = ratingCategory.split("=");
        this[category] = +rating;
      });
  }
}

class WorkflowStep {
  /**
   * @type {string | boolean}
   */
  condition = "";
  then = "";
}

class Workflow {
  name = "";
  /**
   * @type {WorkflowStep[]}
   */
  steps = [];

  /**
   *
   * @param {string} workflowString
   */
  constructor(workflowString) {
    const [name, conditionString] = workflowString.split("{");
    this.name = name;
    this.steps = [];
    conditionString
      .replace("}", "")
      .split(",")
      .forEach((conditionStr) => {
        const [condition, then] = conditionStr.split(":");
        this.steps.push({
          condition: then ? condition : true,
          then: then ? then : condition,
        });
      });
  }
}

/**
 *
 * @param {WorkflowStep} step
 * @param {Rating} rating
 */
function checkStep(step, rating) {
  if (typeof step.condition === "boolean") {
    return step.then;
  }
  let isBiggerThan = step.condition.includes(">");
  const separator = isBiggerThan ? ">" : "<";
  const [category, value] = step.condition.split(separator);
  if (isBiggerThan) {
    return rating[category] > +value ? step.then : false;
  } else {
    return rating[category] < +value ? step.then : false;
  }
}

/**
 *
 * @param {Workflow} workflow
 * @param {Rating} rating
 */
function getWorkflowOutput(workflow, rating) {
  let outcomeFound = false;
  let outcome = "";
  workflow.steps.forEach((step) => {
    if (outcomeFound) return;
    const stepOutput = checkStep(step, rating);
    if (!stepOutput) return;

    outcomeFound = true;
    outcome = stepOutput;
    return;
  });
  if (outcome != "A" && outcome != "R") {
    outcome = getWorkflowOutput(workflowDict[outcome], rating);
  }
  return outcome;
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D19-1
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
