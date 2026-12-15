/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function(image) {
    const result = []

    for(let i = 0; i < image.length; i++){
        let row = []
        for(let j = 0; j < image[0].length; j++){
            if(image[i][j] == 0){
                row.push(1)
            }else{
                row.push(0)
            }
        }
        row = row.reverse()
        result.push(row)
    }
    return result;
};