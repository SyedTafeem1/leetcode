/**
 * @param {string[]} names
 * @param {number[]} heights
 * @return {string[]}
 */
var sortPeople = function (names, heights) {

    let n = names.length;
    let obj = {}

    for (let i = 0; i < n; ++i) {
        obj[heights[i]] = names[i]
    }

    heights.sort((a, b) => b - a)

    for (let i = 0; i < n; ++i) {
        names[i] = obj[heights[i]]
    }

    return names;
};