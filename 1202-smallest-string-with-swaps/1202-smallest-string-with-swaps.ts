const findRoot = (parents: Int32Array, node: number): number => {
    while (parents[node] !== node) {
        parents[node] = parents[parents[node]];  // path halving: point to the grandparent while walking up
        node = parents[node];
    }
    return node;
};

const smallestStringWithSwaps = (s: string, pairs: number[][]): string => {
    const length = s.length;
    const parents = new Int32Array(length);
    for (let i = 0; i < length; i++) parents[i] = i;

    // Union: indices linked by pairs end up in the same component
    for (const [a, b] of pairs) parents[findRoot(parents, a)] = findRoot(parents, b);

    // Group indices by component root (indices are pushed in ascending order)
    const indicesByRoot = new Map<number, number[]>();
    for (let i = 0; i < length; i++) {
        const root = findRoot(parents, i);
        const indices = indicesByRoot.get(root);
        if (indices) indices.push(i);
        else indicesByRoot.set(root, [i]);
    }

    // Within a component any order is reachable, so put the sorted chars back on the sorted indices
    const result = s.split("");
    for (const indices of indicesByRoot.values()) {
        const chars: string[] = [];
        for (let i = 0; i < indices.length; i++) chars.push(s[indices[i]]);
        chars.sort();
        for (let i = 0; i < indices.length; i++) result[indices[i]] = chars[i];
    }

    return result.join("");
};