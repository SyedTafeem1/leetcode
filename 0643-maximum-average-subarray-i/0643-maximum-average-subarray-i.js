/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let windowSum = 0;
    let max;

    for(let i = 0; i < k; i++){
        windowSum += nums[i];
    }

    max = windowSum;

    for(let i = k; i < nums.length; i++){
        windowSum = windowSum - nums[i-k] + nums[i];
        max = Math.max(max,windowSum)
    }

    return max/k;
};