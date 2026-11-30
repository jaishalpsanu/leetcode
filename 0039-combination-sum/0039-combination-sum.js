/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function(candidates, target) {
let result=[]

    function track(i,current,total){
        if(total===target){
            result.push([...current])
            return
        
    }
    if(total>target||i>=candidates.length){
        return
    }

      current.push(candidates[i])

        track(i,current,total+candidates[i])
        current.pop()

      track(i+1,current,total)
}

    track(0,[],0)

   return result
}