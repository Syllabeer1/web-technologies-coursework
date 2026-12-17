async function getData(country) {
  let response = await fetch(`https://raw.githubusercontent.com/bth-webtec/teacher/refs/heads/main/kmom05/data/${country}.json`)
  let countryJson  = await response.json()

  return countryJson
}

async function fetchData(event) {
  let norway = await getData("norway")
  let denmark = await getData("denmark")
  let sweden = await getData("sweden")

  let year = event.target.value

  populateTable(sweden, norway, denmark, year)
}

const yearSelect = document.getElementById("yearSelect")

for (let year = 1900; year <= 2019; year++) {
  const option = document.createElement("option")
  option.value = year
  option.textContent = year

  yearSelect.appendChild(option)
}


yearSelect.addEventListener("change", fetchData)


function populateTable(sweden, norway, denmark, year){
  console.log(sweden)
  
  
  
  let swedenData = sweden.data.find(item => item.year == year)
  let denmarkData = denmark.data.find(item => item.year == year)
  let norwayData = norway.data.find(item => item.year == year)

  let maxCo2 = Math.max (
    swedenData.co2,
    norwayData.co2,
    denmarkData.co2,
  )

  let swedenClass = ""
  let norwayClass = ""
  let denmarkClass = ""

  if (swedenData.co2 == maxCo2) {
    swedenClass = "winner"
  }

  if (norwayData.co2 == maxCo2) {
    norwayClass = "winner"
  }

  if (denmarkData.co2 == maxCo2) {
    denmarkClass = "winner"
  }
  console.log(swedenData)
    
  let tableBody = document.getElementById("myTableBody")

  tableBody.innerHTML = `
        <tr>
            <td>Sverige</td>
            <td class ="${swedenClass}">
            ${swedenData.co2.toFixed(3)}
            ${swedenClass == "winner" ? " - Vinnare?!" : ""}
            </td>
            <td>${swedenData.co2_per_capita}</td>
            <td>${swedenData.population}</td>
       </tr>
        <tr>
            <td>Danmark</td>
            <td class ="${denmarkClass}">
            ${denmarkData.co2.toFixed(3)}
            ${denmarkClass == "winner" ? " - Vinnare?!" : ""}
            <td>${denmarkData.co2_per_capita}</td>
            <td>${denmarkData.population}</td>
       </tr>
        <tr>
            <td>Norge</td>
            <td class ="${norwayClass}">
            ${norwayData.co2.toFixed(3)}
            ${norwayClass == "winner" ? " - Vinnare?!" : ""}
            <td>${norwayData.co2_per_capita}</td>
            <td>${norwayData.population}</td>
       </tr>

    `


} 
