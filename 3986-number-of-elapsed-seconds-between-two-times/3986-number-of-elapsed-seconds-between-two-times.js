/**
 * @param {string} startTime
 * @param {string} endTime
 * @return {number}
 */
var secondsBetweenTimes = function(startTime, endTime) {
    startTime = startTime.split(":");
    endTime = endTime.split(":");

    let startTimeInSeconds = Number(startTime[0]) * 60 * 60 + Number(startTime[1]) * 60 + Number(startTime[2]);
    let endTimeInSeconds =Number(endTime[0]) * 60 * 60 + Number(endTime[1]) * 60 + Number(endTime[2]);

    return endTimeInSeconds - startTimeInSeconds;
};