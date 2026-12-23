# Last-Seen Index Running Sum | 12 Lines | O(n) | 5ms

# Intuition
Instead of computing the appeal of every substring, count how much each position adds to the total. Let `appealEndingHere` be the sum of appeals of all substrings ending at the current index. Appending a new character changes that sum only for substrings that don't already contain the character, which is determined by where the same letter last appeared.

# Approach
- Keep `lastIndexByLetter`, an array of 26 slots initialised to `-1`, holding the last index where each letter appeared.
- Keep two running values:
  - `appealEndingHere`: the total appeal of all substrings that end at the current `index`.
  - `totalAppeal`: the running answer across all end positions.
- For each `index`, let `letter` be the current character:
  - Substrings ending at `index` start anywhere from `0` to `index`.
  - A substring that starts at or before the previous occurrence of `letter` already contains it, so its appeal doesn't change.
  - A substring that starts in `(last, index]` doesn't contain `letter` yet, so its appeal grows by `1`. There are `index - last` such starts, and `last = -1` when the letter is new.
  - Add `index - last` to `appealEndingHere`.
  - Add `appealEndingHere` to `totalAppeal`, covering every substring that ends at `index`.
  - Set `lastIndexByLetter[letter] = index`.
- Return `totalAppeal`. The maximum is about $$n^3 / 6 \approx 1.7 \times 10^{14}$$, which stays below `Number.MAX_SAFE_INTEGER`, so plain numbers are safe.

# Complexity
- Time complexity: $$O(n)$$ — one pass with constant work per character.

- Space complexity: $$O(1)$$ — a fixed array of 26 entries.

# Code
```typescript []
const appealSum = (s: string): number => {
    const lastIndexByLetter = new Int32Array(26).fill(-1);

    let totalAppeal = 0;
    let appealEndingHere = 0;

    for (let index = 0; index < s.length; index++) {
        const letter = s.charCodeAt(index) - 97;

        appealEndingHere += index - lastIndexByLetter[letter];
        totalAppeal += appealEndingHere;

        lastIndexByLetter[letter] = index;
    }

    return totalAppeal;
};
```