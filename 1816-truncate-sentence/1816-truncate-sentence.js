/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var truncateSentence = function(s, k) {
    s = s.split(" ");
    s.length = k;

    let res = "";

    for(let word of s){
        res += word + " "
    }

    return res.trim();
};