import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/2.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  let safe = 0;

  input.split("\n").forEach((line) => {
    if (checkSafe(line)) {
      console.log("SAFE", line);
      safe++;
    } else {
      console.log("NOT SAFE", line);
    }
  });

  console.log({ safe });
}

solve();

function checkSafe(line) {
  let levels = line.split(" ");
  levels = levels.map((level) => +level);
  return checkSafeReport(levels, true);
}

function checkSafeReport(levels, shouldTolerate) {
  let type = undefined;

  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1]) {
      const diff = levels[i] - levels[i - 1];
      if (type == "-" || diff > 3) {
        if (shouldTolerate) {
          let safeAfterRemoveBeforePrevious = false;
          if (i - 2 >= 0) {
            safeAfterRemoveBeforePrevious = checkSafeReport(
              levels.toSpliced(i - 2, 1),
              false
            );
          }
          const safeAfterRemoveBefore = checkSafeReport(
            levels.toSpliced(i - 1, 1),
            false
          );
          const safeAfterRemoveCurrent = checkSafeReport(
            levels.toSpliced(i, 1),
            false
          );
          return (
            safeAfterRemoveBeforePrevious ||
            safeAfterRemoveBefore ||
            safeAfterRemoveCurrent
          );
        }
        return false;
      }
      if (typeof type === "undefined") {
        type = "+";
      }
    } else if (levels[i] < levels[i - 1]) {
      const diff = levels[i - 1] - levels[i];
      if (type == "+" || diff > 3) {
        if (shouldTolerate) {
          let safeAfterRemoveBeforePrevious = false;
          if (i - 2 >= 0) {
            safeAfterRemoveBeforePrevious = checkSafeReport(
              levels.toSpliced(i - 2, 1),
              false
            );
          }
          const safeAfterRemoveBefore = checkSafeReport(
            levels.toSpliced(i - 1, 1),
            false
          );
          const safeAfterRemoveCurrent = checkSafeReport(
            levels.toSpliced(i, 1),
            false
          );
          return (
            safeAfterRemoveBeforePrevious ||
            safeAfterRemoveBefore ||
            safeAfterRemoveCurrent
          );
        }
        return false;
      }
      if (typeof type === "undefined") {
        type = "-";
      }
    } else {
      if (shouldTolerate) {
        let safeAfterRemoveBeforePrevious = false;
        if (i - 2 >= 0) {
          safeAfterRemoveBeforePrevious = checkSafeReport(
            levels.toSpliced(i - 2, 1),
            false
          );
        }
        const safeAfterRemoveBefore = checkSafeReport(
          levels.toSpliced(i - 1, 1),
          false
        );
        const safeAfterRemoveCurrent = checkSafeReport(
          levels.toSpliced(i, 1),
          false
        );
        return (
          safeAfterRemoveBeforePrevious ||
          safeAfterRemoveBefore ||
          safeAfterRemoveCurrent
        );
      }
      return false;
    }
  }
  return true;
}
