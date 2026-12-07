/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getConcatenation = function(nums) {
    let n = nums.length;
    let ans = new Array(2*n).fill(undefined); 
    for(let i = 0; i < n; i++){
        ans[i] = nums[i];
        ans[n+i] = nums[i];
    }
    return ans;
};