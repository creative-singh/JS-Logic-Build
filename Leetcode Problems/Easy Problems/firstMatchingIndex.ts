// Question Link: https://leetcode.com/problems/first-matching-character-from-both-ends
// 3884. First Matching Character From Both Ends

function firstMatchingIndex(s: string): number {
    const n = s.length, halfN = Math.ceil(n/2);
    for(let i = 0; i < halfN; i++) {
        if(s[i] === s[n - i - 1]) return i
    }
    return -1;
};
