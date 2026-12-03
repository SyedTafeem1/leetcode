/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reversePrefix = function(s, k) {
    let res = "";

    for(let i = k - 1; i >= 0; i--){
        res += s[i]
    }

    for(let i = k; i < s.length; i++){
        res += s[i]
    }

    return res;
};