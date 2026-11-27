class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let highest = 0;
        let left = 0; 
        let right = 1;
        while(right < prices.length) {
            if(prices[left] < prices[right]) {
                const profit = prices[right] - prices[left];
                highest = Math.max(profit, highest);
                right++;
            }else {
                left = right;
                right++;
            }
        }

        return highest;
    }
}
