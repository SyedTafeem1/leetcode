/**
 * @param {string} s
 * @return {number}
 */
var minimumChairs = function(s) {
    let maximumNoOfChairsNeeded = 0;
    let count = 0;

    for(let char of s){
        if(char == "E"){
            count++
        }else{
            count--
        }
        maximumNoOfChairsNeeded = Math.max(maximumNoOfChairsNeeded,count);
    }

    return maximumNoOfChairsNeeded;
};