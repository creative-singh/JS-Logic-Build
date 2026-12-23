// Question Link: https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/
// 3545. Minimum Deletions for At Most K Distinct Characters

function minDeletion(s: string, k: number): number {
    const freq = new Array(26).fill(0);
    
    for(const i of s) {
        freq[i.charCodeAt(0) - 97]++;
    }

    freq.sort((a, b) => a - b);

    let res = 0;
    for(let i = 0; i < 26 - k; i++) {
        res += freq[i];
    }
    return res;
};
