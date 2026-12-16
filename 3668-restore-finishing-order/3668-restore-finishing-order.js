/**
 * @param {number[]} order
 * @param {number[]} friends
 * @return {number[]}
 */
var recoverOrder = function(order, friends) {
    const set = new Set(friends);
    const result = []

    for(let i = 0; i < order.length; i++){
        if(set.has(order[i])){
            result.push(order[i])
        }
    }

    return result;
};