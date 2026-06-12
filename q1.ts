
//QUESTION 1  — Fixed-size Subarray Sums with Threshold, No Overlap

function countValidWindows(arr: number[], k: number, threshold: number): number {
  const n = arr.length;
  if (k <= 0 || k > n) return 0;

  let windowSum = 0; //sum of the first window [0..k-1]
  for (let i = 0; i < k; i++) windowSum += arr[i];

  let count = 0;
  let lastEnd = -1; // end index of the last taken window

  for (let i = 0; i + k <= n; i++) {
    if (i > 0) {
      windowSum = windowSum - arr[i - 1] + arr[i + k - 1]; // slide: drop left, add right
    }

    if (windowSum >= threshold && i > lastEnd) { //valid and doesn't overlap the last one
      count++;
      lastEnd = i + k - 1; 
    }
  }

  return count;
}

console.log(countValidWindows([2, 2, 2, 2, 5, 5, 5, 8], 3, 4)); 
console.log(countValidWindows([1, 1, 1, 1], 2, 5));             
console.log(countValidWindows([5, 5, 5], 1, 5));               
console.log(countValidWindows([10, 1, 1, 10], 2, 11));         
console.log(countValidWindows([1, 2, 3], 5, 1));              
