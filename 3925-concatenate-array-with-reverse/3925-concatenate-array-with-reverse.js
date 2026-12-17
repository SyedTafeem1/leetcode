/**
 * @param {number[]} nums
 * @return {number[]}
 */
var concatWithReverse = function(nums) {
    const result = new Array(2*nums.length);
    for(let i = 0; i < nums.length; i++){
        result[i] = nums[i]
        result[nums.length+i] = nums[nums.length-i-1]

    }

    return result;
};