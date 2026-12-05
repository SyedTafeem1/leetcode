/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var findPermutationDifference = function(s, t) {
    let arr = new Array(26);
    let ans = 0;

    for (let i = 0; i < t.length; i++) {
        let index = t.charCodeAt(i) - 97;
        arr[index] = i;
    }

    for (let i = 0; i < s.length; i++) {
        let index = s.charCodeAt(i) - 97;
        let diff = Math.abs(i - arr[index]);
        ans += diff;
    }

    return ans;
};