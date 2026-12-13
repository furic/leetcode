# Step-Two Loop With Char Shift | 13 Lines | O(n) | 0ms

# Intuition
The string alternates letter, digit, letter, digit, so every digit belongs to the letter just before it. Walking the string two characters at a time pairs each letter with its digit. The shifted character is the letter's char code plus the digit's value.

# Approach
- Start with an empty `result` string.
- Loop `index` from `0` in steps of `2`, so `index` always lands on a letter (even indices).
- Append `s[index]` to `result` unchanged.
- Check whether `index + 1` exists. When `s.length` is odd, the final letter has no digit after it.
- If the digit exists:
  - Convert it to a number with `s.charCodeAt(digitIndex) - 48`, since `'0'` has char code `48`.
  - Add that shift to the letter's char code and convert back with `String.fromCharCode`.
  - Append the shifted character to `result`.
- The problem guarantees the shifted letter never goes past `'z'`, so no wrap-around handling is needed.
- Return `result`.

# Complexity
- Time complexity: $$O(n)$$ — each character of `s` is visited once and appends are amortized constant.

- Space complexity: $$O(n)$$ — the output string holds up to `n` characters.

# Code
```typescript []
const replaceDigits = (s: string): string => {
    let result = '';

    for (let index = 0; index < s.length; index += 2) {
        const letter = s[index];
        result += letter;

        const digitIndex = index + 1;
        if (digitIndex < s.length) {
            const shift = s.charCodeAt(digitIndex) - 48;
            result += String.fromCharCode(s.charCodeAt(index) + shift);
        }
    }

    return result;
};
```