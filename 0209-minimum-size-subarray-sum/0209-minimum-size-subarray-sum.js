/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    let min = Infinity;

    let i = 0;
    let sum = 0;

    for(let j = 0; j < nums.length; j++){

        sum += nums[j];

        while(sum >= target){
            min = Math.min(min,(j-i+1))
            sum -= nums[i]
            i++
        }

    }

    if(min == Infinity)return 0;

    return min;

};