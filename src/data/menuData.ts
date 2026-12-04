import heroBurgerPlateAvif from '../assets/hero-burger-plate.avif';
import heroBurgerPlate from '../assets/hero-burger-plate.jpg';
import dishSmashBurger from '../assets/dish-smash-burger.jpg';
import dishPizza from '../assets/dish-pizza.jpg';
import dishFries from '../assets/dish-fries.jpg';
import dishSushi from '../assets/dish-sushi.jpg';
import dishTacos from '../assets/dish-tacos.jpg';

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
}

export interface Dish {
  id: string;
  name: string;
  restaurant: string;
  category: 'Burgers' | 'Pizza' | 'Sushi' | 'Tacos' | 'Sides';
  price: number;
  rating: number;
  reviews: string;
  prepTime: string;
  prepMinutes: number;
  calories: number;
  freeDelivery?: boolean;
  image: string;
  description: string;
  ingredients: string[];
  extras: ExtraOption[];
}

export interface BusinessConfig {
  name: string;
  badge: string;
  description: string;
  addressPrefix: string;
  phone: string;
  heroImageAvif: string;
  heroImageFallback: string;
  accentColor: string;
}

export interface CartItem {
  cartKey: string;
  dish: Dish;
  selectedExtras: ExtraOption[];
  quantity: number;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  prepMinutes: number;
  freeDelivery: boolean;
  image: string;
  featuredDishId: string;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Blackstone Burger Co.',
  badge: 'Smash Burgers & Grill',
  description:
    'Hand-smashed grass-fed burgers, wood-fired classics, and crispy truffle fries made to order.',
  addressPrefix: '742 Market St',
  phone: '415-555-0194',
  heroImageAvif: heroBurgerPlateAvif,
  heroImageFallback: heroBurgerPlate,
  accentColor: '#B7F000',
};

export const SAVED_LOCATIONS = [
  'San Francisco, CA',
  'Kaligonj, Satkhira, BD',
  'Downtown Austin, TX',
];

export const CATEGORIES: Array<{ id: 'All' | Dish['category']; label: string }> = [
  { id: 'All', label: 'All' },
  { id: 'Burgers', label: 'Burgers' },
  { id: 'Pizza', label: 'Pizza' },
  { id: 'Sushi', label: 'Sushi' },
  { id: 'Tacos', label: 'Tacos' },
  { id: 'Sides', label: 'Sides' },
];

