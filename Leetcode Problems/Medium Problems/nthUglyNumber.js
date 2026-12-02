// Question Link: https://leetcode.com/problems/ugly-number-iii
// 1201. Ugly Number III

var nthUglyNumber = function(n, a, b, c) {
    const gcd = (x, y) => {
        while (y !== 0n) {
            const t = x % y;
            x = y;
            y = t;
        }
        return x;
    };
    const lcm = (x, y) => x / gcd(x, y) * y;

    const A = BigInt(a), B = BigInt(b), C = BigInt(c), N = BigInt(n);
    const ab = lcm(A, B), bc = lcm(B, C), ac = lcm(A, C);
    const abc = lcm(ab, C);

    let lo = 1n;
    const cap = 2000000000n;
    const prod = N * (A < B ? (A < C ? A : C) : (B < C ? B : C));
    let hi = prod < cap ? prod : cap;

    while (lo < hi) {
        const mid = lo + (hi - lo) / 2n;
        const cnt = mid / A + mid / B + mid / C
                  - mid / ab - mid / bc - mid / ac
                  + mid / abc;
        if (cnt >= N) hi = mid;
        else lo = mid + 1n;
    }
    return Number(lo);
};
