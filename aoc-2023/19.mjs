import fs from "fs";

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
  const ratings = ratingLines.split("\n").map((line) => new Rating(line));
  const workflows = workflowLines.split("\n").map((line) => new Workflow(line));
  workflows.forEach((workflow) => {
    workflowDict[workflow.name] = workflow;
  });
  const acceptedRatings = [];
  ratings.forEach((rating) => {
    const outcome = getWorkflowOutput(workflowDict["in"], rating);
    if (outcome == "A") {
      acceptedRatings.push(rating);
    }
  });
  let answer = 0;
  acceptedRatings.forEach((rating) => {
    Object.values(rating).forEach((value) => {
      answer += +value;
    });
  });
  console.log({ answer });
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
  console.log({ workflow });
  workflow.steps.forEach((step) => {
    if (outcomeFound) return;
    const stepOutput = checkStep(step, rating);
    console.log({ stepOutput });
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
