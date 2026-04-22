/**
 * Caffeine Around the World - SEA Stage 2
 *
 * Data: 20 caffeinated drink objects with rich properties.
 * Features:
 *   1. Real-time search (name, origin, description, fun facts)
 *   2. Filter by drink type (coffee, tea, traditional, energy)
 *   3. Filter by temperature (hot, cold, both)
 *   4. Sort (name, caffeine high→low, caffeine low→high, origin)
 */

// ─── DATA ─────────────────────────────────────────────────────────────────────

const drinks = [
  {
    id: 1,
    name: "Espresso",
    origin: "Italy",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 63,
    servingSize: "30 ml",
    description:
      "The soul of Italian coffee culture. Pressurized near-boiling water is forced through finely-ground beans in ~28 seconds, yielding a concentrated shot crowned with golden crema.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/expresso.jpg",
    funFacts: [
      "Golden crema = emulsified oils from high pressure",
      "Base for lattes, cappuccinos & macchiatos",
      "Italy's bar culture says you always drink standing up",
    ],
  },
  {
    id: 2,
    name: "Flat White",
    origin: "Australia / New Zealand",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 130,
    servingSize: "180 ml",
    description:
      "A double ristretto shot with silky microfoam milk — smaller and stronger than a latte. Debated between Australia and New Zealand as its birthplace since the 1980s.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/flat_white_coffee.avif",
    funFacts: [
      "Uses ristretto (shorter, sweeter shot) not full espresso",
      "Microfoam must be velvety, not frothy",
      "Starbucks added it to their global menu in 2015",
    ],
  },
  {
    id: 3,
    name: "Turkish Coffee",
    origin: "Turkey",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 60,
    servingSize: "60 ml",
    description:
      "Unfiltered coffee brewed in a copper cezve with cardamom and sugar. The thick grounds settle in the cup — and tradition says the leftover grounds can reveal your fortune.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/turkish_coffee.jpg",
    funFacts: [
      "UNESCO Intangible Cultural Heritage since 2013",
      "Served with a glass of water to cleanse the palate",
      "Grounds are read for fortune-telling (tasseography)",
    ],
  },
  {
    id: 4,
    name: "Cortado",
    origin: "Spain",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 60,
    servingSize: "120 ml",
    description:
      "Espresso 'cut' (cortado) with an equal part of warm milk to reduce acidity. A staple at Spanish tapas bars, typically served in a small glass rather than a ceramic cup.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/cortado.jpg",
    funFacts: [
      "Name comes from Spanish 'cortar' — to cut",
      "Equal parts espresso and milk (1:1 ratio)",
      "Popularized globally by the third-wave coffee movement",
    ],
  },
  {
    id: 5,
    name: "Café Cubano",
    origin: "Cuba",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 75,
    servingSize: "60 ml",
    description:
      "A sweet espresso made by whipping raw sugar into the first drops of espresso to form espumita — a caramel-like foam — before the rest of the shot is added.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/cafe_cubano.webp",
    funFacts: [
      "Espumita foam is the key signature of the drink",
      "A 'colada' is a larger shared version in a styrofoam cup",
      "Central to Cuban-American culture in Miami",
    ],
  },
  {
    id: 6,
    name: "Café de Olla",
    origin: "Mexico",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 100,
    servingSize: "240 ml",
    description:
      "Brewed in a clay pot (olla de barro) with cinnamon and piloncillo (unrefined brown sugar). The earthen vessel imparts a subtle mineral flavor that modern brewing can't replicate.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/Cafe_de_olla.jpg",
    funFacts: [
      "Clay pot adds a distinctive earthy minerality",
      "Dates back to the Mexican Revolution (early 1900s)",
      "Often served during Día de los Muertos celebrations",
    ],
  },
  {
    id: 7,
    name: "Ethiopian Ceremony Coffee",
    origin: "Ethiopia",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 100,
    servingSize: "150 ml",
    description:
      "The birthplace of coffee celebrates it with a 3-round ceremony (abol, tona, baraka). Green beans are roasted, ground, and brewed in a clay jebena pot in the presence of guests.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/ethiopian_ceremony_coffee.jpg",
    funFacts: [
      "Ethiopia is the genetic homeland of Coffea arabica",
      "Three rounds represent blessings: strength, health, grace",
      "Ceremony can take 1–2 hours — a social ritual, not a quick drink",
    ],
  },
  {
    id: 8,
    name: "Cà Phê Trứng (Egg Coffee)",
    origin: "Vietnam",
    type: "coffee",
    temperature: "hot",
    caffeinePerServing: 80,
    servingSize: "150 ml",
    description:
      "Invented in Hanoi in 1946 when milk was scarce, egg yolks were whipped with sugar and condensed milk into a rich, custard-like foam poured over Vietnamese robusta coffee.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/egg_coffee.jpg",
    funFacts: [
      "Created by Nguyen Giang at Sofitel Metropole Hotel, Hanoi",
      "Tastes like a liquid tiramisu",
      "Served hot in winter, over ice in summer",
    ],
  },
  {
    id: 9,
    name: "Freddo Espresso",
    origin: "Greece",
    type: "coffee",
    temperature: "cold",
    caffeinePerServing: 60,
    servingSize: "200 ml",
    description:
      "A double espresso shaken vigorously with ice in a cocktail shaker until frothy, then poured over more ice. Greece's answer to the summer heat — ordered by the millions every day.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/freddo_expresso.jpeg",
    funFacts: [
      "Greeks consume it daily — cafés sell more freddo than hot espresso in summer",
      "Freddo cappuccino adds cold whipped milk foam on top",
      "Shaking creates a signature dense foam different from espresso crema",
    ],
  },
  {
    id: 10,
    name: "Dalgona Coffee",
    origin: "South Korea",
    type: "coffee",
    temperature: "both",
    caffeinePerServing: 150,
    servingSize: "300 ml",
    description:
      "Whipped instant coffee, sugar, and hot water beaten 400+ times into a stiff, caramel-colored foam, spooned over iced (or hot) milk. Went viral globally in early 2020.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/dalgona.jpg",
    funFacts: [
      "Named after a Korean honeycomb toffee candy with similar texture",
      "Became a global lockdown trend in March 2020",
      "Uses 2 tbsp each: instant coffee, sugar, hot water",
    ],
  },
  {
    id: 11,
    name: "Cold Brew",
    origin: "United States",
    type: "coffee",
    temperature: "cold",
    caffeinePerServing: 200,
    servingSize: "350 ml",
    description:
      "Coffee steeped in cold water for 12–24 hours — no heat involved. The result is smooth, naturally sweet, low-acid concentrate with nearly twice the caffeine of regular drip coffee.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/cold_brew.jpg",
    funFacts: [
      "Cold extraction reduces acidity by up to 67% vs hot brew",
      "Kyoto-style cold brew drips for 6–12 hours through a tower",
      "Nitrogen-infused 'nitro cold brew' has the texture of stout beer",
    ],
  },
  {
    id: 12,
    name: "Matcha",
    origin: "Japan",
    type: "tea",
    temperature: "both",
    caffeinePerServing: 70,
    servingSize: "240 ml",
    description:
      "Stone-ground ceremonial green tea whisked with hot water using a bamboo chasen. Grown in shade for weeks before harvest, boosting chlorophyll, L-theanine, and umami flavor.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/matcha.jpg",
    funFacts: [
      "Shade-growing raises L-theanine, which calms without causing drowsiness",
      "Ceremonial grade uses the youngest tea leaves from the tip",
      "One serving = drinking 10 cups of regular green tea nutritionally",
    ],
  },
  {
    id: 13,
    name: "Masala Chai",
    origin: "India",
    type: "tea",
    temperature: "hot",
    caffeinePerServing: 50,
    servingSize: "240 ml",
    description:
      "Black tea simmered with milk, ginger, cardamom, cinnamon, cloves, and black pepper. Every Indian household has its own family recipe — no two chais are exactly alike.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/Masala_Chai.jpg",
    funFacts: [
      "'Chai' means tea — 'chai tea' is redundant!",
      "Originally developed as an Ayurvedic herbal remedy",
      "India produces and consumes more tea than any other nation",
    ],
  },
  {
    id: 14,
    name: "Teh Tarik",
    origin: "Malaysia",
    type: "tea",
    temperature: "hot",
    caffeinePerServing: 50,
    servingSize: "300 ml",
    description:
      "Sweetened black tea with condensed milk 'pulled' in long arcs between two cups from chest height. The theatrical pour cools the drink and creates a frothy top — it's as much performance as beverage.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/teh_tarik2.jpg",
    funFacts: [
      "Teh tarik means 'pulled tea' in Malay",
      "Competitive teh tarik pulling is a recognized sport in Malaysia",
      "Declared Malaysia's national drink in 2023",
    ],
  },
  {
    id: 15,
    name: "Karak Chai",
    origin: "Gulf States (UAE / Qatar)",
    type: "tea",
    temperature: "hot",
    caffeinePerServing: 100,
    servingSize: "250 ml",
    description:
      "Intensely spiced tea brewed with evaporated milk, cardamom, saffron, and sometimes rose water. Originally brought by South Asian workers, it became the defining street drink of the Gulf.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/karak_chai2.jpg",
    funFacts: [
      "Literally means 'strong tea' in Hindi/Urdu",
      "Sold from tiny kiosks called 'chai shops' across the UAE",
      "Saffron can make a single cup cost more than a latte",
    ],
  },
  {
    id: 16,
    name: "Hong Kong Milk Tea",
    origin: "Hong Kong",
    type: "tea",
    temperature: "both",
    caffeinePerServing: 75,
    servingSize: "300 ml",
    description:
      "Strong Ceylon or Pu-erh black tea blended with evaporated and condensed milk, strained through a silk stocking-like filter that gives it a smooth, creamy body and rich amber color.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/hong_kong_milk_tea.jpg",
    funFacts: [
      "The silk filter is washed and reused, deepening its flavor over time",
      "Iced version is called 'Yin-yong' when mixed with coffee",
      "Hong Kong tea masters train for years to perfect the blend ratio",
    ],
  },
  {
    id: 17,
    name: "Bubble Tea",
    origin: "Taiwan",
    type: "tea",
    temperature: "cold",
    caffeinePerServing: 50,
    servingSize: "500 ml",
    description:
      "Black tea with milk and giant tapioca pearls (boba) that are chewy and sweet. Invented in Taichung in the 1980s, it grew into a global phenomenon with thousands of flavor combinations.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/bubble_tea.webp",
    funFacts: [
      "Tapioca pearls are made from cassava root starch",
      "The 'bubble' originally referred to the foam from shaking, not the pearls",
      "Global boba market exceeds $3 billion USD annually",
    ],
  },
  {
    id: 18,
    name: "Yerba Mate",
    origin: "Argentina / South America",
    type: "traditional",
    temperature: "both",
    caffeinePerServing: 85,
    servingSize: "240 ml",
    description:
      "Dried leaves of the Ilex paraguariensis plant steeped in a hollowed gourd and sipped through a filtered metal straw (bombilla). Sharing mate is a profound act of friendship and community.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/yerba_mate.webp",
    funFacts: [
      "Contains theobromine and theophylline alongside caffeine",
      "Hot water must be below 80°C — boiling kills the flavor",
      "Argentina, Uruguay & Paraguay together drink ~300,000 tons per year",
    ],
  },
  {
    id: 19,
    name: "Cascara",
    origin: "Yemen / Bolivia",
    type: "traditional",
    temperature: "hot",
    caffeinePerServing: 25,
    servingSize: "250 ml",
    description:
      "Tea brewed from the dried husks of coffee cherries — the fruit that surrounds the coffee bean. Tastes like hibiscus with notes of tamarind and rose hip, nothing like coffee.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/cascara.webp",
    funFacts: [
      "Cascara means 'husk' or 'shell' in Spanish",
      "In Yemen it is called 'qishr' and spiced with ginger",
      "Banned briefly in EU as a novel food but now approved",
    ],
  },
  {
    id: 20,
    name: "Guaraná Soda",
    origin: "Brazil",
    type: "energy",
    temperature: "cold",
    caffeinePerServing: 80,
    servingSize: "350 ml",
    description:
      "A carbonated soda flavored with guaraná berries from the Amazon. The seeds contain twice the caffeine of coffee beans by weight. Antarctica Guaraná outsells Coca-Cola in many Brazilian states.",
    image:
      "/Users/minthawzin/Downloads/sea2026_showcase-main/assets/guarana_soda.jpg",
    funFacts: [
      "Guaraná seeds have ~4% caffeine vs coffee's ~2%",
      "The Sateré-Mawé people have used it medicinally for centuries",
      "Brazil produces 70% of the world's guaraná supply",
    ],
  },
];

