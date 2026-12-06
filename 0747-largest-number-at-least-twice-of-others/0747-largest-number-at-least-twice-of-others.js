/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function(nums) {
    let maxIndex;
    let max = -Infinity;

    for(let i = 0; i < nums.length; i++){
        if(nums[i] > max){
            max = nums[i];
            maxIndex = i
        }
    }

    for(let i = 0; i < nums.length; i++){
        if(i !== maxIndex && max < nums[i]*2){
            return -1
        }
    }

    return maxIndex;
};