// Given an array nums sorted in non-decreasing order, return the maximum between the
// number of positive integers and the number of negative integers.

// . In other words, if the number of positive integers in nums is pos and the number of
// negative integers is neg, then return the maximum of pos and neg.

// Note that 0 is neither positive nor negative.

// Example 1:

// Input: nums = [-2,-1,-1,1,2,3]
// Output: 3
// Exnlanation: There are 3 positive integers and 3 negative
// integers. The maximum count among them 1s 3.

//linear search
function count(arr) {
    let positiveCount = 0
    let negativeCount = 0
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            positiveCount++
        } else if (arr[i] < 0) {
            negativeCount++
        }
    }

    return Math.max(positiveCount, negativeCount)
}


//binary search

function rightNegative(nums) {
    let left = 0
    let right = nums.length - 1

    while (left < right) {
        let mid = Math.ceil((left + right) / 2)
        if(nums[mid] >)
    }
}


function rightPostive(nums) {

}
