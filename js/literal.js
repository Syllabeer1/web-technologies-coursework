const element = document.getElementById("mytext")
const value = element.value

// value innehåller det som skrivits i fältet
console.log(value)


const button = document.getElementById("start")

function getInputData() {
  // hämta värden varje gång någon trycker på knappen
  const textInput = document.getElementById("mytext").value
  const numberInput = document.getElementById("mynumber").value

  console.log(`Textfield: ${textInput}`)
  console.log(`Numberfield: ${numberInput}`)
  console.log(`Number data atype:: ${typeof numberInput}`) // Även input number kommer som en sträng

}

button.addEventListener("click", getInputData)

button.addEventListener("click", function(event) {
  event.preventDefault() // Förhindra "defaultbeteende"
  getInputData()
})