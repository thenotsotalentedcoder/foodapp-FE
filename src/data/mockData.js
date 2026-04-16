export const restaurants = [
  {
    id: 1,
    name: 'Pizza Palace',
    image: '🍕',
    rating: 4.5,
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    cuisine: 'Italian',
    country: 'Italy',
    distance: '1.2 km',
    categories: ['Pizza', 'Pasta', 'Salads'],
    menuItems: [
      {
        id: 1,
        name: 'Margherita Pizza',
        description: 'Fresh tomatoes, mozzarella, basil',
        price: 12.99,
        image: '🍕',
        category: 'Pizza'
      },
      {
        id: 2,
        name: 'Pepperoni Pizza',
        description: 'Pepperoni, mozzarella, tomato sauce',
        price: 14.99,
        image: '🍕',
        category: 'Pizza'
      },
      {
        id: 3,
        name: 'Pasta Carbonara',
        description: 'Creamy pasta with bacon and eggs',
        price: 11.99,
        image: '🍝',
        category: 'Pasta'
      }
    ]
  },
  {
    id: 2,
    name: 'Burger House',
    image: '🍔',
    rating: 4.3,
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    cuisine: 'American',
    country: 'United States',
    distance: '0.8 km',
    categories: ['Burgers', 'Fries', 'Drinks'],
    menuItems: [
      {
        id: 4,
        name: 'Classic Burger',
        description: 'Beef patty, lettuce, tomato, onion',
        price: 8.99,
        image: '🍔',
        category: 'Burgers'
      },
      {
        id: 5,
        name: 'Chicken Burger',
        description: 'Grilled chicken, mayo, lettuce',
        price: 9.99,
        image: '🍔',
        category: 'Burgers'
      },
      {
        id: 6,
        name: 'French Fries',
        description: 'Crispy golden fries',
        price: 4.99,
        image: '🍟',
        category: 'Fries'
      }
    ]
  },
  {
    id: 3,
    name: 'Sushi Master',
    image: '🍣',
    rating: 4.7,
    deliveryTime: '30-40 min',
    deliveryFee: 3.99,
    cuisine: 'Japanese',
    country: 'Japan',
    distance: '2.1 km',
    categories: ['Sushi', 'Ramen', 'Tempura'],
    menuItems: [
      {
        id: 7,
        name: 'Salmon Sushi',
        description: 'Fresh salmon nigiri',
        price: 15.99,
        image: '🍣',
        category: 'Sushi'
      },
      {
        id: 8,
        name: 'Chicken Ramen',
        description: 'Rich broth with chicken and noodles',
        price: 12.99,
        image: '🍜',
        category: 'Ramen'
      }
    ]
  },
  {
    id: 4,
    name: 'Taco Fiesta',
    image: '🌮',
    rating: 4.2,
    deliveryTime: '15-25 min',
    deliveryFee: 2.49,
    cuisine: 'Mexican',
    country: 'Mexico',
    distance: '1.5 km',
    categories: ['Tacos', 'Burritos', 'Nachos'],
    menuItems: [
      {
        id: 9,
        name: 'Beef Tacos',
        description: 'Seasoned beef with fresh toppings',
        price: 7.99,
        image: '🌮',
        category: 'Tacos'
      },
      {
        id: 10,
        name: 'Chicken Burrito',
        description: 'Grilled chicken with rice and beans',
        price: 9.99,
        image: '🌯',
        category: 'Burritos'
      }
    ]
  },
  {
    id: 5,
    name: 'Curry House',
    image: '🍛',
    rating: 4.4,
    deliveryTime: '35-45 min',
    deliveryFee: 2.99,
    cuisine: 'Indian',
    country: 'India',
    distance: '2.8 km',
    categories: ['Curry', 'Biryani', 'Naan'],
    menuItems: [
      {
        id: 11,
        name: 'Chicken Curry',
        description: 'Spicy chicken in rich curry sauce',
        price: 13.99,
        image: '🍛',
        category: 'Curry'
      },
      {
        id: 12,
        name: 'Biryani Rice',
        description: 'Fragrant basmati rice with spices',
        price: 11.99,
        image: '🍚',
        category: 'Biryani'
      }
    ]
  },
  {
    id: 6,
    name: 'Pasta Corner',
    image: '🍝',
    rating: 4.1,
    deliveryTime: '20-30 min',
    deliveryFee: 2.49,
    cuisine: 'Italian',
    country: 'Italy',
    distance: '1.7 km',
    categories: ['Pasta', 'Risotto', 'Salads'],
    menuItems: [
      {
        id: 13,
        name: 'Spaghetti Bolognese',
        description: 'Classic meat sauce pasta',
        price: 10.99,
        image: '🍝',
        category: 'Pasta'
      },
      {
        id: 14,
        name: 'Mushroom Risotto',
        description: 'Creamy rice with mushrooms',
        price: 12.99,
        image: '🍚',
        category: 'Risotto'
      }
    ]
  },
  {
    id: 7,
    name: 'Croatia Delights',
    image: '🥘',
    rating: 4.6,
    deliveryTime: '25-35 min',
    deliveryFee: 3.49,
    cuisine: 'Croatian',
    country: 'Croatia',
    distance: '2.2 km',
    categories: ['Traditional', 'Seafood', 'Grilled'],
    menuItems: [
      {
        id: 15,
        name: 'Cevapi',
        description: 'Grilled minced meat sausages',
        price: 14.99,
        image: '🌭',
        category: 'Traditional'
      },
      {
        id: 16,
        name: 'Grilled Fish',
        description: 'Fresh Adriatic fish',
        price: 18.99,
        image: '🐟',
        category: 'Seafood'
      }
    ]
  },
  {
    id: 8,
    name: 'Western Grill',
    image: '🥩',
    rating: 4.8,
    deliveryTime: '30-40 min',
    deliveryFee: 3.99,
    cuisine: 'Western',
    country: 'United States',
    distance: '1.9 km',
    categories: ['Steaks', 'Burgers', 'Salads'],
    menuItems: [
      {
        id: 17,
        name: 'Ribeye Steak',
        description: 'Premium cut with herbs',
        price: 24.99,
        image: '🥩',
        category: 'Steaks'
      },
      {
        id: 18,
        name: 'Caesar Salad',
        description: 'Fresh romaine with dressing',
        price: 8.99,
        image: '🥗',
        category: 'Salads'
      }
    ]
  },
  {
    id: 9,
    name: 'East European Bistro',
    image: '🥟',
    rating: 4.4,
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    cuisine: 'East European',
    country: 'Poland',
    distance: '2.3 km',
    categories: ['Pierogi', 'Soup', 'Traditional'],
    menuItems: [
      {
        id: 19,
        name: 'Pierogi',
        description: 'Traditional dumplings with potato filling',
        price: 9.99,
        image: '🥟',
        category: 'Traditional'
      },
      {
        id: 20,
        name: 'Borscht Soup',
        description: 'Traditional beetroot soup',
        price: 7.99,
        image: '🍲',
        category: 'Soup'
      }
    ]
  },
  {
    id: 10,
    name: 'South East Asian Kitchen',
    image: '🍜',
    rating: 4.5,
    deliveryTime: '20-30 min',
    deliveryFee: 2.49,
    cuisine: 'South East Asian',
    country: 'Thailand',
    distance: '1.8 km',
    categories: ['Noodles', 'Curry', 'Rice'],
    menuItems: [
      {
        id: 21,
        name: 'Pad Thai',
        description: 'Stir-fried rice noodles with shrimp',
        price: 11.99,
        image: '🍜',
        category: 'Noodles'
      },
      {
        id: 22,
        name: 'Green Curry',
        description: 'Spicy coconut curry with vegetables',
        price: 13.99,
        image: '🍛',
        category: 'Curry'
      }
    ]
  },
  {
    id: 11,
    name: 'Middle Eastern Delights',
    image: '🥙',
    rating: 4.3,
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    cuisine: 'Middle Eastern',
    country: 'Lebanon',
    distance: '2.1 km',
    categories: ['Kebab', 'Hummus', 'Pita'],
    menuItems: [
      {
        id: 23,
        name: 'Chicken Shawarma',
        description: 'Marinated chicken in pita bread',
        price: 8.99,
        image: '🥙',
        category: 'Kebab'
      },
      {
        id: 24,
        name: 'Hummus Plate',
        description: 'Creamy chickpea dip with pita',
        price: 6.99,
        image: '🫘',
        category: 'Hummus'
      }
    ]
  }
];

export const cuisines = [
  { id: 1, name: 'Italian', image: '🍝', count: 25 },
  { id: 2, name: 'American', image: '🍔', count: 18 },
  { id: 3, name: 'Chinese', image: '🥡', count: 22 },
  { id: 4, name: 'Mexican', image: '🌮', count: 15 },
  { id: 5, name: 'Indian', image: '🍛', count: 20 },
  { id: 6, name: 'Japanese', image: '🍣', count: 12 }
];

export const orders = [
  {
    id: 1,
    restaurant: 'Pizza Palace',
    items: ['Margherita Pizza', 'Pepperoni Pizza'],
    total: 27.98,
    status: 'delivered',
    date: '2024-01-15',
    rating: 5
  },
  {
    id: 2,
    restaurant: 'Burger House',
    items: ['Classic Burger', 'Fries'],
    total: 12.98,
    status: 'preparing',
    date: '2024-01-16',
    estimatedTime: '25 mins'
  }
];