const nthUglyNumber = (...numbers: number[]): number => {
    const [n, a, b, c] = numbers.map(BigInt);  // lcms reach 10^18, too much for a Number
    const gcd = (p: bigint, q: bigint): bigint => (q ? gcd(q, p % q) : p);
    const lcm = (p: bigint, q: bigint): bigint => p / gcd(p, q) * q;
    const lcmAB = lcm(a, b), lcmAC = lcm(a, c), lcmBC = lcm(b, c), lcmABC = lcm(lcmAB, c);

    // Ugly numbers up to limit, by inclusion-exclusion
    const countUpTo = (limit: bigint): bigint =>
        limit / a + limit / b + limit / c - limit / lcmAB - limit / lcmBC - limit / lcmAC + limit / lcmABC;

    const min3 = (x: bigint, y: bigint, z: bigint): bigint => (x < y ? (x < z ? x : z) : (y < z ? y : z));
    const max3 = (x: bigint, y: bigint, z: bigint): bigint => (x > y ? (x > z ? x : z) : (y > z ? y : z));

    let candidate = n * lcmABC / countUpTo(lcmABC);  // every lcmABC numbers hold countUpTo(lcmABC) ugly ones, evenly enough
    candidate = max3(candidate / a * a, candidate / b * b, candidate / c * c);  // the last ugly number up to candidate
    let uglyCount = countUpTo(candidate);

    while (uglyCount < n) {  // too few: step to the next ugly number
        candidate = min3(candidate - candidate % a + a, candidate - candidate % b + b, candidate - candidate % c + c);
        uglyCount++;
    }
    while (uglyCount > n) {  // too many: step back to the previous one
        candidate--;
        candidate = max3(candidate / a * a, candidate / b * b, candidate / c * c);
        uglyCount--;
    }

    return Number(candidate);
};