// ------------ DATA PRODUK ------------
const products = [
    {id:1, name:"TIME PHORIA - STELLAR DUST LIP STAIN 5ml", price:83660, img:"1.jpg"},
    {id:2, name:"TIME PHORIA - Orbita Lip And Cheek Blurring 3 in 1", price:93060, img:"2.jpg"},
    {id:3, name:"TIME PHORIA - SET - LIP STAIN 5ML + Liquid Blush 5G", price:157520, img:"3.jpg"},
    {id:4, name:"TIME PHORIA - All Round 5 Piece Makeup Set", price:468060, img:"4.jpg"},
];

// ------------ LOCAL STORAGE SYSTEM ------------
function getCart(){ return JSON.parse(localStorage.getItem("cart")) || []; }
function saveCart(cart){ localStorage.setItem("cart", JSON.stringify(cart)); }

// ------------ ADD TO CART ------------
function addToCart(id){
    let cart = getCart();
    let item = cart.find(p=>p.id==id);
    if(item) item.qty++;
    else cart.push({id, qty:1});
    saveCart(cart);
    alert("🛒 Produk berhasil ditambahkan");
}

// =============== RENDER PRODUK DI INDEX ===============
function loadProduct(){
    if(!document.getElementById("product-list")) return;
    let html ="";
    
    products.forEach(p=>{
        html+= `
        <div class="card">
            <img src="${p.img}" class="img-produk">
            <h4>${p.name}</h4>
            <p>Rp ${p.price.toLocaleString()}</p>
            <button onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
        </div>
        `;
    });

    document.getElementById("product-list").innerHTML = html;
}
// ============= RENDER KERANJANG DI cart.php =============
function loadCart(){
    if(!document.getElementById("cart-list")) return;
    let cart = getCart();
    let html = "", total=0;

    cart.forEach(c=>{
        let p = products.find(x=>x.id==c.id);
        let sub = p.price*c.qty; total += sub;
        html+=
        <tr>
            <td>${p.name}</td>
            <td>
                <button onclick="changeQty(${p.id},'minus')">-</button>
                 ${c.qty} 
                <button onclick="changeQty(${p.id},'plus')">+</button>
            </td>
            <td>Rp ${p.price.toLocaleString()}</td>
            <td>Rp ${sub.toLocaleString()}</td>
            <td><button onclick="removeItem(${p.id})">Hapus</button></td>
        </tr>;
    });

    document.getElementById("cart-list").innerHTML = html;
    document.getElementById("total").innerText = "Rp " + total.toLocaleString();
}

// UPDATE QTY
function changeQty(id, type){
    let cart = getCart();
    let item = cart.find(x=>x.id==id);
    if(type=="plus") item.qty++;
    if(type=="minus" && item.qty>1) item.qty--;
    saveCart(cart); loadCart();
}

// REMOVE ITEM
function removeItem(id){
    saveCart(getCart().filter(x=>x.id!=id));
    loadCart();
}

// AUTO LOAD PAGE
window.onload = ()=>{ loadProduct(); loadCart(); };