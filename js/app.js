const $ = (s) => document.querySelector(s);
const cart = {}; // { id: qty }
let category = "all";

$("#shopName").textContent = CONFIG.shopName;
$("#tagline").textContent = CONFIG.tagline;
document.title = CONFIG.shopName + " – Online Order";

const money = (n) => CONFIG.currency + n.toLocaleString("en-US");

function renderProducts() {
  const list = PRODUCTS.filter((p) => category === "all" || p.category === category);
  $("#grid").innerHTML = list.map((p) => `
    <li class="item">
      <h3>${p.name}</h3>
      <small>${p.note || ""}</small>
      <div class="row">
        <span class="price">${money(p.price)}</span>
        <button class="add" data-id="${p.id}">Add</button>
      </div>
    </li>`).join("");
}

function renderCart() {
  const ids = Object.keys(cart);
  const count = ids.reduce((s, id) => s + cart[id], 0);
  $("#cartCount").textContent = count;
  $("#empty").style.display = ids.length ? "none" : "block";
  $("#orderForm").style.display = ids.length ? "flex" : "none";

  let subtotal = 0;
  $("#cartList").innerHTML = ids.map((id) => {
    const p = PRODUCTS.find((x) => x.id == id);
    subtotal += p.price * cart[id];
    return `<li><span>${p.name}<br><small>${money(p.price)}</small></span>
      <span class="qty"><button data-dec="${id}">−</button>${cart[id]}<button data-inc="${id}">+</button></span></li>`;
  }).join("");

  $("#totals").innerHTML = ids.length ? `
    <div><span>Jinish-er dam</span><span>${money(subtotal)}</span></div>
    <div><span>Delivery</span><span>${money(CONFIG.deliveryCharge)}</span></div>
    <div class="grand"><span>Mot</span><span>${money(subtotal + CONFIG.deliveryCharge)}</span></div>` : "";
}

function toggleCart(open) {
  $("#drawer").classList.toggle("open", open);
  $("#scrim").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
}

document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset.id) { cart[t.dataset.id] = (cart[t.dataset.id] || 0) + 1; renderCart(); }
  if (t.dataset.inc) { cart[t.dataset.inc]++; renderCart(); }
  if (t.dataset.dec) { if (--cart[t.dataset.dec] <= 0) delete cart[t.dataset.dec]; renderCart(); }
  if (t.dataset.cat) {
    category = t.dataset.cat;
    document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("active", b === t));
    renderProducts();
  }
});
$("#openCart").onclick = () => toggleCart(true);
$("#closeCart").onclick = $("#scrim").onclick = () => toggleCart(false);

$("#orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  let subtotal = 0;
  const lines = Object.keys(cart).map((id) => {
    const p = PRODUCTS.find((x) => x.id == id);
    subtotal += p.price * cart[id];
    return `- ${p.name} x ${cart[id]} = ${money(p.price * cart[id])}`;
  });
  const msg = [
    `Notun order – ${CONFIG.shopName}`, "", ...lines, "",
    `Delivery: ${money(CONFIG.deliveryCharge)}`,
    `Mot: ${money(subtotal + CONFIG.deliveryCharge)}`, "",
    `Naam: ${f.get("name")}`, `Phone: ${f.get("phone")}`, `Thikana: ${f.get("address")}`
  ].join("\n");
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
});

renderProducts();
renderCart();
