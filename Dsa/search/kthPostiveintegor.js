// Ques 3: Kth Missing Positive Number
// Given an array arr of positive integers sorted in a strictly increasing order,
// and an integer k. Return the kth positive integer that is missing from this array.

// Input: arr = [2,3,4,7,11], k = 5
// Explanation: The missing positive integers are [1,5,6,8,9,10,12,13, ... ]. output 9



function kthIntegorMissing (arr,k) {

    let count =0
    for (let i = 0 ; i< arr.length ; i++){
        if(arr[i] <= k){  /// 2< 5 , 3<5 , 4<5 , 5 = 5 
            count++ // count =1 , 2 , 3 , 4 
        }
    }
    return count + k
}