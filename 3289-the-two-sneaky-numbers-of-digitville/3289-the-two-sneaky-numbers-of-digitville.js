/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getSneakyNumbers = function(nums) {
    const n = nums.length;
    const ans = [], x = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        if (x[nums[i]] === 1) ans.push(nums[i]);
        else x[nums[i]] = 1;
    }
    return ans;
};