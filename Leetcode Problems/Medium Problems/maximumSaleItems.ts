// Question Link: https://leetcode.com/problems/maximum-number-of-items-from-sale-ii
// 3947. Maximum Number of Items From Sale II

function maximumSaleItems(items: number[][], budget: number): number {
    const n = items.length;

    let freq = new Array(n + 1).fill(0), 
        mul = new Array(n + 1).fill(0), 
        mn = Infinity,
        deals = [];

    for (let [fact, pri] of items) {
        freq[fact]++;
        mn = Math.min(mn, pri);
    }

    for (let i = 1; i <= n; i++) {
        for (let j = i; j <= n; j += i) {
            mul[i] += freq[j];
        }
    }

    for (let [fact, pri] of items) {
        let gifts = mul[fact] - 1;

        if (gifts > 0 && pri < 2 * mn) {
            deals.push([pri, gifts]);
        }
    }

    deals.sort((a, b) => a[0] - b[0]);

    let res = 0;

    for (let [pri, gifts] of deals) {
        let buy = Math.min(gifts, Math.floor(budget / pri));

        res += buy * 2;
        budget -= buy * pri;
    }

    res += Math.floor(budget / mn);

    return res;
};
