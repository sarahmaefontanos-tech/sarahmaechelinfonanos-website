/* Malaybalay Organic Farm: shop and cart
   Prices are based on DA Bantay Presyo average retail prices for Mindanao
   (data as of Nov 11 - Dec 2, 2026), rounded to the nearest peso.
   Items marked "estimate" are not in the DA list, so change them as needed. */

const products = [
  { id: "apple",       name: "Apple",              price: 280, unit: "kg",    img: "apple.jpg" },            // estimate
  { id: "banana",      name: "Lakatan Banana",     price: 60,  unit: "kg",    img: "banana.webp" },
  { id: "saba",        name: "Saba Banana",        price: 38,  unit: "kg",    img: "Saba-banana.jpg" },
  { id: "mango",       name: "Carabao Mango",      price: 127, unit: "kg",    img: "mango.jpg" },
  { id: "calamansi",   name: "Calamansi",          price: 56,  unit: "kg",    img: "Calamansi2.jpg.webp" },
  { id: "beans",       name: "Baguio Beans",       price: 106, unit: "kg",    img: "beans.jpg" },
  { id: "stringbeans", name: "String Beans (Sitaw)", price: 62, unit: "kg",   img: "stringbeans.jpg" },
  { id: "broccoli",    name: "Broccoli",           price: 205, unit: "kg",    img: "broccoli.jpg" },
  { id: "cabbage",     name: "Cabbage",            price: 96,  unit: "kg",    img: "cabbage.jpg" },
  { id: "cauliflower", name: "Cauliflower",        price: 191, unit: "kg",    img: "cauliflower.jpg" },
  { id: "carrots",     name: "Carrots",            price: 117, unit: "kg",    img: "carrots.jpg" },
  { id: "corn",        name: "Sweet Corn",         price: 66,  unit: "kg",    img: "corn.webp" },
  { id: "cucumber",    name: "Cucumber",           price: 70,  unit: "kg",    img: "cucumber.jpg" },       // estimate
  { id: "eggplant",    name: "Eggplant (Talong)",  price: 65,  unit: "kg",    img: "Eggplant.webp" },
  { id: "tomatoes",    name: "Tomatoes",           price: 82,  unit: "kg",    img: "tomatoes.jpg" },
  { id: "sweetpotato", name: "Sweet Potato (Camote)", price: 60, unit: "kg",  img: "sweetpotato.jpg" },   // estimate
  { id: "chili",       name: "Red Chili",          price: 56,  unit: "250 g", img: "tabasco pepper.jpg" },
  { id: "turmeric",    name: "Turmeric (Luyang Dilaw)", price: 38, unit: "250 g", img: "turmeric.jpg" },   // estimate
  { id: "potato",      name: "White Potato",       price: 137, unit: "kg",    img: "potato.jpg" },
  { id: "pechay",      name: "Pechay Baguio",      price: 87,  unit: "kg",    img: "pechay.jpg" },
  { id: "kalabasa",    name: "Squash (Kalabasa)",  price: 37,  unit: "kg",    img: "kalabasa.jpg" },
  { id: "garlic",      name: "Garlic",             price: 147, unit: "kg",    img: "garlic.jpg" },
  { id: "okra",        name: "Okra",               price: 70,  unit: "kg",    img: "okra.jpg" },            // estimate
  { id: "pineapple",   name: "Pineapple",          price: 60,  unit: "piece", img: "pinaapple.jpg" },       // estimate
  { id: "oranges",     name: "Oranges",            price: 200, unit: "kg",    img: "Oranges.webp" }         // estimate
];

const byId = Object.fromEntries(products.map(p => [p.id, p]));
const cart = {}; // product id -> quantity

const peso = n => "₱" + n.toLocaleString("en-PH");

const productsBox = document.getElementById("products");
const cartBox = document.getElementById("cart-items");
const totalEl = document.getElementById("cart-total");

function renderProducts() {
  productsBox.innerHTML = products.map(p => `
    <div class="card product">
      <img src="images/${p.img}" alt="${p.name}" loading="lazy">
      <h3>${p.name}</h3>
      <p class="price">${peso(p.price)} <span class="unit">per ${p.unit}</span></p>
      <button type="button" class="btn" data-add="${p.id}">Add to cart</button>
    </div>`).join("");
}

function renderCart() {
  const ids = Object.keys(cart);
  if (ids.length === 0) {
    cartBox.innerHTML = '<p class="note">Your cart is empty.</p>';
    totalEl.textContent = peso(0);
    return;
  }

  let total = 0;
  cartBox.innerHTML = ids.map(id => {
    const p = byId[id];
    const qty = cart[id];
    total += p.price * qty;
    return `
      <div class="cart-row">
        <div class="cart-info">
          <strong>${p.name}</strong>
          <span class="note">${peso(p.price)} per ${p.unit}</span>
        </div>
        <div class="qty">
          <button type="button" data-act="dec" data-id="${id}" aria-label="Remove one ${p.name}">−</button>
          <span>${qty}</span>
          <button type="button" data-act="inc" data-id="${id}" aria-label="Add one ${p.name}">+</button>
        </div>
        <div class="line">${peso(p.price * qty)}</div>
        <button type="button" class="rm" data-act="rm" data-id="${id}" aria-label="Remove ${p.name} from cart">✕</button>
      </div>`;
  }).join("");
  totalEl.textContent = peso(total);
}

productsBox.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const id = btn.dataset.add;
  cart[id] = (cart[id] || 0) + 1;
  renderCart();

  btn.textContent = "Added ✓";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "Add to cart";
    btn.classList.remove("added");
  }, 900);
});

cartBox.addEventListener("click", e => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = btn.dataset.id;
  if (btn.dataset.act === "inc") cart[id]++;
  if (btn.dataset.act === "dec") cart[id]--;
  if (btn.dataset.act === "rm" || cart[id] <= 0) delete cart[id];
  renderCart();
});

renderProducts();
renderCart();
/* Delivery: order form and tracking */
const orderForm = document.getElementById("order-form");
const orderMsg = document.getElementById("order-msg");
const dayInput = document.getElementById("day");
const stages = document.querySelectorAll("#tracker div");
let stage = 0;

// Can't pick a past date
dayInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];

function showStage() {
  stages.forEach((s, i) => {
    s.classList.toggle("on", i <= stage);
    s.querySelector("i").textContent = i <= stage ? "✓" : i + 1;
  });
}

orderForm.addEventListener("submit", e => {
  e.preventDefault();
  const ids = Object.keys(cart);
  if (ids.length === 0) {
    orderMsg.textContent = "Your cart is empty. Add some produce first.";
    return;
  }
  const total = ids.reduce((sum, id) => sum + byId[id].price * cart[id], 0);
  const method = document.getElementById("method").value;
  const slot = document.getElementById("slot").value;
  orderMsg.textContent = `Order placed! ${method} on ${dayInput.value}, ${slot}. Total: ${peso(total)}.`;
  stage = 0;
  showStage();
});

document.getElementById("next-stage").addEventListener("click", () => {
  stage = (stage + 1) % stages.length;   // loops back to "Received" after "Delivered"
  showStage();
});

/* Contact form */
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("contact-msg").textContent =
    "Thanks! We got your inquiry and will reply soon.";
  e.target.reset();
});
