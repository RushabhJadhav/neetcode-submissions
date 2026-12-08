class Solution {
    /**
     * @param {string[]} names
     * @param {number[]} heights
     * @return {string[]}
     */
    sortPeople(names, heights) {
        let people = new Map();

        for (let i = 0; i < names.length; i++) {
            people.set(heights[i], names[i]);
        }

        let sortedPeople = new Map([...people].sort((a, b) => b[0] - a[0]));

        return [...sortedPeople.values()];
    }
}
