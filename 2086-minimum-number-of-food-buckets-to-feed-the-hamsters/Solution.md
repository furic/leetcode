# Greedy Right-First Bucket Placement | 16 Lines | O(n) | 2ms

# Intuition
Each hamster needs a bucket directly beside it. A bucket on the right can also feed the next hamster two cells over, while a bucket on the left can't help anything we haven't already handled. So scan left to right and place each bucket as far right as possible.

# Approach
- Scan left to right and ignore every empty cell.
- For each hamster at `index`:
  - **Right spot free:** if `index + 1` is empty, place a bucket there and count it. That bucket also feeds a hamster at `index + 2`, so jump past it with `index += 2` (the loop's own `index++` skips one more cell).
  - **Otherwise, left spot free:** if `index - 1` is empty, place a bucket there. It can't already be taken. A bucket only lands on the left of a hamster when the right spot was unavailable, and a right-side placement from `index - 2` would have skipped this hamster entirely.
  - **Neither side free:** the hamster is boxed in by walls or other hamsters, so return `-1`.
- Return the total bucket count.
- **Why right-first is optimal:** a right bucket feeds this hamster and possibly the next one, so it covers at least as much as a left bucket and never blocks a later choice.

# Complexity
- Time complexity: $$O(n)$$, since each cell is visited once.

- Space complexity: $$O(1)$$, since only scalar variables are used.

# Code
```typescript []
const minimumBuckets = (hamsters: string): number => {
    const length = hamsters.length;
    let buckets = 0;

    for (let index = 0; index < length; index++) {
        if (hamsters[index] !== "H") continue;

        if (index + 1 < length && hamsters[index + 1] === ".") {
            buckets++;
            index += 2;
        }
        else if (index > 0 && hamsters[index - 1] === ".") {
            buckets++;
        }
        else return -1;
    }

    return buckets;
};
```