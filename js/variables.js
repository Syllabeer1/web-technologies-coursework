const value = 42
const maxValue = 40

if (value > maxValue) {
  console.log(`${value} is higher than ${maxValue}`)
} else if (value < maxValue) {
  console.log(`${value} is lower than ${maxValue}`)
} else {
  console.log(`${value} is the same as ${maxValue}`)
}


let day = null

switch (new Date().getDay()) {
case 0:
  day = "Sunday"
  break
case 1:
  day = "Monday"
  break
case 2:
  day = "Tuesday"
  break
case 3:
  day = "Wednesday"
  break
case 4:
  day = "Thursday"
  break
case 5:
  day = "Friday"
  break
case 6:
  day = "Saturday"
  break
default:
  day = "Not a valid weekday"
}

console.log(day) // Prints the current day of the week