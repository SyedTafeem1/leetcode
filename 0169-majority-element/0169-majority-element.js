/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let count = 0;
    let mE ;
    for(let i = 0; i < nums.length; i++){
        if(count == 0)mE = nums[i];

        if(nums[i] == mE){
            count++
        }else{
            count--
        }
    }

    return mE;
};