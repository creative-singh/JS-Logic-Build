// Question Link: https://leetcode.com/problems/smallest-string-with-swaps/
// 1202. Smallest String With Swaps

function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    const n = s.length;
    const parent = new Array(n);

    for (let i = 0; i < n; i++) {
        parent[i] = i;
    }

    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    for (const [p, q] of pairs) {
        const a = find(p), b = find(q);
        if (a !== b) parent[a] = b;
    }

    const root = new Array(n);
    const start = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        root[i] = find(i);
        start[root[i] + 1]++;
    }

    for (let i = 0; i < n; i++) {
        start[i + 1] += start[i];
    }

    const fill = start.slice(0, n);
    const pos = new Array(n);

    for (let i = 0; i < n; i++) {
        pos[fill[root[i]]++] = i;
    }

    const cnt = new Array(27).fill(0);

    for (let i = 0; i < n; i++) {
        cnt[s.charCodeAt(i) - 97 + 1]++;
    }
    for (let c = 0; c < 26; c++) {
        cnt[c + 1] += cnt[c];
    }

    const order = new Array(n);

    for (let i = 0; i < n; i++) {
        order[cnt[s.charCodeAt(i) - 97]++] = i;
    }

    const nxt = start.slice(0, n);
    const res = new Array(n);

    for (const i of order) {
        const r = root[i];
        res[pos[nxt[r]++]] = s[i];
    }
    return res.join('');
};
