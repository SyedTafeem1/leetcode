/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    // const map = new Map()

    // for(let num of nums){
    //     map.set(num,(map.get(num)||0)+1)
    // }

    // for(let [key,value] of map){
    //     if(value > nums.length/2)return key
    // }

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