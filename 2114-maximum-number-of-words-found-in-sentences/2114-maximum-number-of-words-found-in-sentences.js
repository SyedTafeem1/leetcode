/**
 * @param {string[]} sentences
 * @return {number}
 */
var mostWordsFound = function(sentences) {
    let max = 0;

    for(let str of sentences){
        let count = str.split(" ").length;
        if(count > max)max = count;
    }

    return max;
};