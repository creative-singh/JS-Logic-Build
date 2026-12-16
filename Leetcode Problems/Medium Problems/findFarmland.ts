// Question Link: https://leetcode.com/problems/find-all-groups-of-farmland
// 1992. Find All Groups of Farmland

function findFarmland(land: number[][]): number[][] {
    const m = land.length, n = land[0].length;
    let res = [];

    for(let i = 0; i < m; i++) {
        for(let j = 0; j < n; j++) {
            if(
                land[i][j] === 0
                || (i > 0 && land[i - 1][j] === 1)
                || (j > 0 && land[i][j - 1] === 1)
            ) continue;

            let r = i, c = j;
            while(r + 1 < m && land[r + 1][j] === 1) 
                r++;
            while(c + 1 < n && land[i][c + 1] === 1)
                c++;
            
            res.push([i, j, r, c]);
        }
    }
    return res;
};
