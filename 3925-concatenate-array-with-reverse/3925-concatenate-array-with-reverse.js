/**
 * @param {number[]} nums
 * @return {number[]}
 */
var concatWithReverse = function(nums) {

    let length = nums.length-1;
    for(let i = length; i >= 0; i--){
        nums.push(nums[i])
    }

    return nums;
};