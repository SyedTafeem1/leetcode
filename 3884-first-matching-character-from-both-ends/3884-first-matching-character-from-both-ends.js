/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    let j = s.length-1;

    for(let i = 0; i <= j; i++){
        if(s[i] == s[j]){
            return i;
        }
        j--
    }

    return -1;
};