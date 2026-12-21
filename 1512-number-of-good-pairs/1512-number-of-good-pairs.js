/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function(nums) {
    let count = 0;

    const map = new Map();

    for(let i = 0; i < nums.length; i++){
        count += map.get(nums[i]) || 0;
        map.set(nums[i],(map.get(nums[i])||0)+1)
    }

    return count
};