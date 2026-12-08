# Running Prefix/Suffix Sum Scan | 21 Lines | O(n) | 15ms

# Intuition
Recomputing both averages from scratch at every index would cost O(n²). Instead, keep the sum of the left part and the sum of the right part, and shift one element from right to left at each step. Each average is then a sum divided by a count.

# Approach
- Compute the total of `nums` and store it as `rightSum`. Start `leftSum` at `0`.
- For each `index`:
  - Move `nums[index]` from the right to the left: `leftSum += nums[index]` and `rightSum -= nums[index]`.
  - The left part has `index + 1` elements, so `leftAverage = floor(leftSum / (index + 1))`.
  - The right part has `rightCount = length - 1 - index` elements. At the last index it is empty, and the average of 0 elements is defined as `0`.
  - Otherwise, `rightAverage = floor(rightSum / rightCount)`.
  - `averageDiff = |leftAverage - rightAverage|`.
- Update the answer only when `averageDiff < minAverageDiff`. The strict comparison keeps the smallest index on ties.
- Return `minIndex`.

# Complexity
- Time complexity: $$O(n)$$ — one pass for the total and one pass for the scan.

- Space complexity: $$O(1)$$ — only scalar variables are used.

# Code
```typescript []
const minimumAverageDifference = (nums: number[]): number => {
    const length = nums.length;

    let rightSum = 0;
    for (let index = 0; index < length; index++) rightSum += nums[index];

    let leftSum = 0;
    let minAverageDiff = Infinity;
    let minIndex = 0;

    for (let index = 0; index < length; index++) {
        leftSum += nums[index];
        rightSum -= nums[index];

        const rightCount = length - 1 - index;
        const leftAverage = Math.floor(leftSum / (index + 1));
        const rightAverage = rightCount === 0 ? 0 : Math.floor(rightSum / rightCount);
        const averageDiff = Math.abs(leftAverage - rightAverage);

        if (averageDiff < minAverageDiff) {
            minAverageDiff = averageDiff;
            minIndex = index;
        }
    }

    return minIndex;
};
```