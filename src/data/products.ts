export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  unit: string;
  badge?: string;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: "fruits", name: "Fruits", icon: "🍎", count: 48 },
  { id: "vegetables", name: "Vegetables", icon: "🥦", count: 62 },
  { id: "dairy", name: "Dairy & Eggs", icon: "🥛", count: 34 },
  { id: "bakery", name: "Bakery", icon: "🍞", count: 28 },
  { id: "meat", name: "Meat & Fish", icon: "🥩", count: 42 },
  { id: "beverages", name: "Beverages", icon: "🧃", count: 56 },
  { id: "snacks", name: "Snacks", icon: "🍿", count: 38 },
  { id: "organic", name: "Organic", icon: "🌿", count: 25 },
];

export const products: Product[] = [
  { id: "1", name: "Organic Avocados", price: 4.99, originalPrice: 6.99, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop", category: "fruits", unit: "pack of 3", badge: "Sale", rating: 4.8 },
  { id: "2", name: "Fresh Strawberries", price: 3.49, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop", category: "fruits", unit: "250g", rating: 4.9 },
  { id: "3", name: "Baby Spinach", price: 2.99, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop", category: "vegetables", unit: "200g", badge: "Organic", rating: 4.7 },
  { id: "4", name: "Sourdough Bread", price: 5.49, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop", category: "bakery", unit: "loaf", rating: 4.9 },
  { id: "5", name: "Free Range Eggs", price: 4.29, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop", category: "dairy", unit: "dozen", badge: "Bestseller", rating: 4.8 },
  { id: "6", name: "Wild Salmon Fillet", price: 12.99, originalPrice: 15.99, image: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=400&h=400&fit=crop", category: "meat", unit: "per kg", badge: "Sale", rating: 4.6 },
  { id: "7", name: "Greek Yogurt", price: 3.99, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop", category: "dairy", unit: "500g", rating: 4.7 },
  { id: "8", name: "Organic Bananas", price: 1.99, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop", category: "fruits", unit: "bunch", badge: "Organic", rating: 4.5 },
  { id: "9", name: "Fresh Orange Juice", price: 4.49, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop", category: "beverages", unit: "1L", rating: 4.8 },
  { id: "10", name: "Dark Chocolate Bar", price: 2.79, image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=400&fit=crop", category: "snacks", unit: "100g", rating: 4.9 },
  { id: "11", name: "Cherry Tomatoes", price: 2.49, image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=400&fit=crop", category: "vegetables", unit: "250g", rating: 4.6 },
  { id: "12", name: "Almond Milk", price: 3.29, image: "https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=400&h=400&fit=crop", category: "beverages", unit: "1L", badge: "New", rating: 4.4 },
];
