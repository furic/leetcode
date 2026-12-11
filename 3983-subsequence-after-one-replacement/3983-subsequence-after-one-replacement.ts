const canMakeSubsequence = (s: string, t: string): boolean => {
    const sLength = s.length, tLength = t.length;
    if (sLength > tLength) return false;

    // prefixEnd[i]: index in t where the greedy left-to-right match of s[0..i-1] ends
    // (-1 for the empty prefix, tLength if it can't be matched)
    const prefixEnd = new Int32Array(sLength + 1);
    prefixEnd[0] = -1;
    let tIndex = 0;
    for (let i = 0; i < sLength; i++) {
        while (tIndex < tLength && t[tIndex] !== s[i]) tIndex++;
        prefixEnd[i + 1] = tIndex;
        if (tIndex < tLength) tIndex++;
    }
    if (prefixEnd[sLength] < tLength) return true;  // s is already a subsequence

    // Walk from the right. suffixStart: index in t where the greedy right-to-left match of s[i+1..] starts (tLength for an empty suffix).
    // s[i] can be changed to any letter iff t has a free spot strictly between prefixEnd[i] and suffixStart.
    let suffixStart = tLength;
    tIndex = tLength - 1;
    for (let i = sLength - 1; i >= 0; i--) {
        if (prefixEnd[i] < suffixStart - 1) return true;

        while (tIndex >= 0 && t[tIndex] !== s[i]) tIndex--;
        if (tIndex < 0) return false;  // s[i..] can't be matched, so no earlier index can work either
        suffixStart = tIndex--;
    }

    return false;
};