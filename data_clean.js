const meals = [
  {
    id: 1,
    name: "Protein Power Bowl",
    description: "Grilled chicken, quinoa, avocado and mixed greens — balanced macros for recovery.",
    price: 12.99,
    calories: 450,
    icon: "https://images.unsplash.com/photo-1604908177522-4c1d6d6b1a0a?auto=format&fit=crop&w=800&q=80",
    tags: ["healthy", "protein"],
    nutrition: { protein: 35, carbs: 40, fat: 15 }
  },
  {
    id: 2,
    name: "Energy Boost Smoothie",
    description: "Banana, spinach, almond milk and protein powder — quick energy and nutrients.",
    price: 8.99,
    calories: 320,
    icon: "https://images.unsplash.com/photo-1546069901-eacef0df6022?auto=format&fit=crop&w=800&q=80",
    tags: ["energy", "healthy"],
    nutrition: { protein: 20, carbs: 45, fat: 10 }
  },
  {
    id: 3,
    name: "Mediterranean Salad",
    description: "Mixed greens, feta, olives and grilled chicken — light and savory.",
    price: 11.99,
    calories: 380,
    icon: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=800&q=80",
    tags: ["healthy", "protein"],
    nutrition: { protein: 25, carbs: 20, fat: 18 }
  },
  {
    id: 4,
    name: "Energy Bar Pack",
    description: "Homemade energy bars with nuts and dried fruits — perfect snack on the go.",
    price: 6.99,
    calories: 250,
    icon: "https://images.unsplash.com/photo-1606312619349-7f3b8b8d6c2d?auto=format&fit=crop&w=800&q=80",
    tags: ["energy", "healthy"],
    nutrition: { protein: 12, carbs: 35, fat: 8 }
  },
  {
    id: 5,
    name: "Muscle Builder Plate",
    description: "Grilled steak, sweet potato and broccoli — high protein for strength training.",
    price: 15.99,
    calories: 520,
    icon: "https://images.unsplash.com/photo-1541543784-8e0e0f78f58b?auto=format&fit=crop&w=800&q=80",
    tags: ["protein"],
    nutrition: { protein: 42, carbs: 35, fat: 20 }
  },
  {
    id: 6,
    name: "Green Energy Wrap",
    description: "Spinach wrap with hummus and fresh vegetables — plant-forward energy.",
    price: 9.99,
    calories: 290,
    icon: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    tags: ["energy", "healthy"],
    nutrition: { protein: 15, carbs: 38, fat: 12 }
  },
  {
    id: 7,
    name: "Protein Pancakes",
    description: "Whey protein pancakes with berries — sweet and satisfying post-workout.",
    price: 10.99,
    calories: 400,
    icon: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    tags: ["protein", "energy"],
    nutrition: { protein: 28, carbs: 42, fat: 14 }
  },
  {
    id: 8,
    name: "Super Food Bowl",
    description: "Açaí, granola, banana and chia seeds — antioxidant-rich and refreshing.",
    price: 11.99,
    calories: 340,
    icon: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&fit=crop&w=800&q=80",
    tags: ["healthy", "energy"],
    nutrition: { protein: 12, carbs: 48, fat: 16 }
  }
];
