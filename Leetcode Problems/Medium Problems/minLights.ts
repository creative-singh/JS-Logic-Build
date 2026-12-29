// Question Link: https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/
// 3964. Minimum Lights to Illuminate a Road

function minLights(lights: number[]): number {
    const n = lights.length;
    let reach = -1;

    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            reach = Math.max(reach, i + lights[i]);
        } else if (i <= reach) {
            lights[i] = -1;
        }
    }

    let left = n, gap = 0, res = 0;

    for (let i = n - 1; i >= 0; i--) {
        if (lights[i] > 0) {
            left = Math.min(left, i - lights[i]);
        }

        if (lights[i] === 0 && i < left) {
            gap++;
        } else {
            res += Math.floor((gap + 2) / 3);
            gap = 0;
        }
    }

    return res + Math.floor((gap + 2) / 3);
};
