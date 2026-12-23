/**
 * @param {number[]} nums
 * @return {number}
 */
var alternatingSum = function(nums) {
    let sum = 0;

    for(let i = 0; i < nums.length; i++){
        i % 2 == 0 ? sum += nums[i] : sum -= nums[i]
    }

    return sum;
};