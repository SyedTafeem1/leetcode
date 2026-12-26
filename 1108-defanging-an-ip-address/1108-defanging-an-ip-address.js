/**
 * @param {string} address
 * @return {string}
 */
var defangIPaddr = function(address) {
    let result = "";

    for(let char of address){
        if(char == "."){
            result = result + "[" + char + "]"
        }else{
            result += char
        }
    }

    return result;
};