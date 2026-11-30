// Question Link: https://leetcode.com/problems/maximum-number-of-items-from-sale-i/
// 3946. Maximum Number of Items From Sale I

function maximumSaleItems(items: number[][], budget: number): number {
    const mult = new Array(1501).fill(0);

    for (const i of items) {
        const fac = i[0];
        for (let j = 1; j <= 1500; j++) {
            if (fac % j === 0) mult[j]++;
        }
    }

    let dp = new Array(budget + 1).fill(0);

    for (const i of items) {
        const j = i[0], p = i[1], ndp = dp.slice();

        for (let k = budget; k >= p; k--) {
            ndp[k] = Math.max(ndp[k], dp[k - p] + mult[j]);
        }
        for (let k = p; k <= budget; k++) {
            ndp[k] = Math.max(ndp[k], ndp[k - p] + 1);
        }
        dp = ndp;
    }
    return Math.max(...dp);
};
