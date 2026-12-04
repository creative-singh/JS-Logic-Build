// Question Link: https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies
// 1203. Sort Items by Groups Respecting Dependencies

function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
    let gid = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) 
            group[i] = gid++;
    }
    
    const G = gid,
        itemAdj = Array.from({ length: n }, () => []),
        groupAdj = Array.from({ length: G }, () => []);

    for (let cur = 0; cur < n; cur++) {
        const curG = group[cur];
        for (const pre of beforeItems[cur]) {
            itemAdj[pre].push(cur);
            const preG = group[pre];
            if (preG !== curG) {
                groupAdj[preG].push(curG);
            }
        }
    }

    const topoDFS = (adj, N) => {
        const UNVISITED = 0, VISITING = 1, DONE = 2, state = new Uint8Array(N), order = [];

        for (let s = 0; s < N; ++s) {
            if (state[s] !== UNVISITED) continue;
            const stNode = [s], stIdx = [0];

            while (stNode.length > 0) {
                const top = stNode.length - 1, v = stNode[top], idx = stIdx[top];

                if (state[v] === UNVISITED) 
                    state[v] = VISITING;

                if (idx < adj[v].length) {
                    const nb = adj[v][idx];
                    stIdx[top]++;
                    if (state[nb] === UNVISITED) {
                        stNode.push(nb);
                        stIdx.push(0);
                    } else if (state[nb] === VISITING) {
                        return [];
                    }
                } else {
                    state[v] = DONE;
                    order.push(v);
                    stNode.pop();
                    stIdx.pop();
                }
            }
        }
        order.reverse();
        return order;
    };

    const groupOrder = topoDFS(groupAdj, G);
    if (groupOrder.length === 0) 
        return [];

    const itemOrder = topoDFS(itemAdj, n);
    if (itemOrder.length === 0) 
        return [];

    const itemsInGroup = Array.from({ length: G }, () => []);
    for (const it of itemOrder) {
        itemsInGroup[group[it]].push(it);
    }

    const ans = [];
    for (const g of groupOrder) {
        for (const it of itemsInGroup[g]) {
            ans.push(it);
        }
    }
    return ans;
};
