//write a function to search target in nums if target exists the return its index if target does not exist return -1

//time complexity should be o(n)

function linearSearch(num, target) {
    for (let i = 0; i < num.length; i++) {
        if (num[i] === target) {
            return i
        }
    }
    return -1
}


let lol = linearSearch([1, 2, 3, 0], 0)
console.log(lol)
