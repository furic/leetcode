# Perfect Squares Via Square Root | 1 Line | O(1) | 0ms

# Intuition
Bulb `i` is toggled once for every divisor of `i`, so it ends up on only if `i` has an odd number of divisors. Divisors normally come in pairs `(d, i / d)`, which gives an even count. The only exception is when `d = i / d`, which happens exactly when `i` is a perfect square. So the answer is the number of perfect squares in `[1, n]`.

# Approach
- Bulb `i` is toggled in round `r` exactly when `r` divides `i`, so its final state depends on the parity of its divisor count.
- For a non-square `i`, every divisor `d` pairs with a different divisor `i / d`, so the count is even and the bulb ends off.
- For a perfect square `i = k * k`, the divisor `k` pairs with itself, so the count is odd and the bulb ends on.
- The perfect squares in `[1, n]` are `1², 2², ..., k²`, where `k` is the largest integer with `k² <= n`. That count is `floor(sqrt(n))`.
- Return `Math.floor(Math.sqrt(n))`. This handles `n = 0` (gives `0`) and `n = 1` (gives `1`). With `n <= 10⁹`, `Math.sqrt` is exact enough that the floor is always correct.

# Complexity
- Time complexity: $$O(1)$$ — a single square root and floor.

- Space complexity: $$O(1)$$ — no extra storage.

# Code
```typescript []
const bulbSwitch = (n: number): number => Math.floor(Math.sqrt(n));
```