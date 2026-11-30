/**
 * @param {string} s
 * @return {string}
 */
var sortSentence = function(s) {
    let arr = s.split(" ");
    let res = [];
    for(let i=0; i < arr.length; i++) {
        let element = arr[i];
        let word = element.substring(0, element.length-1);
        let lastdigit = element.substring(element.length - 1);
        res[lastdigit-1] = word;
    }
    return res.join(' ');
};