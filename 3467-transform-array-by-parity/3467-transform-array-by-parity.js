/**
 * @param {number[]} nums
 * @return {number[]}
 */
var transformArray = function(nums) {
    let x = 0;

    for(let i = 0; i < nums.length; i++){
        if(nums[i] % 2 === 0){
            x++
        }
    }

    for(let i = 0; i < nums.length; i++){
        if(x > 0){
            nums[i] = 0
            x--
        }else{
            nums[i] = 1
        }
    }

    return nums;
};