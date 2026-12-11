// ==========================================================================
// Weekly Meals – meal data
//
// Each ingredient is [name, quantity, unit, aisle] for the "serves" number.
// Units: g, ml, tbsp, tsp, clove, tin, jar, pack, cube, bunch, or '' for a
// count (onions, eggs...). Aisles are listed in AISLES below.
//
// MY_MEALS     = the meals you already have. Copied into your library the
//                first time the site opens; after that you edit them on the
//                Meals page.
// IDEAS_POOL   = similar meals the "New ideas" page picks from each week,
//                based on what you have been choosing.
// ==========================================================================

const AISLES = {
  veg: 'Fruit & veg',
  meat: 'Meat',
  fish: 'Fish',
  dairy: 'Dairy & eggs',
  bakery: 'Bread & wraps',
  dry: 'Pasta, rice & noodles',
  tins: 'Tins & jars',
  world: 'Sauces & world foods',
  frozen: 'Frozen',
  spice: 'Herbs & spices (check the cupboard)',
  cupboard: 'Store cupboard (check the cupboard)',
};

// Aisles shown in the "check the cupboard" part of the shopping list
const CUPBOARD_AISLES = ['spice', 'cupboard'];

const MY_MEALS = [
  {
    id: 'spag-bol', name: 'Spag Bol', source: '', serves: 4,
    tags: ['italian', 'beef', 'pasta', 'comfort'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Carrot', 1, '', 'veg'],
      ['Celery sticks', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'], ['Chopped tomatoes', 2, 'tin', 'tins'],
      ['Tomato purée', 2, 'tbsp', 'tins'], ['Beef stock cube', 1, 'cube', 'cupboard'], ['Spaghetti', 400, 'g', 'dry'],
      ['Parmesan', 40, 'g', 'dairy'], ['Dried oregano', 1, 'tsp', 'spice'], ['Olive oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'fajitas', name: 'Fajitas', source: '', serves: 4,
    tags: ['mexican', 'chicken', 'quick', 'wraps'],
    ingredients: [
      ['Chicken breast', 500, 'g', 'meat'], ['Peppers', 3, '', 'veg'], ['Red onion', 1, '', 'veg'],
      ['Fajita seasoning', 1, 'pack', 'world'], ['Tortilla wraps', 8, '', 'bakery'], ['Soured cream', 150, 'ml', 'dairy'],
      ['Salsa', 1, 'jar', 'world'], ['Grated cheddar', 100, 'g', 'dairy'], ['Lime', 1, '', 'veg'],
      ['Olive oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'chinese-chicken-rice', name: 'Chinese chicken & rice', source: '', serves: 4,
    tags: ['chinese', 'chicken', 'rice', 'quick'],
    ingredients: [
      ['Boneless chicken thighs', 600, 'g', 'meat'], ['Long grain rice', 300, 'g', 'dry'], ['Soy sauce', 4, 'tbsp', 'world'],
      ['Honey', 2, 'tbsp', 'cupboard'], ['Garlic', 2, 'clove', 'veg'], ['Fresh ginger', 1, 'thumb', 'veg'],
      ['Spring onions', 4, '', 'veg'], ['Chinese five spice', 1, 'tsp', 'spice'], ['Cornflour', 1, 'tbsp', 'cupboard'],
      ['Frozen peas', 150, 'g', 'frozen'], ['Vegetable oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'sunday-dinner', name: 'Sunday dinner', source: '', serves: 4,
    tags: ['british', 'chicken', 'roast', 'comfort'],
    ingredients: [
      ['Whole chicken (about 1.6kg)', 1, '', 'meat'], ['Potatoes', 1200, 'g', 'veg'], ['Carrots', 4, '', 'veg'],
      ['Parsnips', 3, '', 'veg'], ['Broccoli', 1, '', 'veg'], ['Frozen Yorkshire puddings', 8, '', 'frozen'],
      ['Stuffing mix', 1, 'pack', 'cupboard'], ['Gravy granules', 4, 'tbsp', 'cupboard'], ['Vegetable oil', 3, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'bangers-mash', name: 'Bangers & mash', source: '', serves: 4,
    tags: ['british', 'pork', 'sausages', 'comfort'],
    ingredients: [
      ['Pork sausages', 8, '', 'meat'], ['Potatoes', 1000, 'g', 'veg'], ['Onions', 2, '', 'veg'],
      ['Butter', 50, 'g', 'dairy'], ['Milk', 100, 'ml', 'dairy'], ['Frozen peas', 300, 'g', 'frozen'],
      ['Gravy granules', 4, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'meatballs-pasta', name: 'Meatballs & pasta', source: '', serves: 4,
    tags: ['italian', 'beef', 'pasta', 'comfort'],
    ingredients: [
      ['Beef meatballs', 500, 'g', 'meat'], ['Passata', 500, 'g', 'tins'], ['Onion', 1, '', 'veg'],
      ['Garlic', 2, 'clove', 'veg'], ['Penne pasta', 400, 'g', 'dry'], ['Mozzarella', 1, '', 'dairy'],
      ['Fresh basil', 1, 'bunch', 'veg'], ['Dried oregano', 1, 'tsp', 'spice'], ['Olive oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'tomato-soup', name: 'Tomato soup', source: '', serves: 4,
    tags: ['british', 'veggie', 'soup', 'quick'],
    ingredients: [
      ['Chopped tomatoes', 2, 'tin', 'tins'], ['Onion', 1, '', 'veg'], ['Carrot', 1, '', 'veg'],
      ['Garlic', 2, 'clove', 'veg'], ['Vegetable stock cube', 1, 'cube', 'cupboard'], ['Double cream', 100, 'ml', 'dairy'],
      ['Crusty bread', 1, '', 'bakery'], ['Olive oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'thai-green-curry', name: 'Thai green curry', source: '', serves: 4,
    tags: ['thai', 'chicken', 'curry', 'rice'],
    ingredients: [
      ['Boneless chicken thighs', 500, 'g', 'meat'], ['Thai green curry paste', 1, 'jar', 'world'], ['Coconut milk', 1, 'tin', 'tins'],
      ['Green beans', 200, 'g', 'veg'], ['Jasmine rice', 300, 'g', 'dry'], ['Lime', 1, '', 'veg'],
      ['Fresh coriander', 1, 'bunch', 'veg'], ['Fish sauce', 1, 'tbsp', 'world'], ['Vegetable oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'halloumi-butter-curry', name: 'Halloumi butter curry', source: '', serves: 4,
    tags: ['indian', 'veggie', 'curry', 'rice'],
    ingredients: [
      ['Halloumi', 450, 'g', 'dairy'], ['Onion', 1, '', 'veg'], ['Garlic', 3, 'clove', 'veg'],
      ['Fresh ginger', 1, 'thumb', 'veg'], ['Butter chicken curry paste', 1, 'jar', 'world'], ['Chopped tomatoes', 1, 'tin', 'tins'],
      ['Double cream', 150, 'ml', 'dairy'], ['Butter', 25, 'g', 'dairy'], ['Spinach', 100, 'g', 'veg'],
      ['Basmati rice', 300, 'g', 'dry'], ['Naan breads', 4, '', 'bakery'],
    ],
  },
  {
    id: 'beef-brisket', name: 'Beef brisket', source: '', serves: 4,
    tags: ['british', 'beef', 'slowcooker', 'comfort'],
    ingredients: [
      ['Beef brisket', 1200, 'g', 'meat'], ['Onions', 2, '', 'veg'], ['Carrots', 3, '', 'veg'],
      ['Beef stock cube', 2, 'cube', 'cupboard'], ['Tomato purée', 1, 'tbsp', 'tins'], ['Worcestershire sauce', 1, 'tbsp', 'cupboard'],
      ['Potatoes', 1000, 'g', 'veg'], ['Broccoli', 1, '', 'veg'], ['Gravy granules', 2, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'creamy-tuscan-chicken', name: 'Creamy Tuscan chicken', source: 'Mob', serves: 4,
    tags: ['italian', 'chicken', 'creamy', 'quick'],
    ingredients: [
      ['Chicken breast', 600, 'g', 'meat'], ['Sun-dried tomatoes', 1, 'jar', 'tins'], ['Spinach', 100, 'g', 'veg'],
      ['Garlic', 3, 'clove', 'veg'], ['Double cream', 200, 'ml', 'dairy'], ['Parmesan', 40, 'g', 'dairy'],
      ['Chicken stock cube', 1, 'cube', 'cupboard'], ['Dried Italian herbs', 1, 'tsp', 'spice'], ['Long grain rice', 300, 'g', 'dry'],
    ],
  },
  {
    id: 'chilli', name: 'Chilli', source: '', serves: 4,
    tags: ['mexican', 'beef', 'rice', 'comfort'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Red pepper', 1, '', 'veg'],
      ['Garlic', 2, 'clove', 'veg'], ['Kidney beans', 1, 'tin', 'tins'], ['Chopped tomatoes', 2, 'tin', 'tins'],
      ['Chilli powder', 2, 'tsp', 'spice'], ['Ground cumin', 1, 'tsp', 'spice'], ['Beef stock cube', 1, 'cube', 'cupboard'],
      ['Long grain rice', 300, 'g', 'dry'], ['Soured cream', 150, 'ml', 'dairy'], ['Grated cheddar', 100, 'g', 'dairy'],
    ],
  },
  {
    id: 'shepherds-pie', name: "Shepherd's pie", source: '', serves: 4,
    tags: ['british', 'lamb', 'pie', 'comfort'],
    ingredients: [
      ['Lamb mince', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Carrots', 2, '', 'veg'],
      ['Frozen peas', 100, 'g', 'frozen'], ['Tomato purée', 1, 'tbsp', 'tins'], ['Worcestershire sauce', 1, 'tbsp', 'cupboard'],
      ['Lamb stock cube', 1, 'cube', 'cupboard'], ['Potatoes', 1000, 'g', 'veg'], ['Butter', 30, 'g', 'dairy'],
      ['Milk', 50, 'ml', 'dairy'], ['Grated cheddar', 50, 'g', 'dairy'],
    ],
  },
  {
    id: 'chicken-stir-fry', name: 'Chicken stir-fry', source: 'Mob', serves: 4,
    tags: ['chinese', 'chicken', 'noodles', 'quick'],
    ingredients: [
      ['Chicken breast', 500, 'g', 'meat'], ['Medium egg noodles', 300, 'g', 'dry'], ['Stir-fry vegetables', 1, 'pack', 'veg'],
      ['Soy sauce', 3, 'tbsp', 'world'], ['Oyster sauce', 2, 'tbsp', 'world'], ['Honey', 1, 'tbsp', 'cupboard'],
      ['Garlic', 2, 'clove', 'veg'], ['Fresh ginger', 1, 'thumb', 'veg'], ['Spring onions', 3, '', 'veg'],
      ['Vegetable oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'corned-beef-hash', name: 'Corned beef hash', source: '', serves: 4,
    tags: ['british', 'beef', 'comfort', 'quick'],
    ingredients: [
      ['Corned beef', 1, 'tin', 'tins'], ['Potatoes', 800, 'g', 'veg'], ['Onion', 1, '', 'veg'],
      ['Worcestershire sauce', 1, 'tbsp', 'cupboard'], ['Eggs', 4, '', 'dairy'], ['Baked beans', 1, 'tin', 'tins'],
      ['Vegetable oil', 1, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'toad-in-the-hole', name: 'Toad in the hole', source: '', serves: 4,
    tags: ['british', 'pork', 'sausages', 'comfort'],
    ingredients: [
      ['Pork sausages', 8, '', 'meat'], ['Plain flour', 140, 'g', 'cupboard'], ['Eggs', 3, '', 'dairy'],
      ['Milk', 200, 'ml', 'dairy'], ['Onions', 2, '', 'veg'], ['Frozen peas', 200, 'g', 'frozen'],
      ['Gravy granules', 4, 'tbsp', 'cupboard'], ['Vegetable oil', 2, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'gochujang-bolognese', name: 'Gochujang bolognese', source: '', serves: 4,
    tags: ['korean', 'beef', 'pasta', 'spicy'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Garlic', 3, 'clove', 'veg'],
      ['Gochujang paste', 3, 'tbsp', 'world'], ['Chopped tomatoes', 1, 'tin', 'tins'], ['Tomato purée', 1, 'tbsp', 'tins'],
      ['Soy sauce', 2, 'tbsp', 'world'], ['Rigatoni pasta', 400, 'g', 'dry'], ['Spring onions', 3, '', 'veg'],
      ['Parmesan', 30, 'g', 'dairy'],
    ],
  },
  {
    id: 'chorizo-chicken-potato-traybake', name: 'Chorizo, chicken & new potato tray bake', source: 'BBC', serves: 4,
    tags: ['spanish', 'chicken', 'traybake', 'chorizo'],
    ingredients: [
      ['Bone-in chicken thighs', 8, '', 'meat'], ['Chorizo', 200, 'g', 'meat'], ['New potatoes', 750, 'g', 'veg'],
      ['Red onions', 2, '', 'veg'], ['Cherry tomatoes', 250, 'g', 'veg'], ['Garlic', 3, 'clove', 'veg'],
      ['Smoked paprika', 1, 'tsp', 'spice'], ['Olive oil', 2, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'chorizo-orzo', name: 'Chorizo orzo', source: 'Mob', serves: 4,
    tags: ['spanish', 'pork', 'orzo', 'chorizo', 'quick'],
    ingredients: [
      ['Orzo', 300, 'g', 'dry'], ['Chorizo', 200, 'g', 'meat'], ['Onion', 1, '', 'veg'],
      ['Garlic', 2, 'clove', 'veg'], ['Chopped tomatoes', 1, 'tin', 'tins'], ['Chicken stock cube', 1, 'cube', 'cupboard'],
      ['Spinach', 100, 'g', 'veg'], ['Parmesan', 40, 'g', 'dairy'], ['Smoked paprika', 1, 'tsp', 'spice'],
    ],
  },
  {
    id: 'tomato-mascarpone-risotto', name: 'Tomato & mascarpone risotto', source: 'BBC', serves: 4,
    tags: ['italian', 'veggie', 'risotto', 'creamy'],
    ingredients: [
      ['Risotto rice', 300, 'g', 'dry'], ['Onion', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'],
      ['Cherry tomatoes', 300, 'g', 'veg'], ['Mascarpone', 125, 'g', 'dairy'], ['Vegetable stock cube', 2, 'cube', 'cupboard'],
      ['Parmesan', 40, 'g', 'dairy'], ['Butter', 25, 'g', 'dairy'], ['Fresh basil', 1, 'bunch', 'veg'],
    ],
  },
  {
    id: 'slow-cooker-chicken-orzo', name: 'Slow cooker chicken orzo', source: 'Photos', serves: 4,
    tags: ['italian', 'chicken', 'orzo', 'slowcooker', 'creamy'],
    notes: 'Quantities are a starting point: check them against the recipe in your photos.',
    ingredients: [
      ['Boneless chicken thighs', 600, 'g', 'meat'], ['Orzo', 300, 'g', 'dry'], ['Onion', 1, '', 'veg'],
      ['Garlic', 3, 'clove', 'veg'], ['Chicken stock cube', 2, 'cube', 'cupboard'], ['Cream cheese', 150, 'g', 'dairy'],
      ['Spinach', 100, 'g', 'veg'], ['Parmesan', 40, 'g', 'dairy'], ['Dried Italian herbs', 1, 'tsp', 'spice'],
    ],
  },
  {
    id: 'slow-cooker-tikka-masala', name: 'Slow cooker chicken tikka masala', source: 'Photos', serves: 4,
    tags: ['indian', 'chicken', 'curry', 'slowcooker', 'rice'],
    notes: 'Quantities are a starting point: check them against the recipe in your photos.',
    ingredients: [
      ['Boneless chicken thighs', 700, 'g', 'meat'], ['Onions', 2, '', 'veg'], ['Garlic', 3, 'clove', 'veg'],
      ['Fresh ginger', 1, 'thumb', 'veg'], ['Tikka masala curry paste', 1, 'jar', 'world'], ['Chopped tomatoes', 1, 'tin', 'tins'],
      ['Natural yoghurt', 150, 'g', 'dairy'], ['Double cream', 100, 'ml', 'dairy'], ['Basmati rice', 300, 'g', 'dry'],
      ['Naan breads', 4, '', 'bakery'], ['Fresh coriander', 1, 'bunch', 'veg'],
    ],
  },
  {
    id: 'roast-chicken-soup', name: 'Roast chicken soup', source: 'BBC cook book', serves: 4,
    tags: ['british', 'chicken', 'soup', 'leftovers'],
    notes: 'Good the day after Sunday dinner: use the leftover chicken.',
    ingredients: [
      ['Cooked roast chicken (or leftovers)', 300, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Carrots', 2, '', 'veg'],
      ['Celery sticks', 2, '', 'veg'], ['Potatoes', 300, 'g', 'veg'], ['Chicken stock cube', 2, 'cube', 'cupboard'],
      ['Frozen peas', 100, 'g', 'frozen'], ['Crusty bread', 1, '', 'bakery'], ['Butter', 25, 'g', 'dairy'],
    ],
  },
];

const IDEAS_POOL = [
  {
    id: 'lasagne', name: 'Lasagne', source: 'Idea', serves: 4,
    tags: ['italian', 'beef', 'pasta', 'comfort'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Carrot', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'],
      ['Chopped tomatoes', 2, 'tin', 'tins'], ['Tomato purée', 2, 'tbsp', 'tins'], ['Lasagne sheets', 250, 'g', 'dry'],
      ['Butter', 50, 'g', 'dairy'], ['Plain flour', 50, 'g', 'cupboard'], ['Milk', 600, 'ml', 'dairy'],
      ['Grated cheddar', 100, 'g', 'dairy'], ['Beef stock cube', 1, 'cube', 'cupboard'],
    ],
  },
  {
    id: 'cottage-pie', name: 'Cottage pie', source: 'Idea', serves: 4,
    tags: ['british', 'beef', 'pie', 'comfort'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Carrots', 2, '', 'veg'], ['Frozen peas', 100, 'g', 'frozen'],
      ['Worcestershire sauce', 1, 'tbsp', 'cupboard'], ['Beef stock cube', 1, 'cube', 'cupboard'], ['Tomato purée', 1, 'tbsp', 'tins'],
      ['Potatoes', 1000, 'g', 'veg'], ['Butter', 30, 'g', 'dairy'], ['Milk', 50, 'ml', 'dairy'], ['Grated cheddar', 50, 'g', 'dairy'],
    ],
  },
  {
    id: 'sausage-bean-casserole', name: 'Sausage & bean casserole', source: 'Idea', serves: 4,
    tags: ['british', 'pork', 'sausages', 'comfort', 'slowcooker'],
    ingredients: [
      ['Pork sausages', 8, '', 'meat'], ['Onion', 1, '', 'veg'], ['Red pepper', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'],
      ['Chopped tomatoes', 1, 'tin', 'tins'], ['Butter beans', 1, 'tin', 'tins'], ['Smoked paprika', 1, 'tsp', 'spice'],
      ['Chicken stock cube', 1, 'cube', 'cupboard'], ['Crusty bread', 1, '', 'bakery'],
    ],
  },
  {
    id: 'sausage-pasta-bake', name: 'Sausage pasta bake', source: 'Idea', serves: 4,
    tags: ['italian', 'pork', 'sausages', 'pasta', 'comfort'],
    ingredients: [
      ['Pork sausages', 6, '', 'meat'], ['Penne pasta', 400, 'g', 'dry'], ['Onion', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'],
      ['Passata', 500, 'g', 'tins'], ['Mozzarella', 1, '', 'dairy'], ['Grated cheddar', 50, 'g', 'dairy'],
      ['Dried oregano', 1, 'tsp', 'spice'],
    ],
  },
  {
    id: 'chicken-enchiladas', name: 'Chicken enchiladas', source: 'Idea', serves: 4,
    tags: ['mexican', 'chicken', 'wraps', 'comfort'],
    ingredients: [
      ['Chicken breast', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Peppers', 2, '', 'veg'], ['Black beans', 1, 'tin', 'tins'],
      ['Fajita seasoning', 1, 'pack', 'world'], ['Tortilla wraps', 8, '', 'bakery'], ['Passata', 500, 'g', 'tins'],
      ['Grated cheddar', 150, 'g', 'dairy'], ['Soured cream', 150, 'ml', 'dairy'],
    ],
  },
  {
    id: 'beef-tacos', name: 'Beef tacos', source: 'Idea', serves: 4,
    tags: ['mexican', 'beef', 'quick', 'wraps'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Taco shells', 12, '', 'world'], ['Taco seasoning', 1, 'pack', 'world'],
      ['Onion', 1, '', 'veg'], ['Iceberg lettuce', 1, '', 'veg'], ['Tomatoes', 2, '', 'veg'], ['Grated cheddar', 100, 'g', 'dairy'],
      ['Soured cream', 150, 'ml', 'dairy'], ['Salsa', 1, 'jar', 'world'],
    ],
  },
  {
    id: 'halloumi-fajitas', name: 'Halloumi fajitas', source: 'Idea', serves: 4,
    tags: ['mexican', 'veggie', 'quick', 'wraps'],
    ingredients: [
      ['Halloumi', 450, 'g', 'dairy'], ['Peppers', 3, '', 'veg'], ['Red onion', 1, '', 'veg'], ['Fajita seasoning', 1, 'pack', 'world'],
      ['Tortilla wraps', 8, '', 'bakery'], ['Guacamole', 1, '', 'veg'], ['Soured cream', 150, 'ml', 'dairy'], ['Lime', 1, '', 'veg'],
    ],
  },
  {
    id: 'sweet-sour-chicken', name: 'Sweet & sour chicken', source: 'Idea', serves: 4,
    tags: ['chinese', 'chicken', 'rice', 'fakeaway'],
    ingredients: [
      ['Chicken breast', 500, 'g', 'meat'], ['Peppers', 2, '', 'veg'], ['Onion', 1, '', 'veg'], ['Pineapple chunks', 1, 'tin', 'tins'],
      ['Tomato ketchup', 3, 'tbsp', 'cupboard'], ['Soy sauce', 2, 'tbsp', 'world'], ['Rice vinegar', 2, 'tbsp', 'world'],
      ['Brown sugar', 2, 'tbsp', 'cupboard'], ['Cornflour', 2, 'tbsp', 'cupboard'], ['Long grain rice', 300, 'g', 'dry'],
    ],
  },
  {
    id: 'prawn-egg-fried-rice', name: 'Prawn egg-fried rice', source: 'Idea', serves: 4,
    tags: ['chinese', 'fish', 'rice', 'quick', 'fakeaway'],
    ingredients: [
      ['Cooked king prawns', 300, 'g', 'fish'], ['Long grain rice', 300, 'g', 'dry'], ['Eggs', 3, '', 'dairy'],
      ['Frozen peas', 150, 'g', 'frozen'], ['Spring onions', 4, '', 'veg'], ['Garlic', 2, 'clove', 'veg'],
      ['Soy sauce', 3, 'tbsp', 'world'], ['Sesame oil', 1, 'tbsp', 'world'],
    ],
  },
  {
    id: 'teriyaki-salmon', name: 'Teriyaki salmon & rice', source: 'Idea', serves: 4,
    tags: ['japanese', 'fish', 'rice', 'quick'],
    ingredients: [
      ['Salmon fillets', 4, '', 'fish'], ['Teriyaki sauce', 1, 'jar', 'world'], ['Jasmine rice', 300, 'g', 'dry'],
      ['Tenderstem broccoli', 200, 'g', 'veg'], ['Spring onions', 3, '', 'veg'], ['Sesame seeds', 1, 'tbsp', 'spice'],
    ],
  },
  {
    id: 'pad-thai', name: 'Chicken pad Thai', source: 'Idea', serves: 4,
    tags: ['thai', 'chicken', 'noodles', 'quick'],
    ingredients: [
      ['Chicken breast', 400, 'g', 'meat'], ['Flat rice noodles', 300, 'g', 'dry'], ['Eggs', 2, '', 'dairy'],
      ['Beansprouts', 200, 'g', 'veg'], ['Spring onions', 4, '', 'veg'], ['Pad Thai sauce', 1, 'jar', 'world'],
      ['Salted peanuts', 50, 'g', 'cupboard'], ['Lime', 1, '', 'veg'],
    ],
  },
  {
    id: 'thai-red-curry', name: 'Thai red curry', source: 'Idea', serves: 4,
    tags: ['thai', 'chicken', 'curry', 'rice'],
    ingredients: [
      ['Boneless chicken thighs', 500, 'g', 'meat'], ['Thai red curry paste', 1, 'jar', 'world'], ['Coconut milk', 1, 'tin', 'tins'],
      ['Red pepper', 1, '', 'veg'], ['Sugar snap peas', 150, 'g', 'veg'], ['Jasmine rice', 300, 'g', 'dry'],
      ['Lime', 1, '', 'veg'], ['Fresh coriander', 1, 'bunch', 'veg'],
    ],
  },
  {
    id: 'chicken-katsu-curry', name: 'Chicken katsu curry', source: 'Idea', serves: 4,
    tags: ['japanese', 'chicken', 'curry', 'rice', 'fakeaway'],
    ingredients: [
      ['Chicken breast', 600, 'g', 'meat'], ['Panko breadcrumbs', 100, 'g', 'cupboard'], ['Eggs', 2, '', 'dairy'],
      ['Plain flour', 50, 'g', 'cupboard'], ['Katsu curry sauce', 1, 'jar', 'world'], ['Jasmine rice', 300, 'g', 'dry'],
      ['Carrot', 1, '', 'veg'], ['Cucumber', 1, '', 'veg'],
    ],
  },
  {
    id: 'chicken-jalfrezi', name: 'Chicken jalfrezi', source: 'Idea', serves: 4,
    tags: ['indian', 'chicken', 'curry', 'rice', 'spicy'],
    ingredients: [
      ['Chicken breast', 600, 'g', 'meat'], ['Onions', 2, '', 'veg'], ['Peppers', 2, '', 'veg'], ['Garlic', 3, 'clove', 'veg'],
      ['Jalfrezi curry paste', 1, 'jar', 'world'], ['Chopped tomatoes', 1, 'tin', 'tins'], ['Green chilli', 1, '', 'veg'],
      ['Basmati rice', 300, 'g', 'dry'], ['Naan breads', 4, '', 'bakery'],
    ],
  },
  {
    id: 'lamb-keema', name: 'Lamb keema with peas', source: 'Idea', serves: 4,
    tags: ['indian', 'lamb', 'curry', 'rice', 'quick'],
    ingredients: [
      ['Lamb mince', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Garlic', 3, 'clove', 'veg'], ['Fresh ginger', 1, 'thumb', 'veg'],
      ['Medium curry powder', 2, 'tbsp', 'spice'], ['Chopped tomatoes', 1, 'tin', 'tins'], ['Frozen peas', 200, 'g', 'frozen'],
      ['Basmati rice', 300, 'g', 'dry'], ['Natural yoghurt', 150, 'g', 'dairy'],
    ],
  },
  {
    id: 'chickpea-spinach-curry', name: 'Chickpea & spinach curry', source: 'Idea', serves: 4,
    tags: ['indian', 'veggie', 'curry', 'rice', 'quick'],
    ingredients: [
      ['Chickpeas', 2, 'tin', 'tins'], ['Onion', 1, '', 'veg'], ['Garlic', 3, 'clove', 'veg'], ['Fresh ginger', 1, 'thumb', 'veg'],
      ['Tikka masala curry paste', 1, 'jar', 'world'], ['Chopped tomatoes', 1, 'tin', 'tins'], ['Coconut milk', 1, 'tin', 'tins'],
      ['Spinach', 200, 'g', 'veg'], ['Basmati rice', 300, 'g', 'dry'], ['Naan breads', 4, '', 'bakery'],
    ],
  },
  {
    id: 'paneer-butter-masala', name: 'Paneer butter masala', source: 'Idea', serves: 4,
    tags: ['indian', 'veggie', 'curry', 'rice', 'creamy'],
    ingredients: [
      ['Paneer', 450, 'g', 'dairy'], ['Onion', 1, '', 'veg'], ['Garlic', 3, 'clove', 'veg'], ['Butter chicken curry paste', 1, 'jar', 'world'],
      ['Chopped tomatoes', 1, 'tin', 'tins'], ['Double cream', 150, 'ml', 'dairy'], ['Frozen peas', 150, 'g', 'frozen'],
      ['Basmati rice', 300, 'g', 'dry'], ['Naan breads', 4, '', 'bakery'],
    ],
  },
  {
    id: 'garlic-mushroom-pasta', name: 'Creamy garlic mushroom pasta', source: 'Idea', serves: 4,
    tags: ['italian', 'veggie', 'pasta', 'creamy', 'quick'],
    ingredients: [
      ['Chestnut mushrooms', 400, 'g', 'veg'], ['Garlic', 4, 'clove', 'veg'], ['Tagliatelle', 400, 'g', 'dry'],
      ['Double cream', 200, 'ml', 'dairy'], ['Parmesan', 50, 'g', 'dairy'], ['Spinach', 100, 'g', 'veg'],
      ['Butter', 25, 'g', 'dairy'], ['Vegetable stock cube', 1, 'cube', 'cupboard'],
    ],
  },
  {
    id: 'carbonara', name: 'Spaghetti carbonara', source: 'Idea', serves: 4,
    tags: ['italian', 'pork', 'pasta', 'quick'],
    ingredients: [
      ['Spaghetti', 400, 'g', 'dry'], ['Smoked bacon lardons', 200, 'g', 'meat'], ['Eggs', 3, '', 'dairy'],
      ['Parmesan', 80, 'g', 'dairy'], ['Garlic', 1, 'clove', 'veg'], ['Black pepper', 1, 'tsp', 'spice'],
    ],
  },
  {
    id: 'pesto-chicken-pasta', name: 'Pesto chicken pasta', source: 'Idea', serves: 4,
    tags: ['italian', 'chicken', 'pasta', 'quick'],
    ingredients: [
      ['Chicken breast', 400, 'g', 'meat'], ['Fusilli pasta', 400, 'g', 'dry'], ['Green pesto', 1, 'jar', 'tins'],
      ['Cherry tomatoes', 250, 'g', 'veg'], ['Spinach', 100, 'g', 'veg'], ['Parmesan', 30, 'g', 'dairy'],
    ],
  },
  {
    id: 'chicken-chorizo-paella', name: 'Chicken & chorizo paella', source: 'Idea', serves: 4,
    tags: ['spanish', 'chicken', 'rice', 'chorizo'],
    ingredients: [
      ['Boneless chicken thighs', 500, 'g', 'meat'], ['Chorizo', 150, 'g', 'meat'], ['Paella rice', 300, 'g', 'dry'],
      ['Onion', 1, '', 'veg'], ['Red pepper', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'], ['Chopped tomatoes', 1, 'tin', 'tins'],
      ['Chicken stock cube', 2, 'cube', 'cupboard'], ['Smoked paprika', 1, 'tsp', 'spice'], ['Frozen peas', 100, 'g', 'frozen'],
      ['Lemon', 1, '', 'veg'],
    ],
  },
  {
    id: 'greek-chicken-traybake', name: 'Greek chicken traybake with feta', source: 'Idea', serves: 4,
    tags: ['mediterranean', 'chicken', 'traybake'],
    ingredients: [
      ['Boneless chicken thighs', 600, 'g', 'meat'], ['New potatoes', 750, 'g', 'veg'], ['Red onions', 2, '', 'veg'],
      ['Peppers', 2, '', 'veg'], ['Feta', 200, 'g', 'dairy'], ['Lemon', 1, '', 'veg'], ['Dried oregano', 2, 'tsp', 'spice'],
      ['Garlic', 3, 'clove', 'veg'], ['Olive oil', 2, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'harissa-chicken-couscous', name: 'Harissa chicken & couscous', source: 'Idea', serves: 4,
    tags: ['mediterranean', 'chicken', 'traybake', 'spicy', 'quick'],
    ingredients: [
      ['Boneless chicken thighs', 600, 'g', 'meat'], ['Harissa paste', 1, 'jar', 'world'], ['Couscous', 300, 'g', 'dry'],
      ['Red onion', 1, '', 'veg'], ['Courgette', 1, '', 'veg'], ['Peppers', 2, '', 'veg'], ['Natural yoghurt', 150, 'g', 'dairy'],
      ['Chicken stock cube', 1, 'cube', 'cupboard'], ['Lemon', 1, '', 'veg'],
    ],
  },
  {
    id: 'sausage-traybake', name: 'Sausage & veg traybake', source: 'Idea', serves: 4,
    tags: ['british', 'pork', 'sausages', 'traybake'],
    ingredients: [
      ['Pork sausages', 8, '', 'meat'], ['New potatoes', 750, 'g', 'veg'], ['Red onions', 2, '', 'veg'], ['Peppers', 2, '', 'veg'],
      ['Cherry tomatoes', 250, 'g', 'veg'], ['Dried Italian herbs', 1, 'tsp', 'spice'], ['Olive oil', 2, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'chicken-leek-pie', name: 'Chicken & leek pie', source: 'Idea', serves: 4,
    tags: ['british', 'chicken', 'pie', 'comfort', 'creamy'],
    ingredients: [
      ['Boneless chicken thighs', 600, 'g', 'meat'], ['Leeks', 2, '', 'veg'], ['Chestnut mushrooms', 200, 'g', 'veg'],
      ['Ready-rolled puff pastry', 1, 'pack', 'dairy'], ['Crème fraîche', 200, 'ml', 'dairy'], ['Chicken stock cube', 1, 'cube', 'cupboard'],
      ['Plain flour', 1, 'tbsp', 'cupboard'], ['Eggs', 1, '', 'dairy'], ['Potatoes', 800, 'g', 'veg'], ['Green beans', 200, 'g', 'veg'],
    ],
  },
  {
    id: 'fish-pie', name: 'Fish pie', source: 'Idea', serves: 4,
    tags: ['british', 'fish', 'pie', 'comfort', 'creamy'],
    ingredients: [
      ['Fish pie mix', 400, 'g', 'fish'], ['Potatoes', 1000, 'g', 'veg'], ['Milk', 500, 'ml', 'dairy'], ['Butter', 60, 'g', 'dairy'],
      ['Plain flour', 40, 'g', 'cupboard'], ['Frozen peas', 150, 'g', 'frozen'], ['Grated cheddar', 50, 'g', 'dairy'],
      ['Fresh parsley', 1, 'bunch', 'veg'],
    ],
  },
  {
    id: 'homemade-fish-chips', name: 'Homemade fish & chips', source: 'Idea', serves: 4,
    tags: ['british', 'fish', 'fakeaway', 'quick'],
    ingredients: [
      ['Breaded cod fillets', 4, '', 'frozen'], ['Oven chips', 1000, 'g', 'frozen'], ['Frozen peas', 300, 'g', 'frozen'],
      ['Lemon', 1, '', 'veg'], ['Tartare sauce', 1, 'jar', 'tins'],
    ],
  },
  {
    id: 'beef-burgers', name: 'Homemade beef burgers & wedges', source: 'Idea', serves: 4,
    tags: ['american', 'beef', 'fakeaway'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Red onion', 1, '', 'veg'], ['Eggs', 1, '', 'dairy'], ['Brioche buns', 4, '', 'bakery'],
      ['Cheese slices', 4, '', 'dairy'], ['Iceberg lettuce', 1, '', 'veg'], ['Tomatoes', 2, '', 'veg'], ['Potatoes', 800, 'g', 'veg'],
      ['Olive oil', 2, 'tbsp', 'cupboard'],
    ],
  },
  {
    id: 'hunters-chicken', name: "Hunter's chicken", source: 'Idea', serves: 4,
    tags: ['british', 'chicken', 'comfort', 'fakeaway'],
    ingredients: [
      ['Chicken breast', 600, 'g', 'meat'], ['Smoked streaky bacon', 8, '', 'meat'], ['BBQ sauce', 6, 'tbsp', 'cupboard'],
      ['Grated cheddar', 100, 'g', 'dairy'], ['Oven chips', 800, 'g', 'frozen'], ['Mixed salad', 1, 'pack', 'veg'],
    ],
  },
  {
    id: 'bbq-pulled-pork', name: 'Slow cooker BBQ pulled pork', source: 'Idea', serves: 4,
    tags: ['american', 'pork', 'slowcooker'],
    ingredients: [
      ['Pork shoulder', 1200, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['BBQ sauce', 8, 'tbsp', 'cupboard'],
      ['Smoked paprika', 1, 'tsp', 'spice'], ['Brown sugar', 1, 'tbsp', 'cupboard'], ['Brioche buns', 4, '', 'bakery'],
      ['Coleslaw', 300, 'g', 'dairy'],
    ],
  },
  {
    id: 'beef-stew-dumplings', name: 'Slow cooker beef stew & dumplings', source: 'Idea', serves: 4,
    tags: ['british', 'beef', 'slowcooker', 'comfort'],
    ingredients: [
      ['Diced stewing beef', 700, 'g', 'meat'], ['Onions', 2, '', 'veg'], ['Carrots', 3, '', 'veg'], ['Potatoes', 500, 'g', 'veg'],
      ['Beef stock cube', 2, 'cube', 'cupboard'], ['Tomato purée', 1, 'tbsp', 'tins'], ['Plain flour', 2, 'tbsp', 'cupboard'],
      ['Self-raising flour', 100, 'g', 'cupboard'], ['Suet', 50, 'g', 'cupboard'],
    ],
  },
  {
    id: 'honey-garlic-chicken', name: 'Slow cooker honey garlic chicken', source: 'Idea', serves: 4,
    tags: ['chinese', 'chicken', 'slowcooker', 'rice'],
    ingredients: [
      ['Boneless chicken thighs', 700, 'g', 'meat'], ['Honey', 4, 'tbsp', 'cupboard'], ['Soy sauce', 4, 'tbsp', 'world'],
      ['Garlic', 4, 'clove', 'veg'], ['Tomato ketchup', 2, 'tbsp', 'cupboard'], ['Cornflour', 1, 'tbsp', 'cupboard'],
      ['Long grain rice', 300, 'g', 'dry'], ['Tenderstem broccoli', 200, 'g', 'veg'],
    ],
  },
  {
    id: 'beef-stroganoff', name: 'Beef stroganoff', source: 'Idea', serves: 4,
    tags: ['european', 'beef', 'rice', 'creamy', 'quick'],
    ingredients: [
      ['Beef frying steak', 500, 'g', 'meat'], ['Onion', 1, '', 'veg'], ['Chestnut mushrooms', 250, 'g', 'veg'],
      ['Garlic', 2, 'clove', 'veg'], ['Soured cream', 200, 'ml', 'dairy'], ['Beef stock cube', 1, 'cube', 'cupboard'],
      ['Dijon mustard', 1, 'tsp', 'cupboard'], ['Paprika', 1, 'tsp', 'spice'], ['Long grain rice', 300, 'g', 'dry'],
    ],
  },
  {
    id: 'chicken-mushroom-risotto', name: 'Chicken & mushroom risotto', source: 'Idea', serves: 4,
    tags: ['italian', 'chicken', 'risotto', 'creamy'],
    ingredients: [
      ['Chicken breast', 400, 'g', 'meat'], ['Risotto rice', 300, 'g', 'dry'], ['Chestnut mushrooms', 250, 'g', 'veg'],
      ['Onion', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'], ['Chicken stock cube', 2, 'cube', 'cupboard'],
      ['Parmesan', 40, 'g', 'dairy'], ['Butter', 25, 'g', 'dairy'],
    ],
  },
  {
    id: 'chicken-pea-orzo', name: 'Lemon chicken & pea orzo', source: 'Idea', serves: 4,
    tags: ['italian', 'chicken', 'orzo', 'quick'],
    ingredients: [
      ['Chicken breast', 500, 'g', 'meat'], ['Orzo', 300, 'g', 'dry'], ['Frozen peas', 150, 'g', 'frozen'], ['Lemon', 1, '', 'veg'],
      ['Garlic', 2, 'clove', 'veg'], ['Chicken stock cube', 1, 'cube', 'cupboard'], ['Parmesan', 30, 'g', 'dairy'],
      ['Crème fraîche', 100, 'ml', 'dairy'],
    ],
  },
  {
    id: 'leek-potato-soup', name: 'Leek & potato soup', source: 'Idea', serves: 4,
    tags: ['british', 'veggie', 'soup'],
    ingredients: [
      ['Leeks', 3, '', 'veg'], ['Potatoes', 500, 'g', 'veg'], ['Onion', 1, '', 'veg'], ['Vegetable stock cube', 2, 'cube', 'cupboard'],
      ['Butter', 25, 'g', 'dairy'], ['Double cream', 100, 'ml', 'dairy'], ['Crusty bread', 1, '', 'bakery'],
    ],
  },
  {
    id: 'minestrone', name: 'Minestrone soup', source: 'Idea', serves: 4,
    tags: ['italian', 'veggie', 'soup', 'pasta'],
    ingredients: [
      ['Onion', 1, '', 'veg'], ['Carrots', 2, '', 'veg'], ['Celery sticks', 2, '', 'veg'], ['Garlic', 2, 'clove', 'veg'],
      ['Chopped tomatoes', 1, 'tin', 'tins'], ['Cannellini beans', 1, 'tin', 'tins'], ['Small pasta shapes', 100, 'g', 'dry'],
      ['Vegetable stock cube', 2, 'cube', 'cupboard'], ['Parmesan', 30, 'g', 'dairy'], ['Crusty bread', 1, '', 'bakery'],
    ],
  },
  {
    id: 'butternut-squash-soup', name: 'Roasted butternut squash soup', source: 'Idea', serves: 4,
    tags: ['british', 'veggie', 'soup'],
    ingredients: [
      ['Butternut squash', 1, '', 'veg'], ['Onion', 1, '', 'veg'], ['Garlic', 2, 'clove', 'veg'], ['Vegetable stock cube', 2, 'cube', 'cupboard'],
      ['Chilli flakes', 1, 'tsp', 'spice'], ['Double cream', 100, 'ml', 'dairy'], ['Crusty bread', 1, '', 'bakery'],
    ],
  },
  {
    id: 'korean-beef-bowls', name: 'Korean beef rice bowls', source: 'Idea', serves: 4,
    tags: ['korean', 'beef', 'rice', 'quick', 'spicy'],
    ingredients: [
      ['Beef mince', 500, 'g', 'meat'], ['Gochujang paste', 2, 'tbsp', 'world'], ['Soy sauce', 3, 'tbsp', 'world'],
      ['Brown sugar', 1, 'tbsp', 'cupboard'], ['Garlic', 3, 'clove', 'veg'], ['Fresh ginger', 1, 'thumb', 'veg'],
      ['Jasmine rice', 300, 'g', 'dry'], ['Cucumber', 1, '', 'veg'], ['Carrot', 1, '', 'veg'], ['Spring onions', 3, '', 'veg'],
      ['Sesame seeds', 1, 'tbsp', 'spice'],
    ],
  },
  {
    id: 'sticky-gochujang-chicken', name: 'Sticky gochujang chicken', source: 'Idea', serves: 4,
    tags: ['korean', 'chicken', 'rice', 'spicy', 'fakeaway'],
    ingredients: [
      ['Boneless chicken thighs', 600, 'g', 'meat'], ['Gochujang paste', 3, 'tbsp', 'world'], ['Honey', 2, 'tbsp', 'cupboard'],
      ['Soy sauce', 2, 'tbsp', 'world'], ['Garlic', 2, 'clove', 'veg'], ['Jasmine rice', 300, 'g', 'dry'],
      ['Tenderstem broccoli', 200, 'g', 'veg'], ['Spring onions', 3, '', 'veg'], ['Sesame seeds', 1, 'tbsp', 'spice'],
    ],
  },
  {
    id: 'crispy-chilli-beef', name: 'Crispy chilli beef', source: 'Idea', serves: 4,
    tags: ['chinese', 'beef', 'rice', 'spicy', 'fakeaway'],
    ingredients: [
      ['Beef frying steak', 400, 'g', 'meat'], ['Cornflour', 4, 'tbsp', 'cupboard'], ['Peppers', 2, '', 'veg'],
      ['Spring onions', 4, '', 'veg'], ['Sweet chilli sauce', 4, 'tbsp', 'world'], ['Soy sauce', 2, 'tbsp', 'world'],
      ['Rice vinegar', 1, 'tbsp', 'world'], ['Garlic', 2, 'clove', 'veg'], ['Long grain rice', 300, 'g', 'dry'],
    ],
  },
  {
    id: 'mac-cheese', name: 'Mac & cheese', source: 'Idea', serves: 4,
    tags: ['american', 'veggie', 'pasta', 'comfort', 'creamy'],
    ingredients: [
      ['Macaroni', 350, 'g', 'dry'], ['Butter', 50, 'g', 'dairy'], ['Plain flour', 50, 'g', 'cupboard'], ['Milk', 700, 'ml', 'dairy'],
      ['Mature cheddar', 200, 'g', 'dairy'], ['Dijon mustard', 1, 'tsp', 'cupboard'], ['Breadcrumbs', 30, 'g', 'cupboard'],
    ],
  },
  {
    id: 'loaded-jackets', name: 'Loaded jacket potatoes', source: 'Idea', serves: 4,
    tags: ['british', 'veggie', 'comfort'],
    ingredients: [
      ['Baking potatoes', 4, '', 'veg'], ['Baked beans', 2, 'tin', 'tins'], ['Grated cheddar', 150, 'g', 'dairy'],
      ['Butter', 30, 'g', 'dairy'], ['Coleslaw', 300, 'g', 'dairy'], ['Mixed salad', 1, 'pack', 'veg'],
    ],
  },
];
