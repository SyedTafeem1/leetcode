/**
 * @param {number} n
 * @return {string}
 */
var thousandSeparator = function(n) {
    let res = "";
    let dot = 0;

    if(n== 0) res += 0

    while(n > 0){

        if(dot == 3){
            res += "."
            dot = 0;
        }
        res += n % 10;
        dot++;

        n = Math.floor(n/10);
    }

    return res.split("").reverse().join("")
};