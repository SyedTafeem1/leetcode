/**
 * @param {string[]} operations
 * @return {number}
 */
var finalValueAfterOperations = function(operations) {
    let res = 0;

    for(let str of operations){
        if(str == "++X" || str == "X++"){
            res++
        }else{
            res--
        }
    }

    return res;
};