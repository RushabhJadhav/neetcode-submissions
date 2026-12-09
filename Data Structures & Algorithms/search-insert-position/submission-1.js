class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums, target) {
        nums.push(target);
        let insertedArr = [...new Set(nums)].sort((a, b) => a - b);
        let left = 0;
        let right = insertedArr.length - 1;

        while (left <= right) {
            let mid = Math.floor((left + right) / 2);

            if (insertedArr[mid] === target) {
                return mid;
            }

            if (insertedArr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return -1;
    }
}
