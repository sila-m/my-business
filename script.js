/* ============================================================
   FRANKIM SERVICES — script.js
   ============================================================ */

/* ===== PRODUCT DATA (no prices — call to enquire) ===== */
const PRODUCTS = [
  /* ROOFING */
  { id:1,  name:"Box Profile Iron Sheet (Gauge 30)",   cat:"roofing",    badge:"Best Seller", img:"https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80", desc:"Durable gauge-30 box profile mabati for residential & commercial roofing." },
  { id:2,  name:"Corrugated Iron Sheet (Gauge 28)",    cat:"roofing",    badge:null,          img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", desc:"Heavy-duty gauge-28 corrugated sheets for long-lasting roofing." },
  { id:3,  name:"Ridge Cap (3 m)",                    cat:"roofing",    badge:null,          img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", desc:"Steel ridge caps for a neat, weatherproof roofing finish." },
  { id:4,  name:"Roofing Nails with Washers (1 kg)",  cat:"roofing",    badge:null,          img:"https://images.unsplash.com/photo-1581166416958-a1d51baf3975?w=600&q=80", desc:"Galvanised nails with rubber washers to prevent water ingress." },
  { id:5,  name:"Roofing Felt / Underlay",            cat:"roofing",    badge:null,          img:"https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80", desc:"Waterproof roofing underlay for extra protection beneath iron sheets." },

  /* CEMENT */
  { id:6,  name:"Bamburi Portland Cement (50 kg)",    cat:"cement",     badge:"Popular",     img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", desc:"42.5N Portland cement — ideal for all structural concrete and masonry." },
  { id:7,  name:"Savannah Cement (50 kg)",            cat:"cement",     badge:null,          img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", desc:"Quality cement for plastering, laying blocks and general construction." },
  { id:8,  name:"River Sand (per ton)",               cat:"cement",     badge:null,          img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", desc:"Clean river sand for plastering and concrete mixing." },
  { id:9,  name:"Quarry Ballast / Aggregate (per ton)",cat:"cement",    badge:null,          img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", desc:"Clean quarry ballast for concrete. Delivery available." },

  /* TIMBER */
  { id:10, name:"Treated Timber 2×4 (12 ft)",        cat:"timber",     badge:"Best Seller", img:"https://images.unsplash.com/photo-1542621334-a254cf47733d?w=600&q=80", desc:"CCA treated timber for roof rafters and structural framing." },
  { id:11, name:"Hardwood Timber 3×3 (12 ft)",       cat:"timber",     badge:null,          img:"https://images.unsplash.com/photo-1542621334-a254cf47733d?w=600&q=80", desc:"Dense hardwood for heavy-duty carpentry and structural framing." },
  { id:12, name:"Marine Plywood 18 mm (8×4 ft)",     cat:"timber",     badge:null,          img:"https://images.unsplash.com/photo-1542621334-a254cf47733d?w=600&q=80", desc:"Marine plywood for formwork, doors, and interior fittings." },
  { id:13, name:"MDF Board 12 mm (8×4 ft)",          cat:"timber",     badge:null,          img:"https://images.unsplash.com/photo-1542621334-a254cf47733d?w=600&q=80", desc:"Smooth MDF for furniture, wall panelling and interior work." },

  /* PIPES */
  { id:14, name:"PVC Sewage Pipe 4\" (6 m)",         cat:"pipes",      badge:null,          img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc:"Heavy-duty Class-B PVC drainage pipe for underground sewage systems." },
  { id:15, name:"PPR Water Pipe 20 mm (4 m)",        cat:"pipes",      badge:"Popular",     img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc:"Polypropylene pipe for potable cold and hot water supply." },
  { id:16, name:"CPVC Hot-Water Pipe ½\" (4 m)",     cat:"pipes",      badge:null,          img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc:"CPVC pipe rated to 93 °C for indoor hot-water supply lines." },
  { id:17, name:"GI Pipe 1\" (6 m)",                 cat:"pipes",      badge:null,          img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc:"Galvanised iron pipe for water supply, borehole and scaffolding." },
  { id:18, name:"PVC Elbow & Fittings (assorted)",   cat:"pipes",      badge:null,          img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc:"Full range of PVC elbows, tees, reducers and couplings in stock." },

  /* PAINT */
  { id:19, name:"Dulux Interior Emulsion (20 L)",    cat:"paint",      badge:"Best Seller", img:"https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80", desc:"Premium washable interior emulsion for a smooth, long-lasting finish." },
  { id:20, name:"Crown Exterior Masonry Paint (20 L)",cat:"paint",     badge:null,          img:"https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80", desc:"Weather-resistant exterior masonry paint for all climate conditions." },
  { id:21, name:"Dulux Weathershield (5 L)",         cat:"paint",      badge:null,          img:"https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80", desc:"Advanced exterior paint with superior water & UV resistance." },
  { id:22, name:"Satin Wood Varnish (4 L)",          cat:"paint",      badge:null,          img:"https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80", desc:"Clear satin varnish for wood protection, furniture and doors." },
  { id:23, name:"All-Purpose Primer / Undercoat (4 L)",cat:"paint",   badge:null,          img:"https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80", desc:"Universal primer for walls, wood and metal before painting." },

  /* TOOLS */
  { id:24, name:"Wire Nails 3\" (1 kg)",             cat:"tools",      badge:null,          img:"https://images.unsplash.com/photo-1581166416958-a1d51baf3975?w=600&q=80", desc:"Bright wire nails for general carpentry and timber work." },
  { id:25, name:"Masonry Drill Bit Set (10 pc)",     cat:"tools",      badge:null,          img:"https://images.unsplash.com/photo-1581166416958-a1d51baf3975?w=600&q=80", desc:"SDS masonry drill bits for concrete, brick and block drilling." },
  { id:26, name:"Plasterer's Trowel (stainless)",    cat:"tools",      badge:null,          img:"https://images.unsplash.com/photo-1581166416958-a1d51baf3975?w=600&q=80", desc:"Professional stainless-steel trowel for smooth plaster finishes." },
  { id:27, name:"Wheelbarrow 100 L (heavy-duty)",    cat:"tools",      badge:"Popular",     img:"https://images.unsplash.com/photo-1581166416958-a1d51baf3975?w=600&q=80", desc:"Steel-tray construction wheelbarrow with puncture-proof tyre." },
  { id:28, name:"Spirit Level 1.2 m",                cat:"tools",      badge:null,          img:"https://images.unsplash.com/photo-1581166416958-a1d51baf3975?w=600&q=80", desc:"Aluminium spirit level with 3 vials for accurate levelling." },
  { id:29, name:"Hacksaw with Blades",               cat:"tools",      badge:null,          img:"https://images.unsplash.com/photo-1581166416958-a1d51baf3975?w=600&q=80", desc:"Heavy-duty hacksaw frame with 5 spare high-speed blades." },

  /* ELECTRICAL */
  { id:30, name:"2.5 mm² Twin-&-Earth Cable (50 m)", cat:"electrical", badge:null,          img:"https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80", desc:"KEBS-approved PVC twin & earth cable for domestic wiring." },
  { id:31, name:"8-Way DB Box (surface mount)",      cat:"electrical", badge:null,          img:"https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80", desc:"8-way distribution board with earth bus bar for residential wiring." },
  { id:32, name:"MCB 20 A Single Pole",              cat:"electrical", badge:null,          img:"https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80", desc:"Miniature circuit breaker for household circuit protection." },
  { id:33, name:"PVC Conduit Pipe 20 mm (3 m)",     cat:"electrical", badge:null,          img:"https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80", desc:"White PVC conduit for wire protection in walls and ceilings." },

  /* SANITARY */
  { id:34, name:"Close-Coupled Toilet Suite",        cat:"sanitary",   badge:null,          img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80", desc:"Dual-flush close-coupled WC pan and cistern set." },
  { id:35, name:"Pedestal Washbasin (white)",        cat:"sanitary",   badge:null,          img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80", desc:"Ceramic pedestal basin with overflow, without taps." },
  { id:36, name:"Stainless Kitchen Sink (double bowl)",cat:"sanitary", badge:"Popular",     img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80", desc:"18-gauge stainless-steel double-bowl kitchen sink with drainer." },
  { id:37, name:"Ceramic Floor Tiles 60×60 cm",     cat:"sanitary",   badge:null,          img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80", desc:"Durable anti-slip ceramic floor tiles for kitchen and bathroom." },
  { id:38, name:"Shower Mixer Set (chrome)",         cat:"sanitary",   badge:null,          img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80", desc:"Chrome thermostatic shower mixer with overhead rose and hose." },
];

/* ===== STATE ===== */
let cart = JSON.parse(localStorage.getItem('frkCart') || '[]');
let selectedPayMethod = 'mpesa';

/* ===================================================
   INIT
=================================================== */
document.addEventListener('DOMContentLoaded', () => {
  setOpenStatus();
  renderProducts('all');
  updateCartUI();
  setMinDate();
  initScrollEffects();
  initNavScroll();
});

/* ===================================================
   STORE OPEN / CLOSED STATUS
=================================================== */
function getStoreStatus() {
  const now  = new Date();
  const day  = now.getDay();          // 0=Sun … 6=Sat
  const mins = now.getHours() * 60 + now.getMinutes();

  let open = false;
  if (day >= 1 && day <= 6) open = mins >= 420  && mins < 1200; // Mon–Sat 7:00–20:00
  else                       open = mins >= 600  && mins < 960;  // Sun   10:00–16:00

  const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const closes = (day >= 1 && day <= 6) ? '8:00 PM' : '4:00 PM';
  const opensAt = (day === 0) ? 'today at 10:00 AM' : (day === 6) ? 'today at 7:00 AM' : 'tomorrow at 7:00 AM';

  return { open, closes, opensAt, day: dayNames[day] };
}

function setOpenStatus() {
  const { open, closes, opensAt } = getStoreStatus();

  /* ---- top status bar ---- */
  const bar  = document.getElementById('statusBar');
  const text = document.getElementById('statusText');
  const hrs  = document.getElementById('statusHours');

  if (bar) {
    bar.className = 'status-bar ' + (open ? 'open-bar' : 'closed-bar');
    text.textContent = open ? '✅ WE ARE OPEN NOW' : '🔴 STORE IS CURRENTLY CLOSED';
    hrs.textContent  = open ? `Closes at ${closes}` : `Opens ${opensAt}`;
  }

  /* ---- hero live badge ---- */
  const badge    = document.getElementById('heroLiveBadge');
  const dot      = document.getElementById('hlbDot');
  const badgeTxt = document.getElementById('hlbText');
  if (badge) {
    badge.className = 'hero-live-badge ' + (open ? 'open-badge' : 'closed-badge');
    badgeTxt.textContent = open ? 'Store Open Now' : 'Store Currently Closed';
  }

  /* ---- about hours card ---- */
  const live = document.getElementById('hoursLive');
  if (live) {
    live.className  = 'hours-live ' + (open ? 'open-live' : 'closed-live');
    live.textContent = open ? 'Open Now' : 'Closed';
  }

  /* refresh every minute */
  setTimeout(setOpenStatus, 60000);
}

/* ===================================================
   NAVBAR SCROLL
=================================================== */
function initNavScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ===================================================
   RENDER PRODUCTS
=================================================== */
function getCatLabel(c) {
  return { roofing:'Roofing & Iron Sheets', cement:'Cement & Concrete', timber:'Timber & Wood',
           pipes:'Pipes & Plumbing', paint:'Paints & Finishes', tools:'Tools & Hardware',
           electrical:'Electrical Supplies', sanitary:'Sanitary & Bathroom' }[c] || c;
}

function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);

  if (!list.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:48px;color:var(--gray)">No products in this category yet.</p>';
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="prod-card" data-id="${p.id}">
      <div class="prod-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=60'"/>
        ${p.badge ? `<span class="prod-badge">${p.badge}</span>` : ''}
      </div>
      <div class="prod-body">
        <p class="prod-cat">${getCatLabel(p.cat)}</p>
        <p class="prod-name">${p.name}</p>
        <p class="prod-desc">${p.desc}</p>
        <p class="prod-enquire"><i class="fa fa-phone-alt"></i> Call or WhatsApp for price &amp; availability</p>
        <div class="prod-actions">
          <button class="add-cart-btn" onclick="addToCart(${p.id})">
            <i class="fa fa-cart-plus"></i> Add to Enquiry
          </button>
          <a href="tel:0733227794" class="call-prod-btn" title="Call to order">
            <i class="fa fa-phone"></i>
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

/* ===================================================
   FILTER TABS
=================================================== */
function filterProducts(filter, btn) {
  /* update active tab */
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  else {
    /* called from category card — activate matching tab */
    document.querySelectorAll('.tab').forEach(t => {
      if (t.textContent.trim().toLowerCase().startsWith(filter.substring(0,3))) t.classList.add('active');
    });
  }
  renderProducts(filter);
  /* scroll to listing smoothly */
  const listEl = document.querySelector('.prod-listing');
  if (listEl) listEl.scrollIntoView({ behavior:'smooth', block:'start' });
}

/* ===================================================
   CART
=================================================== */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(i => i.id === id);
  ex ? ex.qty++ : cart.push({ ...p, qty:1 });
  saveCart();
  updateCartUI();
  showToast(`<i class="fa fa-check"></i> "${p.name}" added to enquiry cart`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartUI(); renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(); updateCartUI(); renderCartItems();
}

function clearCart() {
  cart = []; saveCart(); updateCartUI(); renderCartItems();
}

function saveCart() { localStorage.setItem('frkCart', JSON.stringify(cart)); }

function cartCount() { return cart.reduce((s,i) => s + i.qty, 0); }

function updateCartUI() {
  const total = cartCount();
  ['cartCount','cartCount2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = total;
  });
  const foot = document.getElementById('cartFooter');
  if (foot) foot.style.display = total > 0 ? 'block' : 'none';

  const c2 = document.getElementById('cartCount2');
  if (c2) c2.textContent = total;
}

function renderCartItems() {
  const box = document.getElementById('cartItems');
  if (!box) return;

  if (!cart.length) {
    box.innerHTML = `<div class="empty-cart">
      <i class="fa fa-shopping-basket"></i>
      <p>Cart is empty</p>
      <small>Add products to enquire or order</small>
    </div>`;
    return;
  }

  box.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="ci-img" src="${item.img}" alt="${item.name}"
        onerror="this.src='https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100'"/>
      <div class="ci-info">
        <p class="ci-name">${item.name}</p>
        <p class="ci-note"><i class="fa fa-phone-alt"></i> Price on request</p>
        <div class="ci-qty">
          <button class="qbtn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qnum">${item.qty}</span>
          <button class="qbtn" onclick="changeQty(${item.id},1)">+</button>
          <button class="rm-item" onclick="removeFromCart(${item.id})" title="Remove">
            <i class="fa fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ===================================================
   CART DRAWER TOGGLE
=================================================== */
function toggleCart() {
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const isOpen  = drawer.classList.contains('open');

  if (!isOpen) renderCartItems();

  drawer.classList.toggle('open');
  overlay.classList.toggle('active');
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

/* ===================================================
   PAYMENT MODAL
=================================================== */
function openPayment() {
  if (!cart.length) { showToast('<i class="fa fa-exclamation-circle"></i> Your cart is empty!'); return; }

  /* close cart drawer first */
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  drawer.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';

  document.getElementById('modalItemCount').textContent = cartCount();

  /* reset to step 1 */
  document.getElementById('payStep1').style.display  = 'block';
  document.getElementById('paySuccess').style.display = 'none';
  document.getElementById('mpesaForm').style.display  = 'block';
  document.getElementById('bankForm').style.display   = 'none';
  document.getElementById('cashForm').style.display   = 'none';
  document.querySelectorAll('.pmb').forEach((b,i) => b.classList.toggle('active', i===0));

  const modal = document.getElementById('paymentModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePayment() {
  document.getElementById('paymentModal').classList.remove('active');
  document.body.style.overflow = '';
}

function closePaymentOutside(e) {
  if (e.target === document.getElementById('paymentModal')) closePayment();
}

function selectPayMethod(method, btn) {
  selectedPayMethod = method;
  document.querySelectorAll('.pmb').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('mpesaForm').style.display = method==='mpesa' ? 'block' : 'none';
  document.getElementById('bankForm').style.display  = method==='bank'  ? 'block' : 'none';
  document.getElementById('cashForm').style.display  = method==='cash'  ? 'block' : 'none';
}

function genRef() { return 'FRK-' + Math.random().toString(36).substring(2,8).toUpperCase(); }

function showSuccess(msg) {
  document.getElementById('payStep1').style.display  = 'none';
  document.getElementById('paySuccess').style.display = 'block';
  document.getElementById('successMsg').textContent   = msg;
  document.getElementById('orderRef').textContent     = genRef();
}

function submitMpesa() {
  const name  = (document.getElementById('payName')  || {}).value?.trim();
  const phone = (document.getElementById('payPhone') || {}).value?.trim();
  if (!name || !phone) { showToast('<i class="fa fa-exclamation-circle"></i> Please enter your name and phone number.'); return; }
  if (!/^07\d{8}$/.test(phone)) { showToast('<i class="fa fa-exclamation-circle"></i> Enter a valid Safaricom number (07XXXXXXXX).'); return; }
  showToast(`<i class="fa fa-mobile-alt"></i> M-Pesa request sent to ${phone}…`, 'success');
  setTimeout(() => showSuccess(`An M-Pesa STK Push has been sent to ${phone}. Enter your PIN to complete. We will call you to confirm your order and arrange delivery.`), 2000);
}

function submitBank() {
  showSuccess('Thank you! Once we confirm receipt of your bank transfer, we will process your order and arrange delivery. Please keep your transaction reference handy.');
}

function submitCash() {
  const date = document.getElementById('pickupDate')?.value;
  const ds   = date ? ` on ${new Date(date).toLocaleDateString('en-KE',{weekday:'long',day:'numeric',month:'long'})}` : '';
  showSuccess(`Your order is confirmed. Pay cash when you collect from our store or upon delivery${ds}. Our team will call you to confirm.`);
}

/* ===================================================
   CONTACT FORM
=================================================== */
function handleContactForm(e) {
  e.preventDefault();
  const name  = document.getElementById('cName')?.value.trim();
  const phone = document.getElementById('cPhone')?.value.trim();
  if (!name || !phone) { showToast('<i class="fa fa-exclamation-circle"></i> Please enter your name and phone number.'); return; }
  showToast('<i class="fa fa-check"></i> Enquiry sent! We will call you back shortly.', 'success');
  document.getElementById('contactForm').reset();
}

/* ===================================================
   VIDEO PLAY
=================================================== */
function playVid() {
  const vid     = document.querySelector('.store-vid');
  const overlay = document.getElementById('vidOverlay');
  if (vid && overlay) {
    overlay.style.display = 'none';
    vid.play().catch(() => { overlay.style.display = 'flex'; });
  }
}

/* ===================================================
   TOAST
=================================================== */
let _toastTimer;
function showToast(html, type='') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = html;
  t.className = 'toast show' + (type ? ' '+type : '');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => { t.className = 'toast'; }, 3800);
}

/* ===================================================
   DATES
=================================================== */
function setMinDate() {
  const d = document.getElementById('pickupDate');
  if (d) { const t = new Date().toISOString().split('T')[0]; d.min = t; d.value = t; }
}

/* ===================================================
   SCROLL ANIMATIONS (Intersection Observer)
=================================================== */
function initScrollEffects() {
  const targets = document.querySelectorAll(
    '.srv-card, .cat-card, .testi-card, .prod-card, .vfeat, .afeat, .cinfo-item'
  );

  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.style.opacity  = '1';
        en.target.style.transform = 'translateY(0)';
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity .5s ease ${i % 6 * 0.08}s, transform .5s ease ${i % 6 * 0.08}s`;
    io.observe(el);
  });
}
