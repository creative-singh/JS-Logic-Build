// Question Link: https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters
// 2086. Minimum Number of Food Buckets to Feed the Hamsters

function minimumBuckets(hamsters: string): number {
    const n = hamsters.length;
    let buckets = 0;

    for (let i = 0; i < n; i++) {
        if (hamsters[i] !== 'H') continue;

        if (i + 1 < n && hamsters[i + 1] === '.') {
            ++buckets;
            i += 2; // Bucket at i + 1 also feeds any hamster at i + 2
        } else if (i > 0 && hamsters[i - 1] === '.') {
            ++buckets;
        } else {
            return -1;
        }
    }

    return buckets;
};
