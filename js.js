import { laptops } from "./pro.js";

let row = document.querySelector("#row");
let inp = document.querySelector("#inp");
let searchBtn = document.querySelector("#btn"); 
let sortSelect = document.querySelector("#sort");

let currentData = [...laptops];

let modal = document.createElement("div");
modal.className = "fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center hidden z-50";
modal.innerHTML = `
    <div class="bg-white p-5 rounded-lg w-[400px] relative">
        <span id="closeModal" class="absolute top-2 right-3 cursor-pointer text-xl font-bold">&times;</span>
        <div id="modalContent"></div>
    </div>
`;
document.body.appendChild(modal);

let modalContent = document.getElementById("modalContent");
let closeModal = document.getElementById("closeModal");

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

function lap(data) {
    row.innerHTML = "";

    data.forEach(element => {
        let basePrice = element.price;
        let quantity = 1;

        let div = document.createElement("div");
        div.className =
            "w-[300px] h-[470px] text-white bg-gray-800 border-2 border-gray-300 rounded-lg flex flex-col items-center p-3 gap-2 cursor-pointer hover:shadow-lg transition";

        let quantityText = document.createElement("p");
        quantityText.innerHTML = `Quantity: ${quantity}`;

        let priceText = document.createElement("p");
        priceText.innerHTML = `Price: ${basePrice * quantity}$`;

        let btnPlus = document.createElement("button");
        btnPlus.textContent = "+";
        btnPlus.className = "bg-green-500 px-3 py-1 rounded";

        let btnMinus = document.createElement("button");
        btnMinus.textContent = "-";
        btnMinus.className = "bg-red-500 px-3 py-1 rounded";

        btnPlus.addEventListener("click", (e) => {
            e.stopPropagation();
            quantity++;
            quantityText.innerHTML = `Quantity: ${quantity}`;
            priceText.innerHTML = `Price: ${basePrice * quantity}$`;
        });

        btnMinus.addEventListener("click", (e) => {
            e.stopPropagation();
            if (quantity > 1) {
                quantity--;
                quantityText.innerHTML = `Quantity: ${quantity}`;
                priceText.innerHTML = `Price: ${basePrice * quantity}$`;
            }
        });

        div.innerHTML = `
            <img src="${element.img}" class="w-full h-40 object-contain">
            <h1 class="text-xl font-bold">${element.name}</h1>
            <p>Brand: ${element.brand}</p>
        `;

        let btnContainer = document.createElement("div");
        btnContainer.className = "flex gap-2 mt-2 items-center";
        btnContainer.appendChild(btnMinus);
        btnContainer.appendChild(btnPlus);

        div.appendChild(quantityText);
        div.appendChild(priceText);
        div.appendChild(btnContainer);

        div.addEventListener("click", () => {
            modalContent.innerHTML = `
                <img src="${element.img}" class="w-full h-40 object-contain mb-3">
                <h1 class="text-2xl font-bold mb-2">${element.name}</h1>
                <p>Brand: ${element.brand}</p>
                <p>RAM: ${element.ram}</p>
                <p>Storage: ${element.storage}</p>
                <p>Price: ${basePrice * quantity}$</p>
                <p>Quantity: ${quantity}</p>
            `;
            modal.classList.remove("hidden");
        });

        row.appendChild(div);
    });
}

lap(currentData);

searchBtn.addEventListener("click", () => {
    let val = inp.value.toLowerCase();
    currentData = laptops.filter(item =>
        item.name.toLowerCase().includes(val) ||
        item.brand.toLowerCase().includes(val)
    );
    lap(currentData);
});

sortSelect.addEventListener("change", () => {
    let value = sortSelect.value;

    if (value === "price-asc") currentData.sort((a, b) => a.price - b.price);
    if (value === "price-desc") currentData.sort((a, b) => b.price - a.price);
    if (value === "az") currentData.sort((a, b) => a.name.localeCompare(b.name));
    if (value === "za") currentData.sort((a, b) => b.name.localeCompare(a.name));

    lap(currentData);
});