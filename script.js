// Products
const products = [
  {id:1,
  name:"Wireless Headphones",
  price:1999,
  image:"wireless.jpg"
},

  {id:2,
    name:"Smart Watch",
    price:2999,
    image:"apple.jpg"
  },

  {id:
    3,
    name:"Bluetooth Speaker",
    price:1499,
    image:"sony.jpg"
  },

  {id:4,
    name:"Gaming Mouse",
    price:999,
    image:"gaming.jpg"
  },

  {id:5,
    name:"LED Monitor",
    price:6999,
    image:"LED.jpg"
  },

  {id:6,
    name:"Laptop Stand",
    price:799,
    image:"stand.jpg"
  },

  {id:7,
    name:"Mechanical Keyboard",
    price:2499,
    image:"key.jpg"
  },

  {id:8,
    name:"Power Bank",
    price:1299,
    image:"power.jpg"
  }

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const toast = document.getElementById("toast");
const searchInput = document.getElementById("search-input");

// Display Products
function displayProducts(list = products){
  productList.innerHTML = "";
  list.forEach(product=>{
    const div=document.createElement("div");
    div.classList.add("product");
    div.innerHTML=`
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <div class="quantity">
        <button onclick="decreaseQty(${product.id})">-</button>
        <span id="qty-${product.id}">1</span>
        <button onclick="increaseQty(${product.id})">+</button>
      </div>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}
// Cart Summary Toggle
const toggleCartBtn = document.getElementById("toggle-cart");
const cartSummary = document.getElementById("cart-summary");

toggleCartBtn.addEventListener("click", () => {
    if (cartSummary.style.display === "none") {
        cartSummary.style.display = "block";
        toggleCartBtn.innerText = "🛒 Hide Cart Summary";
    } else {
        cartSummary.style.display = "none";
        toggleCartBtn.innerText = "🛒 Show Cart Summary";
    }
});

// Quantity functions
function increaseQty(id){
  let qtyEl = document.getElementById(`qty-${id}`);
  qtyEl.innerText = parseInt(qtyEl.innerText)+1;
}
function decreaseQty(id){
  let qtyEl = document.getElementById(`qty-${id}`);
  if(parseInt(qtyEl.innerText)>1) qtyEl.innerText = parseInt(qtyEl.innerText)-1;
}

// Add to Cart
function addToCart(id){
  const product = products.find(p=>p.id===id);
  const qty = parseInt(document.getElementById(`qty-${id}`).innerText);
  for(let i=0;i<qty;i++) cart.push(product);
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCart();
  showToast(`${product.name} added to cart`);
}

// Remove from Cart
function removeFromCart(index){
  cart.splice(index,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCart();
  showToast(`Product removed from cart`);
}

// Update Cart
function updateCart(){
  cartCount.innerText = cart.length;
  cartItems.innerHTML="";
  let total=0;
  cart.forEach((item,index)=>{
    total+=item.price;
    const li = document.createElement("li");
    li.innerHTML=`
      ${item.name} - ₹${item.price}
      <button onclick="removeFromCart(${index})">❌</button>
    `;
    cartItems.appendChild(li);
  });
  cartTotal.innerText = total;
}

// Toast Notification
function showToast(message){
  toast.innerText=message;
  toast.style.opacity=1;
  setTimeout(()=>{toast.style.opacity=0;},2000);
}

// Search functionality
searchInput.addEventListener("input",()=>{
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(p=>p.name.toLowerCase().includes(query));
  displayProducts(filtered);
});

// Initialize
displayProducts();
updateCart();
