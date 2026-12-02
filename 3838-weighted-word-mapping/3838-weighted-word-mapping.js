/**
 * @param {string[]} words
 * @param {number[]} weights
 * @return {string}
 */
var mapWordWeights = function(words, weights) {
    let mapOne = new Map();
    let mapTwo = new Map();
    const alp = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

    let res = ""

    for(let i = 0; i < 26; i++){
        mapOne.set(i,alp[alp.length-1-i])
    }

    for(let i = 0; i < 26; i++){
        mapTwo.set(alp[i],weights[i])
    }

    for(let word of words){
        let count = 0;
        for(let char of word){
            count += mapTwo.get(char)
        }

        count = count % 26;

        res += mapOne.get(count)
    }

    return res;
};