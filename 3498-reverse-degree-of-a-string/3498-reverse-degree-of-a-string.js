/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function(s) {
    let res = 0;

    for(let i = 0; i < s.length; i++){
        let degree = 123 - s.charCodeAt(i);
        res += degree * (i + 1);
    }

    return res;

};