import fs from "fs";

function solve() {
  const input = fs.readFileSync("./inputs/13.txt", {
    encoding: "utf-8",
    flag: "r",
  });
  const inputs = input.split("\n");
  let rowIndex = 0;
  const packets = [];
  for (const row of inputs) {
    if (rowIndex % 3 == 0) {
      packets.push(JSON.parse(row));
    } else if (rowIndex % 3 == 1) {
      packets.push(JSON.parse(row));
    }
    rowIndex++;
  }
  function compareElem(leftElem, rightElem) {
    const left = [...leftElem];
    const right = [...rightElem];
    while (left.length || right.length) {
      if (left.length && !right.length) {
        return false;
      } else if (!left.length && right.length) {
        return true;
      }
      if (Array.isArray(left[0]) && Array.isArray(right[0])) {
        const compareResult = compareElem(left[0], right[0]);
        if (typeof compareResult === "undefined") {
          left.shift();
          right.shift();
        } else {
          return compareResult;
        }
      } else if (Number.isInteger(left[0]) && Number.isInteger(right[0])) {
        if (left[0] < right[0]) {
          return true;
        } else if (left[0] > right[0]) {
          return false;
        } else {
          left.shift();
          right.shift();
        }
      } else if (Number.isInteger(left[0]) && Array.isArray(right[0])) {
        left[0] = [left[0]];
      } else if (Array.isArray(left[0]) && Number.isInteger(right[0])) {
        right[0] = [right[0]];
      }
    }
  }
  const divPacket1 = [[2]];
  const divPacket2 = [[6]];
  packets.push(divPacket1, divPacket2);
  let indexOfLastUnsortedElement = packets.length;
  let swapped = false;
  do {
    swapped = false;
    for (let i = 0; i < indexOfLastUnsortedElement - 1; i++) {
      const left = packets[i];
      const right = packets[i + 1];
      if (!compareElem(left, right)) {
        const temp = left;
        packets[i] = right;
        packets[i + 1] = temp;
        swapped = true;
      }
      if (i == indexOfLastUnsortedElement - 1) {
        indexOfLastUnsortedElement--;
      }
    }
  } while (swapped);
  let packetIndex = 1;
  let ans = 1;
  for (const packet of packets) {
    if (packet.length === 1) {
      if (Array.isArray(packet[0]) && packet[0].length === 1) {
        if (packet[0][0] === 2 || packet[0][0] === 6) {
          ans *= packetIndex;
        }
      }
    }
    packetIndex++;
  }
  console.log(ans);
}

solve();
