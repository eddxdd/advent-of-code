// Advent of Code 2024 - Day 2: Red-Nosed Reports
// Eduardo Lemos - https://github.com/eddxdd/advent-of-code

// Before I begin, I find it helpful to write down the conditions for a safe report.
// Then we move on to the code.

// Conditions for a safe report:
//  1. Levels are entirely increasing OR entirely decreasing
//  2. Any two adjacent levels differ by at least 1 and at most 3

// Importing file system module
const fs = require("fs");

// Read puzzle input from day2-input.txt
// First, we decode it into string, then trim it to remove any whitespaces
const input = fs.readFileSync("day2-input.txt", "utf-8").trim();
const reports = input.split("\n").map((line) => line.trim().split(/\s+/).map(Number));

// Returns true if the given array of levels is a safe report.
// First, we calculate the differences between adjacent levels
function isSafe(levels) {
  const differences = [];
  for (let i = 1; i < levels.length; i++) {
    differences.push(levels[i] - levels[i - 1]);
  }

  // Now we check if all the differences are increasing or decreasing.
  const allIncreasing = differences.every((d) => d >= 1 && d <= 3);
  const allDecreasing = differences.every((d) => d >= -3 && d <= -1);

  return allIncreasing || allDecreasing;
}

// Now we count the number of safe reports...
// Answer: 411
const safeCount = reports.filter(isSafe).length;
console.log("Safe reports:", safeCount);

// If I were to improve upon this code, I would probably implement some error checking to ensure the input is valid, not empty, etc.