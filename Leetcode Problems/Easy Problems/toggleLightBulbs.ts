// Question Link: https://leetcode.com/problems/toggle-light-bulbs/
// 3842. Toggle Light Bulbs

function toggleLightBulbs(bulbs: number[]): number[] {
    const cnt = new Array(101).fill(0);

    for (const x of bulbs) cnt[x]++;
    
    const res = [];
    
    for (let i = 1; i <= 100; i++) {
        if (cnt[i] & 1) res.push(i);
    }
    
    return res;
};
