/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @return {boolean}
 */
var arrayStringsAreEqual = function(word1, word2) {
   let res1 = ""
   let res2 = ""

    for(let word of word1){
        res1 += word;
    }

    for(let word of word2){
        res2 += word;
    }
    
    if(res1 == res2)return true;

    return false;


};