/**
 * @param {string[]} sentences
 * @return {number}
 */
var mostWordsFound = function(sentences) {
    let max = 0;

    for(let str of sentences){
        let count = 1;
        for(let char of str){
            if(char == " ")count++
        }
        max = Math.max(max,count)
    }

    return max;
};