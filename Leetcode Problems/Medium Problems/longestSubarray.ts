// Question Link: https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element
// 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element

function longestSubarray(nums: number[]): number {
    const n = nums.length;
    let res = 1, pre = 0, l = 0;

    while(l < n) {
        let r = l;
        while(r + 1 < n && nums[r] <= nums[r + 1]) {
            r++;
        }
        const length = r - l + 1;
        res = Math.max(res, Math.min(n, length + 1));
        if(
            l > 0 &&
            (
                pre === 1 || length === 1
                || nums[l - 2] <= nums[l]
                || nums[l - 1] <= nums[l + 1]
            )
        ) {
            res = Math.max(res, pre + length);
        }
        pre = length;
        l = r + 1;
    }
    return res;
};
