/* Smart Meal — content model.
   Recipes, ingredients, partners and product data for the app. */

const SOCIALS = {
  instagram: "https://instagram.com/_smartmeal_",
  email: "smartmeal04@gmail.com",
  handle: "@_smartmeal_",
  city: "Chandigarh Tricity",
};

const INGREDIENTS = [
  // Produce
  { id: "tomato", name: "Tomato", emoji: "🍅", cat: "Produce", price: 20, unit: "500 g" },
  { id: "onion", name: "Onion", emoji: "🧅", cat: "Produce", price: 25, unit: "500 g" },
  { id: "potato", name: "Potato", emoji: "🥔", cat: "Produce", price: 20, unit: "500 g" },
  { id: "spinach", name: "Spinach", emoji: "🥬", cat: "Produce", price: 25, unit: "250 g" },
  { id: "capsicum", name: "Capsicum", emoji: "🫑", cat: "Produce", price: 35, unit: "250 g" },
  { id: "carrot", name: "Carrot", emoji: "🥕", cat: "Produce", price: 20, unit: "250 g" },
  { id: "cucumber", name: "Cucumber", emoji: "🥒", cat: "Produce", price: 20, unit: "2 pcs" },
  { id: "mushroom", name: "Mushroom", emoji: "🍄", cat: "Produce", price: 45, unit: "200 g" },
  { id: "garlic", name: "Garlic", emoji: "🧄", cat: "Produce", price: 15, unit: "100 g" },
  { id: "ginger", name: "Ginger", emoji: "🫚", cat: "Produce", price: 12, unit: "100 g" },
  { id: "lemon", name: "Lemon", emoji: "🍋", cat: "Produce", price: 10, unit: "2 pcs" },
  { id: "coriander", name: "Coriander", emoji: "🌿", cat: "Produce", price: 10, unit: "1 bunch" },
  { id: "peas", name: "Green peas", emoji: "🫛", cat: "Produce", price: 30, unit: "250 g" },
  { id: "corn", name: "Sweet corn", emoji: "🌽", cat: "Produce", price: 25, unit: "1 pc" },
  { id: "banana", name: "Banana", emoji: "🍌", cat: "Produce", price: 10, unit: "2 pcs" },
  { id: "apple", name: "Apple", emoji: "🍎", cat: "Produce", price: 30, unit: "2 pcs" },
  { id: "avocado", name: "Avocado", emoji: "🥑", cat: "Produce", price: 80, unit: "1 pc" },

  // Protein
  { id: "eggs", name: "Eggs", emoji: "🥚", cat: "Protein", price: 42, unit: "6 pcs" },
  { id: "paneer", name: "Paneer", emoji: "🧀", cat: "Protein", price: 90, unit: "200 g" },
  { id: "chicken", name: "Chicken", emoji: "🍗", cat: "Protein", price: 120, unit: "250 g" },
  { id: "soya", name: "Soya chunks", emoji: "🌰", cat: "Protein", price: 40, unit: "200 g" },
  { id: "chickpeas", name: "Chickpeas", emoji: "🫘", cat: "Protein", price: 35, unit: "500 g" },
  { id: "lentils", name: "Lentils (dal)", emoji: "🍲", cat: "Protein", price: 30, unit: "500 g" },

  // Dairy & bakery
  { id: "yogurt", name: "Curd / yogurt", emoji: "🍶", cat: "Dairy", price: 35, unit: "400 g" },
  { id: "milk", name: "Milk", emoji: "🥛", cat: "Dairy", price: 28, unit: "500 ml" },
  { id: "cheese", name: "Cheese", emoji: "🧀", cat: "Dairy", price: 60, unit: "100 g" },
  { id: "butter", name: "Butter", emoji: "🧈", cat: "Dairy", price: 45, unit: "100 g" },
  { id: "bread", name: "Bread", emoji: "🍞", cat: "Dairy", price: 40, unit: "1 loaf" },

  // Staples
  { id: "rice", name: "Rice", emoji: "🍚", cat: "Staples", price: 55, unit: "1 kg" },
  { id: "pasta", name: "Pasta", emoji: "🍝", cat: "Staples", price: 45, unit: "500 g" },
  { id: "noodles", name: "Noodles", emoji: "🍜", cat: "Staples", price: 35, unit: "400 g" },
  { id: "oats", name: "Oats", emoji: "🥣", cat: "Staples", price: 40, unit: "500 g" },
  { id: "peanut", name: "Peanut butter", emoji: "🥜", cat: "Staples", price: 120, unit: "340 g" },
  { id: "honey", name: "Honey", emoji: "🍯", cat: "Staples", price: 90, unit: "250 g" },
  { id: "flour", name: "Flour", emoji: "🌾", cat: "Staples", price: 35, unit: "1 kg" },

  // Spice & oil
  { id: "oil", name: "Cooking oil", emoji: "🫗", cat: "Spice & oil", price: 60, unit: "500 ml" },
  { id: "salt", name: "Salt", emoji: "🧂", cat: "Spice & oil", price: 15, unit: "1 kg" },
  { id: "turmeric", name: "Turmeric", emoji: "🟡", cat: "Spice & oil", price: 20, unit: "100 g" },
  { id: "chili", name: "Chilli powder", emoji: "🌶️", cat: "Spice & oil", price: 25, unit: "100 g" },
  { id: "cumin", name: "Cumin", emoji: "🪴", cat: "Spice & oil", price: 30, unit: "100 g" },
  { id: "sugar", name: "Sugar", emoji: "🍬", cat: "Spice & oil", price: 25, unit: "500 g" },
];

const ING_CATS = ["Produce", "Protein", "Dairy", "Staples", "Spice & oil"];

/* Allergen flags used by every recipe card and the recipe sheet. */
const ALLERGEN_MAP = {
  milk: "Dairy", yogurt: "Dairy", cheese: "Dairy", butter: "Dairy", paneer: "Dairy",
  bread: "Gluten", pasta: "Gluten", noodles: "Gluten", flour: "Gluten",
  peanut: "Peanuts", eggs: "Eggs", soya: "Soy", chicken: "Meat",
};
const ALLERGEN_ORDER = ["Dairy", "Gluten", "Peanuts", "Eggs", "Soy", "Meat"];

