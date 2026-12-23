function appealSum(s: string): number {
    const last = new Map<string, number>();
    let ans = 0;

    for (const [i, c] of [...s].entries()) {
        const starts = i - (last.get(c) ?? -1);
        const ends = s.length - i;
        ans += starts * ends;
        last.set(c, i);
    }

    return ans;
}