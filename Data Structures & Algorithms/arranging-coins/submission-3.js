class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    arrangeCoins(n) {
        let stairs = 1;

        while (stairs <= n) {
            n -= stairs;
            stairs++;
        }

        return stairs - 1;
    }
}
