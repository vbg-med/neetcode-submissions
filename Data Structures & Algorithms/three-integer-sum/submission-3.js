class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let trip = new Map();
        let tripr = new Set();
        let sor = nums.sort((a, b) => a - b);

        for (let i = 0; i < sor.length - 2; i++) {
            let left = i + 1;
            let right = sor.length - 1;

            while (left < right) {
                let sum = sor[i] + sor[left] + sor[right];

                if (sum === 0) {
                    let key = `${sor[i]}//${sor[left]}//${sor[right]}`;

                    if (!trip.has(key)) {
                        tripr.add([sor[i], sor[left], sor[right]]);
                        trip.set(key, 1);
                    }

                    left++;
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return Array.from(tripr);
    }
}
