/**
 * @param {string[]} events
 * @return {number[]}
 */
var scoreValidator = function(events) {
    let totalScore = 0;
    let count = 0;

    for(let i = 0; i < events.length; i++){
        if(events[i] == "W"){
            count++
        }else if(events[i] == "WD" || events[i] == "NB"){
            totalScore++
        }else{
            totalScore += Number(events[i])
        }

        if(count == 10){
            return [totalScore,count]
        }
    }

    return [totalScore,count];

};