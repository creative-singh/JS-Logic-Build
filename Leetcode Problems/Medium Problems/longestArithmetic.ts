// https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/
// 3872. Longest Arithmetic Sequence After Changing At Most One Element

var longestArithmetic = function(nums) {
    function solve(nums) {
        const n = nums.length;

        let max = 2, diff = nums[1] - nums[0], left = 0;

        for (let right = 2; right < n; right++) {
            if (nums[right] - nums[right - 1] === diff) {
                max = Math.max(max, right - left + 1);
                continue;
            }

            let temp = right, val = nums[right - 1] + diff;

            while (temp + 1 < n && nums[temp + 1] - val === diff) {
                temp++;
                val = nums[temp];
            }

            max = Math.max(max, temp - left + 1);

            left = right - 1;
            diff = nums[right] - nums[right - 1];
        }

        return max;
    }

    let res = solve(nums);
    nums.reverse();

    return Math.max(res, solve(nums));
};