export const DISHES: Dish[] = [
  {
    id: 'truffle-smash',
    name: 'Truffle Smash Burger',
    restaurant: 'Blackstone Burger Co.',
    category: 'Burgers',
    price: 12.90,
    rating: 4.9,
    reviews: '240+',
    prepTime: '15-20 min',
    prepMinutes: 17,
    calories: 640,
    freeDelivery: true,
    image: heroBurgerPlate,
    description:
      'Double grass-fed beef patty, aged cheddar, caramelized onions, and black truffle aioli on a toasted sesame brioche bun.',
    ingredients: ['Grass-fed beef', 'Aged cheddar', 'Black truffle aioli', 'Caramelized onion', 'Brioche bun'],
    extras: [
      { id: 'cheddar', name: 'Extra Aged Cheddar', price: 1.50 },
      { id: 'bacon', name: 'Crispy Smoked Bacon', price: 2.20 },
      { id: 'truffle-fries', name: 'Truffle Fries Side', price: 3.50 },
    ],
  },
  {
    id: 'classic-smash',
    name: 'Classic Double Smash',
    restaurant: 'Blackstone Burger Co.',
    category: 'Burgers',
    price: 11.50,
    rating: 4.8,
    reviews: '190+',
    prepTime: '15-20 min',
    prepMinutes: 16,
    calories: 590,
    freeDelivery: true,
    image: dishSmashBurger,
    description:
      'Seared twin beef patties with melted American cheese, crisp butter lettuce, house pickles, and signature charred sauce.',
    ingredients: ['Twin beef patty', 'American cheese', 'Butter lettuce', 'House pickles', 'Charred sauce'],
    extras: [
      { id: 'cheddar', name: 'Extra Aged Cheddar', price: 1.50 },
      { id: 'jalapenos', name: 'Charred Jalapeños', price: 0.90 },
      { id: 'sauce', name: 'Side Signature Dip', price: 0.80 },
    ],
  },
  {
    id: 'wood-fired-pizza',
    name: 'Wood-Fired Pepperoni',
    restaurant: 'Napoli Hearth',
    category: 'Pizza',
    price: 14.50,
    rating: 4.9,
    reviews: '310+',
    prepTime: '18-22 min',
    prepMinutes: 20,
    calories: 780,
    freeDelivery: true,
    image: dishPizza,
    description:
      '48-hour fermented sourdough crust blistered in oak fire with San Marzano tomatoes, fior di latte, and crispy pepperoni.',
    ingredients: ['Sourdough crust', 'San Marzano tomato', 'Fior di latte', 'Crispy pepperoni', 'Fresh basil'],
    extras: [
      { id: 'burrata', name: 'Fresh Burrata Ball', price: 3.00 },
      { id: 'hot-honey', name: 'Chili Hot Honey', price: 1.25 },
      { id: 'basil-oil', name: 'Garlic Herb Crust', price: 1.00 },
    ],
  },
  {
    id: 'salmon-sushi-set',
    name: 'Salmon Nigiri & Maki',
    restaurant: 'Sakura Craft Kitchen',
    category: 'Sushi',
    price: 16.90,
    rating: 4.9,
    reviews: '165+',
    prepTime: '15-20 min',
    prepMinutes: 18,
    calories: 460,
    freeDelivery: false,
    image: dishSushi,
    description:
      'Hand-pressed Atlantic salmon nigiri paired with crisp cucumber salmon maki, fresh grated wasabi, and aged soy.',
    ingredients: ['Atlantic salmon', 'Seasoned sushi rice', 'Roasted nori', 'Cucumber', 'Fresh wasabi'],
    extras: [
      { id: 'spicy-mayo', name: 'Yuzu Spicy Mayo', price: 0.95 },
      { id: 'edamame', name: 'Sea Salt Edamame', price: 3.20 },
      { id: 'extra-salmon', name: '2pc Extra Nigiri', price: 4.50 },
    ],
  },
  {
    id: 'birria-tacos',
    name: 'Charred Steak Tacos',
    restaurant: 'Calle 9 Taquería',
    category: 'Tacos',
    price: 13.40,
    rating: 4.8,
    reviews: '215+',
    prepTime: '12-18 min',
    prepMinutes: 14,
    calories: 520,
    freeDelivery: true,
    image: dishTacos,
    description:
      'Three heirloom corn tortillas filled with mesquite-grilled prime steak, fresh cilantro, pickled onion, and charred lime.',
    ingredients: ['Prime flank steak', 'Heirloom corn tortilla', 'Fresh cilantro', 'Pickled red onion', 'Charred lime'],
    extras: [
      { id: 'guac', name: 'Fresh Guacamole', price: 2.40 },
      { id: 'queso', name: 'Queso Fresco', price: 1.30 },
      { id: 'salsa', name: 'Roasted Habanero Salsa', price: 0.75 },
    ],
  },
  {
    id: 'crispy-fries',
    name: 'Crispy Truffle Fries',
    restaurant: 'Blackstone Burger Co.',
    category: 'Sides',
    price: 5.50,
    rating: 4.7,
    reviews: '140+',
    prepTime: '10-15 min',
    prepMinutes: 12,
    calories: 380,
    freeDelivery: true,
    image: dishFries,
    description:
      'Twice-cooked golden russet fries dusted with sea salt and served with artisanal roasted tomato ketchup.',
    ingredients: ['Russet potatoes', 'Flaky sea salt', 'Truffle oil mist', 'Roasted tomato ketchup'],
    extras: [
      { id: 'parmesan', name: 'Aged Parmesan Dust', price: 1.10 },
      { id: 'aioli', name: 'Black Truffle Aioli', price: 1.25 },
    ],
  },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'blackstone',
    name: 'Blackstone Burger Co.',
    cuisine: 'Gourmet Burgers • American',
    rating: 4.9,
    deliveryTime: '15-20 min',
    prepMinutes: 17,
    freeDelivery: true,
    image: dishSmashBurger,
    featuredDishId: 'truffle-smash',
  },
  {
    id: 'sakura',
    name: 'Sakura Craft Kitchen',
    cuisine: 'Sushi • Japanese',
    rating: 4.9,
    deliveryTime: '15-20 min',
    prepMinutes: 18,
    freeDelivery: false,
    image: dishSushi,
    featuredDishId: 'salmon-sushi-set',
  },
  {
    id: 'napoli',
    name: 'Napoli Hearth',
    cuisine: 'Wood-Fired Pizza • Italian',
    rating: 4.9,
    deliveryTime: '18-22 min',
    prepMinutes: 20,
    freeDelivery: true,
    image: dishPizza,
    featuredDishId: 'wood-fired-pizza',
  },
];
