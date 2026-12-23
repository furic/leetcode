const appealSum = (s: string): number => {
    const lastIndexByLetter = new Int32Array(26).fill(-1);

    let totalAppeal = 0;
    let appealEndingHere = 0;  // total appeal of all substrings ending at the current index

    for (let index = 0; index < s.length; index++) {
        const letter = s.charCodeAt(index) - 97;  // 'a' is char code 97

        // This char is new only to substrings that start after its previous occurrence
        appealEndingHere += index - lastIndexByLetter[letter];
        totalAppeal += appealEndingHere;

        lastIndexByLetter[letter] = index;
    }

    return totalAppeal;
};