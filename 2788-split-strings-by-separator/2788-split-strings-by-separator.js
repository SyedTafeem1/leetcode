/**
 * @param {string[]} words
 * @param {character} separator
 * @return {string[]}
 */
var splitWordsBySeparator = function (words, separator) {
    let result = []

    for (let word of words) {
        let str = ""
        for (let char of word) {
            if (char == separator) {

                if (str.length > 0) {
                    result.push(str)
                }
                str = ""
                continue;
            }
            str += char
        }

        if (str.length > 0) {
            result.push(str)
        }
    }
    return result;
};