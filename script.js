const categories = [
  ["Apparel & Accessories","👕"],["Consumer Electronics","📱"],["Sports & Entertainment","🏀"],["Jewelry","💍"],["Eyewear & Watches","⌚"],["Packaging & Printing","📦"],
  ["Home & Garden","🏡"],["Sportswear & Outdoor Apparel","🧥"],["Beauty","💄"],["Shoes & Accessories","👟"],["Luggage, Bags & Cases","🧳"],["Parents, Kids & Toys","🧸"],
  ["Personal Care & Home Care","🧴"],["Health & Medical","🩺"],["Gifts & Crafts","🎁"],["Pet Supplies","🐾"],["School & Office Supplies","📚"],["Industrial Machinery","⚙️"],
  ["Commercial Equipment & Machinery","🏭"],["Construction & Building Machinery","🏗️"],["Construction & Real Estate","🏢"],["Furniture","🛋️"],["Lights & Lighting","💡"],["Home Appliances","🍳"],
  ["Automotive Supplies & Tools","🔧"],["Vehicle Parts & Accessories","🚗"],["Tools & Hardware","🛠️"],["Renewable Energy","☀️"],["Electrical Equipment & Supplies","🔌"],["Safety & Security","🛡️"],
  ["Material Handling","🏗️"],["Testing Instrument & Equipment","🧪"],["Power Transmission","⚡"],["Electronic Components","🔋"],["Vehicles & Transportation","🚚"],["Agriculture","🌾"],
  ["Food & Beverage","🥤"],["Raw Materials","🪨"],["Fabrication Services","⚒️"],["Professional Services","💼"]
];

