/**
 * @param {number[]} nums
 * @return {number[]}
 */
var leftRightDifference = function(nums) {
    const answer = new Array(nums.length);

    let leftSum = 0;

    for(let i = 0; i < nums.length; i++){
        answer[i] = leftSum;
        leftSum += nums[i]
    }

    let rightSum = 0;

    for(let i = nums.length-1; i >= 0; i--){
        answer[i] = Math.abs(answer[i]-rightSum)
        rightSum += nums[i]

    }


    return answer;
};