let nameInput = document.querySelector(".name")
let costInput = document.querySelector(".cost")
let addBtn = document.querySelector(".title button")
let list = document.querySelector(".list")
let total = document.querySelector(".total")
let diagramma = document.querySelector(".diagramma")
let select = document.querySelector("select")
let pieceCar = document.querySelector(".pieceCar")
let pieceFood = document.querySelector(".pieceFood")
let pieceEntertainment = document.querySelector(".pieceEntertainment")


readProducts()

addBtn.addEventListener("click", ()=> {
    let data = JSON.parse(localStorage.getItem("products")) || []

    let inpData = {
        name: nameInput.value,
        cost: +costInput.value,
        id: Date.now(),
        category: select.value
    }

    data.push(inpData);
    localStorage.setItem("products", JSON.stringify(data))
    readProducts()
    nameInput.value = ""
    costInput.value = ""
    select.value = "car"
})

function readProducts(){
    list.innerHTML = ""
    let data = JSON.parse(localStorage.getItem("products")) || []

    data.forEach(item => {
        let card = document.createElement("div")
        card.classList.add("card")

        let name = document.createElement("p")
        name.textContent = item.name

        let btns = document.createElement("div")
        btns.classList.add("btns")
        let cost = document.createElement("p")
        cost.textContent = item.cost + " KGS"
        let deleteSpan = document.createElement("span")
        deleteSpan.textContent = "X"

        card.append(name, btns)
        btns.append(cost, deleteSpan)
        list.append(card)

        deleteSpan.addEventListener("click", ()=> {
            deleteProduct(item.id)
        })
        
    });

    let totalPrice = data.reduce((acc, el)=> acc += el.cost, 0)
    total.textContent = `${totalPrice} KGS`

    let car = data.filter((el) => el.category === "car" ).length;
    let food = data.filter((el) => el.category === "food" ).length;
    let entertainment = data.filter((el) => el.category === "entertainment" ).length;

    let totalCategory = data.length;

    let carPrasent = totalCategory ? +((car / totalCategory)*100).toFixed(1):0;
    let foodPrasent = totalCategory ? +((food / totalCategory)*100).toFixed(1) :0;
    let entertainmentPrasent = totalCategory? +(( entertainment / totalCategory)*100).toFixed(1):0;

    console.log(carPrasent);
    console.log(foodPrasent);
    console.log(entertainmentPrasent);

    pieceCar.style.width = `${carPrasent}%`
    pieceFood.style.width = `${foodPrasent}%`
    pieceEntertainment.style.width = `${entertainmentPrasent}%`
    
    
    
    
    // localStorage.setItem("products", JSON.stringify(data))
}

function deleteProduct (id){
    let data = JSON.parse(localStorage.getItem("products")) || []
    data = data.filter((item) => item.id !== id);
    localStorage.setItem("products", JSON.stringify(data))
    readProducts()
}