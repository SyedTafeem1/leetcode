/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let res = "";

    for(let i = 0; i < s.length; i++){
        if(Number(s[i]) >= 0 && Number(s[i]) <= 9){
            res += String.fromCharCode((s[i-1].charCodeAt(0) + Number(s[i])))
        }else{
            res += s[i]
        }
    }
    return res;
};