const apiLink = "https://komputer-store-express-api.onrender.com/computers"

const displayImg = document.getElementById("laptopImg")
const displayInfo = document.getElementById("laptopInfo")
const displayPrice = document.getElementById("laptopPrice")
const displayDesc = document.getElementById("laptopFeatures")
const menu = document.getElementById("droppingDown")
const dropButton = document.getElementById("dropdownButton")

const displayLaptopName = document.getElementById("laptopName")



let laptops = []


async function getLaptopInfo() {
    try {
        const resp = await fetch(apiLink)
        laptops = await resp.json()

        console.log(laptops)

        renderData(laptops)

        if (laptops.length > 0) {
            updateLaptopData(laptops[0])
        }

    } catch (error) {
        console.error(error)
    }
}

function renderData(inputArray) {

    inputArray.forEach(item => {
        const li = document.createElement("li")
        const a = document.createElement("a")

        a.classList.add("dropdown-item")
        a.href = "#"
        a.textContent = item.title
        a.addEventListener("click", () => updateLaptopData(item))

        li.appendChild(a)
        menu.appendChild(li)
    })
}

function updateLaptopData(item) {
    selectedLaptop = item
    console.log(item)
    displayImg.src = item.image
    displayDesc.textContent = item.specs
    displayPrice.textContent = item.price
    displayInfo.textContent = item.description
    displayLaptopName.textContent = item.title

    dropButton.textContent = item.title
}

// Runtime
getLaptopInfo()