/* The allergy checklist shown in onboarding and the profile sheet. */
const ALLERGEN_CHOICES = [
  { id: "Dairy", emoji: "🥛", hint: "milk, curd, paneer, cheese, butter" },
  { id: "Gluten", emoji: "🌾", hint: "bread, pasta, noodles, flour" },
  { id: "Peanuts", emoji: "🥜", hint: "peanut butter, roasted peanuts" },
  { id: "Eggs", emoji: "🥚", hint: "omelettes, bakes, fried rice" },
  { id: "Soy", emoji: "🌱", hint: "soya chunks, soy sauce" },
  { id: "Meat", emoji: "🍗", hint: "chicken and other meat" },
];

/* Demo shelf recognition results for the food scanner. */
const SCAN_SAMPLES = [
  {
    id: "shelf",
    label: "Fridge shelf",
    note: "Produce + dairy",
    items: [
      { id: "tomato", qty: 3, confidence: 97 },
      { id: "onion", qty: 2, confidence: 94 },
      { id: "spinach", qty: 1, confidence: 91 },
      { id: "paneer", qty: 1, confidence: 88 },
      { id: "yogurt", qty: 1, confidence: 86 },
      { id: "lemon", qty: 2, confidence: 82 },
    ],
  },
  {
    id: "packet",
    label: "Packet shelf",
    note: "Staples + protein",
    items: [
      { id: "pasta", qty: 1, confidence: 96 },
      { id: "oats", qty: 1, confidence: 94 },
      { id: "eggs", qty: 1, confidence: 93 },
      { id: "milk", qty: 1, confidence: 90 },
      { id: "chickpeas", qty: 1, confidence: 84 },
    ],
  },
];

const BARCODE_PRODUCTS = {
  "8901234567890": { id: "paneer", name: "Paneer", detail: "200 g pack", qty: 1, confidence: 99 },
  "8901234567891": { id: "milk", name: "Milk", detail: "500 ml pouch", qty: 1, confidence: 98 },
  "8901234567892": { id: "oats", name: "Oats", detail: "500 g pouch", qty: 1, confidence: 97 },
  "8901234567893": { id: "bread", name: "Bread", detail: "1 loaf", qty: 1, confidence: 96 },
  "8901234567894": { id: "eggs", name: "Eggs", detail: "6 pc tray", qty: 1, confidence: 99 },
};

const UPI_APPS = [
  { id: "gpay", name: "Google Pay", short: "G", tone: "blue" },
  { id: "phonepe", name: "PhonePe", short: "P", tone: "violet" },
  { id: "paytm", name: "Paytm", short: "₹", tone: "sky" },
];
const BANKS = ["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Punjab National Bank", "Kotak Mahindra Bank"];

const PARTNER_MAP = {
  GroceryGo: ["rice", "pasta", "noodles", "oats", "bread", "milk", "yogurt", "cheese", "butter", "paneer", "eggs", "chicken", "soya", "chickpeas", "lentils", "peanut", "honey", "flour", "oil", "salt", "turmeric", "chili", "cumin", "sugar", "sugar"],
  VeggieDirect: ["tomato", "onion", "potato", "spinach", "capsicum", "carrot", "cucumber", "mushroom", "garlic", "ginger", "lemon", "coriander", "peas", "corn", "banana", "apple", "avocado"],
};

