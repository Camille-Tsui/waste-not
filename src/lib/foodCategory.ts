export type FoodCategory = 'meat' | 'produce' | 'grains' | 'dairy' | 'other';

export const CATEGORY_KEYWORDS: Record<Exclude<FoodCategory, 'other'>, string[]> = {
  meat: [
    // Poultry
    'chicken', 'chkn', 'chk', 'breast', 'brst', 'thigh', 'wing', 'drumstick',
    'turkey', 'trky', 'duck', 'poultry', 'rotisserie', 'b/s', 'bnls', 'sknls',
    // Beef, Pork & Lamb
    'beef', 'steak', 'sirloin', 'ribeye', 'tenderloin', 'roast', 'brisket',
    'ground', 'grnd', 'chuck', 'veal', 'pork', 'bacon', 'bcn', 'ham', 'sausage',
    'saus', 'bratwurst', 'chorizo', 'pepperoni', 'salami', 'prosciutto', 'deli',
    'ribs', 'chop', 'loin', 'lamb', 'bison', 'meat', 'meatball', 'burger', 'patty',
    // Seafood
    'salmon', 'slmn', 'fish', 'shrimp', 'prawn', 'tuna', 'tilapia', 'cod',
    'haddock', 'halibut', 'trout', 'crab', 'lobster', 'scallop', 'mussel',
    'clam', 'oyster', 'calamari', 'squid', 'anchovy', 'sardine', 'seafood', 'fillet'
  ],
  produce: [
    // Leafy Greens & Salad
    'spinach', 'spnch', 'lettuce', 'romaine', 'kale', 'arugula', 'chard',
    'cabbage', 'coleslaw', 'slaw', 'salad', 'greens', 'spring mix', 'bok choy',
    // Vegetables
    'tomato', 'tom', 'roma', 'potato', 'pot', 'russet', 'yukon', 'yam', 'sweet pot',
    'onion', 'onions', 'shallot', 'scallion', 'green onion', 'leek', 'garlic',
    'carrot', 'crts', 'broccoli', 'broc', 'cauliflower', 'caul', 'pepper', 'bell pep',
    'jalapeno', 'habanero', 'cucumber', 'cuc', 'celery', 'zucchini', 'zuc',
    'squash', 'pumpkin', 'eggplant', 'mushroom', 'mshrm', 'cremini', 'portobello',
    'asparagus', 'green bean', 'pea', 'peas', 'corn', 'radish', 'beet', 'turnip',
    'artichoke', 'brussels', 'sprout', 'ginger', 'herb', 'cilantro', 'parsley',
    'basil', 'mint', 'rosemary', 'thyme', 'dill', 'produce', 'veg', 'veggie',
    // Fruit
    'apple', 'appl', 'gala', 'fuji', 'honeycrisp', 'granny', 'banana', 'bna',
    'avocado', 'avo', 'berry', 'berries', 'strawberry', 'strwbry', 'blueberry',
    'blubry', 'raspberry', 'blackberry', 'grape', 'grapes', 'orange', 'org',
    'mandarin', 'clementine', 'tangerine', 'lemon', 'lime', 'grapefruit',
    'peach', 'nectarine', 'plum', 'pear', 'mango', 'pineapple', 'kiwi',
    'melon', 'watermelon', 'cantaloupe', 'honeydew', 'cherry', 'cherries',
    'pomegranate', 'fig', 'date', 'coconut', 'fruit'
  ],
  grains: [
    // Bread & Bakery
    'bread', 'brd', 'loaf', 'sourdough', 'baguette', 'ciabatta', 'brioche',
    'rye', 'multigrain', 'whole wheat', 'w/w', 'white bread', 'bun', 'buns',
    'roll', 'rolls', 'bagel', 'bgl', 'english muffin', 'croissant', 'pita',
    'naan', 'flatbread', 'tortilla', 'wrap', 'taco shell', 'muffin', 'waffle', 'pancake',
    // Pasta, Rice & Dry Grains
    'rice', 'basmati', 'jasmine', 'brown rice', 'risotto', 'pasta', 'spaghetti',
    'penne', 'fusilli', 'macaroni', 'mac', 'fettuccine', 'linguine', 'rigatoni',
    'lasagna', 'ravioli', 'gnocchi', 'noodle', 'noodles', 'ramen', 'udon', 'soba',
    'couscous', 'quinoa', 'barley', 'farro', 'bulgur', 'polenta', 'cornmeal',
    // Breakfast & Baking
    'oat', 'oats', 'oatmeal', 'granola', 'cereal', 'muesli', 'bran', 'flour',
    'cracker', 'crackers', 'pretzel', 'rice cake', 'biscuit', 'crust', 'dough'
  ],
  dairy: [
    // Milk & Cream
    'milk', 'mlk', 'homo', 'homogenized', 'skim', '1%', '2%', 'whole milk',
    'buttermilk', 'cream', 'crm', 'heavy cream', 'whipping cream', 'half & half',
    'half and half', 'creamer', 'condensed milk', 'evaporated milk', 'eggnog',
    // Cheese
    'cheese', 'chs', 'cheddar', 'ched', 'mozzarella', 'mozz', 'parmesan', 'parm',
    'swiss', 'provolone', 'gouda', 'brie', 'feta', 'ricotta', 'cottage',
    'cream cheese', 'crm chs', 'goat cheese', 'blue cheese', 'monterey', 'jack',
    'havarti', 'asiago', 'gruyere', 'bocconcini', 'paneer', 'queso', 'curd', 'curds',
    // Yogurt, Butter & Eggs
    'yogurt', 'yoghurt', 'ygrt', 'greek', 'skyr', 'kefir', 'sour cream',
    'butter', 'btr', 'unsalted', 'salted butter', 'ghee', 'margarine',
    'egg', 'eggs', 'large eggs', 'egg white', 'dairy'
  ]
};
