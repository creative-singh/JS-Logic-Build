// Question Link: https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays
// 3500. Minimum Cost to Divide Array Into Subarrays

function minimumCost(nums: number[], cost: number[], k: number): number {
    const n = nums.length,
        P = new Array(n + 1).fill(0),
        C = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        P[i + 1] = P[i] + nums[i];
        C[i + 1] = C[i] + cost[i];
    }

    const dp = new Array(n + 1).fill(Infinity);
    dp[0] = 0;

    for (let l = 0; l < n; l++) {
        const base = dp[l] + k * (C[n] - C[l]);
        for (let r = l + 1; r <= n; r++) {
            const candidate = base + P[r] * (C[r] - C[l]);
            dp[r] = Math.min(dp[r], candidate);
        }
    }

    return dp[n];
};
