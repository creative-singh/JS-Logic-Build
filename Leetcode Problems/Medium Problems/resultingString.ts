// Question Link: https://leetcode.com/problems/resulting-string-after-adjacent-removals
// 3561. Resulting String After Adjacent Removals

function resultingString(s: string): string {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    
    const near = Object.fromEntries(
        [...letters].map((ch, i) =>
            [
                ch, new Set([
                    letters.at(i - 1), 
                    letters.at(i - 25)
                ])
            ]
        )
    );

    let stack = [''];
    for (const ch of s) {
        if (near[ch].has(stack.at(-1))) {
            stack.pop();
        } else {
            stack.push(ch);
        };
    }
    return stack.join('');
};
