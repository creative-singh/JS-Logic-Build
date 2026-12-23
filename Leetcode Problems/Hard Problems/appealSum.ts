// Question Link: https://leetcode.com/problems/total-appeal-of-a-string
// 2262. Total Appeal of A String

function appealSum(s: string): number {
    let curr = 0, res = 0, last = new Array(26).fill(0);

    for(let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        curr += i + 1 - last[c];
        res += curr;
        last[c] = i + 1;
    }

    return res;
};
