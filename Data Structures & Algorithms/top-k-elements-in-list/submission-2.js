class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let ma = new Map();
        for (let i = 0; i < nums.length; i++) {
            if (ma.has(nums[i])) {
                ma.set(nums[i], ma.get(nums[i]) + 1);
            } else {
                ma.set(nums[i], 1);
            }
        }
    return [...ma]
        .sort((a, b) => b[1] - a[1]) 
        .slice(0, k)                 
        .map(([key]) => key);        

    }
}
