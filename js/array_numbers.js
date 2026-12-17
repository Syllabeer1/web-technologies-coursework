const numbers = [2, 3, 6, 8, 19, 13, -9]

// clet sum = 0

// for (const number of numbers) {
// c sum = sum + number

// }
// console.log(numbers)
// console.log(sum)


// const item = numbers.pop() // Hämtar något i slutet av arrayen och lägger det i en annan variabel
// console.log(numbers)
// console.log(item)

// numbers.push(item)
// console.log(numbers)

const part1 = numbers.slice(3, 5)
console.log(part1)

console.log(numbers)
const part2 = numbers.splice(3,2)
console.log(numbers)
console.log(part2)