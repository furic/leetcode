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
        const rightAverage = rightCount === 0 ? 0 : Math.floor(rightSum / rightCount);  // the average of 0 elements is 0
        const averageDiff = Math.abs(leftAverage - rightAverage);

        if (averageDiff < minAverageDiff) {  // strict <, so ties keep the smallest index
            minAverageDiff = averageDiff;
            minIndex = index;
        }
    }

    return minIndex;
};