// ─── STATE ─────────────────────────────────────────────────────────────────────

let displayedDrinks = [...drinks];

// ─── HELPERS ───────────────────────────────────────────────────────────────────

const TYPE_COLORS = {
  coffee: "#7c3a00",
  tea: "#2e6b3e",
  traditional: "#5c2d8a",
  energy: "#b22000",
};

const TEMP_ICONS = { hot: "🔥", cold: "🧊", both: "☀️❄️" };

function caffeineBarColor(mg) {
  if (mg <= 50) return "#4caf50";
  if (mg <= 100) return "#ff9800";
  if (mg <= 150) return "#ff5722";
  return "#e53935";
}

// ─── FILTER + SORT ─────────────────────────────────────────────────────────────

function getFilteredSortedDrinks() {
  const search = document.getElementById("search-input").value.toLowerCase().trim();
  const typeVal = document.getElementById("type-filter").value;
  const tempVal = document.getElementById("temp-filter").value;
  const sortVal = document.getElementById("sort-select").value;

  let result = drinks.filter((d) => {
    const matchesSearch =
      !search ||
      d.name.toLowerCase().includes(search) ||
      d.origin.toLowerCase().includes(search) ||
      d.description.toLowerCase().includes(search) ||
      d.funFacts.some((f) => f.toLowerCase().includes(search));

    const matchesType = typeVal === "all" || d.type === typeVal;
    const matchesTemp = tempVal === "all" || d.temperature === tempVal;

    return matchesSearch && matchesType && matchesTemp;
  });

  result.sort((a, b) => {
    switch (sortVal) {
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "caffeine-desc":
        return b.caffeinePerServing - a.caffeinePerServing;
      case "caffeine-asc":
        return a.caffeinePerServing - b.caffeinePerServing;
      case "origin-asc":
        return a.origin.localeCompare(b.origin);
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return result;
}

// ─── RENDER ────────────────────────────────────────────────────────────────────

function showCards() {
  const container = document.getElementById("card-container");
  const noResults = document.getElementById("no-results");
  container.innerHTML = "";

  displayedDrinks = getFilteredSortedDrinks();

  if (displayedDrinks.length === 0) {
    noResults.style.display = "flex";
  } else {
    noResults.style.display = "none";
    displayedDrinks.forEach((drink) => container.appendChild(buildCard(drink)));
  }

  updateStats();
}

function buildCard(drink) {
  const card = document.createElement("article");
  card.className = "card";

  const pct = Math.min((drink.caffeinePerServing / 220) * 100, 100).toFixed(1);
  const barColor = caffeineBarColor(drink.caffeinePerServing);
  const fallback = `https://placehold.co/400x260/${TYPE_COLORS[drink.type].replace("#", "")}/${
    drink.type === "coffee" ? "f5e6c8" : "ffffff"
  }?text=${encodeURIComponent(drink.name)}`;

  card.innerHTML = `
    <div class="card-image-wrapper">
      <img
        src="${drink.image}"
        alt="${drink.name}"
        class="card-img"
        onerror="this.src='${fallback}'"
      />
      <span class="type-badge" style="background:${TYPE_COLORS[drink.type]}">${drink.type}</span>
      <span class="temp-tag">${TEMP_ICONS[drink.temperature]}</span>
    </div>
    <div class="card-body">
      <div class="card-title-row">
        <h2 class="card-title">${drink.name}</h2>
        <span class="origin-pill">📍 ${drink.origin}</span>
      </div>
      <p class="card-desc">${drink.description}</p>

      <div class="caffeine-meter-label">
        <span>Caffeine</span>
        <span class="caffeine-mg">${drink.caffeinePerServing} mg</span>
      </div>
      <div class="caffeine-bar-track">
        <div class="caffeine-bar-fill" style="width:${pct}%; background:${barColor}"></div>
      </div>
      <p class="serving-note">per ${drink.servingSize} serving</p>

      <ul class="fun-facts">
        ${drink.funFacts.map((f) => `<li>${f}</li>`).join("")}
      </ul>
    </div>
  `;

  return card;
}

function updateStats() {
  const total = displayedDrinks.length;
  const maxCaffeine = total > 0 ? Math.max(...displayedDrinks.map((d) => d.caffeinePerServing)) : 0;
  const avgCaffeine =
    total > 0
      ? Math.round(displayedDrinks.reduce((sum, d) => sum + d.caffeinePerServing, 0) / total)
      : 0;
  const countries = new Set(displayedDrinks.map((d) => d.origin)).size;

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-max").textContent = maxCaffeine;
  document.getElementById("stat-avg").textContent = avgCaffeine;
  document.getElementById("stat-countries").textContent = countries;
}

// ─── INIT ──────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  showCards();

  document.getElementById("search-input").addEventListener("input", () => {
    const clearBtn = document.getElementById("clear-btn");
    clearBtn.style.display = document.getElementById("search-input").value ? "block" : "none";
    showCards();
  });

  document.getElementById("clear-btn").addEventListener("click", () => {
    document.getElementById("search-input").value = "";
    document.getElementById("clear-btn").style.display = "none";
    showCards();
  });

  document.getElementById("type-filter").addEventListener("change", showCards);
  document.getElementById("temp-filter").addEventListener("change", showCards);
  document.getElementById("sort-select").addEventListener("change", showCards);
});
