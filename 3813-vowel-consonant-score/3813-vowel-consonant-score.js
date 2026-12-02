/**
 * @param {string} s
 * @return {number}
 */
var vowelConsonantScore = function(s) {
    let v = 0;
    let c = 0;

    for(let char of s){
        if(char == "a" || char == "e" || char == "i" || char == "o" || char == "u"){
            v++;
        }else if(char >= "a" && char <= "z"){
            c++;
        }
    }
    if(v > 0 && c > 0){
        return Math.floor(v/c)
    }

    return 0
};