/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    // let majority;
    // let count = 0
    
    // for (let num of nums) {

    //     if (count === 0) {
    //         majority = num
    //     }
        
    //     if(num == majority){
    //         count += 1
    //     }else{
    //         count += -1 
    //     }
    // } 
    // return majority

    const map = new Map()

    for(let num of nums){
        map.set(num,(map.get(num)||0)+1)
    }

    for(let [key,value] of map){
        if(value > nums.length/2)return key
    }
};