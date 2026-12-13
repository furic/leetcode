const replaceDigits = (s: string): string => {
    let result = '';

    for (let index = 0; index < s.length; index += 2) {
        const letter = s[index];
        result += letter;

        const digitIndex = index + 1;
        if (digitIndex < s.length) {
            const shift = s.charCodeAt(digitIndex) - 48;  // '0' is char code 48
            result += String.fromCharCode(s.charCodeAt(index) + shift);
        }
    }

    return result;
};