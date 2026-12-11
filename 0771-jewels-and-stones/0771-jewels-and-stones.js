/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    let result=0
    let first
    let second

    for(let i=0;i<jewels.length;i++){
        first=jewels[i]
      for(let j=0;j<stones.length;j++){
        second=stones[j]
         if(first===second){
        result++
      }
      }
      
     
     
    }
     return result
};