/* tone: two gradient stops + a soft ink colour for the art block */
const RECIPES = [
  {
    id: "paneer-bowl", name: "Paneer Bhurji Bowl", emoji: "🍛", tone: ["#E7C98B", "#C98A3F"],
    blurb: "Spiced paneer crumble over rice with a cool curd finish.",
    cuisine: "North Indian", minutes: 15, cost: 70, kcal: 520, protein: 28, carbs: 52, fat: 20,
    diet: ["veg", "high-protein"], rating: 4.7, sponsor: "GroceryGo",
    ingredients: [
      { id: "paneer", qty: "100 g" }, { id: "rice", qty: "1 cup cooked" }, { id: "tomato", qty: "1" },
      { id: "onion", qty: "1" }, { id: "yogurt", qty: "2 tbsp" }, { id: "cumin", qty: "1 tsp" },
      { id: "chili", qty: "1 tsp" }, { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Wash your hands and get a plate, a bowl and a frying pan ready. Chefs call this 'mise en place' — it just means having everything nearby before you start.",
      "Crumble the paneer with clean fingers into small bits, like soft breadcrumbs. Put it in a bowl and try not to eat it all.",
      "Chop the onion and tomato into small pieces. If you're little, ask a grown-up to help with the sharp knife.",
      "Put the pan on medium heat and add 1 tsp oil. When it shines, add the cumin seeds. Wait for them to go pop-pop — about 20 seconds.",
      "Add the onion and stir for 2 minutes. It should turn soft and see-through, not brown. That means it's ready.",
      "Add the tomato, chilli and a pinch of salt. Mash and stir for 3–4 minutes until it turns into a soft, saucy mush.",
      "Add the crumbled paneer and stir for just 2 minutes. Paneer gets hard if you cook it too long, so don't walk away!",
      "Switch off the stove. Spoon the bhurji over warm rice and add a spoon of cool curd on top. Curd cools the spicy bits — now enjoy!",
    ],
    tip: "No paneer? Use the same masala with two scrambled eggs.",
  },
  {
    id: "veg-pasta", name: "One-Pan Veggie Pasta", emoji: "🍝", tone: ["#E9B7A0", "#C4623F"],
    blurb: "Tomato, capsicum and cheese in a single pan. One pot to wash.",
    cuisine: "Italian-ish", minutes: 15, cost: 55, kcal: 480, protein: 16, carbs: 68, fat: 14,
    diet: ["veg"], rating: 4.5,
    ingredients: [
      { id: "pasta", qty: "100 g" }, { id: "tomato", qty: "2" }, { id: "onion", qty: "1" },
      { id: "capsicum", qty: "1" }, { id: "cheese", qty: "30 g" }, { id: "garlic", qty: "2 cloves" },
      { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Fill a pan with water, add a big pinch of salt and wait for a rolling boil — that means bubbles dancing everywhere.",
      "Add the pasta and cook for 8–9 minutes, stirring once so it doesn't stick together. Before draining, save ½ cup of the cloudy pasta water — it's liquid gold for the sauce.",
      "While the pasta boils, chop the garlic, onion, capsicum and tomatoes into small pieces. Small pieces cook faster.",
      "Put another pan on medium heat with the oil. Add the garlic and stir for 30 seconds until it smells amazing.",
      "Add the onion and capsicum. Cook for 3 minutes until they are soft with a little golden colour.",
      "Add the tomatoes and a splash of the saved pasta water. Simmer for 4 minutes, mashing the tomatoes with the back of your spoon.",
      "Tip in the drained pasta and the cheese. Toss until the cheese melts and every piece looks shiny and happy.",
      "Sprinkle a pinch of salt and pepper. Serve hot — one pot, one plate, one very happy tummy!",
    ],
    tip: "A spoon of curd stirred at the end makes it creamy without cream.",
  },
  {
    id: "egg-fried-rice", name: "Egg Fried Rice", emoji: "🍚", tone: ["#D9DFAF", "#7E9A4E"],
    blurb: "Leftover rice, two eggs, whatever vegetables are hiding.",
    cuisine: "Indo-Chinese", minutes: 12, cost: 40, kcal: 430, protein: 18, carbs: 58, fat: 12,
    diet: ["veg", "high-protein"], rating: 4.6,
    ingredients: [
      { id: "rice", qty: "1 cup cooked" }, { id: "eggs", qty: "2" }, { id: "peas", qty: "50 g" },
      { id: "carrot", qty: "1" }, { id: "onion", qty: "1" }, { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Crack the 2 eggs into a bowl and beat with a fork until the yellow and white become one colour. Add a tiny pinch of salt.",
      "Dice the carrot and onion into tiny pieces — small pieces cook fast and fit perfectly on a spoon.",
      "Heat the oil in a pan on medium-high heat. Pour in the eggs and stir gently until they are just set, then slide them onto a plate.",
      "Add the onion, carrot and peas to the same pan. Stir for 2 minutes — they will start to smell sweet.",
      "Add the cooked rice. Break up any lumps with the back of your spoon.",
      "Toss everything for 3 minutes on high heat. Listen to the sizzle — that's the rice getting a little crispy and delicious.",
      "Return the eggs to the pan, sprinkle in some salt and mix well.",
      "Serve hot with fresh coriander on top if you have some. Leftover rice never tasted so good!",
    ],
    tip: "Cold day-old rice fries better than fresh rice.",
  },
  {
    id: "chana-chaat", name: "Chana Chaat", emoji: "🥗", tone: ["#D8E3B8", "#8FA85D"],
    blurb: "Ten minutes, no cooking. The hostel-shelf classic.",
    cuisine: "Street food", minutes: 10, cost: 35, kcal: 310, protein: 15, carbs: 42, fat: 8,
    diet: ["vegan", "high-protein", "gluten-free"], rating: 4.8,
    ingredients: [
      { id: "chickpeas", qty: "1 cup boiled" }, { id: "onion", qty: "1" }, { id: "tomato", qty: "1" },
      { id: "lemon", qty: "1" }, { id: "coriander", qty: "handful" }, { id: "chili", qty: "1 tsp" },
    ],
    steps: [
      "Wash your hands and open the chickpeas. Pour them into a strainer and rinse under water until they look clean.",
      "Shake the strainer well so no extra water stays. Put the chickpeas into a big bowl.",
      "Chop the onion and tomato into tiny pieces, and chop the coriander leaves too.",
      "Squeeze the lemon over the chickpeas — catch any seeds with your fingers.",
      "Add the onion, tomato, coriander, chilli and a small pinch of salt.",
      "Mix with a spoon from the bottom up so every chickpea gets coated.",
      "Wait 5 minutes. The lemon will soak into the chickpeas and wake up all the flavours.",
      "Taste it! Too sour? Add a pinch of salt. Too spicy? Add more tomato. Serve in bowls and share with a friend.",
    ],
    tip: "Add a spoon of curd to make it a full meal.",
  },
  {
    id: "banana-oats", name: "Banana Oat Pancakes", emoji: "🥞", tone: ["#F0D9A8", "#C89B52"],
    blurb: "Three-ingredient breakfast that tastes like a weekend.",
    cuisine: "Breakfast", minutes: 12, cost: 30, kcal: 360, protein: 14, carbs: 55, fat: 9,
    diet: ["veg"], rating: 4.4,
    ingredients: [
      { id: "oats", qty: "50 g" }, { id: "banana", qty: "1" }, { id: "eggs", qty: "1" },
      { id: "milk", qty: "100 ml" }, { id: "honey", qty: "1 tsp" },
    ],
    steps: [
      "Peel the banana and break it into pieces in a mixer or a deep bowl.",
      "Add the oats, egg, milk and honey to the banana.",
      "Blend for 20 seconds until it looks like a thick milkshake with tiny oat dots. No mixer? Mash the banana first, then stir everything with a fork.",
      "Wait 3 minutes. The oats drink up the milk and the batter becomes thick and creamy.",
      "Put a flat pan on medium-low heat and brush it with a tiny bit of oil.",
      "Pour in a small cup of batter. Cook for 2 minutes — tiny bubbles will appear on top — then flip with a flat spoon.",
      "Cook the other side for 2 minutes until golden brown. Repeat with the rest of the batter.",
      "Stack them up, drizzle honey on top and add banana slices. Breakfast is served!",
    ],
    tip: "No blender? Mash the banana well and stir in powdered oats.",
  },
  {
    id: "spinach-dal", name: "Spinach Dal", emoji: "🍲", tone: ["#CFE0C3", "#5E8B5A"],
    blurb: "One pressure cooker, six ingredients, dinner for two.",
    cuisine: "Home food", minutes: 18, cost: 35, kcal: 380, protein: 18, carbs: 54, fat: 9,
    diet: ["vegan", "gluten-free"], rating: 4.6,
    ingredients: [
      { id: "lentils", qty: "100 g" }, { id: "spinach", qty: "100 g" }, { id: "tomato", qty: "1" },
      { id: "garlic", qty: "3 cloves" }, { id: "turmeric", qty: "1 tsp" }, { id: "cumin", qty: "1 tsp" },
    ],
    steps: [
      "Rinse the lentils in water 2–3 times until the water looks less cloudy, and pick out any little stones.",
      "Put the lentils in a pressure cooker with turmeric, chopped tomato and 2 cups of water. No cooker? Use a normal pot with a lid.",
      "Cook for 3 whistles in a cooker, or 15 minutes on a low fire with the lid on, until the lentils are soft and mushy.",
      "Wash and chop the spinach finely. Ask a grown-up for help with the knife.",
      "Stir the spinach into the hot dal and cook for 2 more minutes — the leaves wilt and turn bright green.",
      "In a small pan, heat a teaspoon of oil. Add cumin seeds and chopped garlic, and fry until they smell nutty and turn golden.",
      "Pour this sizzling oil over the dal and mix. That sizzle is called a tadka — it's the secret of Indian cooking.",
      "Add a squeeze of lemon and a pinch of salt. Serve with rice or roti. Strong bones and a full tummy!",
    ],
    tip: "A squeeze of lemon at the end lifts the whole bowl.",
  },
  {
    id: "soya-chilli", name: "Soya Chilli", emoji: "🥘", tone: ["#E3B9A8", "#B05B3C"],
    blurb: "The cheapest high-protein dinner in the building.",
    cuisine: "Indo-Chinese", minutes: 16, cost: 45, kcal: 400, protein: 26, carbs: 38, fat: 14,
    diet: ["vegan", "high-protein"], rating: 4.3,
    ingredients: [
      { id: "soya", qty: "60 g" }, { id: "capsicum", qty: "1" }, { id: "onion", qty: "1" },
      { id: "tomato", qty: "2" }, { id: "garlic", qty: "2 cloves" }, { id: "chili", qty: "1 tsp" },
      { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Boil 2 cups of water with a pinch of salt. Add the soya chunks and boil for 5 minutes — they will puff up like little sponges.",
      "Drain the soya in a strainer and run cold water over it. Press each chunk gently between your palms to squeeze out the water.",
      "Chop the capsicum, onion and garlic into small pieces.",
      "Heat the oil in a pan on high heat. Add the garlic and stir for 20 seconds until it smells strong and tasty.",
      "Add the onion and capsicum and stir-fry for 2–3 minutes — they should stay a little crunchy, not soft.",
      "Add the tomatoes, chilli and a splash of water. Mash and cook for 3 minutes until it becomes a thick sauce.",
      "Add the squeezed soya chunks and mix so every piece gets covered in sauce. Simmer for 3 minutes.",
      "Taste and add salt. Serve hot with rice — it tastes like a restaurant dish made at home!",
    ],
    tip: "Squeezing the water out is the whole trick — otherwise it stays bland.",
  },
  {
    id: "curd-rice", name: "Curd Rice", emoji: "🍚", tone: ["#E6E6D3", "#9AA88A"],
    blurb: "Cool, soft and ready before your rice finishes cooling.",
    cuisine: "South Indian", minutes: 10, cost: 30, kcal: 340, protein: 12, carbs: 50, fat: 9,
    diet: ["veg", "gluten-free"], rating: 4.2,
    ingredients: [
      { id: "rice", qty: "1 cup cooked" }, { id: "yogurt", qty: "150 g" }, { id: "cucumber", qty: "1" },
      { id: "coriander", qty: "handful" }, { id: "cumin", qty: "1 tsp" },
    ],
    steps: [
      "Put the warm rice in a big bowl. If it just came out of the cooker, wait 5 minutes so it cools down a little.",
      "Add a pinch of salt and mash the rice slightly with the back of a spoon — it should still have some soft lumps.",
      "Add the curd when the rice is warm, not hot. If the rice is too hot, the curd can split and turn watery.",
      "Mix well until every grain of rice wears a white curd coat.",
      "Peel the cucumber and grate it. Squeeze out the extra water with your hands, then add it to the rice.",
      "Chop the coriander and add it in — it smells fresh and green.",
      "For the tadka: heat a tiny spoon of oil in a small pan, add cumin seeds and wait for them to crackle.",
      "Pour the tadka over the curd rice. Serve cool — it's perfect for a hot day or a tired tummy!",
    ],
    tip: "Great for a bad stomach or a 40°C day.",
  },
  {
    id: "pb-toast", name: "Peanut Butter Toast", emoji: "🍞", tone: ["#EBD3A6", "#B98C4D"],
    blurb: "Five minutes between lectures, still 11 g of protein.",
    cuisine: "Breakfast", minutes: 5, cost: 25, kcal: 290, protein: 11, carbs: 32, fat: 13,
    diet: ["vegan"], rating: 4.1,
    ingredients: [
      { id: "bread", qty: "2 slices" }, { id: "peanut", qty: "2 tbsp" }, { id: "banana", qty: "1" },
      { id: "honey", qty: "1 tsp" },
    ],
    steps: [
      "Put the bread slices in a toaster or on a hot pan until they are golden and hold their shape. Nobody likes floppy toast!",
      "While the bread toasts, peel the banana and slice it into thin round coins.",
      "Spread the peanut butter over the toast from edge to edge — all the way to the corners.",
      "Lay the banana coins on top in a neat row. Make a smiley face if you're feeling silly.",
      "Drizzle a tiny bit of honey over the top. Honey is strong, so a little goes a long way.",
      "Add a tiny pinch of salt on top — it makes the peanut butter taste even more peanutty.",
      "Eat straight away! Peanut butter toast waits for no one.",
    ],
    tip: "A pinch of salt on top makes the peanut taste louder.",
  },
  {
    id: "aloo-toast", name: "Masala Aloo Toast", emoji: "🥔", tone: ["#E8CE9C", "#A97C45"],
    blurb: "A paratha filling, but on bread. Zero rolling.",
    cuisine: "Home hack", minutes: 12, cost: 30, kcal: 350, protein: 9, carbs: 52, fat: 11,
    diet: ["vegan"], rating: 4.3,
    ingredients: [
      { id: "potato", qty: "2" }, { id: "bread", qty: "2 slices" }, { id: "onion", qty: "1" },
      { id: "chili", qty: "1 tsp" }, { id: "turmeric", qty: "1 tsp" }, { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Peel the potatoes and cut them into big pieces. Boil or microwave them for 4–5 minutes until a fork slides in easily.",
      "Mash the potatoes with the back of a spoon or fork. Small lumps are fine.",
      "Chop the onion into very small pieces.",
      "Mix the onion, chilli powder, turmeric and a pinch of salt into the mashed potato.",
      "Taste a tiny bit. Too plain? Add a little more salt.",
      "Spread the potato mixture thickly on the bread slices, like you're painting a wall.",
      "Heat a little oil in a pan and toast the bread, potato side down first, for 2–3 minutes until golden and crisp.",
      "Flip and toast the other side for 1 minute. Serve hot — the crispy bits are the best part!",
    ],
    tip: "Add a slice of cheese inside for a hostel grilled sandwich.",
  },
  {
    id: "tomato-noodles", name: "Tomato Garlic Noodles", emoji: "🍜", tone: ["#E7B7A4", "#C2603F"],
    blurb: "The 2 a.m. classic, upgraded with real garlic.",
    cuisine: "Late night", minutes: 12, cost: 40, kcal: 420, protein: 12, carbs: 62, fat: 13,
    diet: ["vegan"], rating: 4.4,
    ingredients: [
      { id: "noodles", qty: "100 g" }, { id: "tomato", qty: "2" }, { id: "garlic", qty: "3 cloves" },
      { id: "onion", qty: "1" }, { id: "chili", qty: "1 tsp" }, { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Boil the noodles in water with a pinch of salt for the time written on the packet. Save one cup of the noodle water before draining.",
      "While the noodles cook, chop the garlic into tiny bits, and the onion and tomatoes into small pieces.",
      "Heat the oil in a pan. Add the garlic and stir for 20 seconds until it smells strong and delicious.",
      "Add the onion and cook for 2 minutes until soft and shiny.",
      "Add the tomatoes, chilli powder and a pinch of salt. Cook for 4 minutes, mashing the tomatoes into a thick red sauce.",
      "Add the noodles and a splash of the saved noodle water. Toss with tongs or two forks so every noodle gets coated.",
      "Cook for 1 minute more so the sauce hugs the noodles.",
      "Serve hot. Want extra protein? Crack an egg into the pan and stir it in at the end!",
    ],
    tip: "An egg dropped in at the end adds 6 g protein for Rs 7.",
  },
  {
    id: "chicken-stirfry", name: "Chicken Stir-fry", emoji: "🍗", tone: ["#D8C0A0", "#8E5A37"],
    blurb: "High-protein, one pan, done before the rice cools.",
    cuisine: "Weeknight", minutes: 16, cost: 85, kcal: 540, protein: 38, carbs: 48, fat: 18,
    diet: ["high-protein", "gluten-free"], rating: 4.7,
    ingredients: [
      { id: "chicken", qty: "150 g" }, { id: "capsicum", qty: "1" }, { id: "onion", qty: "1" },
      { id: "rice", qty: "1 cup cooked" }, { id: "garlic", qty: "2 cloves" }, { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Wash the chicken and cut it into small pieces about the size of your thumb. Smaller pieces cook faster and stay juicy.",
      "Put the chicken in a bowl and add a pinch of salt and chilli powder. Mix with clean hands.",
      "Heat the oil in a pan on high heat. Add the chicken in one layer and leave it for 2 minutes — don't touch it!",
      "Turn the pieces and cook for 2 more minutes until they are golden and cooked all the way through. Cut one piece open to check — there should be no pink inside.",
      "Move the chicken to a plate. Add the garlic, onion and capsicum to the same pan and stir-fry for 3 minutes.",
      "Return the chicken to the pan. Add the cooked rice and toss for 2 minutes so everything gets warm and mixed.",
      "Taste and add a pinch of salt if needed.",
      "Serve hot. Cooking chicken properly is important — if in doubt, cook it 1 minute longer.",
    ],
    tip: "Vegetarian? Soya chunks or paneer work in the same pan.",
  },
  {
    id: "mushroom-omelette", name: "Mushroom Cheese Omelette", emoji: "🍳", tone: ["#EAD3A9", "#B08A4F"],
    blurb: "A three-egg omelette that eats like a proper dinner.",
    cuisine: "Breakfast-for-dinner", minutes: 10, cost: 50, kcal: 330, protein: 22, carbs: 8, fat: 24,
    diet: ["veg", "high-protein", "gluten-free"], rating: 4.5,
    ingredients: [
      { id: "eggs", qty: "3" }, { id: "mushroom", qty: "50 g" }, { id: "cheese", qty: "30 g" },
      { id: "butter", qty: "1 tsp" }, { id: "coriander", qty: "handful" },
    ],
    steps: [
      "Wipe the mushrooms clean with a damp cloth and slice them thin.",
      "Melt the butter in a pan on medium heat. Add the mushrooms and cook for 3–4 minutes until they turn golden and give up their water.",
      "Crack the eggs into a bowl. Add a pinch of salt and beat well with a fork.",
      "Pour the eggs over the mushrooms in the pan. Turn the heat to low.",
      "Wait 2–3 minutes. The edges will set first and the middle will still look a little soft.",
      "Sprinkle the cheese and chopped coriander over one half of the omelette.",
      "Fold the other half over the filling with a flat spoon. Cook for 30 seconds more.",
      "Slide it onto a plate, wait 1 minute and eat! Low heat is the secret to a soft, fluffy omelette.",
    ],
    tip: "Low heat is what makes it soft instead of rubbery.",
  },
  {
    id: "lemon-rice", name: "Lemon Rice", emoji: "🍋", tone: ["#EFE0A6", "#C0A33F"],
    blurb: "Bright, cheap and uses rice you already cooked.",
    cuisine: "South Indian", minutes: 10, cost: 30, kcal: 390, protein: 9, carbs: 60, fat: 12,
    diet: ["vegan", "gluten-free"], rating: 4.2,
    ingredients: [
      { id: "rice", qty: "1 cup cooked" }, { id: "lemon", qty: "1" }, { id: "peas", qty: "50 g" },
      { id: "cumin", qty: "1 tsp" }, { id: "oil", qty: "1 tsp" },
    ],
    steps: [
      "Warm the cooked rice in a pan for 1 minute, breaking up any lumps. Keep it loose, not mashed.",
      "Heat the oil in a small pan. Add the cumin seeds and wait until they crackle — about 20 seconds.",
      "Add the peas and cook for 2 minutes until they are soft and bright green.",
      "Switch off the stove. Squeeze the lemon juice into the pan. Lemon added off the heat keeps its fresh taste.",
      "Add a pinch of salt and stir.",
      "Pour the lemon mixture over the rice.",
      "Mix gently from the bottom with a fork — don't mash the rice.",
      "Rest for 2 minutes so the lemon soaks in, then taste. Too sour? Add a little salt. Add peanuts for crunch if you have them!",
    ],
    tip: "Add peanuts if you have them — texture makes it a meal.",
  },
];

const PRODUCT_FEATURES = [
  { icon: "camera", title: "Fridge scanner", desc: "Photograph a shelf, upload a picture or scan a barcode. Six ingredients become a full pantry in seconds.", tag: "PHOTO · BARCODE · CONFIRM" },
  { icon: "flame", title: "15-minute recipe rescue", desc: "Recipes ranked by what you already own, your diet, budget and the time you actually have.", tag: "MATCH · TIME · BUDGET" },
  { icon: "activity", title: "Nutrition for hostel life", desc: "Macros, calorie targets and a weekly note that turns a plate of rice into a balanced meal.", tag: "MACROS · GOALS · INSIGHTS" },
  { icon: "bag", title: "One-tap partner basket", desc: "Missing two things? Smart Meal routes only those to GroceryGo or VeggieDirect in one delivery.", tag: "BASKET · DELIVERY · AFFILIATE" },
  { icon: "users", title: "Community & streaks", desc: "A 500-person kitchen inner circle with seven-day challenges, leaderboards and real fridge wins.", tag: "CHALLENGE · FEED · REWARDS" },
  { icon: "spark", title: "Smart Meal Pro", desc: "Unlimited rescues, full nutrition insights, free partner delivery and support in under 45 minutes.", tag: "RS 99 · CANCEL ANYTIME" },
];

const BRAND_PROMISES = [
  { title: "Cook first", body: "Every screen starts from what is already in your kitchen — not what you need to buy." },
  { title: "Fifteen minutes, honestly", body: "Recipes are capped at six steps and fifteen minutes, tested on a single hostel hot plate." },
  { title: "Student budget", body: "Median cost per serving stays under Rs 80, with the missing-bit basket kept deliberately small." },
];

const TEAM = [
  { name: "Ramandeep Kaur", role: "Founder & CEO", owns: "Strategy · finance · partnerships",
    bio: "Started Smart Meal after a semester of Rs 250 dinners that still left her hungry. Sets the roadmap and keeps the numbers honest.", tag: "ACTUAL" },
  { name: "Sakshi Bhatia", role: "Operations", owns: "Support · SOPs · vendors",
    bio: "Runs the support desk and the vendor playbook, so a recipe question gets answered while the craving is still real.", tag: "ACTUAL" },
  { name: "Prabhnoor Kaur", role: "Product & Technology", owns: "App · scanner · matching",
    bio: "Builds the fridge scanner, the recipe matching and the app itself. Believes the demo should be the product.", tag: "ACTUAL" },
  { name: "Anantbir Kaur", role: "Content & Quality", owns: "Recipes · community · QA",
    bio: "Tests every recipe on a single hostel hot plate and writes steps a first-time cook cannot get lost in.", tag: "ACTUAL" },
  { name: "Payal Saini", role: "Growth", owns: "Campuses · partners · campaigns",
    bio: "Gets Smart Meal into common rooms and campus groups, one QR code and one free recipe at a time.", tag: "ACTUAL" },
  { name: "Interns ×2", role: "Support & Content", owns: "First response · shoots · edits", tag: "SIMULATED" },
  { name: "Ambassadors ×6", role: "Campus", owns: "QR activations · feedback", tag: "SIMULATED" },
];

const QUALITY_STANDARDS = [
  { id: "allergen", icon: "⚠️", name: "Allergen safety", value: "100% flagged", note: "Every recipe, every query" },
  { id: "response", icon: "⚡", name: "First response", value: "< 60 minutes", note: "9am–9pm support" },
  { id: "relevance", icon: "🎯", name: "Recipe relevance", value: "≥ 85% match", note: "Based on fridge + taste" },
  { id: "nutrition", icon: "🔬", name: "Nutrition accuracy", value: "± 5% (IFCT)", note: "One verified database" },
  { id: "closure", icon: "✅", name: "Complaint closure", value: "< 24 hours", note: "P1 issues within 4h" },
  { id: "uptime", icon: "📱", name: "App reliability", value: "99.5% crash-free", note: "Weekly tech review" },
];

const QUALITY_CHECKS = [
  { id: 1, label: "Allergen flag confirmed", method: "Recipe QA · daily", owner: "Anantbir", default: true },
  { id: 2, label: "Ingredient match ≥ 2 items", method: "Auto-check · per query", owner: "Prabhnoor", default: true },
  { id: 3, label: "Nutrition verified", method: "IFCT / USDA · weekly", owner: "Anantbir", default: false },
  { id: 4, label: "Steps ≤ 6, time ≤ 15 min", method: "Content · per recipe", owner: "Anantbir", default: true },
  { id: 5, label: "Tone and language check", method: "Content lead · weekly", owner: "Anantbir", default: true },
  { id: 6, label: "First response < 60 min", method: "Support · daily", owner: "Sakshi", default: false },
  { id: 7, label: "Complaint logged with P-level", method: "Support · per issue", owner: "Sakshi", default: true },
  { id: 8, label: "Crash-free ≥ 99.5%", method: "Tech · weekly", owner: "Prabhnoor", default: true },
  { id: 9, label: "Partner stock synced", method: "Growth · weekly", owner: "Payal", default: false },
  { id: 10, label: "Feedback reviewed", method: "Ops · every Friday", owner: "Sakshi", default: false },
];

const ISSUE_STAGES = ["Identify", "Record", "Prioritise", "Correct", "Verify", "Close"];

const ISSUE_SEED = [
  { id: "ISS-041", title: "Allergen mismatch on free-text input", root: "No structured allergen confirmation", priority: "P1", stage: 3, owner: "Anantbir", age: "2d" },
  { id: "ISS-040", title: "Slow replies during 8–10 pm peak", root: "Two people cover a 12-hour window", priority: "P2", stage: 4, owner: "Sakshi", age: "3d" },
  { id: "ISS-038", title: "Scanner misreads in low light", root: "No retry guidance or fallback", priority: "P2", stage: 2, owner: "Prabhnoor", age: "5d" },
  { id: "ISS-036", title: "Partner stock sync is manual", root: "No stock API from partners yet", priority: "P3", stage: 1, owner: "Payal", age: "6d" },
];

const FEEDBACK_SEED = [
  { id: "FB-208", author: "Ananya", channel: "In-app", text: "The recipe asked for avocado — too expensive for a hostel budget.", age: "2d", opened: false },
  { id: "FB-207", author: "Rohit", channel: "WhatsApp", text: "Scanner didn't read the dal packet in low light.", age: "3d", opened: false },
  { id: "FB-205", author: "Simran", channel: "Form", text: "Nutrition says 20 g protein but I used 100 g paneer. Which is right?", age: "4d", opened: false },
  { id: "FB-203", author: "Karan", channel: "WhatsApp", text: "Support took four hours to reply at dinner time.", age: "5d", opened: true },
  { id: "FB-201", author: "Meera", channel: "In-app", text: "Loved the 5-ingredient filter. Please keep it.", age: "6d", opened: false },
];

const PARTNER_MATRIX = [
  { name: "GroceryGo", category: "Quick commerce", reach: "8k", revenue: "High", effort: "Low", score: 4.6, focus: "affiliate basket" },
  { name: "VeggieDirect", category: "Fresh produce", reach: "3k", revenue: "Medium", effort: "Medium", score: 4.1, focus: "ingredient bundles" },
  { name: "SmartDorm PG", category: "Student housing", reach: "1.2k", revenue: "Medium", effort: "Low", score: 4.4, focus: "QR distribution" },
  { name: "CampusBites", category: "Meal kits", reach: "2k", revenue: "Medium", effort: "Medium", score: 3.7, focus: "kit bundles" },
  { name: "HealthHub", category: "Fitness", reach: "1.5k", revenue: "Low", effort: "Low", score: 3.4, focus: "nutrition challenge" },
  { name: "College clubs", category: "Campus events", reach: "5k", revenue: "Low", effort: "Low", score: 4.0, focus: "event activations" },
];

const OUTREACH_STATUSES = ["Intro call", "Meeting done", "Proposal sent", "LOI signed", "Partner live"];

const OUTREACH_SEED = [
  { id: "P-01", partner: "GroceryGo", category: "Quick commerce", contact: "Ops head", date: "02 Dec", status: "Meeting done", next: "Send terms" },
  { id: "P-02", partner: "VeggieDirect", category: "Fresh produce", contact: "Founder", date: "04 Dec", status: "Proposal sent", next: "Follow up" },
  { id: "P-03", partner: "SmartDorm", category: "Student housing", contact: "Manager", date: "05 Dec", status: "LOI signed", next: "Install posters" },
  { id: "P-04", partner: "CampusBites", category: "Meal kits", contact: "Partners", date: "06 Dec", status: "Awaiting reply", next: "Follow up" },
  { id: "P-05", partner: "HealthHub", category: "Fitness", contact: "Marketing", date: "07 Dec", status: "Intro call", next: "Share deck" },
];

const METRIC_SEED = {
  capacity: 45, peak: 41, response: 220, rework: 7, repeat: 12, beta: 250,
  wau: 18, revenue: 9200, csat: 4.1, readiness: 2.7, partners: 3, proSubs: 34,
};

const READINESS = [
  { label: "Financial resources", value: 2.5 },
  { label: "Human resources", value: 2.8 },
  { label: "Operational capacity", value: 2.4 },
  { label: "Technology readiness", value: 3.5 },
  { label: "Customer handling", value: 2.6 },
  { label: "Quality assurance", value: 2.2 },
];

const GROWTH_FUNNEL = [
  { label: "Poster scans", value: "1,240", target: "1,500 / month", pct: 83, note: "UTM QR · 3 campuses" },
  { label: "Bot starts", value: "412", target: "12% scan → start", pct: 33, note: "33% of all scans" },
  { label: "Paid conversions", value: "40", target: "20% of 200 users", pct: 20, note: "40 Pro subscriptions" },
  { label: "Affiliate click-through", value: "18.5%", target: "18.5% target", pct: 100, note: "CampusBites basket links" },
  { label: "Scan accuracy", value: "95%", target: "95% accuracy", pct: 95, note: "Corrected after user check" },
  { label: "Recipe latency", value: "48s", target: "< 60 seconds", pct: 80, note: "Photo to recipe, median" },
];

const GOALS = [
  { id: "response", label: "First response", base: 220, target: 45, unit: "min", deadline: "Day 30", metric: "response", lower: true },
  { id: "capacity", label: "Capacity", base: 45, target: 75, unit: "queries/day", deadline: "Day 60", metric: "capacity" },
  { id: "beta", label: "Beta users", base: 250, target: 450, unit: "users", deadline: "Day 60", metric: "beta" },
  { id: "repeat", label: "Repeat rate", base: 12, target: 25, unit: "%", deadline: "Day 90", metric: "repeat" },
  { id: "revenue", label: "Monthly revenue", base: 9200, target: 28000, unit: "Rs", deadline: "Day 90", metric: "revenue" },
];

const ROADMAP = [
  { name: "Support & SOP", owner: "Sakshi", start: 1, end: 4, sub: "auto-ack · shifts · templates", color: "green" },
  { name: "Automation", owner: "Prabhnoor", start: 2, end: 8, sub: "prompt library · cached recipes", color: "mid" },
  { name: "Quality system", owner: "Anantbir", start: 1, end: 6, sub: "checklist v2 · Friday audit", color: "gold" },
  { name: "Retention loop", owner: "Anantbir", start: 3, end: 12, sub: "onboarding · streak · referral", color: "sage" },
  { name: "Partnerships", owner: "Payal", start: 4, end: 12, sub: "2 grocery · 1 PG · 1 club", color: "terra" },
  { name: "Expansion", owner: "Ramandeep", start: 8, end: 12, sub: "3 campuses · paid test", color: "forest" },
];

const CALENDAR_LABELS = {
  1: "Welcome", 2: "Recipe", 3: "Feedback", 4: "Poll", 5: "Tip", 6: "UGC", 7: "Recap",
  8: "Challenge", 9: "Reel", 10: "Spotlight", 11: "Live AMA", 12: "Recipe", 13: "Poll", 14: "Winners",
  15: "Pro trial", 16: "Referral", 17: "Bundle", 18: "Story", 19: "Streak", 20: "Quiz", 21: "Board",
  22: "Survey", 23: "Recap", 24: "Win-back", 25: "Partner", 26: "UGC", 27: "Peek", 28: "Recap",
  29: "Refer", 30: "Rewards",
};

const CALENDAR_THEMES = [
  { name: "Listen & onboard", bg: "#E4EBDD", ink: "#2F5D45" },
  { name: "Create & share", bg: "#F2E7CA", ink: "#7A5712" },
  { name: "Reward & refer", bg: "#DDE7D5", ink: "#2F5D45" },
  { name: "Measure & win back", bg: "#EFE7D4", ink: "#6E6A5E" },
];

const COMMUNITY_POSTS = [
  { id: "c1", author: "Ananya", initials: "AN", time: "2h", tag: "Fridge win", text: "Made the chana chaat with just what was on my shelf. ₹32 for two plates and no trip to the market.", likes: 24 },
  { id: "c2", author: "Rohit", initials: "RO", time: "4h", tag: "Streak", text: "Day 9 of the 6pm nudge. It is weirdly effective — I now cook before I get hungry enough to order out.", likes: 18 },
  { id: "c3", author: "Simran", initials: "SI", time: "1d", tag: "Basket", text: "Ordered paneer and capsicum from GroceryGo at 9:40pm. Delivered in 18 minutes. Faster than my maggi.", likes: 31 },
  { id: "c4", author: "Karan", initials: "KA", time: "1d", tag: "Nutrition", text: "The Pro nutrition view made me realise I was eating 40g protein a day. Two weeks later I'm at 78g without supplements.", likes: 27 },
  { id: "c5", author: "Meera", initials: "ME", time: "2d", tag: "Campus", text: "The QR poster in our hostel kitchen actually works. Whole floor scanned it for the free recipe.", likes: 15 },
  { id: "c6", author: "Dev", initials: "DE", time: "3d", tag: "Late night", text: "Tomato garlic noodles + leftover rice = best 2am decision of the semester.", likes: 12 },
];

const LEADERBOARD = [
  { name: "Rohit S.", streak: 21, badge: "🔥" },
  { name: "Ananya M.", streak: 18, badge: "🥈" },
  { name: "Simran K.", streak: 16, badge: "🥉" },
  { name: "Karan V.", streak: 12, badge: "⚡" },
  { name: "Meera J.", streak: 9, badge: "🌱" },
  { name: "You", streak: 0, badge: "🙂", you: true },
];

const NOTIFICATIONS_SEED = [
  { id: "n1", title: "Your 6pm fridge rescue is ready", body: "3 recipes match what is already in your kitchen.", time: "12m", read: false, kind: "spark" },
  { id: "n2", title: "GroceryGo order delivered", body: "Paneer + capsicum · 18 min · Rs 125", time: "1h", read: false, kind: "bag" },
  { id: "n3", title: "Weekly quality audit", body: "8 of 10 checks passing. Nutrition and partner sync need attention.", time: "3h", read: true, kind: "check" },
];

const PRO_BENEFITS = [
  { icon: "♾️", title: "Unlimited recipe rescue", desc: "Generate as many fridge-based recipes as you cook." },
  { icon: "📊", title: "Full nutrition tracking", desc: "Macros, micronutrients and a weekly nutritionist note." },
  { icon: "🛒", title: "One-tap partner basket", desc: "Missing ingredients grouped and delivered by partners." },
  { icon: "🔥", title: "Streaks, challenges & rewards", desc: "7-day challenges with Pro credit and partner offers." },
  { icon: "🎓", title: "Student-first pricing", desc: "Rs 99 a month, cancellable anytime. Built for hostel budgets." },
  { icon: "🥇", title: "Priority support", desc: "Under 45 minutes, 9am–9pm, every day." },
];

const DELEGATION_SCORES = [
  { label: "Timely completion", value: 95, text: "95%" },
  { label: "Accuracy of work", value: 92, text: "92%" },
  { label: "Quality of output", value: 88, text: "4.4 / 5" },
  { label: "Communication", value: 90, text: "4.5 / 5" },
];

const FAQS = [
  { q: "Is Smart Meal only for students?", a: "It is built for anyone cooking on a tight budget with a small kitchen, but the recipes, portion sizes and pricing are tuned for hostel and PG students first." },
  { q: "How does the AI recipe rescue work?", a: "You list what is in your fridge. Smart Meal ranks recipes by ingredient match, time, budget and your diet, then shows the shortest path to dinner. Missing items can be added to a partner basket in one tap." },
  { q: "Do I have to pay to use it?", a: "No. The free plan includes the fridge, recipes, nutrition basics and community. Pro adds unlimited rescues, full nutrition insights, priority support and partner offers for Rs 99 a month." },
  { q: "Who delivers the missing ingredients?", a: "Fulfilment partners such as GroceryGo and VeggieDirect. Smart Meal does not run its own delivery fleet; we route the basket and take an affiliate commission." },
  { q: "Can I cancel Pro?", a: "Yes, in one tap from the Pro page. You keep access until the end of the current billing period." },
];
