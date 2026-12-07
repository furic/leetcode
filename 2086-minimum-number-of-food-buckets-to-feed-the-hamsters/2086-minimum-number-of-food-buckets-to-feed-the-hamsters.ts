const minimumBuckets = (hamsters: string): number => {
    const length = hamsters.length;
    let buckets = 0;

    for (let index = 0; index < length; index++) {
        if (hamsters[index] !== "H") continue;

        // Prefer a bucket on the right: it can also feed a hamster at index + 2
        if (index + 1 < length && hamsters[index + 1] === ".") {
            buckets++;
            index += 2;  // skip the bucket spot (index + 1) and index + 2, which is now fed if it is an 'H'
        }
        // Otherwise use the empty spot on the left
        else if (index > 0 && hamsters[index - 1] === ".") {
            buckets++;
        }
        // No empty spot on either side
        else return -1;
    }

    return buckets;
};