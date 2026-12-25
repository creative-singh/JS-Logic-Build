// Question Link: https://leetcode.com/problems/bulb-switcher-ii
// 672. Bulb Switcher II

function flipLights(n: number, presses: number): number {
    if (presses === 0 || n === 0) return 1;
    if (n === 1) return 2;
    if (n === 2) return presses === 1 ? 3 : 4;
    if (presses === 1) return 4;
    return presses === 2 ? 7 : 8;
};
