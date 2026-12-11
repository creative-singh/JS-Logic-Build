// Question Link: https://leetcode.com/problems/replace-elements-in-an-array
// 2295. Replace Elements in an Array

function arrayChange(nums: number[], operations: number[][]): number[] {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    for (const [oldVal, newVal] of operations) {
        const idx = map.get(oldVal);
        nums[idx] = newVal;
        map.delete(oldVal);
        map.set(newVal, idx);
    }
    return nums;
};
