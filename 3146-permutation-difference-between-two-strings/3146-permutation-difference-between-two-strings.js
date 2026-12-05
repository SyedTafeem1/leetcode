/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var findPermutationDifference = function(s, t) {
    let map = new Map();
    let ans = 0;

    for(let i = 0; i < t.length; i++){
        map.set(t[i],i)
    }

    for(let i = 0; i <s.length; i++){
        let diff = Math.abs(i - map.get(s[i]))
        ans += diff
    }

    return ans;
};