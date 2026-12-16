/**
 * @param {number[]} nums
 * @return {number[]}
 */
var buildArray = function(nums) {
    const ans = new Array(nums.length).fill(undefined);

    for(let i = 0; i < ans.length; i++){
        ans[i] = nums[nums[i]]
    }

    return ans;
};