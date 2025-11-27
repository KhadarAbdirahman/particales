// 
const products = [
  { name: "Apple", price: "$1", image: "Apple.jpg" },
  { name: "Banana", price: "$3", image: "Banana.jpg" },
  { name: "Orange", price: "$6", image: "Orange.jpg" },
  { name: "Mango", price: "$4", image: "Mango.jpg" },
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
