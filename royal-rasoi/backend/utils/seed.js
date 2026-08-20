// Seeds the database with demo foods, users, coupons and reviews.
// Run with: npm run seed        (inserts data)
//           npm run seed -- -d  (destroys all data)
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Food from "../models/Food.js";
import Coupon from "../models/Coupon.js";
import Review from "../models/Review.js";
import Order from "../models/Order.js";

const IMG = {
  biryani: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80",
  biryani2: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=700&q=80",
  curry: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=700&q=80",
  curry2: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=80",
  paneer: "https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=700&q=80",
  naan: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80",
  pizza: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=700&q=80",
  pizza2: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=700&q=80",
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=80",
  burger2: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=700&q=80",
  noodles: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700&q=80",
  friedrice: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700&q=80",
  momos: "https://images.unsplash.com/photo-1626804475297-411f9db4d3a5?w=700&q=80",
  fries: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700&q=80",
  wings: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=700&q=80",
  sandwich: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=700&q=80",
  dosa: "https://images.unsplash.com/photo-1630383249896-455b5eeb2ec6?w=700&q=80",
  idli: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700&q=80",
  bengali: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=80",
  dessert: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700&q=80",
  dessert2: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700&q=80",
  drink: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700&q=80",
  lassi: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=700&q=80",
};

const f = (o) => ({
  rating: 4.2, reviewCount: 0, vegetarian: false, spiceLevel: "Medium",
  preparationTime: "30-35 min", calories: 450, bestseller: false, available: true, ...o,
});

