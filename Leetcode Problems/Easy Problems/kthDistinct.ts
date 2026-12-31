// Question Link: https://leetcode.com/problems/kth-distinct-string-in-an-array/
// 2053. Kth Distinct String in an Array

function kthDistinct(arr: string[], k: number): string {
    let map = new Map();

    for(let i of arr) {
        map.set(i, (map.get(i) || 0) + 1)
    }

    for(let [key, val] of map) {
        if(val === 1) {
            k--;
        }
        if(k === 0) return key
        
    }

    return ""
};
