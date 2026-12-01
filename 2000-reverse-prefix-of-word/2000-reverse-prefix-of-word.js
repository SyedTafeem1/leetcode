/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
var reversePrefix = function(word, ch) {
    let res = "";
    let lastIndex = word.indexOf(ch);

    let first = word.slice(0,lastIndex+1).split("").reverse().join("")

    res += first + word.slice(lastIndex+1);

    return res
};