const foods = [
  f({ name: "Chicken Biryani", category: "biryani", price: 299, discountPrice: 249, image: IMG.biryani, rating: 4.8, bestseller: true, calories: 620, description: "Long-grain basmati layered with marinated chicken, saffron and fried onions, slow-cooked in a sealed handi.", ingredients: ["Basmati rice", "Chicken", "Saffron", "Fried onions", "Yogurt", "Whole spices"] }),
  f({ name: "Mutton Biryani", category: "biryani", price: 379, discountPrice: 349, image: IMG.biryani2, rating: 4.7, bestseller: true, spiceLevel: "Hot", calories: 710, description: "Tender mutton pieces dum-cooked with fragrant rice and a rich blend of whole spices.", ingredients: ["Basmati rice", "Mutton", "Ghee", "Mint", "Whole spices"] }),
  f({ name: "Kolkata Chicken Biryani", category: "biryani", price: 289, discountPrice: 259, image: IMG.biryani, rating: 4.9, bestseller: true, calories: 640, description: "The iconic Kolkata-style biryani with a signature potato and a lightly spiced, subtly sweet profile.", ingredients: ["Basmati rice", "Chicken", "Potato", "Kewra water", "Whole spices"] }),
  f({ name: "Hyderabadi Biryani", category: "biryani", price: 329, discountPrice: 299, image: IMG.biryani2, rating: 4.6, spiceLevel: "Hot", calories: 680, description: "Authentic Hyderabadi dum biryani with a fiery, deeply spiced masala base.", ingredients: ["Basmati rice", "Chicken", "Fried onions", "Yogurt", "Chilli"] }),
  f({ name: "Egg Biryani", category: "biryani", price: 219, discountPrice: 199, image: IMG.biryani, calories: 480, description: "Boiled eggs simmered in a spiced biryani masala with fragrant dum-cooked rice.", ingredients: ["Basmati rice", "Eggs", "Fried onions", "Whole spices"] }),
  f({ name: "Veg Biryani", category: "biryani", price: 219, discountPrice: 189, vegetarian: true, image: IMG.biryani2, calories: 410, description: "Seasonal vegetables and paneer layered with saffron rice and slow-cooked to perfection.", ingredients: ["Basmati rice", "Mixed vegetables", "Paneer", "Whole spices"] }),
  f({ name: "Lucknowi Awadhi Biryani", category: "biryani", price: 349, discountPrice: 319, image: IMG.biryani, spiceLevel: "Mild", calories: 600, description: "A gentler, aromatic biryani in the refined Lucknowi tradition, rich with ghee and saffron.", ingredients: ["Basmati rice", "Chicken", "Ghee", "Saffron", "Rose water"] }),

  f({ name: "Butter Chicken", category: "indian", price: 329, discountPrice: 299, image: IMG.curry, bestseller: true, rating: 4.8, calories: 520, description: "Chargrilled chicken simmered in a velvety tomato-butter gravy finished with cream.", ingredients: ["Chicken", "Tomato", "Butter", "Cream", "Fenugreek"] }),
  f({ name: "Chicken Tikka Masala", category: "indian", price: 309, discountPrice: 279, image: IMG.curry2, calories: 490, description: "Smoky tandoor-charred chicken tossed in a spiced onion-tomato masala.", ingredients: ["Chicken", "Yogurt", "Tomato", "Onion", "Garam masala"] }),
  f({ name: "Chicken Curry", category: "indian", price: 279, discountPrice: 249, image: IMG.curry, calories: 460, description: "A home-style chicken curry simmered slowly with onions, tomatoes and everyday spices.", ingredients: ["Chicken", "Onion", "Tomato", "Ginger-garlic"] }),
  f({ name: "Mutton Curry", category: "indian", price: 379, discountPrice: 349, image: IMG.curry2, spiceLevel: "Hot", calories: 610, description: "Slow-braised mutton in a robust, deeply spiced curry, cooked low and slow.", ingredients: ["Mutton", "Onion", "Tomato", "Whole spices"] }),
  f({ name: "Paneer Butter Masala", category: "indian", price: 269, discountPrice: 239, vegetarian: true, image: IMG.paneer, bestseller: true, calories: 430, description: "Soft paneer cubes in a rich, buttery tomato gravy with a hint of sweetness.", ingredients: ["Paneer", "Tomato", "Butter", "Cream"] }),
  f({ name: "Palak Paneer", category: "indian", price: 249, discountPrice: 219, vegetarian: true, image: IMG.paneer, spiceLevel: "Mild", calories: 360, description: "Fresh spinach purée simmered with soft paneer cubes and light tempering.", ingredients: ["Spinach", "Paneer", "Garlic", "Cream"] }),
  f({ name: "Shahi Paneer", category: "indian", price: 269, discountPrice: 239, vegetarian: true, image: IMG.paneer, calories: 440, description: "Paneer in a royal cashew-tomato gravy, mildly sweet and richly spiced.", ingredients: ["Paneer", "Cashew", "Tomato", "Cream"] }),
  f({ name: "Dal Makhani", category: "indian", price: 229, discountPrice: 199, vegetarian: true, image: IMG.curry, calories: 380, description: "Black lentils and kidney beans slow-simmered overnight with butter and cream.", ingredients: ["Black lentils", "Rajma", "Butter", "Cream"] }),
  f({ name: "Dal Tadka", category: "indian", price: 189, discountPrice: 169, vegetarian: true, image: IMG.curry2, spiceLevel: "Mild", calories: 290, description: "Yellow lentils tempered with cumin, garlic and dried red chilli.", ingredients: ["Yellow lentils", "Cumin", "Garlic", "Ghee"] }),
  f({ name: "Chole", category: "indian", price: 209, discountPrice: 179, vegetarian: true, image: IMG.curry, calories: 350, description: "Chickpeas simmered in a tangy, spiced North Indian masala.", ingredients: ["Chickpeas", "Onion", "Tomato", "Chole masala"] }),
  f({ name: "Rajma", category: "indian", price: 199, discountPrice: 179, vegetarian: true, image: IMG.curry2, calories: 340, description: "Red kidney beans in a comforting, home-style tomato gravy.", ingredients: ["Kidney beans", "Onion", "Tomato"] }),
  f({ name: "Butter Naan", category: "indian", price: 59, image: IMG.naan, vegetarian: true, calories: 260, spiceLevel: "Mild", description: "Soft tandoor-baked leavened bread brushed with butter.", ingredients: ["Refined flour", "Yogurt", "Butter"] }),
  f({ name: "Garlic Naan", category: "indian", price: 69, image: IMG.naan, vegetarian: true, calories: 270, spiceLevel: "Mild", description: "Tandoor naan topped with fresh chopped garlic and coriander.", ingredients: ["Refined flour", "Garlic", "Butter"] }),

  f({ name: "Margherita Pizza", category: "pizza", price: 279, discountPrice: 249, vegetarian: true, image: IMG.pizza, calories: 640, spiceLevel: "Mild", description: "Classic Margherita with San Marzano tomato, fresh mozzarella and basil.", ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil"] }),
  f({ name: "Farmhouse Pizza", category: "pizza", price: 329, discountPrice: 299, vegetarian: true, image: IMG.pizza2, calories: 700, description: "Loaded with capsicum, onion, tomato, mushroom and sweet corn.", ingredients: ["Pizza dough", "Capsicum", "Onion", "Mushroom", "Corn", "Cheese"] }),
  f({ name: "Chicken Pizza", category: "pizza", price: 359, discountPrice: 329, image: IMG.pizza, bestseller: true, calories: 760, description: "Grilled chicken chunks over a cheesy tomato base with bell peppers.", ingredients: ["Pizza dough", "Chicken", "Capsicum", "Cheese"] }),
  f({ name: "BBQ Chicken Pizza", category: "pizza", price: 379, discountPrice: 349, image: IMG.pizza2, spiceLevel: "Hot", calories: 790, description: "Smoky BBQ sauce, roasted chicken and red onion on a crisp crust.", ingredients: ["Pizza dough", "BBQ sauce", "Chicken", "Onion"] }),
  f({ name: "Peri Peri Paneer Pizza", category: "pizza", price: 319, discountPrice: 289, vegetarian: true, image: IMG.pizza, spiceLevel: "Hot", calories: 680, description: "Spicy peri-peri marinated paneer with onion and capsicum.", ingredients: ["Pizza dough", "Paneer", "Peri-peri sauce", "Capsicum"] }),
  f({ name: "Cheese Burst Pizza", category: "pizza", price: 349, discountPrice: 319, vegetarian: true, image: IMG.pizza2, calories: 820, description: "Extra cheese stuffed into the crust for a molten centre in every bite.", ingredients: ["Pizza dough", "Mozzarella", "Cheddar", "Tomato sauce"] }),
  f({ name: "Four Cheese Pizza", category: "pizza", price: 369, discountPrice: 339, vegetarian: true, image: IMG.pizza, calories: 810, description: "A blend of mozzarella, cheddar, parmesan and gorgonzola.", ingredients: ["Pizza dough", "Mozzarella", "Cheddar", "Parmesan", "Gorgonzola"] }),
  f({ name: "Pepperoni Pizza", category: "pizza", price: 389, discountPrice: 359, image: IMG.pizza2, calories: 830, description: "Classic pepperoni slices over bubbling mozzarella and tomato sauce.", ingredients: ["Pizza dough", "Pepperoni", "Mozzarella", "Tomato sauce"] }),

  f({ name: "Classic Chicken Burger", category: "burger", price: 179, discountPrice: 159, image: IMG.burger, bestseller: true, calories: 540, description: "Grilled chicken patty with lettuce, tomato and house mayo in a soft bun.", ingredients: ["Chicken patty", "Bun", "Lettuce", "Mayo"] }),
  f({ name: "Crispy Chicken Burger", category: "burger", price: 189, discountPrice: 169, image: IMG.burger2, calories: 580, description: "Crunchy fried chicken fillet with pickles and spicy mayo.", ingredients: ["Fried chicken", "Bun", "Pickles", "Spicy mayo"] }),
  f({ name: "Cheese Burger", category: "burger", price: 169, discountPrice: 149, image: IMG.burger, calories: 560, description: "Juicy patty topped with melted cheddar and classic fixings.", ingredients: ["Patty", "Cheddar", "Bun", "Lettuce"] }),
  f({ name: "Double Cheese Burger", category: "burger", price: 229, discountPrice: 209, image: IMG.burger2, calories: 720, description: "Two patties, double cheese, stacked high for serious appetites.", ingredients: ["Double patty", "Cheddar", "Bun"] }),
  f({ name: "Paneer Burger", category: "burger", price: 159, discountPrice: 139, vegetarian: true, image: IMG.burger, calories: 480, description: "Spiced paneer tikki patty with mint mayo and crunchy veggies.", ingredients: ["Paneer patty", "Bun", "Mint mayo", "Lettuce"] }),
  f({ name: "Veg Burger", category: "burger", price: 139, discountPrice: 119, vegetarian: true, image: IMG.burger2, calories: 420, description: "A crisp vegetable patty layered with fresh greens and tangy sauce.", ingredients: ["Veg patty", "Bun", "Lettuce", "Tomato"] }),

  f({ name: "Chicken Fried Rice", category: "chinese", price: 219, discountPrice: 199, image: IMG.friedrice, calories: 560, description: "Wok-tossed rice with diced chicken, egg and spring onion.", ingredients: ["Rice", "Chicken", "Egg", "Soy sauce"] }),
  f({ name: "Veg Fried Rice", category: "chinese", price: 179, discountPrice: 159, vegetarian: true, image: IMG.friedrice, calories: 420, description: "Classic wok-fried rice loaded with crunchy mixed vegetables.", ingredients: ["Rice", "Mixed vegetables", "Soy sauce"] }),
  f({ name: "Schezwan Fried Rice", category: "chinese", price: 199, discountPrice: 179, vegetarian: true, image: IMG.friedrice, spiceLevel: "Hot", calories: 440, description: "Fiery schezwan-tossed rice with a punchy garlic-chilli kick.", ingredients: ["Rice", "Schezwan sauce", "Garlic", "Vegetables"] }),
  f({ name: "Chicken Noodles", category: "chinese", price: 209, discountPrice: 189, image: IMG.noodles, bestseller: true, calories: 540, description: "Stir-fried hakka noodles tossed with chicken and crisp vegetables.", ingredients: ["Noodles", "Chicken", "Cabbage", "Soy sauce"] }),
  f({ name: "Veg Hakka Noodles", category: "chinese", price: 169, discountPrice: 149, vegetarian: true, image: IMG.noodles, calories: 400, description: "Classic street-style hakka noodles with julienned vegetables.", ingredients: ["Noodles", "Cabbage", "Carrot", "Soy sauce"] }),
  f({ name: "Chilli Chicken", category: "chinese", price: 269, discountPrice: 239, image: IMG.friedrice, spiceLevel: "Hot", calories: 480, description: "Crispy chicken tossed in a tangy, spicy Indo-Chinese chilli sauce.", ingredients: ["Chicken", "Capsicum", "Chilli sauce", "Garlic"] }),
  f({ name: "Chicken Manchurian", category: "chinese", price: 259, discountPrice: 229, image: IMG.noodles, spiceLevel: "Hot", calories: 470, description: "Deep-fried chicken balls tossed in a glossy Manchurian gravy.", ingredients: ["Chicken", "Cornflour", "Manchurian sauce"] }),
  f({ name: "Chicken Momos", category: "chinese", price: 189, discountPrice: 169, image: IMG.momos, bestseller: true, calories: 320, description: "Steamed dumplings filled with juicy spiced chicken mince.", ingredients: ["Chicken mince", "Flour wrapper", "Ginger", "Garlic"] }),
  f({ name: "Veg Momos", category: "chinese", price: 159, discountPrice: 139, vegetarian: true, image: IMG.momos, calories: 260, description: "Steamed dumplings packed with finely chopped mixed vegetables.", ingredients: ["Mixed vegetables", "Flour wrapper"] }),

  f({ name: "French Fries", category: "fastfood", price: 129, discountPrice: 109, vegetarian: true, image: IMG.fries, calories: 380, description: "Golden, crispy fries salted just right.", ingredients: ["Potato", "Salt"] }),
  f({ name: "Peri Peri Fries", category: "fastfood", price: 149, discountPrice: 129, vegetarian: true, image: IMG.fries, spiceLevel: "Hot", calories: 400, description: "Crispy fries tossed in a tangy peri-peri seasoning.", ingredients: ["Potato", "Peri-peri seasoning"] }),
  f({ name: "Chicken Wings", category: "fastfood", price: 249, discountPrice: 219, image: IMG.wings, bestseller: true, calories: 520, description: "Crispy fried chicken wings glazed in a smoky-spicy sauce.", ingredients: ["Chicken wings", "Spice glaze"] }),
  f({ name: "Chicken Nuggets", category: "fastfood", price: 179, discountPrice: 159, image: IMG.wings, calories: 430, description: "Bite-sized crispy chicken nuggets, kid-approved and crowd-pleasing.", ingredients: ["Chicken", "Breadcrumbs"] }),
  f({ name: "Cheese Garlic Bread", category: "fastfood", price: 159, discountPrice: 139, vegetarian: true, image: IMG.sandwich, calories: 410, description: "Toasted garlic bread topped with melted mozzarella.", ingredients: ["Bread", "Garlic butter", "Mozzarella"] }),
  f({ name: "Club Sandwich", category: "fastfood", price: 189, discountPrice: 169, image: IMG.sandwich, calories: 460, description: "Triple-layered sandwich with grilled chicken, egg and fresh veggies.", ingredients: ["Bread", "Chicken", "Egg", "Lettuce"] }),

  f({ name: "Masala Dosa", category: "southindian", price: 149, discountPrice: 129, vegetarian: true, image: IMG.dosa, bestseller: true, calories: 340, description: "Crisp fermented rice crepe filled with a spiced potato masala.", ingredients: ["Rice batter", "Potato", "Mustard seeds"] }),
  f({ name: "Plain Dosa", category: "southindian", price: 99, discountPrice: 89, vegetarian: true, image: IMG.dosa, calories: 220, description: "Thin, crisp fermented rice and lentil crepe served with chutney and sambar.", ingredients: ["Rice batter", "Urad dal"] }),
  f({ name: "Cheese Dosa", category: "southindian", price: 169, discountPrice: 149, vegetarian: true, image: IMG.dosa, calories: 380, description: "Golden dosa loaded with a generous layer of melted cheese.", ingredients: ["Rice batter", "Cheese"] }),
  f({ name: "Idli Sambar", category: "southindian", price: 109, discountPrice: 99, vegetarian: true, image: IMG.idli, calories: 240, spiceLevel: "Mild", description: "Steamed rice cakes served with lentil sambar and coconut chutney.", ingredients: ["Rice", "Urad dal", "Sambar"] }),
  f({ name: "Uttapam", category: "southindian", price: 139, discountPrice: 119, vegetarian: true, image: IMG.idli, calories: 300, description: "Thick savoury pancake topped with onion, tomato and chilli.", ingredients: ["Rice batter", "Onion", "Tomato"] }),

  f({ name: "Kosha Mangsho", category: "bengali", price: 359, discountPrice: 329, image: IMG.bengali, spiceLevel: "Hot", calories: 590, description: "Slow-roasted mutton in a dark, richly spiced Bengali-style gravy.", ingredients: ["Mutton", "Onion", "Mustard oil", "Whole spices"] }),
  f({ name: "Macher Jhol", category: "bengali", price: 289, discountPrice: 259, image: IMG.bengali, spiceLevel: "Mild", calories: 380, description: "A light, comforting Bengali fish curry with potatoes and turmeric.", ingredients: ["Fish", "Potato", "Turmeric", "Mustard oil"] }),
  f({ name: "Luchi Alur Dum", category: "bengali", price: 189, discountPrice: 169, vegetarian: true, image: IMG.bengali, calories: 420, description: "Puffed deep-fried bread served with a spiced baby-potato curry.", ingredients: ["Refined flour", "Potato", "Whole spices"] }),
  f({ name: "Basanti Pulao", category: "bengali", price: 199, discountPrice: 179, vegetarian: true, image: IMG.biryani2, calories: 400, spiceLevel: "Mild", description: "Fragrant sweetened saffron rice with cashews and raisins.", ingredients: ["Gobindobhog rice", "Saffron", "Cashew", "Raisins"] }),
  f({ name: "Bengali Thali", category: "bengali", price: 399, discountPrice: 359, image: IMG.bengali, bestseller: true, calories: 780, description: "A complete Bengali platter — rice, dal, fish curry, mangsho and mishti doi.", ingredients: ["Rice", "Dal", "Fish curry", "Mishti doi"] }),

  f({ name: "Gulab Jamun", category: "desserts", price: 99, discountPrice: 89, vegetarian: true, image: IMG.dessert, bestseller: true, calories: 320, description: "Soft milk-solid dumplings soaked in warm rose-scented sugar syrup.", ingredients: ["Khoya", "Sugar syrup", "Cardamom"] }),
  f({ name: "Rasmalai", category: "desserts", price: 129, discountPrice: 109, vegetarian: true, image: IMG.dessert2, calories: 280, description: "Delicate cottage-cheese discs soaked in saffron-infused sweet milk.", ingredients: ["Paneer", "Milk", "Saffron", "Pistachio"] }),
  f({ name: "Rasgulla", category: "desserts", price: 89, discountPrice: 79, vegetarian: true, image: IMG.dessert, calories: 250, description: "Spongy cottage-cheese balls in light sugar syrup, a Bengali classic.", ingredients: ["Chhena", "Sugar syrup"] }),
  f({ name: "Mishti Doi", category: "desserts", price: 79, discountPrice: 69, vegetarian: true, image: IMG.dessert2, calories: 210, description: "Traditional Bengali caramelised sweetened yogurt, set in an earthen pot.", ingredients: ["Milk", "Jaggery", "Curd culture"] }),
  f({ name: "Chocolate Brownie", category: "desserts", price: 139, discountPrice: 119, vegetarian: true, image: IMG.dessert, calories: 430, description: "Warm, fudgy chocolate brownie served with a scoop of vanilla ice cream.", ingredients: ["Chocolate", "Butter", "Flour"] }),
  f({ name: "Kulfi Falooda", category: "desserts", price: 149, discountPrice: 129, vegetarian: true, image: IMG.dessert2, calories: 390, description: "Creamy pistachio kulfi layered over vermicelli, rose syrup and jelly.", ingredients: ["Kulfi", "Falooda sev", "Rose syrup"] }),

  f({ name: "Mango Lassi", category: "beverages", price: 99, discountPrice: 89, vegetarian: true, image: IMG.lassi, bestseller: true, calories: 220, description: "Thick, chilled yogurt smoothie blended with ripe mango pulp.", ingredients: ["Yogurt", "Mango", "Sugar"] }),
  f({ name: "Sweet Lassi", category: "beverages", price: 79, discountPrice: 69, vegetarian: true, image: IMG.lassi, calories: 190, description: "Classic North Indian sweetened yogurt drink.", ingredients: ["Yogurt", "Sugar"] }),
  f({ name: "Cold Coffee", category: "beverages", price: 99, discountPrice: 89, vegetarian: true, image: IMG.drink, calories: 210, description: "Chilled blended coffee topped with a scoop of ice cream.", ingredients: ["Coffee", "Milk", "Ice cream"] }),
  f({ name: "Masala Tea", category: "beverages", price: 49, discountPrice: 39, vegetarian: true, image: IMG.drink, calories: 90, description: "Freshly brewed tea simmered with aromatic Indian spices.", ingredients: ["Tea leaves", "Milk", "Spices"] }),
  f({ name: "Fresh Lime Soda", category: "beverages", price: 69, discountPrice: 59, vegetarian: true, image: IMG.drink, calories: 60, description: "Refreshing sparkling soda with fresh lime, sweet or salted.", ingredients: ["Lime", "Soda", "Sugar/Salt"] }),
  f({ name: "Chocolate Shake", category: "beverages", price: 119, discountPrice: 99, vegetarian: true, image: IMG.drink, calories: 340, description: "Rich, creamy chocolate milkshake topped with whipped cream.", ingredients: ["Milk", "Chocolate", "Ice cream"] }),
];

const coupons = [
  { code: "FIRST50", discountType: "percent", discount: 50, maxDiscount: 150, minimumOrder: 199, expiryDate: new Date("2026-12-31"), description: "50% OFF on your first order", usageLimit: 1000 },
  { code: "BIRYANI100", discountType: "flat", discount: 100, minimumOrder: 399, expiryDate: new Date("2026-11-30"), description: "₹100 OFF on biryani orders", category: "biryani", usageLimit: 500 },
  { code: "PIZZA20", discountType: "percent", discount: 20, maxDiscount: 120, minimumOrder: 299, expiryDate: new Date("2026-10-31"), description: "20% OFF on pizza orders", category: "pizza", usageLimit: 500 },
  { code: "SAVE200", discountType: "flat", discount: 200, minimumOrder: 999, expiryDate: new Date("2026-12-15"), description: "₹200 OFF on orders above ₹999", usageLimit: 1000 },
];

const demoUsers = [
  { name: "Admin", email: "admin@royalrasoi.com", phone: "9800000000", password: "admin123", role: "admin" },
  { name: "Aarav Sharma", email: "aarav@example.com", phone: "9800000001", password: "password123" },
  { name: "Priya Das", email: "priya@example.com", phone: "9800000002", password: "password123" },
  { name: "Rohan Mehta", email: "rohan@example.com", phone: "9800000003", password: "password123" },
  { name: "Ananya Roy", email: "ananya@example.com", phone: "9800000004", password: "password123" },
  { name: "Kabir Singh", email: "kabir@example.com", phone: "9800000005", password: "password123" },
  { name: "Ishita Sen", email: "ishita@example.com", phone: "9800000006", password: "password123" },
  { name: "Vikram Nair", email: "vikram@example.com", phone: "9800000007", password: "password123" },
  { name: "Sneha Gupta", email: "sneha@example.com", phone: "9800000008", password: "password123" },
  { name: "Dev Patel", email: "dev@example.com", phone: "9800000009", password: "password123" },
  { name: "Meera Iyer", email: "meera@example.com", phone: "9800000010", password: "password123" },
];

const reviewComments = [
  "Absolutely loved it, tasted just like home-cooked food!",
  "Great portion size and arrived hot. Will order again.",
  "Good flavour, could use a touch less oil for my taste.",
  "One of the best I've had from any delivery app.",
  "Packaging was neat and the food stayed warm.",
  "Spice level was perfect, exactly as described.",
  "Delivery was quick, food quality was consistent.",
  "A bit pricey but worth it for the taste.",
];

async function run() {
  await connectDB();
  const destroy = process.argv.includes("-d");

  if (destroy) {
    await Promise.all([User.deleteMany(), Food.deleteMany(), Coupon.deleteMany(), Review.deleteMany(), Order.deleteMany()]);
    console.log("All data destroyed.");
    process.exit(0);
  }

  await Promise.all([User.deleteMany(), Food.deleteMany(), Coupon.deleteMany(), Review.deleteMany(), Order.deleteMany()]);

  const createdUsers = [];
  for (const u of demoUsers) {
    createdUsers.push(await User.create(u));
  }
  const customers = createdUsers.filter((u) => u.role === "customer");

  const createdFoods = await Food.insertMany(foods);
  await Coupon.insertMany(coupons);

  // 20+ reviews spread across random foods & customers
  let reviewCount = 0;
  for (let i = 0; i < 25; i++) {
    const food = createdFoods[Math.floor(Math.random() * createdFoods.length)];
    const user = customers[Math.floor(Math.random() * customers.length)];
    try {
      await Review.create({
        food: food._id,
        user: user._id,
        rating: 3 + Math.round(Math.random() * 2),
        comment: reviewComments[Math.floor(Math.random() * reviewComments.length)],
      });
      reviewCount++;
    } catch {
      // skip duplicate user/food review pairs (unique index) and keep going
    }
  }

  // Recalculate rating/reviewCount per food based on seeded reviews
  const allReviews = await Review.find();
  const grouped = {};
  for (const r of allReviews) {
    const key = String(r.food);
    grouped[key] = grouped[key] || [];
    grouped[key].push(r.rating);
  }
  for (const [foodId, ratings] of Object.entries(grouped)) {
    const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
    await Food.findByIdAndUpdate(foodId, { rating: Math.round(avg * 10) / 10, reviewCount: ratings.length });
  }

  // 10+ demo orders for admin dashboard stats
  const deliveryOptions = ["Standard Delivery", "Express Delivery", "Pickup"];
  const paymentMethods = ["COD", "UPI", "Credit Card", "Debit Card", "Net Banking"];
  const statuses = ["Order Placed", "Restaurant Accepted", "Food Preparing", "Out for Delivery", "Delivered", "Delivered"];

  for (let i = 0; i < 12; i++) {
    const user = customers[Math.floor(Math.random() * customers.length)];
    const item1 = createdFoods[Math.floor(Math.random() * createdFoods.length)];
    const item2 = createdFoods[Math.floor(Math.random() * createdFoods.length)];
    const items = [
      { food: item1._id, name: item1.name, image: item1.image, price: item1.discountPrice ?? item1.price, qty: 1 + Math.floor(Math.random() * 2) },
      { food: item2._id, name: item2.name, image: item2.image, price: item2.discountPrice ?? item2.price, qty: 1 },
    ];
    const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
    const tax = Math.round(subtotal * 0.05);
    const deliveryFee = subtotal >= 499 ? 0 : 40;
    const total = subtotal + tax + deliveryFee;

    await Order.create({
      user: user._id,
      items,
      address: {
        fullName: user.name,
        mobile: user.phone,
        house: `Flat ${1 + Math.floor(Math.random() * 20)}`,
        street: "Park Street",
        city: "Kolkata",
        state: "West Bengal",
        pin: "700016",
      },
      deliveryOption: deliveryOptions[Math.floor(Math.random() * deliveryOptions.length)],
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      subtotal,
      discount: 0,
      deliveryFee,
      tax,
      total,
      status: statuses[Math.floor(Math.random() * statuses.length)],
    });
  }

  console.log("Seed complete:");
  console.log(`  Users: ${createdUsers.length}`);
  console.log(`  Foods: ${createdFoods.length}`);
  console.log(`  Coupons: ${coupons.length}`);
  console.log(`  Reviews: ${reviewCount}`);
  console.log(`  Orders: 12`);
  console.log("\nDemo admin login: admin@royalrasoi.com / admin123");
  console.log("Demo customer login: aarav@example.com / password123");

  await mongoose.connection.close();
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