const products = [
  {name:"Minimalist Smart Watch",category:"Watches",price:42,moq:"50 pcs",supplier:"PakTech Global",country:"🇵🇰 Pakistan",badge:"Verified Supplier",verified:true,popular:95,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",desc:"Customizable fitness watch with AMOLED display."},
  {name:"Premium Cotton Hoodie",category:"Clothing",price:18,moq:"100 pcs",supplier:"Northstar Apparel",country:"🇧🇩 Bangladesh",badge:"Best Seller",verified:true,popular:99,image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85",desc:"Heavyweight fleece hoodie available for private label."},
  {name:"Portable Bluetooth Speaker",category:"Electronics",price:28,moq:"80 pcs",supplier:"Sunrise Digital",country:"🇨🇳 China",badge:"Hot Product",verified:true,popular:97,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",desc:"Water-resistant portable speaker with deep bass."},
  {name:"Educational Squishy Set",category:"Toys",price:12,moq:"200 pcs",supplier:"FunMakers Co.",country:"🇹🇷 Turkey",badge:"New Arrival",verified:false,popular:82,image:"https://images.unsplash.com/photo-1558060370-d079b7b7d4a7?auto=format&fit=crop&w=700&q=85",desc:"Soft sensory toy set in assorted colors."},
  {name:"Travel Laptop Backpack",category:"Bags",price:24,moq:"60 pcs",supplier:"Atlas Bags",country:"🇵🇰 Pakistan",badge:"Verified Supplier",verified:true,popular:91,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",desc:"Durable USB-ready backpack for business travel."},
  {name:"Ceramic Home Vase Set",category:"Home Accessories",price:35,moq:"40 pcs",supplier:"Cera Living",country:"🇦🇪 UAE",badge:"Hot Product",verified:false,popular:86,image:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=700&q=85",desc:"Hand-finished decorative ceramic vase collection."},
  {name:"Organic Skincare Kit",category:"Beauty Products",price:46,moq:"30 pcs",supplier:"GlowLab Natural",country:"🇮🇳 India",badge:"Best Seller",verified:true,popular:94,image:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=700&q=85",desc:"Four-step botanical skincare set for daily use."},
  {name:"Hydraulic Warehouse Jack",category:"Industrial Supplies",price:680,moq:"10 pcs",supplier:"MechLine Systems",country:"🇨🇳 China",badge:"Verified Supplier",verified:true,popular:88,image:"https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=85",desc:"Heavy-duty hydraulic lifting equipment."}
];

const suppliers = [
  {name:"PakTech Global",country:"🇵🇰 Pakistan",specialty:"Wearables, Smart Accessories",experience:"12 years",logo:"PT"},
  {name:"Northstar Apparel",country:"🇧🇩 Bangladesh",specialty:"Hoodies, Knitwear, Workwear",experience:"18 years",logo:"NA"},
  {name:"Sunrise Digital",country:"🇨🇳 China",specialty:"Audio, Charging & Mobile Tech",experience:"15 years",logo:"SD"},
  {name:"Cera Living",country:"🇦🇪 UAE",specialty:"Ceramics, Home Decor",experience:"9 years",logo:"CL"}
];

const countries = [
  {name:"Pakistan",flag:"🇵🇰",region:"asia",markets:"Textiles · Sports · Gifts"},
  {name:"China",flag:"🇨🇳",region:"asia",markets:"Electronics · Machinery"},
  {name:"Turkey",flag:"🇹🇷",region:"europe",markets:"Fashion · Home · Toys"},
  {name:"UAE",flag:"🇦🇪",region:"middle-east",markets:"Re-export · Consumer Goods"},
  {name:"Bangladesh",flag:"🇧🇩",region:"asia",markets:"Apparel · Textiles"},
  {name:"India",flag:"🇮🇳",region:"asia",markets:"Beauty · Handicrafts"},
  {name:"Germany",flag:"🇩🇪",region:"europe",markets:"Industrial · Automotive"},
  {name:"Italy",flag:"🇮🇹",region:"europe",markets:"Fashion · Furniture"},
  {name:"Saudi Arabia",flag:"🇸🇦",region:"middle-east",markets:"Retail · Construction"},
  {name:"USA",flag:"🇺🇸",region:"americas",markets:"Technology · Healthcare"}
];

function renderCategories() {
  const grid = document.querySelector("#categoryGrid");
  grid.innerHTML = categories.map(([name,icon]) => `<button class="category-card" type="button" data-category="${name}"><span class="category-icon">${icon}</span><span>${name}</span></button>`).join("");
  const select = document.querySelector("#categoryFilter");
  [...new Set(products.map(p => p.category))].forEach(category => select.insertAdjacentHTML("beforeend", `<option value="${category}">${category}</option>`));
}

function productCard(product) {
  return `<article class="product-card" data-id="${product.name}">
    <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-badge ${product.badge === "Hot Product" ? "hot" : ""}">${product.badge}</span></div>
    <div class="product-body"><h3 title="${product.name}">${product.name}</h3><p>${product.desc}</p><span class="price">$${product.price.toLocaleString()}</span><span class="moq">MOQ ${product.moq}</span>
      <div class="supplier-line"><span><strong>${product.supplier}</strong>${product.country}</span><span>${product.verified ? "✓ Verified" : "Demo supplier"}</span></div>
      <button class="view-details" type="button" data-product="${product.name}">View Details</button>
    </div>
  </article>`;
}

function renderProducts() {
  const category = document.querySelector("#categoryFilter").value;
  const price = document.querySelector("#priceFilter").value;
  const verified = document.querySelector("#verifyFilter").value;
  const sort = document.querySelector("#sortFilter").value;
  let list = products.filter(p => category === "all" || p.category === category)
    .filter(p => price === "all" || (price === "low" && p.price < 100) || (price === "mid" && p.price >= 100 && p.price <= 500) || (price === "high" && p.price > 500))
    .filter(p => verified === "all" || p.verified);
  if (sort === "price-low") list = [...list].sort((a,b) => a.price-b.price);
  if (sort === "price-high") list = [...list].sort((a,b) => b.price-a.price);
  if (sort === "popular") list = [...list].sort((a,b) => b.popular-a.popular);
  document.querySelector("#productGrid").innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty-state">No demonstration products match these filters.</p>`;
}

function renderSuppliers(query = "") {
  const term = query.toLowerCase();
  const list = suppliers.filter(s => `${s.name} ${s.specialty} ${s.country}`.toLowerCase().includes(term));
  document.querySelector("#supplierGrid").innerHTML = list.length ? list.map(s => `<article class="supplier-card"><div class="supplier-logo">${s.logo}</div><h3>${s.name} ✓</h3><div class="country">${s.country}</div><p class="specialty">${s.specialty}</p><div class="supplier-meta"><span><b>${s.experience}</b><br>Experience</span><span><b>Verified</b><br>Profile status</span></div><button type="button" data-contact="${s.name}">Contact Supplier</button></article>`).join("") : `<p>No manufacturer matches this search.</p>`;
}

function renderCountries(region = "all") {
  const list = region === "all" ? countries : countries.filter(c => c.region === region);
  document.querySelector("#countryGrid").innerHTML = list.map(c => `<article class="country-card" data-region="${c.region}"><span class="country-flag">${c.flag}</span><h3>${c.name}</h3><p>${c.markets}</p><button type="button" data-country="${c.name}">View suppliers →</button></article>`).join("");
}

function renderTrending() {
  const trending = [products[1],products[2],products[5],products[6],products[0]];
  document.querySelector("#trendingGrid").innerHTML = trending.map(productCard).join("");
}

function openModal(modal) {
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-backdrop")?.focus();
}

function closeModal(modal) {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function openProductModal(name) {
  const product = products.find(p => p.name === name);
  if (!product) return;
  document.querySelector("#productModalCard").innerHTML = `<button class="modal-close" type="button" data-close-modal aria-label="Close">×</button><div class="product-modal-layout"><img src="${product.image}" alt="${product.name}"><div><span class="modal-badge">${product.badge} · DEMO</span><h2 id="productModalTitle">${product.name}</h2><p>${product.desc}</p><div class="modal-price">$${product.price.toLocaleString()} <small>/ indicative unit</small></div><div class="modal-info"><div>Minimum order<strong>${product.moq}</strong></div><div>Supplier<strong>${product.supplier}</strong></div><div>Country<strong>${product.country}</strong></div><div>Category<strong>${product.category}</strong></div></div><div class="modal-actions"><button class="primary" type="button" data-modal="rfq">Send Inquiry</button><button class="secondary" type="button" data-add-cart="${product.name}">Add to Cart</button></div></div></div>`;
  openModal(document.querySelector("#productModal"));
}

document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.replace(/\/$/, "") || "/";
  const pageSections = {
    "/products": ["categories", "featured", "trending"],
    "/suppliers": ["manufacturers", "global"],
    "/sourcing": ["rfq", "dropshipping"],
    "/about": ["benefits", "about", "location"],
    "/help": ["help"],
    "/contact": ["help", "location"]
  };
  const pageNames = {"/":"HHH Store | Wholesale & Distribution Marketplace", "/products":"Products | HHH Store", "/suppliers":"Suppliers | HHH Store", "/sourcing":"Sourcing | HHH Store", "/about":"About HHH Store", "/help":"Help Center | HHH Store", "/contact":"Contact HHH Store"};
  document.title = pageNames[page] || pageNames["/"];
  if (pageSections[page]) {
    const visibleSections = new Set(pageSections[page]);
    document.querySelectorAll("main > section[id]").forEach(section => {
      if (!visibleSections.has(section.id)) section.classList.add("page-hidden");
    });
    document.querySelectorAll(".nav-links a[href]").forEach(link => {
      if (link.getAttribute("href") === page) link.setAttribute("aria-current", "page");
    });
  }

  renderCategories();
  renderProducts();
  renderSuppliers();
  renderCountries();
  renderTrending();

  document.querySelectorAll(".search-tab").forEach(tab => tab.addEventListener("click", () => {
    document.querySelectorAll(".search-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  }));

  document.querySelector("#marketSearch").addEventListener("submit", e => {
    e.preventDefault();
    const input = document.querySelector("#searchInput");
    const term = input.value.trim();
    const type = document.querySelector(".search-tab.active").dataset.searchType;
    showToast(term ? `Searching ${type.toLowerCase()} for “${term}”` : `Enter a ${type.toLowerCase()} keyword`);
    if (term) document.querySelector("#featured").scrollIntoView({behavior:"smooth"});
  });

  document.querySelectorAll("[data-search]").forEach(button => button.addEventListener("click", () => {
    document.querySelector("#searchInput").value = button.dataset.search;
    document.querySelector("#featured").scrollIntoView({behavior:"smooth"});
  }));

  document.querySelector("#heroImageSearch").addEventListener("change", e => {
    const file = e.target.files[0];
    const preview = document.querySelector("#imagePreview");
    if (!file) return;
    if (!file.type.startsWith("image/")) { showToast("Please select an image file"); return; }
    preview.hidden = false;
    preview.innerHTML = `<img src="${URL.createObjectURL(file)}" alt="Selected search image">`;
    showToast("Image ready for product discovery");
  });

  document.querySelectorAll("[data-scroll]").forEach(button => button.addEventListener("click", () => document.querySelector(button.dataset.scroll)?.scrollIntoView({behavior:"smooth"})));

  document.querySelector("#categoryMenuButton")?.addEventListener("click", () => document.querySelector("#categories").scrollIntoView({behavior:"smooth"}));
  document.querySelector(".menu-toggle").addEventListener("click", e => {
    const nav = document.querySelector(".nav-bar");
    nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
  });

  ["#categoryFilter","#priceFilter","#verifyFilter","#sortFilter"].forEach(selector => document.querySelector(selector).addEventListener("change", renderProducts));
  document.querySelector("#categoryGrid").addEventListener("click", e => {
    const card = e.target.closest("[data-category]");
    if (!card) return;
    showToast(`Browsing ${card.dataset.category}`);
    document.querySelector("#featured").scrollIntoView({behavior:"smooth"});
  });
  document.querySelector("#supplierSearch").addEventListener("input", e => renderSuppliers(e.target.value));

  document.querySelector("#regionFilter").addEventListener("click", e => {
    const button = e.target.closest("[data-region]");
    if (!button) return;
    document.querySelectorAll("#regionFilter button").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    renderCountries(button.dataset.region);
  });
  document.querySelector("#countryGrid").addEventListener("click", e => {
    const button = e.target.closest("[data-country]");
    if (button) showToast(`Showing supplier opportunities in ${button.dataset.country}`);
  });

  document.querySelectorAll("[data-modal]").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.modal === "rfq") {
      closeModal(document.querySelector("#productModal"));
      document.querySelector("#rfq").scrollIntoView({behavior:"smooth"});
      return;
    }
    openModal(document.querySelector("#authModal"));
    switchAuthTab(button.dataset.modal);
  }));

  document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", () => closeModal(button.closest(".modal"))));
  document.querySelectorAll(".modal").forEach(modal => modal.addEventListener("click", e => { if (e.target === modal || e.target.classList.contains("modal-backdrop")) closeModal(modal); }));
  document.addEventListener("click", e => {
    const closeButton = e.target.closest("[data-close-modal]");
    if (closeButton) closeModal(closeButton.closest(".modal"));

    const modalButton = e.target.closest("[data-modal]");
    if (modalButton?.dataset.modal === "rfq") {
      const productModal = document.querySelector("#productModal");
      if (!productModal.hidden) closeModal(productModal);
      document.querySelector("#rfq").scrollIntoView({behavior:"smooth"});
    }
  });

  document.querySelectorAll("[data-auth-tab]").forEach(button => button.addEventListener("click", () => switchAuthTab(button.dataset.authTab)));
  function switchAuthTab(tab) {
    document.querySelectorAll("[data-auth-tab]").forEach(b => b.classList.toggle("active", b.dataset.authTab === tab));
    document.querySelectorAll(".auth-form").forEach(form => form.classList.toggle("active", form.id === `${tab}Form`));
  }

  document.querySelectorAll(".password-toggle").forEach(button => button.addEventListener("click", () => {
    const input = button.previousElementSibling;
    input.type = input.type === "password" ? "text" : "password";
    button.textContent = input.type === "password" ? "Show" : "Hide";
  }));

  document.querySelectorAll("[data-toast]").forEach(button => button.addEventListener("click", () => showToast(button.dataset.toast)));
  document.querySelectorAll("#productGrid,#trendingGrid").forEach(grid => grid.addEventListener("click", e => {
    const button = e.target.closest("[data-product]");
    if (button) openProductModal(button.dataset.product);
  }));
  document.querySelector("#supplierGrid").addEventListener("click", e => {
    const button = e.target.closest("[data-contact]");
    if (button) showToast(`Inquiry started for ${button.dataset.contact}`);
  });
  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add-cart]");
    if (add) { showToast(`${add.dataset.addCart} added to your demo cart`); document.querySelector(".cart-count").textContent = "1"; }
  });

  document.querySelector("#rfqForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); setStatus("rfqStatus","Please complete all required fields.",true); return; }
    setStatus("rfqStatus","Your RFQ has been submitted successfully. Demo confirmation.");
    form.reset();
  });
  document.querySelector("#supportForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); setStatus("supportStatus","Please complete all required fields.",true); return; }
    setStatus("supportStatus","Thanks! Your support request has been received.");
    form.reset();
  });
  document.querySelector("#newsletterForm").addEventListener("submit", e => {
    e.preventDefault();
    const input = e.currentTarget.querySelector("input");
    if (!input.checkValidity()) { setStatus("newsletterStatus","Please enter a valid email address.",true); return; }
    setStatus("newsletterStatus","You’re subscribed to HHH Store updates.");
    e.currentTarget.reset();
  });
  const chatPanel = document.querySelector("#chatPanel");
  const chatLauncher = document.querySelector("#chatLauncher");
  const chatClose = document.querySelector("#chatClose");
  const chatForm = document.querySelector("#chatForm");
  const chatInput = document.querySelector("#chatInput");
  const chatMessages = document.querySelector("#chatMessages");
  const chatSend = document.querySelector("#chatSend");
  const chatSuggestions = document.querySelector("#chatSuggestions");
  const chatHistory = [];

  function addChatMessage(role, content, extraClass = "") {
    const message = document.createElement("div");
    message.className = `chat-message ${role === "user" ? "user-message" : "assistant-message"} ${extraClass}`.trim();
    const text = document.createElement("p");
    text.textContent = content;
    message.append(text);
    chatMessages.append(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return message;
  }

  function setChatOpen(open) {
    chatPanel.hidden = !open;
    chatLauncher.setAttribute("aria-expanded", String(open));
    if (open) chatInput.focus();
  }

  async function sendChatMessage(rawMessage) {
    const content = rawMessage.trim();
    if (!content || chatSend.disabled) return;

    chatSuggestions.hidden = true;
    addChatMessage("user", content);
    chatHistory.push({ role: "user", content });
    chatInput.value = "";
    chatInput.style.height = "auto";
    chatInput.disabled = true;
    chatSend.disabled = true;
    const typing = addChatMessage("assistant", "HHH Assistant is thinking…", "chat-typing");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ messages: chatHistory.slice(-12) })
      });
      let result;
      try { result = await response.json(); } catch { result = {}; }
      if (!response.ok) throw new Error(result.error || "The assistant is unavailable right now. Please try again.");
      if (typeof result.reply !== "string" || !result.reply.trim()) throw new Error("The assistant returned an empty reply. Please try again.");
      typing.remove();
      chatHistory.push({ role: "assistant", content: result.reply });
      addChatMessage("assistant", result.reply);
    } catch (error) {
      typing.remove();
      chatHistory.pop();
      addChatMessage("assistant", error.message || "Could not reach the assistant. Please try again.", "chat-error");
    } finally {
      chatInput.disabled = false;
      chatSend.disabled = false;
      chatInput.focus();
    }
  }

  chatLauncher.addEventListener("click", () => setChatOpen(chatPanel.hidden));
  chatClose.addEventListener("click", () => { setChatOpen(false); chatLauncher.focus(); });
  chatForm.addEventListener("submit", e => {
    e.preventDefault();
    sendChatMessage(chatInput.value);
  });
  chatInput.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      chatForm.requestSubmit();
    }
  });
  chatInput.addEventListener("input", () => {
    chatInput.style.height = "auto";
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, 100)}px`;
  });
  chatSuggestions.addEventListener("click", e => {
    const suggestion = e.target.closest("button");
    if (suggestion) sendChatMessage(suggestion.textContent);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !chatPanel.hidden) {
      setChatOpen(false);
      chatLauncher.focus();
    }
  });

  document.querySelector("#loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    submitAuthForm(form, "loginStatus", "/api/login", "Signed in successfully.");
  });
  document.querySelector("#registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    submitAuthForm(form, "registerStatus", "/api/register", "Your account has been created.");
  });

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  }), {threshold:.08});
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  let promoIndex = 0;
  const track = document.querySelector("#promoTrack");
  document.querySelectorAll("[data-carousel]").forEach(button => button.addEventListener("click", () => {
    const cards = track.querySelectorAll(".promo-card");
    promoIndex = button.dataset.carousel === "next" ? (promoIndex + 1) % cards.length : (promoIndex - 1 + cards.length) % cards.length;
    cards.forEach((card,i) => card.style.order = i === promoIndex ? "0" : (i-promoIndex+cards.length)%cards.length);
  }));
});

function setStatus(id,message,error=false) {
  const status = document.querySelector(`#${id}`);
  status.textContent = message;
  status.classList.toggle("error",error);
}

async function submitAuthForm(form, statusId, endpoint, successMessage) {
  const submitButton = form.querySelector('[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "Please wait…";
  setStatus(statusId, "");
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not complete your request.");
    setStatus(statusId, `${successMessage} Welcome, ${result.user.firstName}.`);
    form.reset();
  } catch (error) {
    setStatus(statusId, error.message || "Could not reach the server. Please try again.", true);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalText;
  }
}
