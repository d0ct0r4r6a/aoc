import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/1.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const numbers = input
    .split("\n")
    .map((line) => {
      const stringDigits = [
        "one",
        "two",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "nine",
      ];
      let foundDigits = [];
      line.split("").forEach((char, index) => {
        if (Number.isInteger(Number(char))) {
          foundDigits.push(char);
          return;
        }
        const slicedLine = line.slice(index);
        stringDigits.forEach((stringDigit) => {
          if (slicedLine.startsWith(stringDigit)) {
            foundDigits.push(stringDigit);
            return;
          }
        });
      });
      // let foundDigits = line.match(
      //   /\d|one|two|three|four|five|six|seven|eight|nine/g
      // );
      foundDigits = foundDigits.map((digit) => {
        switch (digit) {
          case "one":
            return "1";
          case "two":
            return "2";
          case "three":
            return "3";
          case "four":
            return "4";
          case "five":
            return "5";
          case "six":
            return "6";
          case "seven":
            return "7";
          case "eight":
            return "8";
          case "nine":
            return "9";
          default:
            return digit;
        }
      });
      // console.log({ foundDigits });
      if (foundDigits.length === 1) {
        return Number(`${foundDigits[0]}${foundDigits[0]}`);
      }
      return Number(`${foundDigits[0]}${foundDigits[foundDigits.length - 1]}`);
    })
    .reduce((acc, num) => acc + num, 0);
  // numbers.forEach((num) => {
  //   console.log(num);
  // });
  console.log({ numbers });
}

solve();
/**
 * ⚠️ ==== Spoiler ====== ⚠️
 * Pseudocode D1-2
 *
 *
 *
 * 1. Split input by newline char ("\n") to get array of each line
 * 2. Create an array of "one", "two", and so on to identify "word-digit" (this is just a made-up term)
 *
 * - Map over each line:
 *  3. Create array to store found 'digits'
 *  4. Split each line character by character
 *
 *  - Loop for each character
 *  - If character is a number
 *   5a. Store the character in step-3 array
 *  - else
 *   5b-1 Slice the original line from the current character index e.g. original ---(slice from index 1)--> riginal
 *   5b-2 Loop the step-2 array of word-digits
 *   5b-3 If the sliced string starts with any word-digit, store the respective digit of the word-digit in step-3 array
 *   e.g. 'onerww34' starts with 'one' so store '1'
 *
 *  - If number of digits in step-3 array is 1
 *   6a. Concat that digit with itself i.e. 8 -> 88. Type cast the result string to number
 *  - else
 *   6b. Concat the first digit found with the last digit found. Type cast the result string to number
 * 7. Sum all the result number of every line
 */
