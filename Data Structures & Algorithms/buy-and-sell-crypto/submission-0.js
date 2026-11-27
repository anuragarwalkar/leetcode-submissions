class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let highest = 0;

        for(let i = 0; i < prices.length; i++) {
            for(let j = i + 1; j < prices.length; j++) {
                if(highest < (prices[j] - prices[i])) {
                    highest = prices[j] - prices[i];
                }
            }
        }

        return highest;
    }
}
