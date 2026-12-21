// Question Link: https://leetcode.com/problems/sum-of-subarray-ranges/
// 2104. Sum of Subarray Ranges

function subArrayRanges(nums: number[]): number {
    const n = nums.length;
    let res = 0;

    for(let i = 0; i < n; i++) {
        let low = nums[i], high = nums[i];

        for(let j = i; j < n; j++) {
            low = Math.min(low, nums[j]);
            high = Math.max(high, nums[j]);

            res += (high - low)
        }
    }
    return res;
};
