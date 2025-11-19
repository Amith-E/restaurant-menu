// src/data/menuData.js

// --- Data Arrays ---

// Main Courses (At least 4 items)
const mainCourses = [
  {
    id: 101,
    name: "Classic Steak Frites",
    category: "Main Course",
    price: 25.00,
    description: "8oz flat iron steak, served with crispy shoestring fries and chimichurri sauce.",
    isVegetarian: false,
  },
  {
    id: 102,
    name: "Spicy Tofu Pad Thai",
    category: "Main Course",
    price: 16.50,
    description: "Rice noodles tossed with firm tofu, bean sprouts, peanuts, and a spicy tamarind sauce.",
    isVegetarian: true,
  },
  {
    id: 103,
    name: "Rosemary Chicken Risotto",
    category: "Main Course",
    price: 19.00,
    description: "Creamy arborio rice infused with rosemary, slow-cooked chicken breast, and parmesan.",
    isVegetarian: false,
  },
  {
    id: 104,
    name: "Butternut Squash Ravioli",
    category: "Main Course",
    price: 17.50,
    description: "Homemade ravioli filled with roasted butternut squash, served with sage butter sauce.",
    isVegetarian: true,
  },
];

// Desserts (At least 3 items)
const desserts = [
  {
    id: 201,
    name: "Molten Chocolate Lava Cake",
    category: "Dessert",
    price: 9.00,
    description: "Warm dark chocolate cake with a gooey center, served with vanilla bean ice cream.",
    isVegetarian: true,
  },
  {
    id: 202,
    name: "Seasonal Fruit Tart",
    category: "Dessert",
    price: 8.50,
    description: "Fresh berries and cream patisserie on a flaky butter crust.",
    isVegetarian: true,
  },
  {
    id: 203,
    name: "Artisan Coffee Flight",
    category: "Dessert",
    price: 7.00,
    description: "A tasting of three espresso-based drinks, perfect after dinner.",
    isVegetarian: true,
  },
];

export { mainCourses, desserts };