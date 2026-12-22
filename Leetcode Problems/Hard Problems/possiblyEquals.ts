// Question Link: https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/
// 2060. Check if an Original String Exists Given Two Encoded Strings

function possiblyEquals(s1: string, s2: string): boolean {
    const n = s1.length, m = s2.length;

    const memo = new Int8Array((n + 1) * (m + 1) * 2000);
    const isDigit = (c) => c >= '0' && c <= '9';

    const dfs = (i, j, d) => {
        if (i === n && j === m) return d === 0;
        const idx = (i * (m + 1) + j) * 2000 + d + 1000;
        if (memo[idx] !== 0) return memo[idx] === 1;

        const expandA = () => {
            let num = 0;
            for (let k = i; k < n && k < i + 3 && isDigit(s1[k]); k++) {
                num = num * 10 + (s1.charCodeAt(k) - 48);
                if (dfs(k + 1, j, d + num)) return true;
            }
            return false;
        };
        const expandB = () => {
            let num = 0;
            for (let k = j; k < m && k < j + 3 && isDigit(s2[k]); k++) {
                num = num * 10 + (s2.charCodeAt(k) - 48);
                if (dfs(i, k + 1, d - num)) return true;
            }
            return false;
        };

        let res = false;
        if (d === 0) {
            if (i < n && isDigit(s1[i])) res = expandA();
            else if (j < m && isDigit(s2[j])) res = expandB();
            else if (i < n && j < m && s1[i] === s2[j]) res = dfs(i + 1, j + 1, 0);
        } else if (d > 0) {
            if (j < m) {
                if (isDigit(s2[j])) res = expandB();
                else res = dfs(i, j + 1, d - 1);
            }
        } else {
            if (i < n) {
                if (isDigit(s1[i])) res = expandA();
                else res = dfs(i + 1, j, d + 1);
            }
        }
        memo[idx] = res ? 1 : 2;
        return res;
    };

    return dfs(0, 0, 0);
};
