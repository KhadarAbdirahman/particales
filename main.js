// 
const products = [
  { name: "bakery", price: "$3", image: "bakery.jpg" },
  { name: "burger", price: "$7", image: "burger.jpg" },
  { name: "pasto", price: "$5", image: "pasto.jpg" },
  { name: "pizza", price: "$4", image: "pizza.jpg" },
  { name: "wellnes", price: "$4", image: "wellnes.jpg" },
  { name: "shokoshoko", price: "$4", image: "shokoshoko.jpg" },
  { name: "veg", price: "$4", image: "veg.jpg" },
  { name: "bancake", price: "$4", image: "bancake.jpg" },
  { name: "shawrma", price: "$4", image: "shawrma.jpg" },
];

// Function alaabta soo bandhigaysa
function displayProduct() {
  const productList = document.getElementById("productList");
  productList.innerHTML = ""; // clear list first

  products.forEach(product => {
    const productElement = document.createElement("div");
    productElement.className = "product";

    productElement.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <p>${product.name}</p>
      <p>${product.price}</p>
    `;

    productList.appendChild(productElement);
  });
}

//search products
    document.getElementById("searchBar").addEventListener("input", function(event){
        const searchQuary = event.target.value.toLowerCase();
        const filteredproducts = products.filter(product=> product.name.toLowerCase().includes(searchQuary))
        const productList = document.getElementById('productList')
          productList.innerHTML = "";
         filteredproducts.forEach(product => {
    const productElement = document.createElement("div");
    productElement.className = "product";

        
        productElement.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <p>${product.name}</p>
      <p>${product.price}</p>
    `;

    productList.appendChild(productElement);

    });
})


displayProduct();
