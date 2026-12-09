/**
 * @param {number[]} nums
 * @return {number[]}
 */
var separateDigits = function(nums) {
    const result = [];

    for(let num of nums){
        num = num.toString();
        for(let n of num){
            result.push(Number(n))
        }
    }

    return result;
};