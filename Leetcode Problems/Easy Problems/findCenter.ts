// Question Link: https://leetcode.com/problems/find-center-of-star-graph/
// 1791. Find Center of Star Graph

function findCenter(edges: number[][]): number {
    let map = new Map();

    for(let [i, j] of edges) {
        map.set(i, (map.get(i) || 0) + 1)
        map.set(j, (map.get(j) || 0) + 1)
    }
    for(let [key, val] of map) {
        if(val === edges.length) return key
    }
};
