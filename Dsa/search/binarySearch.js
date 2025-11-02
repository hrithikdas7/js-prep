//implement binary search in javascript 

//given an array of integeros nums which is sorted in ascending order and integer target 

//write a function to search target in nums if target exists the return its index
//otherwise return -1 you must write an alogirthm with o(log n)run time complextiy


function binarySearch(nums, target) {

    let start = 0
    let end = nums.length - 1


    while (start <= end) {
        let middle = Math.floor((start + end) / 2)
        if (nums[middle] === target) {
            return middle
        } else if (nums[middle] < target) {
            start = middle + 1
        } else {
            end = middle - 1
        }
    }

    return -1
}

let res = binarySearch([1, 2, 3, 4, 5], 6)
console.log(res)