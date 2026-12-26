/**
 * @param {string} key
 * @param {string} message
 * @return {string}
 */
var decodeMessage = function(key, message) {
    const map = new Map();
    const alpha = 'abcdefghijklmnopqrstuvwxyz'
    let result = "";
    key = Array.from(new Set(key.split(' ').join('')));

    for(let i = 0; i < alpha.length; i++){
        map.set(key[i],alpha[i])
    }

    for(let char of message){
        result += map.get(char) || " "
    }

    return result;
};