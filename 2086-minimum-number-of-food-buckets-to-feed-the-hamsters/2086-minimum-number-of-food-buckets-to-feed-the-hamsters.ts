function minimumBuckets(hamsters: string): number {
    if (`H${hamsters}H`.includes('HHH'))
        return -1;
    const count = (pattern: string) => hamsters.split(pattern).length - 1;
    return count('H') - count('H.H');
}