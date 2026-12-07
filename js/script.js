
const P = [
{id:1,n:'CloudStep Sneakers',c:'Footwear',v:1899,img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=85',d:'Lightweight everyday sneakers with a clean sporty look and cushioned comfort.'},
{id:2,n:'Studio Wireless Headphones',c:'Electronics',v:2499,img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85',d:'Comfortable over-ear headphones for music, study and everyday listening.'},
{id:3,n:'Everyday Canvas Tote',c:'Fashion',v:799,img:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=85',d:'A roomy and versatile tote bag for daily essentials.'},
{id:4,n:'Classic Street Hoodie',c:'Fashion',v:1299,img:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=85',d:'A soft relaxed-fit hoodie that is easy to style every day.'},
{id:5,n:'Retro Sunglasses',c:'Fashion',v:699,img:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=85',d:'A timeless pair of sunglasses to complete your everyday look.'},
{id:6,n:'Urban Daypack',c:'Fashion',v:1099,img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=85',d:'A practical backpack with space for your everyday essentials.'},
{id:7,n:'Mini Bluetooth Speaker',c:'Electronics',v:1599,img:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=85',d:'A compact speaker for bringing music into your room or day out.'},
{id:8,n:'Ceramic Table Lamp',c:'Home_Living',v:999,img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=85',d:'A warm, minimal table lamp for a cosy reading corner.'},
{id:9,n:'Everyday White Sneakers',c:'Footwear',v:1799,img:'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=800&q=85',d:'Clean low-top sneakers that pair easily with casual outfits.'},
{id:10,n:'Classic Leather Handbag',c:'Fashion',v:2199,img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=85',d:'A polished everyday handbag with a timeless silhouette.'},
{id:11,n:'Minimal Wristwatch',c:'Fashion',v:1499,img:'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=85',d:'A simple accessory with a clean, versatile design.'},
{id:12,n:'Performance Running Shoes',c:'Footwear',v:2299,img:'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=85',d:'Comfort-focused shoes for walks, workouts and everyday movement.'},
{id:13,n:'Smart Fitness Band',c:'Electronics',v:1899,img:'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=85',d:'A lightweight wearable for keeping track of daily activity.'},
{id:14,n:'Portable Camera',c:'Electronics',v:5299,img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=85',d:'A compact camera for capturing everyday memories.'},
{id:15,n:'Soft Knit Sweater',c:'Fashion',v:1399,img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=85',d:'A cosy knit layer for relaxed everyday styling.'},
{id:16,n:'Modern Desk Chair',c:'Home_Living',v:3999,img:'https://images.pexels.com/photos/7195522/pexels-photo-7195522.jpeg?_gl=1*1ddsm9o*_ga*MTAzMTk3MTE4NC4xNzk2MzE1NTE1*_ga_8JE65Q40S6*czE3OTY2NjI2NzIkbzMkZzEkdDE3OTY2NjI5MjYkajU5JGwwJGgw',d:'A modern chair that brings comfort and style to your workspace.'},
{id:17,n:'Scented Candle Set',c:'Home_Living',v:599,img:'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=85',d:'A set of cosy scents to make your space feel welcoming.'},
{id:18,n:'Everyday Slip-on Shoes',c:'Footwear',v:1199,img:'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=85',d:'Easy slip-on shoes for relaxed days and quick outings.'},
{id:19,n:'Premium Phone Headset',c:'Electronics',v:899,img:'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=85',d:'Compact wireless earbuds for calls, playlists and commutes.'},
{id:20,n:'Decorative Cushion Pair',c:'Home_Living',v:749,img:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&q=85',d:'Soft decorative cushions to refresh your living space.'},
{id:21,n:'Denim Jacket',c:'Fashion',v:1899,img:'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800&q=85',d:'A versatile denim layer for casual everyday outfits.'},
{id:22,n:'Classic Basketball Shoes',c:'Footwear',v:2599,img:'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800&q=85',d:'Sport-inspired footwear with a bold, classic look.'},
{id:23,n:'Wireless Gaming Mouse',c:'Electronics',v:1299,img:'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&q=85',d:'A responsive wireless mouse for work, study and play.'},
{id:24,n:'Modern Wall Art',c:'Home_Living',v:1199,img:'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=85',d:'A stylish art print to add personality to your room.'},
{id:25,n:'Soft Knit Throw Blanket',c:'Home_Living',v:1499,img:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85',d:'A soft textured throw blanket for a cosy sofa or bedroom.'},
{id:26,n:'Woven Storage Basket',c:'Home_Living',v:899,img:'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85',d:'A versatile woven basket to keep everyday essentials organised.'},
{id:27,n:'Minimal Ceramic Vase',c:'Home_Living',v:699,img:'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=85',d:'A clean ceramic vase that adds a simple decorative touch.'},
{id:28,n:'Mechanical Keyboard',c:'Electronics',v:2799,img:'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=85',d:'A comfortable mechanical keyboard for work, study and gaming.'},
{id:29,n:'Adjustable Tablet Stand',c:'Electronics',v:799,img:'https://images.pexels.com/photos/38018747/pexels-photo-38018747.jpeg?_gl=1*1h1c1w9*_ga*MTAzMTk3MTE4NC4xNzk2MzE1NTE1*_ga_8JE65Q40S6*czE3OTY2NjI2NzIkbzMkZzEkdDE3OTY2NjI3NTEkajQxJGwwJGgw',d:'A sturdy adjustable stand for hands-free tablet viewing.'},
{id:30,n:'Classic Everyday Loafers',c:'Footwear',v:1699,img:'https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=800&q=85',d:'Smart casual loafers designed for an easy everyday look.'},
{id:31,n:'Comfort Strap Sandals',c:'Footwear',v:999,img:'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800&q=85',d:'Easy-to-wear sandals with a simple comfortable design.'},
{id:32,n:'High-top Canvas Shoes',c:'Footwear',v:1899,img:'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=85',d:'Classic high-top canvas shoes for relaxed street style.'}
];

const get = k => {
    try { return JSON.parse(localStorage.getItem(k) || '[]'); }
    catch { return []; }
};

const put = (k,v) => localStorage.setItem(k,JSON.stringify(v));
const cash = n => '₹' + n.toLocaleString('en-IN');

function count() {
    let el = document.getElementById('count');
    if(el) el.textContent = get('cart').reduce((s,x) => s+x.q,0);
}

function add(id) {
    let c = get('cart');
    let x = c.find(a => a.id === id);
    x ? x.q++ : c.push({id,q:1});
    put('cart',c);
    count();
    alert('Added to cart');
}

function wish(id) {
    let w = get('wish');
    put('wish',w.includes(id) ? w.filter(x => x!==id) : [...w,id]);
    showWish();
}

function card(p) {
    return `
    <article class="product">
        <a href="product-details.html?id=${p.id}">
            <div class="product-art">
                <img src="${p.img}" alt="${p.n}" loading="lazy">
                <span class="product-tag">Popular</span>
            </div>
            <p class="muted">${p.c === 'Home_Living' ? 'Home & Living' : p.c}</p>
            <h3>${p.n}</h3>
        </a>
        <div class="rating">★★★★★ <span>(4.8)</span></div>
        <div class="price">${cash(p.v)}</div>
        <div class="actions">
            <button class="btn" onclick="add(${p.id})">Add to cart</button>
            <button class="icon" onclick="wish(${p.id})" aria-label="Add to wishlist">♡</button>
        </div>
    </article>`;
}

function showProducts() {
    let el = document.getElementById('products');
    if(!el) return;

    let q = (document.getElementById('search')?.value || '').toLowerCase();
    let c = document.getElementById('category')?.value || 'All';
    let s = document.getElementById('sort')?.value || 'default';

    let a = P.filter(p =>
        (c === 'All' || p.c === c) &&
        (p.n + ' ' + p.c).toLowerCase().includes(q)
    );

    if(s === 'low') a.sort((x,y) => x.v-y.v);
    if(s === 'high') a.sort((x,y) => y.v-x.v);

    el.innerHTML = a.length
        ? a.map(card).join('')
        : '<div class="empty">No products found.</div>';
}

function showCart() {
    let el = document.getElementById('cartItems');
    if(!el) return;

    let c = get('cart');

    if(!c.length) {
        el.innerHTML = '<div class="empty">🛍️<h3>Your bag is waiting</h3><a class="btn" href="products.html">Explore collection</a></div>';
        let sum = document.getElementById('cartSummary');
        if(sum) sum.innerHTML = '';
        return;
    }

    el.innerHTML = c.map(i => {
        let p = P.find(x => x.id === i.id);
        if(!p) return '';
        return `
        <div class="cartrow">
            <img class="thumb" src="${p.img}" alt="${p.n}">
            <div>
                <b>${p.n}</b>
                <p class="muted">${cash(p.v)} each</p>
                <div class="qty">
                    <button onclick="qty(${p.id},-1)">−</button>
                    ${i.q}
                    <button onclick="qty(${p.id},1)">+</button>
                </div>
                <button class="remove" onclick="removeItem(${p.id})">Remove</button>
            </div>
            <b>${cash(p.v*i.q)}</b>
        </div>`;
    }).join('');

    let sub = c.reduce((s,i) => {
        let p = P.find(x => x.id === i.id);
        return s + (p ? p.v*i.q : 0);
    },0);

    let ship = sub >= 1500 ? 0 : 60;
    let summary = document.getElementById('cartSummary');

    if(summary) summary.innerHTML = `
        <h3>Order summary</h3>
        <div class="line"><span>Subtotal</span><b>${cash(sub)}</b></div>
        <div class="line"><span>Delivery</span><b>${ship ? cash(ship) : 'FREE'}</b></div>
        <div class="line total"><span>Total</span><b>${cash(sub+ship)}</b></div>
        <a class="btn" href="checkout.html">Proceed to checkout</a>`;
}

function qty(id,d) {
    let c = get('cart');
    let x = c.find(i => i.id === id);
    if(!x) return;
    x.q += d;
    put('cart',c.filter(i => i.q > 0));
    showCart();
    count();
}

function removeItem(id) {
    put('cart',get('cart').filter(i => i.id !== id));
    showCart();
    count();
}

function showWish() {
    let el = document.getElementById('wishlist');
    if(!el) return;

    let a = P.filter(p => get('wish').includes(p.id));
    el.innerHTML = a.length
        ? a.map(card).join('')
        : '<div class="empty">No saved products yet. <a href="products.html">Explore products</a></div>';
}

function details() {
    let el = document.getElementById('details');
    if(!el) return;

    let id = +(new URLSearchParams(location.search).get('id') || 1);
    let p = P.find(x => x.id === id) || P[0];

    el.innerHTML = `
        <div class="detail-art">
            <img src="${p.img}" alt="${p.n}">
        </div>
        <div>
            <small>${p.c === 'Home_Living' ? 'Home & Living' : p.c}</small>
            <h1>${p.n}</h1>
            <h2 class="price">${cash(p.v)}</h2>
            <p>${p.d}</p>
            <p class="muted">✓ Quality checked &nbsp; ✓ Easy returns</p>
            <button class="btn" onclick="add(${p.id})">Add to cart</button>
            <button class="icon" onclick="wish(${p.id})">♡ Wishlist</button>
        </div>`;
}

function summary() {
    let el = document.getElementById('checkoutSummary');
    if(!el) return;

    let c = get('cart');
    let sub = c.reduce((s,i) => {
        let p = P.find(x => x.id === i.id);
        return s + (p ? p.v*i.q : 0);
    },0);

    let ship = sub >= 1500 ? 0 : 60;

    el.innerHTML = '<h3>Your order</h3>' +
        c.map(i => {
            let p = P.find(x => x.id === i.id);
            return p ? `<div class="line"><span>${p.n} × ${i.q}</span><b>${cash(p.v*i.q)}</b></div>` : '';
        }).join('') +
        `<div class="line"><span>Delivery</span><b>${ship ? cash(ship) : 'FREE'}</b></div>
        <div class="line total"><span>Total</span><b>${cash(sub+ship)}</b></div>`;
}

document.addEventListener('DOMContentLoaded',() => {
    count();

    let f = document.getElementById('featured');
    if(f) f.innerHTML = P.slice(0,12).map(card).join('');

    let productBox = document.getElementById('products');

    if(productBox) {
        let category = new URLSearchParams(location.search).get('category');
        let select = document.getElementById('category');

        if(category && select) {
            if(category === 'Home') category = 'Home_Living';
            select.value = category;
        }

        showProducts();

        ['search','category','sort'].forEach(id => {
            document.getElementById(id)?.addEventListener('input',showProducts);
        });
    }

    details();
    showCart();
    showWish();
    summary();

    let a = document.getElementById('accountInfo');

    if(a) {
        let u = JSON.parse(localStorage.getItem('user') || 'null');
        a.textContent = u
            ? `Signed in as ${u.name} (${u.email})`
            : 'You are browsing as a guest.';
    }

    let o = document.getElementById('orders');

    if(o) {
        let os = get('orders');
        o.innerHTML = os.length
            ? os.map(x => `<article class="panel"><b>Order ${x.id}</b><p>${x.date} · ${x.items} item(s)</p><h3>${cash(x.total)}</h3></article>`).join('')
            : '<div class="empty">No orders yet.</div>';
    }
});

document.getElementById('checkout')?.addEventListener('submit',e => {
    e.preventDefault();

    let c = get('cart');
    if(!c.length) {
        alert('Your cart is empty');
        return;
    }

    let sub = c.reduce((s,i) => {
        let p = P.find(x => x.id === i.id);
        return s + (p ? p.v*i.q : 0);
    },0);

    let os = get('orders');

    os.unshift({
        id:'SE'+Date.now().toString().slice(-6),
        date:new Date().toLocaleDateString('en-IN'),
        items:c.reduce((s,i) => s+i.q,0),
        total:sub+(sub>=1500 ? 0 : 60)
    });

    put('orders',os);
    put('cart',[]);
    alert('Demo order placed');
    location.href='orders.html';
});

document.getElementById('contact')?.addEventListener('submit',e => {
    e.preventDefault();
    alert('Thank you. Demo message submitted.');
    e.target.reset();
});

document.getElementById('register')?.addEventListener('submit',e => {
    e.preventDefault();

    let a = e.target.querySelectorAll('input');

    if(a[2].value !== a[3].value) {
        alert('Passwords do not match');
        return;
    }

    localStorage.setItem('user',JSON.stringify({
        name:a[0].value,
        email:a[1].value
    }));

    alert('Demo account created');
    location.href='login.html';
});

document.getElementById('login')?.addEventListener('submit',e => {
    e.preventDefault();
    alert('Login is frontend demo only. Secure authentication needs a backend.');
    location.href='account.html';
});

document.addEventListener('error',function(e) {
    if(e.target.tagName === 'IMG') {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/600x600?text=Product+Image';
    }
},true);
