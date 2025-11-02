// Ques 1 - Second Largest Number
// P/ Given an array Arr of size N, print second largest
// distinct element from an array.

// Input: [12, 35, 1, 10, 34, 1]
// Input: [10, 5, 10]

// >>>>>

// Output: 34
// Output: 5


function secondLargetNumber (arr) {
    // arr.sort((a,b) => a -b)
    // return arr[arr.length -2]

    let newArr = [...new Set(arr)]
    console.log(newArr)

    // let largest = -Infinity
    // let secondLargetNumber = -Infinity

    // for (let i =0 ; i< arr.length ; i++) {
    //   if(arr[i] > largest){
    //     secondLargetNumber = largest
    //     largest = arr[i] 
    //     // largest = 12 ,35
    //   } else if(arr[i] > secondLargetNumber && arr[i]< largest){
    //     secondLargetNumber= arr[i]  
    //   }
    // }

    // return secondLargetNumber
}

console.log(secondLargetNumber([12, 35, 1, 10, 34, 1]))

