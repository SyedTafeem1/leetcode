/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isMiddleElementUnique = function(nums) {
    let count = 0;
    let mid = Math.floor(nums.length/2);

    for(let i = 0; i < nums.length; i++){
        if(nums[i] == nums[mid]){
            count++
        }
    }

    if(count == 1) return true;

    return false;
};