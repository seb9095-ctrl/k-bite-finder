const SPOTS_DATA = [
    {
      id: 1,
      name: "Oreno Ramen Hongdae",
      area: "Hongdae",
      category: "Korean Meal",
      signature: "Toripaitan Chicken Ramen",
      dietary: "No Spice",
      price: "₩11,000",
      description: "Rich, creamy chicken broth ramen loved by locals. Free noodle refills included.",
      koreanOrder: "토리빠이탄 라멘 하나 주세요.",
      pronunciation: "To-ri-ppa-i-tan ra-men ha-na ju-se-yo.",
      englishMeaning: "One Toripaitan Ramen, please.",
      customKr: "계란 추가해 주세요.",
      customEn: "Please add an extra egg."
    },
    {
      id: 2,
      name: "Mokmyeoksanbang",
      area: "Myeongdong",
      category: "Korean Meal",
      signature: "Fresh Yukhoe & Vegetable Bibimbap",
      dietary: "Vegetarian-Friendly",
      price: "₩12,000",
      description: "Michelin-recognized bibimbap spot near Namsan with fresh seasonal vegetables and customizable sauce.",
      koreanOrder: "산방 비빔밥 하나 주세요.",
      pronunciation: "San-bang bi-bim-bap ha-na ju-se-yo.",
      englishMeaning: "One Sanbang Bibimbap, please.",
      customKr: "고기는 빼고 주세요.",
      customEn: "Please leave out the meat (Vegetarian)."
    },
    {
      id: 3,
      name: "Onion Seongsu",
      area: "Seongsu",
      category: "Cafe & Dessert",
      signature: "Pandoro Sugar Mountain Pastry",
      dietary: "No Spice",
      price: "₩7,500",
      description: "Iconic industrial-style bakery cafe housed in a renovated 1970s factory with rooftop seating.",
      koreanOrder: "팡도르 하나랑 아이스 아메리카노 주세요.",
      pronunciation: "Pang-do-reu ha-na-rang i-ce a-me-ri-ka-no ju-se-yo.",
      englishMeaning: "One Pandoro pastry and an Iced Americano, please.",
      customKr: "포장해 주세요.",
      customEn: "Please pack it to go."
    },
    {
      id: 4,
      name: "Myeongdong Kyoja",
      area: "Myeongdong",
      category: "Korean Meal",
      signature: "Handmade Kalguksu (Knife-Cut Noodles)",
      dietary: "No Spice",
      price: "₩11,000",
      description: "Legendary noodle house serving silky chicken-broth noodles and steamed dumplings since 1966.",
      koreanOrder: "칼국수 하나랑 만두 하나 주세요.",
      pronunciation: "Kal-guk-su ha-na-rang man-du ha-na ju-se-yo.",
      englishMeaning: "One Kalguksu noodle soup and one dumplings, please.",
      customKr: "마늘 김치 덜 맵게 주세요.",
      customEn: "Less spicy kimchi, please."
    },
    {
      id: 5,
      name: "Yeonnam Tteokbokki Lab",
      area: "Hongdae",
      category: "Street Food",
      signature: "Rosé Cream & Spicy Rice Cakes",
      dietary: "Spicy",
      price: "₩9,500",
      description: "Trendy street-food eatery offering chewy rice cakes in sweet-and-spicy gochujang cream sauce.",
      koreanOrder: "로제 떡볶이 하나 주세요.",
      pronunciation: "Ro-je tteok-bok-ki ha-na ju-se-yo.",
      englishMeaning: "One Rosé Tteokbokki, please.",
      customKr: "안 맵게 해주세요.",
      customEn: "Please make it mild / not spicy."
    },
    {
      id: 6,
      name: "Cafe Layered Yeonnam",
      area: "Hongdae",
      category: "Cafe & Dessert",
      signature: "Earl Grey Scone & Victoria Cake",
      dietary: "Vegetarian-Friendly",
      price: "₩6,800",
      description: "European cottage-inspired dessert cafe famous for homemade scones and adorable character cakes.",
      koreanOrder: "얼그레이 스콘 하나 주세요.",
      pronunciation: "Earl-grey scone ha-na ju-se-yo.",
      englishMeaning: "One Earl Grey scone, please.",
      customKr: "따뜻하게 데워주세요.",
      customEn: "Please warm it up."
    },
    {
      id: 7,
      name: "Seongsu Dakgalbi House",
      area: "Seongsu",
      category: "Korean Meal",
      signature: "Cheese Spicy Stir-Fried Chicken",
      dietary: "Spicy",
      price: "₩14,000",
      description: "Sizzling iron-pan spicy chicken stir-fried right at your table with melted mozzarella cheese.",
      koreanOrder: "치즈 닭갈비 2인분 주세요.",
      pronunciation: "Chi-jeu dak-gal-bi i-in-bun ju-se-yo.",
      englishMeaning: "Two servings of Cheese Dakgalbi, please.",
      customKr: "볶음밥 하나 추가해 주세요.",
      customEn: "Please add one fried rice at the end."
    },
    {
      id: 8,
      name: "Nudake Haus Dosan",
      area: "Gangnam",
      category: "Cafe & Dessert",
      signature: "Peak Matcha Cream Croissant",
      dietary: "Vegetarian-Friendly",
      price: "₩9,000",
      description: "Artistic avant-garde dessert cafe creating sculptural pastries and rich matcha lattes.",
      koreanOrder: "피크 스몰 사이즈 하나 주세요.",
      pronunciation: "Pi-keu seu-mol sa-i-jeu ha-na ju-se-yo.",
      englishMeaning: "One small Peak croissant, please.",
      customKr: "매장에서 먹고 갈게요.",
      customEn: "For here (dining in), please."
    },
    {
      id: 9,
      name: "Gangnam Gimbap & Mandu",
      area: "Gangnam",
      category: "Street Food",
      signature: "Avocado & Tofu Veggie Gimbap",
      dietary: "Vegetarian-Friendly",
      price: "₩6,500",
      description: "Clean, freshly rolled seaweed rice rolls packed with crisp vegetables, avocado, and roasted tofu.",
      koreanOrder: "야채 아보카도 김밥 하나 주세요.",
      pronunciation: "Ya-chae a-bo-ka-do gim-bap ha-na ju-se-yo.",
      englishMeaning: "One Vegetable Avocado Gimbap, please.",
      customKr: "햄은 빼주세요.",
      customEn: "Please exclude ham."
    }
  ];
  
  // State
  let savedIds = JSON.parse(localStorage.getItem("kbite_saved")) || [];
  
  // DOM Elements
  const spotsGrid = document.getElementById("spots-grid");
  const savedGrid = document.getElementById("saved-grid");
  const savedCount = document.getElementById("saved-count");
  
  const areaFilter = document.getElementById("area-filter");
  const categoryFilter = document.getElementById("category-filter");
  const dietaryFilter = document.getElementById("dietary-filter");
  const resetBtn = document.getElementById("reset-filters");
  const randomBtn = document.getElementById("random-btn");
  
  const modal = document.getElementById("order-modal");
  const closeModalBtn = document.getElementById("close-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  
  // Render Cards Helper
  function createSpotCard(spot) {
    const isSaved = savedIds.includes(spot.id);
    const card = document.createElement("article");
    card.className = "spot-card";
  
    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="tag-area">📍 ${spot.area}</span>
          <span class="tag-category">${spot.category} · ${spot.price}</span>
        </div>
        <h3>${spot.name}</h3>
        <p class="signature-dish">★ ${spot.signature}</p>
        <p class="spot-desc">${spot.description}</p>
        <div class="tags-row">
          <span class="diet-tag">${spot.dietary}</span>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary order-btn" data-id="${spot.id}">🗣️ Order Card</button>
        <button class="btn btn-outline save-btn" data-id="${spot.id}">
          ${isSaved ? "✅ Saved" : "🤍 Save"}
        </button>
      </div>
    `;
  
    return card;
  }
  
  // Render Filtered Spots
  function renderSpots() {
    const areaVal = areaFilter.value;
    const catVal = categoryFilter.value;
    const dietVal = dietaryFilter.value;
  
    const filtered = SPOTS_DATA.filter((spot) => {
      const matchArea = areaVal === "all" || spot.area === areaVal;
      const matchCat = catVal === "all" || spot.category === catVal;
      const matchDiet = dietVal === "all" || spot.dietary === dietVal;
      return matchArea && matchCat && matchDiet;
    });
  
    spotsGrid.innerHTML = "";
    if (filtered.length === 0) {
      spotsGrid.innerHTML = `<div class="empty-msg">No spots match your current filters. Try clicking "Reset"!</div>`;
      return;
    }
  
    filtered.forEach((spot) => {
      spotsGrid.appendChild(createSpotCard(spot));
    });
  }
  
  // Render Saved Bucket List
  function renderSaved() {
    savedCount.textContent = savedIds.length;
    savedGrid.innerHTML = "";
  
    const savedSpots = SPOTS_DATA.filter((spot) => savedIds.includes(spot.id));
    if (savedSpots.length === 0) {
      savedGrid.innerHTML = `<div class="empty-msg">Your bucket list is empty. Click "🤍 Save" on any restaurant or cafe above!</div>`;
      return;
    }
  
    savedSpots.forEach((spot) => {
      savedGrid.appendChild(createSpotCard(spot));
    });
  }
  
  // Toggle Save Spot
  function toggleSave(id) {
    if (savedIds.includes(id)) {
      savedIds = savedIds.filter((item) => item !== id);
    } else {
      savedIds.push(id);
    }
    localStorage.setItem("kbite_saved", JSON.stringify(savedIds));
    renderSpots();
    renderSaved();
  }
  
  // Open Order Modal
  function openOrderModal(id) {
    const spot = SPOTS_DATA.find((item) => item.id === id);
    if (!spot) return;
  
    document.getElementById("modal-area").textContent = `📍 ${spot.area} · ${spot.category}`;
    document.getElementById("modal-title").textContent = spot.name;
    document.getElementById("modal-desc").textContent = `Signature: ${spot.signature} (${spot.price})`;
    document.getElementById("modal-korean-phrase").textContent = spot.koreanOrder;
    document.getElementById("modal-pronunciation").textContent = `"${spot.pronunciation}"`;
    document.getElementById("modal-meaning").textContent = `Meaning: ${spot.englishMeaning}`;
    document.getElementById("modal-custom-kr").textContent = spot.customKr;
    document.getElementById("modal-custom-en").textContent = spot.customEn;
  
    modal.classList.remove("hidden");
  }
  
  function closeOrderModal() {
    modal.classList.add("hidden");
  }
  
  // Event Listeners
  [areaFilter, categoryFilter, dietaryFilter].forEach((select) => {
    select.addEventListener("change", renderSpots);
  });
  
  resetBtn.addEventListener("click", () => {
    areaFilter.value = "all";
    categoryFilter.value = "all";
    dietaryFilter.value = "all";
    renderSpots();
  });
  
  randomBtn.addEventListener("click", () => {
    const randomSpot = SPOTS_DATA[Math.floor(Math.random() * SPOTS_DATA.length)];
    openOrderModal(randomSpot.id);
  });
  
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("order-btn")) {
      const id = Number(e.target.dataset.id);
      openOrderModal(id);
    }
    if (e.target.classList.contains("save-btn")) {
      const id = Number(e.target.dataset.id);
      toggleSave(id);
    }
  });
  
  closeModalBtn.addEventListener("click", closeOrderModal);
  modalBackdrop.addEventListener("click", closeOrderModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOrderModal();
  });
  
  // Initial Render
  renderSpots();
  renderSaved();