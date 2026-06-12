
 // QUESTION 2  — Minimum Absolute Difference Pairs


function minimumAbsDifference(arr: number[]): number[][] {
  const sorted = [...arr].sort((a, b) => a - b); // closest values end up adjacent

  let minDiff = Infinity; // smallest gap between neighbors
  for (let i = 0; i < sorted.length - 1; i++) {
    minDiff = Math.min(minDiff, sorted[i + 1] - sorted[i]);
  }

  const pairs: number[][] = []; //every adjacent pair matching that gap
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i + 1] - sorted[i] === minDiff) {
      pairs.push([sorted[i], sorted[i + 1]]);
    }
  }

  return pairs;
}

console.log(minimumAbsDifference([4, 2, 1, 3]));
console.log(minimumAbsDifference([1, 3, 6, 10, 15]));
console.log(minimumAbsDifference([3, 8, -10, 23, 19, -4, -14, 27]));
