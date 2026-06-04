const products = [

{
id:1,
name:"Fresh Apples",
price:120,
image:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
description:"Fresh Apples"
},

{
id:2,
name:"Bananas",
price:60,
image:"https://images.unsplash.com/photo-1574226516831-e1dff420e37f",
description:"Fresh Bananas"
},

{
id:3,
name:"Milk",
price:45,
image:"https://images.unsplash.com/photo-1550583724-b2692b85b150",
description:"Milk Packet"
},

{
id:4,
name:"Bread",
price:40,
image:"https://images.unsplash.com/photo-1509440159596-0249088772ff",
description:"Fresh Bread"
},

{
id:5,
name:"Eggs",
price:90,
image:"https://images.unsplash.com/photo-1518569656558-1f25e69d93d7",
description:"12 Eggs"
},

{
id:6,
name:"Rice Bag",
price:850,
image:"https://images.unsplash.com/photo-1586201375761-83865001e31c",
description:"10KG Rice"
},

{
id:7,
name:"Sugar",
price:55,
image:"https://images.unsplash.com/photo-1581441363689-1f3c3c414635",
description:"1KG Sugar"
},

{
id:8,
name:"Cooking Oil",
price:180,
image:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5",
description:"Sunflower Oil"
},

{
id:9,
name:"Tomatoes",
price:35,
image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337",
description:"Fresh Tomatoes"
},

{
id:10,
name:"Potatoes",
price:30,
image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655",
description:"Potatoes"
},

{
id:11,
name:"Onions",
price:40,
image:"https://images.unsplash.com/photo-1508747703725-719777637510",
description:"Fresh Onions"
},

{
id:12,
name:"Carrots",
price:50,
image:"https://images.unsplash.com/photo-1447175008436-170170753d52",
description:"Fresh Carrots"
},

{
id:13,
name:"Chocolate Pack",
price:150,
image:"https://images.unsplash.com/photo-1511381939415-e44015466834",
description:"Chocolate"
},

{
id:14,
name:"Biscuits",
price:25,
image:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35",
description:"Biscuits"
},

{
id:15,
name:"Orange Juice",
price:110,
image:"https://images.unsplash.com/photo-1621506289937-a8e4df240d0b",
description:"Juice"
},

{
id:16,
name:"Cheese",
price:220,
image:"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d",
description:"Cheese"
},

{
id:17,
name:"Butter",
price:75,
image:"https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d",
description:"Butter"
},

{
id:18,
name:"Coffee Powder",
price:260,
image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
description:"Coffee"
},

{
id:19,
name:"Tea Powder",
price:180,
image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
description:"Tea Powder"
},

{
id:20,
name:"Shampoo",
price:199,
image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
description:"Hair Shampoo"
}

];

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){

const cartCount =
document.getElementById("cart-count");

if(cartCount){

cartCount.innerText = cart.length;

}

}

function displayProducts(items){

const productList =
document.getElementById("product-list");

if(!productList) return;

productList.innerHTML = "";

items.forEach(product=>{

productList.innerHTML += `

<div class="col-md-4 mb-4">

<div class="card p-3 shadow h-100">

<img src="${product.image}"
     class="card-img-top">

<div class="card-body">

<h4>${product.name}</h4>

<p>${product.description}</p>

<h5>₹${product.price}</h5>

<button class="btn btn-success"
onclick="addToCart(${product.id})">

Add To Cart

</button>

</div>

</div>

</div>

`;

});

}

function addToCart(id){

const product =
products.find(item=>item.id===id);

cart.push(product);

localStorage.setItem("cart",
JSON.stringify(cart));

updateCartCount();

alert(product.name + " Added To Cart");

}

function displayCart(){

const cartItems =
document.getElementById("cart-items");

const totalPrice =
document.getElementById("total-price");

if(!cartItems) return;

cartItems.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

cartItems.innerHTML += `

<div class="card p-3 mt-3">

<div class="d-flex
justify-content-between">

<div>

<h4>${item.name}</h4>

<p>₹${item.price}</p>

</div>

<button
class="btn btn-danger"
onclick="removeItem(${index})">

Remove

</button>

</div>

</div>

`;

});

totalPrice.innerText =
"Total Price : ₹" + total;

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",
JSON.stringify(cart));

displayCart();

updateCartCount();

}

function placeOrder(){

const name =
document.getElementById("name").value;

const address =
document.getElementById("address").value;

const payment =
document.getElementById("payment").value;

if(name==="" || address===""){

alert("Please Fill All Fields");

return;

}

alert(
"Order Placed Successfully\\n\\n" +

"Customer : " + name + "\\n" +

"Payment : " + payment
);

localStorage.removeItem("cart");

window.location.href =
"tracking.html";

}

const search =
document.getElementById("search");

if(search){

search.addEventListener("input",
function(){

const text =
this.value.toLowerCase();

const filtered =
products.filter(product=>

product.name
.toLowerCase()
.includes(text)

);

displayProducts(filtered);

});

}

const sort =
document.getElementById("sort");

if(sort){

sort.addEventListener("change",
function(){

let sorted = [...products];

if(this.value==="low"){

sorted.sort((a,b)=>
a.price-b.price);

}

if(this.value==="high"){

sorted.sort((a,b)=>
b.price-a.price);

}

displayProducts(sorted);

});

}

displayProducts(products);

displayCart();

updateCartCount();
