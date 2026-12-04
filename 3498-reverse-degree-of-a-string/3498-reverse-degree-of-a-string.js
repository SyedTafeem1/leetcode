/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function(s) {
    const str = "abcdefghijklmnopqrstuvwxyz".split("").reverse()

    const map = new Map();
    let j = 1;
    for(let i = 0; i < 26; i++){
        map.set(str[i],j)
        j++
    }

    let res = 0;
    let i = 1;
    for(let char of s){
       let add = map.get(char) * i;
       res += add
       i++
    }

    return res;

};