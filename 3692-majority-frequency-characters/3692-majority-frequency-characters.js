/**
 * @param {string} s
 * @return {string}
 */
var majorityFrequencyGroup = function(s) {
    const mapOne = new Map();
    const mapTwo = new Map();

    for(let char of s){
        mapOne.set(char,(mapOne.get(char)||0)+1)
    }

    for(let [key,value] of mapOne){
        if(!mapTwo.has(value)){
            mapTwo.set(value,new Set())
        }
        mapTwo.set(value,mapTwo.get(value).add(key))
    }
    
    let maxSize = 0;
    let maxFreq = 0;

    for(let [frequency, set] of mapTwo){
        if(set.size > maxSize){
            maxSize = set.size;
            maxFreq = frequency;
        }
        else if(set.size === maxSize && frequency > maxFreq){
            maxFreq = frequency;
        }
    }

    return [...mapTwo.get(maxFreq)].join("")

};