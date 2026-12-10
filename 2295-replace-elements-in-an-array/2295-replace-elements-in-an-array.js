/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
      let map = new Map()

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i)

    }

    for (let i = 0; i < operations.length; i++) {
    let [from, to] = operations[i]
     let index = map.get(from)
 nums[index] = to
  map.delete(from)
 map.set(to, index)
    
    }
return nums

    
}