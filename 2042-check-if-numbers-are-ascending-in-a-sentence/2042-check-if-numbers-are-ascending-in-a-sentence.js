/**
 * @param {string} s
 * @return {boolean}
 */
var areNumbersAscending = function(s) {
    s = s.split(" ")
    let previousNumber = 0;

    for(let i = 0; i < s.length; i++){
        if(!isNaN(s[i])){
            let current = Number(s[i]);

            if(current <= previousNumber){
                return false;
            }

            previousNumber = current;
        }

    }

    return true;
};