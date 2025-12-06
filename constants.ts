import { Category, MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Truffle Arancini',
    description: 'Crispy risotto balls infused with black truffle oil, served with garlic aioli.',
    price: 14,
    category: Category.STARTERS,
    image: 'https://picsum.photos/seed/arancini/600/400',
    calories: 450,
    tags: ['Vegetarian', 'Rich'],
    popular: true
  },
  {
    id: 's2',
    name: 'Wagyu Beef Carpaccio',
    description: 'Thinly sliced raw wagyu beef, parmesan shavings, capers, and truffle vinaigrette.',
    price: 22,
    category: Category.STARTERS,
    image: 'https://picsum.photos/seed/carpaccio/600/400',
    calories: 320,
    tags: ['GF', 'Raw'],
  },
  {
    id: 's3',
    name: 'Burrata & Heirloom Tomato',
    description: 'Creamy burrata cheese, fresh basil pesto, balsamic glaze, and toasted pine nuts.',
    price: 18,
    category: Category.STARTERS,
    image: 'https://picsum.photos/seed/burrata/600/400',
    calories: 510,
    tags: ['Vegetarian', 'GF'],
  },

  // Mains
  {
    id: 'm1',
    name: 'Pan-Seared Scallops',
    description: 'Jumbo scallops served on a bed of cauliflower purée with crispy pancetta.',
    price: 34,
    category: Category.MAINS,
    image: 'https://picsum.photos/seed/scallops/600/400',
    calories: 480,
    tags: ['GF', 'Seafood'],
    popular: true
  },
  {
    id: 'm2',
    name: 'Herb-Crusted Lamb Rack',
    description: 'Served pink with fondant potatoes, seasonal greens, and a red wine reduction.',
    price: 42,
    category: Category.MAINS,
    image: 'https://picsum.photos/seed/lamb/600/400',
    calories: 750,
    tags: ['GF', 'Meat'],
  },
  {
    id: 'm3',
    name: 'Miso Glazed Black Cod',
    description: 'Sustainably sourced black cod marinated in sweet miso, served with bok choy.',
    price: 38,
    category: Category.MAINS,
    image: 'https://picsum.photos/seed/cod/600/400',
    calories: 560,
    tags: ['GF', 'Seafood', 'Sweet'],
    popular: true
  },
  {
    id: 'm4',
    name: 'Wild Mushroom Risotto',
    description: 'Arborio rice slow-cooked with porcini mushrooms, finished with truffle oil and parmesan.',
    price: 26,
    category: Category.MAINS,
    image: 'https://picsum.photos/seed/risotto/600/400',
    calories: 620,
    tags: ['Vegetarian', 'GF'],
  },

  // Sushi
  {
    id: 'su1',
    name: 'Dragon Roll',
    description: 'Eel and cucumber topped with avocado and tobiko, drizzled with unagi sauce.',
    price: 18,
    category: Category.SUSHI,
    image: 'https://picsum.photos/seed/dragonroll/600/400',
    calories: 400,
    tags: ['Seafood'],
  },
  {
    id: 'su2',
    name: 'Spicy Tuna Crunch',
    description: 'Spicy tuna, cucumber, and avocado topped with spicy mayo and tempura flakes.',
    price: 16,
    category: Category.SUSHI,
    image: 'https://picsum.photos/seed/spicytuna/600/400',
    calories: 380,
    tags: ['Spicy', 'Seafood'],
    popular: true
  },

  // Desserts
  {
    id: 'd1',
    name: 'Dark Chocolate Fondant',
    description: 'Molten center chocolate cake served with Madagascar vanilla bean ice cream.',
    price: 14,
    category: Category.DESSERTS,
    image: 'https://picsum.photos/seed/fondant/600/400',
    calories: 550,
    tags: ['Vegetarian', 'Rich'],
    popular: true
  },
  {
    id: 'd2',
    name: 'Yuzu Lemon Tart',
    description: 'Zesty yuzu curd in a buttery pastry shell, topped with italian meringue.',
    price: 12,
    category: Category.DESSERTS,
    image: 'https://picsum.photos/seed/tart/600/400',
    calories: 320,
    tags: ['Vegetarian', 'Citrus'],
  },

  // Drinks
  {
    id: 'c1',
    name: 'Smoked Old Fashioned',
    description: 'Bourbon, maple syrup, angostura bitters, smoked with hickory wood.',
    price: 16,
    category: Category.COCKTAILS,
    image: 'https://picsum.photos/seed/oldfashioned/600/400',
    tags: ['Alcoholic', 'Strong'],
  },
  {
    id: 'c2',
    name: 'Lychee Martini',
    description: 'Vodka, lychee liqueur, fresh lychee juice, and a splash of lime.',
    price: 15,
    category: Category.COCKTAILS,
    image: 'https://picsum.photos/seed/lychee/600/400',
    tags: ['Alcoholic', 'Sweet'],
    popular: true
  },
  {
    id: 'w1',
    name: 'Cabernet Sauvignon',
    description: 'Napa Valley, 2018. Full-bodied with notes of black currant and cedar.',
    price: 18,
    category: Category.WINE,
    image: 'https://picsum.photos/seed/cabernet/600/400',
    tags: ['Alcoholic', 'Red'],
  }
];

export const APP_NAME = "Lumière";
