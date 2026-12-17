let grade = 99

if (grade >= 80) {
  console.log("Ditt betyg blev A")
}
else if (grade >= 70) {
  console.log("Ditt betyg blev B")
}
else if (grade >= 60) {
  console.log("Ditt betyg blev C")
}
else if (grade >= 50) {
  console.log("Ditt betyg blev D")
}
else if (grade >= 40) {
  console.log("Ditt betyg blev E")
}
else {
  console.log("Tyvärr, du blev inte godkänd")    
}

let age = 42
let member = true
if (age >= 18 && member) {
  console.log("Du får komma in gratis")  
} else if (age >= 18 && member == false) {
  console.log("Du får komma in men det kostar brush")
} else if (age < 18) {
  console.log("Tyvärr du får inte komma in")
}


let grade1 = 85
switch (true) {
case grade1 >= 90:
  console.log("A")
  break
case grade1 >= 80:
  console.log("B")
  break

}

let today = new Date().toLocaleDateString("sv-SE", { weekday: "long" })

switch (today) {
case 0:
  console.log("Måndag")
  break
case 1:
  console.log("Tisdag")
  break
case 2:
  console.log("Onsdag")
  break
case 3:
  console.log("Torsdag")
  break
case 4:
  console.log("Fredag")
  break
case 5:
  console.log("Lördag")
  break
case 6:
  console.log("Söndag")
  break

}