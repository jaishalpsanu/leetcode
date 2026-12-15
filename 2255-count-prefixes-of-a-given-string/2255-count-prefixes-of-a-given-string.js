/**
 * @param {string[]} words
 * @param {string} s
 * @return {number}
 */
var countPrefixes = function(words, s) {
    let first=s
    result=0
    for(let i=0;i<words.length;i++){
        if(first.startsWith(words[i])){
            result++
        }
       
    }
     return result
    
};