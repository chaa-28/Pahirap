/* ==========================================================================
   UNIBAKE — 400-Loaf Global Artisan Bakery Application Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // SHORTCUT CONFIG PARA SA SARILI MONG MGA PICTURE
  // ------------------------------------------------------------------------
  const IMAGE_CONFIG = {
    enabled: true,
    folder: "images/",
    extension: ".jpg",
    customFiles: {}
  };

  function getLoafImageSrc(loaf) {
    if (!IMAGE_CONFIG.enabled) return "";
    if (IMAGE_CONFIG.customFiles[loaf.id]) {
      return `${IMAGE_CONFIG.folder}${IMAGE_CONFIG.customFiles[loaf.id]}`;
    }
    return `${IMAGE_CONFIG.folder}${loaf.id}${IMAGE_CONFIG.extension}`;
  }

  // ------------------------------------------------------------------------
  // 1. DATA GENERATOR: 400 Unique Global Artisan Loaves (#001 to #400)
  // ------------------------------------------------------------------------
  const baseTraditions = [
    { base: "Country Levain Boule", country: "France", region: "Europe", category: "Sourdough", flour: "Stone-Ground T65 & Rye", weight: "850g", price: 8.50, bakeTime: "42 mins", crust: "Blistered & Crisp", shape: "boule" },
    { base: "Heritage Baguette Tradition", country: "France", region: "Europe", category: "Sourdough", flour: "French Type 65 Wheat", weight: "320g", price: 4.75, bakeTime: "24 mins", crust: "Shattering Golden", shape: "baguette" },
    { base: "Soft Morning Pandesal (6-Pack)", country: "Philippines", region: "Asia", category: "Sweet & Brioche", flour: "Unbleached Bread Flour & Fine Crumbs", weight: "420g", price: 5.50, bakeTime: "18 mins", crust: "Tender & Crumb-Dusted", shape: "rolls" },
    { base: "Hokkaido Milk Shokupan", country: "Japan", region: "Asia", category: "Sweet & Brioche", flour: "Yudane Tangzhong Milk Flour", weight: "650g", price: 9.25, bakeTime: "35 mins", crust: "Thin & Silky", shape: "tin" },
    { base: "Fermented Teff Injera Rolls", country: "Ethiopia", region: "Middle East & Africa", category: "Gluten-Free", flour: "100% Ivory & Brown Teff", weight: "500g", price: 7.75, bakeTime: "12 mins", crust: "Spongy & Tangy", shape: "flatbread" },
    { base: "Westphalian Dark Pumpernickel", country: "Germany", region: "Europe", category: "Rye & Dark", flour: "Coarse Whole Rye Meal", weight: "900g", price: 9.00, bakeTime: "16 hrs steam", crust: "Dense & Molasses-Rich", shape: "tin" },
    { base: "Tandoor Clay-Oven Naan (4-Pack)", country: "India", region: "Asia", category: "Flatbreads", flour: "Milled Chakki Atta & Yogurt", weight: "440g", price: 6.25, bakeTime: "6 mins", crust: "Charred & Pillowy", shape: "flatbread" },
    { base: "Artisan Concha Sweet Bread (4-Pack)", country: "Mexico", region: "Americas", category: "Sweet & Brioche", flour: "Enriched Egg & Vanilla Wheat", weight: "480g", price: 7.50, bakeTime: "22 mins", crust: "Crunchy Sugar Shell", shape: "rolls" },
    { base: "High-Hydration Olive Ciabatta", country: "Italy", region: "Europe", category: "Sourdough", flour: "Tipo 00 & Extra Virgin Olive Oil", weight: "550g", price: 7.25, bakeTime: "28 mins", crust: "Crisp & Flour-Dusted", shape: "baguette" },
    { base: "San Francisco Fog Sourdough", country: "USA", region: "Americas", category: "Sourdough", flour: "Organic Hard Red Winter Wheat", weight: "800g", price: 8.75, bakeTime: "40 mins", crust: "Deep Mahogany", shape: "boule" },
    { base: "Nordic Seeded Rugbrød", country: "Denmark", region: "Europe", category: "Rye & Dark", flour: "Cracked Rye, Flax & Sunflower", weight: "950g", price: 9.50, bakeTime: "55 mins", crust: "Hearty & Seed-Crusted", shape: "tin" },
    { base: "Pão de Queijo Cheese Loaves (8-Pack)", country: "Brazil", region: "Americas", category: "Gluten-Free", flour: "Sour Cassava Tapioca Starch", weight: "400g", price: 8.25, bakeTime: "20 mins", crust: "Crisp Outside, Chewy Inside", shape: "rolls" },
    { base: "Khobz Moroccan Semolina Loaf", country: "Morocco", region: "Middle East & Africa", category: "Flatbreads", flour: "Fine Durum Semolina & Anise", weight: "600g", price: 6.50, bakeTime: "25 mins", crust: "Golden & Rustic", shape: "flatbread" },
    { base: "Istanbul Sesame Simit Rings (4-Pack)", country: "Turkey", region: "Middle East & Africa", category: "Flatbreads", flour: "Stone-Milled Wheat & Grape Molasses", weight: "460g", price: 6.75, bakeTime: "20 mins", crust: "Toasted Sesame Crunch", shape: "rolls" },
    { base: "Buckwheat & Chia Hearth Boule", country: "Canada", region: "Americas", category: "Gluten-Free", flour: "Whole Buckwheat, Sorghum & Psyllium", weight: "700g", price: 9.75, bakeTime: "45 mins", crust: "Nutty & Firm", shape: "boule" },
    { base: "Cardamom Braided Pulla Loaf", country: "Finland", region: "Europe", category: "Sweet & Brioche", flour: "Freshly Ground Cardamom & Butter", weight: "680g", price: 9.50, bakeTime: "30 mins", crust: "Pearl-Sugar Glazed", shape: "baguette" },
    { base: "Za'atar & Olive Oil Manakish (4-Pack)", country: "Lebanon", region: "Middle East & Africa", category: "Flatbreads", flour: "Stone-Ground White & Whole Wheat", weight: "480g", price: 7.00, bakeTime: "10 mins", crust: "Herb-Infused & Supple", shape: "flatbread" },
    { base: "Black Cocoa & Espresso Rye Boule", country: "Austria", region: "Europe", category: "Rye & Dark", flour: "Dark Austrian Rye & Dutch Cocoa", weight: "780g", price: 9.25, bakeTime: "44 mins", crust: "Velvety & Earthy", shape: "boule" },
    { base: "Sorghum & Millet Countryside Loaf", country: "Nigeria", region: "Middle East & Africa", category: "Gluten-Free", flour: "Fermented White Sorghum & Pearl Millet", weight: "680g", price: 8.50, bakeTime: "38 mins", crust: "Warm & Crumbly", shape: "tin" },
    { base: "Andean Purple Corn & Quinoa Loaf", country: "Peru", region: "Americas", category: "Gluten-Free", flour: "Royal Quinoa & Maíz Morado", weight: "720g", price: 9.40, bakeTime: "40 mins", crust: "Crisp Violet-Hued", shape: "boule" }
  ];

  const artisanVariations = [
    { label: "Classic Heritage", priceMod: 0, note: "Prepared in the authentic regional style using a 48-hour slow cold fermentation.", allergens: "Contains Wheat/Gluten (unless marked Gluten-Free)" },
    { label: "Roasted Garlic & Rosemary", priceMod: 1.00, note: "Folded with slow-confit garlic cloves and garden-picked Mediterranean rosemary.", allergens: "Contains Wheat/Gluten (unless marked Gluten-Free)" },
    { label: "Toasted Black Sesame", priceMod: 0.75, note: "Enriched with nutty roasted black sesame seeds inside the crumb and across the crust.", allergens: "Contains Sesame" },
    { label: "Wildflower Honey & Oat", priceMod: 0.85, note: "Glazed with raw wildflower honey and rolled in toasted whole-grain oats.", allergens: "Contains Oats, Honey" },
    { label: "Aged Cheddar & Jalapeño", priceMod: 1.50, note: "Studded with sharp cave-aged cheddar cubes and fire-roasted jalapeño peppers.", allergens: "Contains Dairy (Milk)" },
    { label: "Ancient Einkorn Grain", priceMod: 1.25, note: "Blended with stone-milled ancient einkorn flour for a rich, golden-hued nutty aroma.", allergens: "Contains Ancient Wheat" },
    { label: "Purple Ube & Coconut Swirl", priceMod: 1.40, note: "Marbled with velvety Philippine purple yam halaya and toasted coconut cream.", allergens: "Contains Coconut, Dairy" },
    { label: "Kalamata Olive & Thyme", priceMod: 1.15, note: "Bursting with pitted Kalamata olives, lemon zest, and fresh mountain thyme.", allergens: "Contains Olives" },
    { label: "Sun-Dried Tomato & Basil", priceMod: 1.20, note: "Infused with oil-cured sun-dried tomatoes, sweet basil leaves, and cracked pepper.", allergens: "None beyond base flour" },
    { label: "Caramelized Onion & Poppy", priceMod: 0.95, note: "Sweated sweet Vidalia onions folded into the dough with a crunchy poppy seed finish.", allergens: "Contains Poppy Seeds" },
    { label: "Kyoto Matcha & White Bean", priceMod: 1.60, note: "Delicately scented with ceremonial Uji matcha and ribbons of sweet white adzuki paste.", allergens: "May contain Soy/Dairy" },
    { label: "Smoked Sea Salt & Caraway", priceMod: 0.65, note: "Topped with flaky alderwood-smoked sea salt and aromatic toasted caraway seeds.", allergens: "None beyond base flour" },
    { label: "Toasted Walnut & Black Fig", priceMod: 1.55, note: "Loaded with California toasted walnuts and sweet mission figs macerated in tea.", allergens: "Contains Tree Nuts (Walnuts)" },
    { label: "Brown Butter & Maple", priceMod: 1.35, note: "Enriched with nutty caramelized brown butter and pure grade-A dark maple syrup.", allergens: "Contains Dairy (Milk)" },
    { label: "Roasted Pumpkin Seed & Flax", priceMod: 0.90, note: "Packed with crunchy green pepitas, golden flaxseeds, and sprouted wheat berries.", allergens: "Contains Seeds" },
    { label: "Cinnamon Raisin & Pecan", priceMod: 1.25, note: "Swirled with Ceylon cinnamon, plump flame raisins, and Georgia pecans.", allergens: "Contains Tree Nuts (Pecans)" },
    { label: "Charred Scallion & Sesame Oil", priceMod: 1.10, note: "Savory charred green onions brushed with cold-pressed toasted sesame oil.", allergens: "Contains Sesame" },
    { label: "Dark Chocolate & Orange Peel", priceMod: 1.65, note: "Studded with 70% single-origin dark chocolate chunks and candied Seville orange peel.", allergens: "Contains Soy/Dairy" },
    { label: "Za'atar & Sumac Spice", priceMod: 0.85, note: "Dusted generously with wild oregano, tangy crimson sumac, and toasted sesame.", allergens: "Contains Sesame" },
    { label: "Crispy Shallot & Herb", priceMod: 1.05, note: "Topped with golden fried shallots, chives, and cracked Tellicherry black pepper.", allergens: "None beyond base flour" }
  ];

  const categoryVisuals = {
    "Sourdough": { bg: "#F6EAD7", crust: "#C5681D", highlight: "#E38B3B" },
    "Flatbreads": { bg: "#F4E5D2", crust: "#B86B28", highlight: "#DC964E" },
    "Sweet & Brioche": { bg: "#F9E6D4", crust: "#D47A2A", highlight: "#F0A454" },
    "Rye & Dark": { bg: "#EAE0D5", crust: "#5C3A24", highlight: "#84583B" },
    "Gluten-Free": { bg: "#EBF0E4", crust: "#9E6B36", highlight: "#C48F56" }
  };

  function generate400Loaves() {
    const list = [];
    let counter = 1;

    for (let v = 0; v < artisanVariations.length; v++) {
      for (let b = 0; b < baseTraditions.length; b++) {
        const tradition = baseTraditions[b];
        const variation = artisanVariations[v];
        const formattedId = `#${String(counter).padStart(3, "0")}`;
        const finalPrice = Number((tradition.price + variation.priceMod).toFixed(2));
        const fullName =
          variation.label === "Classic Heritage"
            ? `${tradition.country} ${tradition.base}`
            : `${variation.label} ${tradition.base}`;

        const loafObj = {
          id: counter,
          code: formattedId,
          name: fullName,
          originCountry: tradition.country,
          region: tradition.region,
          category: tradition.category,
          flour: tradition.flour,
          weight: tradition.weight,
          price: finalPrice,
          bakeTime: tradition.bakeTime,
          crustLevel: tradition.crust,
          shape: tradition.shape,
          allergens: variation.allergens,
          description: `${variation.note} Crafted with ${tradition.flour.toLowerCase()} in the beloved tradition of ${tradition.country}.`
        };

        loafObj.imageSrc = getLoafImageSrc(loafObj);
        list.push(loafObj);
        counter++;
      }
    }
    return list;
  }

  const ALL_LOAVES = generate400Loaves();

  // ------------------------------------------------------------------------
  // 2. APPLICATION STATE
  // ------------------------------------------------------------------------
  const state = {
    activeView: "home",
    searchQuery: "",
    selectedCategory: "All",
    selectedRegion: "All",
    currentPage: 1,
    itemsPerPage: 20,
    cart: [],
    fulfillmentMode: "Pickup",
    modalLoafId: null,
    modalQty: 1
  };

  // ------------------------------------------------------------------------
  // 3. DOM ELEMENTS
  // ------------------------------------------------------------------------
  const pageViews = document.querySelectorAll(".page-view");
  const loavesGrid = document.getElementById("loavesGrid");
  const resultsSummary = document.getElementById("resultsSummary");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const perPageSelect = document.getElementById("perPageSelect");
  const categoryBar = document.getElementById("categoryBar");
  const regionCards = document.getElementById("regionCards");
  const activeFilterStrip = document.getElementById("activeFilterStrip");
  const activeFilterText = document.getElementById("activeFilterText");
  const resetAllFiltersBtn = document.getElementById("resetAllFiltersBtn");
  const emptyState = document.getElementById("emptyState");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const paginationTop = document.getElementById("paginationTop");
  const paginationBottom = document.getElementById("paginationBottom");

  const navLinks = document.getElementById("navLinks");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const exploreBtn = document.getElementById("exploreBtn");
  const surpriseBtn = document.getElementById("surpriseBtn");

  const quickViewModal = document.getElementById("quickViewModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalBody = document.getElementById("modalBody");

  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartCount = document.getElementById("cartCount");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const cartShipping = document.getElementById("cartShipping");
  const cartTax = document.getElementById("cartTax");
  const cartTotal = document.getElementById("cartTotal");
  const placeOrderBtn = document.getElementById("placeOrderBtn");
  const toastContainer = document.getElementById("toastContainer");

  const customLoafForm = document.getElementById("customLoafForm");
  const helpAccordion = document.getElementById("helpAccordion");

  // ------------------------------------------------------------------------
  // 4. SEPARATE VIEW SWITCHER
  // ------------------------------------------------------------------------
  function switchView(viewName) {
    state.activeView = viewName;

    pageViews.forEach((view) => {
      view.classList.toggle("active", view.id === `view-${viewName}`);
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    navLinks.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ------------------------------------------------------------------------
  // 5. FALLBACK SVG + IMAGE RENDER HELPER
  // ------------------------------------------------------------------------
  function createFallbackSVG(loaf) {
    const palette = categoryVisuals[loaf.category] || categoryVisuals["Sourdough"];
    if (loaf.shape === "baguette") {
      return `
        <svg class="loaf-svg-icon" viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="32" width="116" height="30" rx="15" transform="rotate(-12 70 47)" fill="${palette.crust}"/>
          <rect x="16" y="34" width="108" height="22" rx="11" transform="rotate(-12 70 47)" fill="${palette.highlight}"/>
          <line x1="38" y1="42" x2="50" y2="52" stroke="#FAF6F0" stroke-width="3" stroke-linecap="round"/>
          <line x1="64" y1="36" x2="76" y2="46" stroke="#FAF6F0" stroke-width="3" stroke-linecap="round"/>
          <line x1="90" y1="30" x2="102" y2="40" stroke="#FAF6F0" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
    }
    if (loaf.shape === "flatbread") {
      return `
        <svg class="loaf-svg-icon" viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="70" cy="48" rx="52" ry="26" fill="${palette.crust}"/>
          <ellipse cx="70" cy="46" rx="48" ry="22" fill="${palette.highlight}"/>
          <circle cx="52" cy="42" r="4" fill="${palette.crust}" opacity="0.65"/>
          <circle cx="75" cy="50" r="5" fill="${palette.crust}" opacity="0.65"/>
          <circle cx="92" cy="41" r="3.5" fill="${palette.crust}" opacity="0.65"/>
          <circle cx="62" cy="53" r="3" fill="${palette.crust}" opacity="0.55"/>
        </svg>`;
    }
    if (loaf.shape === "rolls") {
      return `
        <svg class="loaf-svg-icon" viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
          <circle cx="46" cy="42" r="21" fill="${palette.crust}"/>
          <circle cx="46" cy="40" r="18" fill="${palette.highlight}"/>
          <circle cx="92" cy="42" r="21" fill="${palette.crust}"/>
          <circle cx="92" cy="40" r="18" fill="${palette.highlight}"/>
          <circle cx="69" cy="56" r="22" fill="${palette.crust}"/>
          <circle cx="69" cy="54" r="19" fill="${palette.highlight}"/>
        </svg>`;
    }
    if (loaf.shape === "tin") {
      return `
        <svg class="loaf-svg-icon" viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
          <rect x="26" y="24" width="88" height="48" rx="14" fill="${palette.crust}"/>
          <path d="M26 38C26 24 45 18 70 18C95 18 114 24 114 38V44H26V38Z" fill="${palette.highlight}"/>
          <line x1="54" y1="22" x2="54" y2="42" stroke="#FAF6F0" stroke-width="2.5" opacity="0.7"/>
          <line x1="86" y1="22" x2="86" y2="42" stroke="#FAF6F0" stroke-width="2.5" opacity="0.7"/>
        </svg>`;
    }
    return `
      <svg class="loaf-svg-icon" viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 62C22 34 44 20 70 20C96 20 118 34 118 62C118 71 106 76 70 76C34 76 22 71 22 62Z" fill="${palette.crust}"/>
        <path d="M27 60C27 36 47 24 70 24C93 24 113 36 113 60C113 67 102 71 70 71C38 71 27 67 27 60Z" fill="${palette.highlight}"/>
        <path d="M48 36C60 43 78 43 90 36" stroke="#FAF6F0" stroke-width="3" stroke-linecap="round"/>
        <path d="M44 50C60 58 80 58 96 50" stroke="#FAF6F0" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
  }

  function createLoafMediaHTML(loaf) {
    const fallback = createFallbackSVG(loaf).replace(/"/g, "&quot;");
    if (loaf.imageSrc) {
      return `
        <img
          src="${loaf.imageSrc}"
          alt="${loaf.name}"
          class="loaf-photo"
          loading="lazy"
          onerror="this.outerHTML = '${fallback}';"
        />
      `;
    }
    return createFallbackSVG(loaf);
  }

  // ------------------------------------------------------------------------
  // 6. FILTERING & PAGINATION LOGIC
  // ------------------------------------------------------------------------
  function getFilteredLoaves() {
    const query = state.searchQuery.trim().toLowerCase();

    return ALL_LOAVES.filter((loaf) => {
      const matchesCategory =
        state.selectedCategory === "All" || loaf.category === state.selectedCategory;
      const matchesRegion =
        state.selectedRegion === "All" || loaf.region === state.selectedRegion;
      const matchesQuery =
        !query ||
        loaf.name.toLowerCase().includes(query) ||
        loaf.originCountry.toLowerCase().includes(query) ||
        loaf.flour.toLowerCase().includes(query) ||
        loaf.category.toLowerCase().includes(query) ||
        loaf.code.toLowerCase().includes(query);

      return matchesCategory && matchesRegion && matchesQuery;
    });
  }

  function renderCatalog() {
    const filtered = getFilteredLoaves();
    const totalItems = filtered.length;
    const perPage = state.itemsPerPage;
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));

    if (state.currentPage > totalPages) {
      state.currentPage = 1;
    }

    const startIndex = (state.currentPage - 1) * perPage;
    const endIndex = Math.min(startIndex + perPage, totalItems);
    const pageItems = filtered.slice(startIndex, endIndex);

    if (totalItems === 0) {
      resultsSummary.textContent = "Showing 0 of 400 artisan loaves";
    } else {
      resultsSummary.textContent = `Showing ${startIndex + 1}–${endIndex} of ${totalItems} artisan loaves`;
    }

    const hasFilters =
      state.selectedCategory !== "All" ||
      state.selectedRegion !== "All" ||
      state.searchQuery.trim() !== "";

    if (hasFilters) {
      const parts = [];
      if (state.selectedRegion !== "All") parts.push(`Region: ${state.selectedRegion}`);
      if (state.selectedCategory !== "All") parts.push(`Category: ${state.selectedCategory}`);
      if (state.searchQuery.trim() !== "") parts.push(`Search: "${state.searchQuery.trim()}"`);
      activeFilterText.textContent = `Active Filters (${totalItems} matches): ${parts.join(" • ")}`;
      activeFilterStrip.classList.remove("hidden");
    } else {
      activeFilterStrip.classList.add("hidden");
    }

    if (totalItems === 0) {
      loavesGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      paginationTop.innerHTML = "";
      paginationBottom.innerHTML = "";
      return;
    }

    emptyState.classList.add("hidden");

    loavesGrid.innerHTML = pageItems
      .map((loaf) => {
        const palette = categoryVisuals[loaf.category] || categoryVisuals["Sourdough"];
        return `
          <article class="loaf-card">
            <div class="loaf-visual" style="background-color: ${palette.bg};">
              <span class="loaf-id-badge">${loaf.code}</span>
              <span class="loaf-country-badge">${loaf.originCountry}</span>
              ${createLoafMediaHTML(loaf)}
            </div>
            <div class="loaf-body">
              <div class="loaf-meta-top">
                <span>${loaf.category}</span>
                <span>${loaf.weight}</span>
              </div>
              <h3 class="loaf-title">${loaf.name}</h3>
              <p class="loaf-desc">${loaf.description}</p>
              <div class="loaf-specs">
                <span>Bake: ${loaf.bakeTime}</span>
                <span>${loaf.crustLevel}</span>
              </div>
              <div class="loaf-footer">
                <span class="loaf-price">$${loaf.price.toFixed(2)}</span>
                <div class="card-btn-group">
                  <button type="button" class="btn-card-view" data-action="view" data-id="${loaf.id}">Quick View</button>
                  <button type="button" class="btn-card-add" data-action="add" data-id="${loaf.id}">+ Basket</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const paginationHTML = buildPaginationHTML(state.currentPage, totalPages);
    paginationTop.innerHTML = paginationHTML;
    paginationBottom.innerHTML = paginationHTML;
  }

  function buildPaginationHTML(current, total) {
    if (total <= 1) return "";

    let html = `
      <button type="button" class="page-btn" data-page="1" ${current === 1 ? "disabled" : ""}>First</button>
      <button type="button" class="page-btn" data-page="${current - 1}" ${current === 1 ? "disabled" : ""}>Prev</button>
    `;

    const pagesToShow = new Set([1, total, current, current - 1, current + 1]);
    const sortedPages = Array.from(pagesToShow)
      .filter((p) => p >= 1 && p <= total)
      .sort((a, b) => a - b);

    let lastPage = 0;
    for (const page of sortedPages) {
      if (lastPage && page - lastPage > 1) {
        html += `<span class="page-ellipsis">...</span>`;
      }
      html += `<button type="button" class="page-btn ${page === current ? "active" : ""}" data-page="${page}">${page}</button>`;
      lastPage = page;
    }

    html += `
      <button type="button" class="page-btn" data-page="${current + 1}" ${current === total ? "disabled" : ""}>Next</button>
      <button type="button" class="page-btn" data-page="${total}" ${current === total ? "disabled" : ""}>Last (${total})</button>
    `;

    return html;
  }

  // ------------------------------------------------------------------------
  // 7. QUICK VIEW MODAL & RANDOM LOAF SURPRISE
  // ------------------------------------------------------------------------
  function openLoafModal(loafId) {
    const loaf = ALL_LOAVES.find((item) => item.id === loafId);
    if (!loaf) return;

    state.modalLoafId = loaf.id;
    state.modalQty = 1;

    modalBody.innerHTML = `
      <div class="modal-header-tags">
        <span class="modal-tag">${loaf.code}</span>
        <span class="modal-tag">${loaf.originCountry} (${loaf.region})</span>
        <span class="modal-tag">${loaf.category}</span>
      </div>
      <h2>${loaf.name}</h2>
      <p class="modal-description">${loaf.description}</p>

      <div class="modal-specs-grid">
        <div class="modal-spec-item">
          <span>Primary Flour Blend</span>
          <strong>${loaf.flour}</strong>
        </div>
        <div class="modal-spec-item">
          <span>Crust & Crumb Profile</span>
          <strong>${loaf.crustLevel}</strong>
        </div>
        <div class="modal-spec-item">
          <span>Loaf Weight</span>
          <strong>${loaf.weight}</strong>
        </div>
        <div class="modal-spec-item">
          <span>Hearth Bake Time</span>
          <strong>${loaf.bakeTime}</strong>
        </div>
      </div>

      <p class="modal-ingredients">
        <strong>Allergen & Dietary Notes:</strong> ${loaf.allergens}. Baked in a shared artisan hearth facility.
      </p>

      <div class="modal-actions">
        <div>
          <span style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:700;">UNIT PRICE</span>
          <strong style="font-family:var(--font-heading);font-size:1.6rem;">$${loaf.price.toFixed(2)}</strong>
        </div>

        <div style="display:flex;align-items:center;gap:12px;">
          <div class="qty-control">
            <button type="button" id="modalDecQty" aria-label="Decrease quantity">-</button>
            <span id="modalQtyValue">1</span>
            <button type="button" id="modalIncQty" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-primary" id="modalAddToCartBtn">
            Add to Basket
          </button>
        </div>
      </div>
    `;

    quickViewModal.classList.remove("hidden");

    document.getElementById("modalDecQty").addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty--;
        document.getElementById("modalQtyValue").textContent = state.modalQty;
      }
    });

    document.getElementById("modalIncQty").addEventListener("click", () => {
      state.modalQty++;
      document.getElementById("modalQtyValue").textContent = state.modalQty;
    });

    document.getElementById("modalAddToCartBtn").addEventListener("click", () => {
      addToCart(loaf, state.modalQty);
      closeModal();
    });
  }

  function closeModal() {
    quickViewModal.classList.add("hidden");
    state.modalLoafId = null;
  }

  // ------------------------------------------------------------------------
  // 8. SHOPPING CART & TOAST NOTIFICATIONS
  // ------------------------------------------------------------------------
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  function addToCart(item, quantity = 1) {
    const existing = state.cart.find((entry) => entry.id === item.id);
    if (existing) {
      existing.qty += quantity;
    } else {
      state.cart.push({
        id: item.id,
        name: item.name,
        originCountry: item.originCountry,
        price: item.price,
        qty: quantity
      });
    }

    updateCartUI();
    showToast(`Added ${item.name} (${quantity}) to your basket`);
  }

  function updateCartUI() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalCount;

    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty-msg">
          <p><strong>Your bakery basket is currently empty.</strong></p>
          <p>Explore our 400 global loaves and add your favorites!</p>
        </div>
      `;
    } else {
      cartItemsContainer.innerHTML = state.cart
        .map(
          (item) => `
          <div class="cart-item">
            <div class="cart-item-info">
              <h4>${item.name}</h4>
              <p>${item.originCountry} • $${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
              <button type="button" class="mini-qty-btn" data-cart-action="dec" data-id="${item.id}">-</button>
              <strong>${item.qty}</strong>
              <button type="button" class="mini-qty-btn" data-cart-action="inc" data-id="${item.id}">+</button>
              <button type="button" class="remove-item-btn" data-cart-action="remove" data-id="${item.id}">Remove</button>
            </div>
          </div>
        `
        )
        .join("");
    }

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal > 0 && state.fulfillmentMode === "Delivery" ? 4.5 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartShipping.textContent = shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`;
    cartTax.textContent = `$${tax.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
  }

  function openCartDrawer() {
    cartBackdrop.classList.remove("hidden");
    cartDrawer.classList.add("open");
  }

  function closeCartDrawer() {
    cartBackdrop.classList.add("hidden");
    cartDrawer.classList.remove("open");
  }

  // ------------------------------------------------------------------------
  // 9. EVENT LISTENERS
  // ------------------------------------------------------------------------
  document.querySelectorAll("[data-view]").forEach((el) => {
    el.addEventListener("click", () => {
      switchView(el.dataset.view);
    });
  });

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  exploreBtn.addEventListener("click", () => {
    switchView("catalog");
  });

  surpriseBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * ALL_LOAVES.length);
    const randomLoaf = ALL_LOAVES[randomIndex];
    openLoafModal(randomLoaf.id);
  });

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    state.currentPage = 1;
    clearSearchBtn.classList.toggle("hidden", state.searchQuery.length === 0);
    renderCatalog();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    state.currentPage = 1;
    renderCatalog();
  });

  perPageSelect.addEventListener("change", (e) => {
    state.itemsPerPage = Number(e.target.value);
    state.currentPage = 1;
    renderCatalog();
  });

  categoryBar.addEventListener("click", (e) => {
    const pill = e.target.closest(".cat-pill");
    if (!pill) return;
    document.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.selectedCategory = pill.dataset.category;
    state.currentPage = 1;
    renderCatalog();
  });

  regionCards.addEventListener("click", (e) => {
    const card = e.target.closest(".region-card");
    if (!card) return;
    document.querySelectorAll(".region-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    state.selectedRegion = card.dataset.region;
    state.currentPage = 1;
    renderCatalog();
    switchView("catalog");
  });

  function resetAllFilters() {
    state.searchQuery = "";
    state.selectedCategory = "All";
    state.selectedRegion = "All";
    state.currentPage = 1;
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");

    document.querySelectorAll(".cat-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.category === "All");
    });
    document.querySelectorAll(".region-card").forEach((c) => {
      c.classList.toggle("active", c.dataset.region === "All");
    });

    renderCatalog();
  }

  resetAllFiltersBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  function handlePaginationClick(e) {
    const btn = e.target.closest(".page-btn");
    if (!btn || btn.disabled) return;
    state.currentPage = Number(btn.dataset.page);
    renderCatalog();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  paginationTop.addEventListener("click", handlePaginationClick);
  paginationBottom.addEventListener("click", handlePaginationClick);

  loavesGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const loaf = ALL_LOAVES.find((item) => item.id === id);
    if (!loaf) return;

    if (btn.dataset.action === "view") {
      openLoafModal(id);
    } else if (btn.dataset.action === "add") {
      addToCart(loaf, 1);
    }
  });

  closeModalBtn.addEventListener("click", closeModal);
  quickViewModal.addEventListener("click", (e) => {
    if (e.target === quickViewModal) closeModal();
  });

  openCartBtn.addEventListener("click", openCartDrawer);
  closeCartBtn.addEventListener("click", closeCartDrawer);
  cartBackdrop.addEventListener("click", closeCartDrawer);

  document.querySelectorAll(".fulfill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".fulfill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.fulfillmentMode = btn.dataset.mode;
      updateCartUI();
    });
  });

  cartItemsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cart-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.cartAction;
    const index = state.cart.findIndex((item) => String(item.id) === String(id));
    if (index === -1) return;

    if (action === "inc") {
      state.cart[index].qty++;
    } else if (action === "dec") {
      state.cart[index].qty--;
      if (state.cart[index].qty <= 0) state.cart.splice(index, 1);
    } else if (action === "remove") {
      state.cart.splice(index, 1);
    }

    updateCartUI();
  });

  placeOrderBtn.addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Your basket is empty—add a loaf first!");
      return;
    }

    const orderNumber = `UNI-${Math.floor(100000 + Math.random() * 900000)}`;
    const finalTotal = cartTotal.textContent;
    const mode = state.fulfillmentMode;

    state.cart = [];
    updateCartUI();

    cartItemsContainer.innerHTML = `
      <div class="order-receipt">
        <h4>Order Confirmed!</h4>
        <p><strong>Receipt #${orderNumber}</strong></p>
        <p>Thank you for ordering from <strong>UNIBAKE</strong>. Our bakers have fired up the stone hearth for your ${mode.toLowerCase()} order.</p>
        <p><strong>Amount Paid: ${finalTotal}</strong></p>
      </div>
    `;
    showToast(`Order ${orderNumber} placed successfully!`);
  });

  customLoafForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const base = document.getElementById("customBase").value;
    const flour = document.getElementById("customFlour").value;
    const inclusion = document.getElementById("customInclusion").value;
    const crust = document.getElementById("customCrust").value;

    const customItem = {
      id: `custom-${Date.now()}`,
      name: `Custom ${base} (${inclusion})`,
      originCountry: `${flour} • ${crust}`,
      price: 11.50
    };

    addToCart(customItem, 1);
    openCartDrawer();
  });

  if (helpAccordion) {
    helpAccordion.addEventListener("click", (e) => {
      const btn = e.target.closest(".help-question");
      if (!btn) return;
      const item = btn.closest(".help-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeCartDrawer();
    }
  });

  renderCatalog();
  updateCartUI();
});