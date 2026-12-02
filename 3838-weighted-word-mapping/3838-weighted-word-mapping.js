/**
 * @param {string[]} words
 * @param {number[]} weights
 * @return {string}
 */
var mapWordWeights = function(words, weights) {
let res = "";

    for(let word of words){
        let count = 0;

        for(let char of word){
            let index = char.charCodeAt(0) - 97;
            count += weights[index];
        }

        let remainder = count % 26;

        res += String.fromCharCode(122 - remainder);
    }

    return res;
};