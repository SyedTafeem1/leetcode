/**
 * @param {string} s
 * @return {string}
 */
var trimTrailingVowels = function(s) {
    let i = s.length - 1;
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    
    while (i >= 0 && vowels.has(s[i])) {
        i--;
    }
    
    return s.substring(0, i + 1)
};