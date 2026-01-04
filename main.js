const numbers = [23, 76, 289]

let sum = numbers.reduce((sum, number) => {
    let numberOfnumbers = numbers.length;
    console.log(numbers.length)
    sum += number
    return sum
})
console.log(sum)
console.log(numbers[Math.floors.length(sum / numbers.length)])




const numbers2 = [23, 76, 289]

let max = null
let krat_7 = null

for (i = 0; i < numbers.length; i++) {
    const number = numbers[i]
    if (number % 7 !== 0) {
        continue
    } if (max == null) {
        krat_7 = max
        max = number
    } if (krat_7 % 7) {
    }
} console.log(krat_7)