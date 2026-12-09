/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function(nums) {
    let result =[]
    function back(a,b){
        result.push([...b])
        for(let i=a;i<=nums.length-1;i++){
            b.push(nums[i])
            back(i+1,b)
            b.pop()
        }
    }
    back(0,[])
    return result
};