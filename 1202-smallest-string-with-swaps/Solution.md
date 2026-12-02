# DSU Components Sort Chars | 25 Lines | O((n + p) α(n) + n log n) | 41ms

# Intuition
Swaps along pairs are transitive: if index `a` links to `b` and `b` links to `c`, the characters at all three positions can be permuted into any order. So indices split into connected components, and inside each component the lexicographically smallest arrangement puts the sorted characters onto the sorted indices.

# Approach
- Build a Union-Find over the indices. `findRoot` uses path halving, so each lookup stays near-constant.
- For each pair `[a, b]`, union their roots.
- Group indices by root. Iterating `i` from `0` upward means each group's index list is already in ascending order.
- For each group:
  - Collect the characters at its indices and sort them.
  - Write the sorted characters back onto the group's ascending indices, so the smallest character lands on the earliest position.
- Join the result array into the final string.

# Complexity
- Time complexity: $$O((n + p)\,\alpha(n) + n \log n)$$ where `p` is the number of pairs — union-find operations are near-constant, and sorting characters across all groups costs at most $$O(n \log n)$$.

- Space complexity: $$O(n)$$ — parent array, grouped indices, and the result array.

# Code
```typescript []
const findRoot = (parents: Int32Array, node: number): number => {
    while (parents[node] !== node) {
        parents[node] = parents[parents[node]];
        node = parents[node];
    }
    return node;
};

const smallestStringWithSwaps = (s: string, pairs: number[][]): string => {
    const length = s.length;
    const parents = new Int32Array(length);
    for (let i = 0; i < length; i++) parents[i] = i;

    for (const [a, b] of pairs) parents[findRoot(parents, a)] = findRoot(parents, b);

    const indicesByRoot = new Map<number, number[]>();
    for (let i = 0; i < length; i++) {
        const root = findRoot(parents, i);
        const indices = indicesByRoot.get(root);
        if (indices) indices.push(i);
        else indicesByRoot.set(root, [i]);
    }

    const result = s.split("");
    for (const indices of indicesByRoot.values()) {
        const chars: string[] = [];
        for (let i = 0; i < indices.length; i++) chars.push(s[indices[i]]);
        chars.sort();
        for (let i = 0; i < indices.length; i++) result[indices[i]] = chars[i];
    }

    return result.join("");
};
```