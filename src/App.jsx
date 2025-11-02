import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  Navigate,
} from "react-router-dom";
import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaMapMarkerAlt,
  FaGlobe,
  FaStar,
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaArrowUp,
  FaSignOutAlt
} from "react-icons/fa";
import "./App.css";

// ---------------- Page Imports ----------------
import Login from "./Pages/Login.jsx";
import Fashion from "./Pages/Fashion.jsx";
import Electronics from "./Pages/Electronics.jsx";
import Mobile from "./Pages/Mobile.jsx";
import Books from "./Pages/Books.jsx";
import Grocery from "./Pages/Grocery.jsx";
import HomeKitchen from "./Pages/HomeKitchen.jsx";
import Sports from "./Pages/Sports.jsx";
import Toys from "./Pages/Toys.jsx";
import Cart from "./Pages/Cart.jsx";
import Checkout from "./Pages/Checkout.jsx";
import OrderConfirmation from "./Pages/OrderConfirmation.jsx";
import SearchResults from "./Pages/SearchResults.jsx";

// ---------------- Global Product List ----------------
const allProducts = [
  // ... your existing product data (keep all your products as they are)
  {
    id: 1,
    name: "SmartWatch",
    price: 2999,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    category: "Electronics",
    description: "Track your fitness, calls and notifications with ease.",
    specs: ["Premium design", "1-year warranty", "Water resistant"],
    rating: 4.3,
    reviews: 124
  },
  {
    id: 2,
    name: "Sunglasses",
    price: 1499,
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f",
    category: "Electronics",
    description: "UV protected sunglasses with stylish design.",
    specs: ["UV Protection", "Polarized", "Lightweight"],
    rating: 4.1,
    reviews: 89
  },
  {
    id: 3,
    name: "Women's Handbag",
    price: 2499,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    category: "Fashion",
    description: "Stylish handbag for everyday use.",
    specs: ["Genuine Leather", "Multiple compartments", "Adjustable strap"],
    rating: 4.5,
    reviews: 203
  },
  
  {
    id: 5,
    name: "Women's High Heels",
    price: 2999,
    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
    category: "Fashion",
    description: "Comfortable high heels for formal occasions.",
    specs: ["Cushioned insoles", "Stable heel", "Premium material"],
    rating: 4.2,
    reviews: 178
  },
  {
    id: 6,
    name: "Men's Formal Suit",
    price: 7999,
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
    category: "Fashion",
    description: "Premium formal suit for men.",
    specs: ["Wrinkle-resistant", "Perfect fit", "Premium fabric"],
    rating: 4.6,
    reviews: 95
  },
  {
    id: 7,
    name: "Women's Jeans",
    price: 1799,
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d",
    category: "Fashion",
    description: "Comfortable and stylish jeans for women.",
    specs: ["Stretch denim", "Comfort fit", "Modern style"],
    rating: 4.0,
    reviews: 267
  },
  {
    id: 8,
    name: "Sunglasses",
    price: 1499,
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f",
    category: "Fashion",
    description: "UV protected sunglasses with stylish design.",
    specs: ["UV Protection", "Polarized", "Lightweight"],
    rating: 4.1,
    reviews: 142
  },
  {
    id: 9,
    name: "Men's Sports T-Shirt",
    price: 999,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    category: "Fashion",
    description: "Breathable sports t-shirt for men.",
    specs: ["Moisture-wicking", "Quick dry", "Comfortable fit"],
    rating: 4.3,
    reviews: 189
  },
  {
    id: 10,
    name: "Smartphone",
    price: 69999,
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    category: "Electronics",
    description: "Latest smartphone with advanced features and high-resolution camera.",
    specs: ["6.5 inch display", "128GB storage", "5G capable", "48MP camera"],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.7,
    reviews: 345
  },
  
  {
    id: 12,
    name: "Laptop",
    price: 99999,
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
    description: "Powerful laptop for work and gaming.",
    category: "Electronics",
    rating: 4.5,
    reviews: 412
  },
 

  {
    id: 15,
    name: "Gaming Console",
    price: 49999,
    img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=400&q=80",
    description: "Next-gen console for immersive gaming.",
    category: "Electronics",
    rating: 4.8,
    reviews: 301
  },
  {
    id: 16,
    name: "Tablet",
    price: 39999,
    img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=400&q=80",
    description: "Portable tablet for entertainment and work.",
    category: "Electronics",
    rating: 4.3,
    reviews: 134
  },
  {
    id: 17,
    name: "Wireless Earbuds",
    price: 12999,
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80",
    description: "Premium earbuds with crystal-clear sound.",
    category: "Electronics",
    rating: 4.2,
    reviews: 289
  },
  {
    id: 18,
    name: "Drone",
    price: 34999,
    img: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=400&q=80",
    description: "High-performance drone with 4K camera.",
    category: "Electronics",
    rating: 4.5,
    reviews: 98
  },
  {
    id: 20,
    name: "Headphones",
    price: 1499,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    category: "Electronics",
    description: "Crystal clear sound with deep bass and long battery life.",
    specs: ["Noise cancellation", "Wireless", "Comfortable fit"],
    rating: 4.1,
    reviews: 223
  },
  {
    id: 21,
    name: "Laptop Pro",
    price: 45999,
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    category: "Electronics",
    description: "Powerful laptop for work and gaming.",
    specs: ["Intel i5/i7", "8GB RAM", "512GB SSD"],
    rating: 4.4,
    reviews: 176
  },
  {
    id: 22,
    name: "Running Shoes",
    price: 3999,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    category: "Fashion",
    description: "Lightweight shoes designed for comfort and speed.",
    specs: ["Breathable material", "Durable sole", "Stylish look"],
    rating: 4.3,
    reviews: 312
  },
  {
    id: 23,
    name: "Camera",
    price: 10999,
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    category: "Electronics",
    description: "Capture vivid memories with high-resolution photos.",
    specs: ["20MP sensor", "HD video", "Flash"],
    rating: 4.2,
    reviews: 145
  },
  {
    id: 24,
    name: "Budget Smartphone",
    price: 24999,
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97",
    category: "Mobile",
    description: "High-performance smartphone with 5G.",
    specs: ["5G Support", "128GB Storage", "AMOLED Screen"],
    rating: 4.0,
    reviews: 198
  },
  {
    id: 25,
    name: "Backpack",
    price: 1999,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    category: "Fashion",
    description: "Stylish and durable backpack for everyday use.",
    specs: ["Water resistant", "Multiple pockets", "Comfort straps"],
    rating: 4.4,
    reviews: 267
  },

  {
    id: 27,
    name: "4K Smart TV",
    price: 34999,
    img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
    category: "Electronics",
    description: "55-inch 4K Ultra HD Smart TV with HDR.",
    specs: ["Smart HDR", "55-inch", "Ultra HD"],
    rating: 4.6,
    reviews: 112
  },
  
  {
    id: 29,
    name: "Bluetooth Speaker",
    price: 4999,
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    category: "Electronics",
    description: "Portable Bluetooth speaker with 20W output.",
    specs: ["20W Output", "Wireless", "Portable"],
    rating: 4.2,
    reviews: 156
  },
  {
    id: 30,
    name: "Men's Casual Shirt",
    price: 1999,
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10",
    category: "Fashion",
    description: "100% Cotton formal casual shirt.",
    specs: ["Cotton", "Slim fit", "Trendy"],
    rating: 4.1,
    reviews: 178
  },
  {
    id: 31,
    name: "Women's Dress",
    price: 2999,
    img: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5",
    category: "Fashion",
    description: "Elegant evening dress for special occasions.",
    specs: ["Elegant", "Evening Wear", "Comfortable"],
    rating: 4.5,
    reviews: 223
  },
  {
    id: 32,
    name: "Leather Jacket",
    price: 5999,
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    category: "Fashion",
    description: "Genuine leather jacket for men.",
    specs: ["Genuine Leather", "Classic Look", "Warm"],
    rating: 4.4,
    reviews: 145
  },
  
  // Products from the second version
  {
    id: 33,
    name: "Xiaomi 13 Pro",
    price: 74999,
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf",
    category: "Mobile",
    description: "Flagship smartphone with Leica camera technology.",
    specs: ["6.7-inch AMOLED Display", "120W Fast Charging", "12GB RAM", "256GB Storage", "Snapdragon 8 Gen 2"],
    rating: 4.8,
    reviews: 1245
  },
 
  
  {
    id: 36,
    name: "Designer Handbag",
    price: 15999,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    category: "Fashion",
    description: "Stylish handbag for everyday use with premium finish.",
    specs: ["Genuine Leather", "Multiple Compartments", "Adjustable Strap", "Water Resistant", "Gold Hardware"],
    rating: 4.7,
    reviews: 543
  },
  {
    id: 37,
    name: "Running Shoes Pro",
    price: 5999,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    category: "Sports",
    description: "Comfortable running shoes with advanced cushioning.",
    specs: ["Lightweight Design", "Advanced Cushioning", "Breathable Mesh", "Durable Outsole", "Arch Support"],
    rating: 4.4,
    reviews: 1287
  },
  {
    id: 38,
    name: "Cookware Set",
    price: 12999,
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136",
    category: "Home & Kitchen",
    description: "10-piece non-stick cookware set for your kitchen.",
    specs: ["Non-stick Coating", "Oven Safe", "Dishwasher Safe", "Even Heat Distribution", "10-Piece Set"],
    rating: 4.6,
    reviews: 654
  },
  
  // New Mobile Products
  {
    id: 1001,
    name: "iPhone 14 Pro",
    price: 99999,
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "The latest iPhone with A16 Bionic chip and Dynamic Island.",
    specs: ["6.1-inch Super Retina XDR", "48MP Camera", "iOS 16", "A16 Bionic Chip", "Dynamic Island"],
    images: [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.8,
    reviews: 1245
  },
  {
    id: 1002,
    name: "Samsung Galaxy S23",
    price: 89999,
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Premium flagship with Snapdragon 8 Gen 2 and AMOLED display.",
    specs: ["6.8-inch AMOLED", "200MP Camera", "5000mAh Battery", "Snapdragon 8 Gen 2", "120Hz Refresh Rate"],
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.7,
    reviews: 987
  },
  {
    id: 1003,
    name: "Google Pixel 7",
    price: 79999,
    img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "AI-powered smartphone with Google Tensor chip.",
    specs: ["6.3-inch OLED", "50MP Camera", "Android 13", "Google Tensor G2", "Face Unlock"],
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.6,
    reviews: 765
  },
  {
    id: 1004,
    name: "Xiaomi 13 Pro",
    price: 74999,
    img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Flagship smartphone with Leica camera technology.",
    specs: ["6.7-inch AMOLED", "120W Fast Charging", "12GB RAM", "Leica Camera", "Snapdragon 8 Gen 2"],
    images: [
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.4,
    reviews: 654
  },
  {
    id: 1005,
    name: "Samsung Z Flip 4",
    price: 99999,
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Foldable smartphone with futuristic design.",
    specs: ["6.7-inch AMOLED", "Flex Mode", "3700mAh Battery", "Foldable Display", "IPX8 Water Resistance"],
    images: [
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.3,
    reviews: 543
  },
  {
    id: 1006,
    name: "Google Pixel 6a",
    price: 44999,
    img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Affordable Pixel with excellent camera.",
    specs: ["6.1-inch OLED", "12MP Camera", "Android 13", "Google Tensor", "5G Connectivity"],
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.5,
    reviews: 432
  },
  {
    id: 1007,
    name: "Samsung A54",
    price: 44999,
    img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Mid-range phone with smooth AMOLED display.",
    specs: ["6.4-inch AMOLED", "5000mAh Battery", "Exynos 1380", "120Hz Display", "Quad Camera"],
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.1,
    reviews: 321
  },
  {
    id: 1008,
    name: "Motorola Edge 30",
    price: 49999,
    img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Sleek design with fast performance.",
    specs: ["6.5-inch OLED", "50MP Camera", "Snapdragon 778G+", "144Hz Refresh Rate", "68W Fast Charging"],
    images: [
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
    ],
    rating: 4.3,
    reviews: 210
  },
  {
    id: 4001,
    name: "The Great Gatsby",
    price: 1299,
    img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "A classic novel by F. Scott Fitzgerald.",
    specs: ["Author: F. Scott Fitzgerald", "Genre: Fiction", "Pages: 180"],
    rating: 4.7,
    reviews: 245
  },
  {
    id: 4002,
    name: "Harry Potter",
    price: 2500,
    img: "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "The magical journey of Harry Potter.",
    specs: ["Author: J.K. Rowling", "Fantasy Series", "7 Volumes"],
    rating: 4.9,
    reviews: 1567
  },
  {
    id: 4003,
    name: "Educated",
    price: 1850,
    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "A memoir by Tara Westover.",
    specs: ["Genre: Memoir", "Publisher: Random House", "Pages: 334"],
    rating: 4.6,
    reviews: 432
  },
  {
    id: 4004,
    name: "1984",
    price: 1099,
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "Dystopian novel by George Orwell.",
    specs: ["Genre: Dystopian", "Published: 1949", "Pages: 328"],
    rating: 4.8,
    reviews: 876
  },
  {
    id: 4005,
    name: "Wings of Fire",
    price: 1149,
    img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "Autobiography of Dr. A.P.J. Abdul Kalam.",
    specs: ["Inspirational", "India's Missile Man", "Pages: 180"],
    rating: 4.7,
    reviews: 654
  },
  {
    id: 4006,
    name: "Think and Grow Rich",
    price: 999,
    img: "https://images.unsplash.com/photo-1558901357-ca41e027e43a?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "Classic self-help book by Napoleon Hill.",
    specs: ["Success Principles", "Published: 1937", "Pages: 238"],
    rating: 4.5,
    reviews: 321
  },
  {
    id: 4007,
    name: "Rich Dad Poor Dad",
    price: 1375,
    img: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "Personal finance book by Robert Kiyosaki.",
    specs: ["Finance & Investing", "Best Seller", "Pages: 336"],
    rating: 4.4,
    reviews: 543
  },
  {
    id: 4008,
    name: "Sapiens",
    price: 2100,
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "A Brief History of Humankind by Yuval Noah Harari.",
    specs: ["History & Anthropology", "Global Bestseller", "Pages: 498"],
    rating: 4.6,
    reviews: 789
  },
  {
    id: 5,
    name: "Whole Milk",
    price: 159,
    img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "Fresh and healthy whole milk.",
    specs: ["1L Pack", "Rich in Calcium", "Farm Fresh"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 8,
    name: "Organic Milk",
    price: 239,
    img: "https://images.unsplash.com/photo-1542843137-8791a6904d14?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "100% organic milk for a healthy lifestyle.",
    specs: ["1L Pack", "No Preservatives", "Certified Organic"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 9,
    name: "Fresh Onions",
    price: 79,
    img: "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "Farm-fresh onions, full of flavor.",
    specs: ["1kg Pack", "Locally Grown", "Crisp & Fresh"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 11,
    name: "Broccoli",
    price: 103,
    img: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "Rich in vitamins and minerals.",
    specs: ["500g Pack", "Green & Fresh", "Rich in Fiber"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 12,
    name: "Carrots",
    price: 71,
    img: "https://images.unsplash.com/photo-1445282768818-728615cc910a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "Sweet and crunchy carrots.",
    specs: ["1kg Pack", "Vitamin A Rich", "Farm Fresh"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 13,
    name: "Fresh Apples",
    price: 103,
    img: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "Crisp and juicy apples.",
    specs: ["1kg Pack", "Rich in Fiber", "Sweet & Fresh"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 14,
    name: "Bananas",
    price: 47,
    img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "Fresh bananas packed with energy.",
    specs: ["1 Dozen", "Potassium Rich", "Farm Fresh"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 15,
    name: "Oranges",
    price: 87,
    img: "https://images.unsplash.com/photo-1547514701-42782101795e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category:"Mobile",
    description: "Juicy and tangy oranges.",
    specs: ["1kg Pack", "Vitamin C Rich", "Citrus Freshness"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 16,
    name: "Strawberries",
    price: 239,
    img: "https://images.unsplash.com/photo-1543528176-61b239494933?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "Mobile",
    description: "Sweet and fresh strawberries.",
    specs: ["500g Pack", "Rich in Antioxidants", "Farm Fresh"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 3001,
    name: "Premium Coffee Maker",
    price: 12999,
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Brew perfect coffee every morning with ease.",
    specs: ["1.5L Capacity", "Auto Shut-off", "Stainless Steel"],
    rating: 4.8,
    reviews: 100
  },
  {
    id: 3002,
    name: "Non-Stick Cookware Set",
    price: 8999,
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Premium cookware set for everyday cooking.",
    specs: ["6 Pieces", "Non-Stick Coating", "Dishwasher Safe"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 3003,
    name: "Smart Blender",
    price: 7999,
    img: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Blend smoothies, soups, and sauces effortlessly.",
    specs: ["1.2L Jar", "Multiple Speeds", "Easy Cleaning"],
    rating: 4.7,
    reviews: 100
  },
  {
    id: 3004,
    name: "Luxury Bedding Set",
    price: 2500,
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Luxurious bedding set for ultimate comfort.",
    specs: ["Queen Size", "100% Cotton", "Machine Washable"],
    rating: 4.6,
    reviews: 100
  },
  {
    id: 3005,
    name: "Air Purifier",
    price: 12999,
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Breathe clean air with our advanced air purifier.",
    specs: ["HEPA Filter", "3 Speed Settings", "Auto Mode"],
    rating: 4.4,
    reviews: 100
  },
 
  
  {
    id: 1,
    name: "Running Shoes",
    price: 89.99,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Lightweight and comfortable shoes for daily runs.",
    specs: ["Men & Women", "Breathable Material", "Shock Absorption"],
    rating: 4.7,
    reviews: 100
  },
  {
    id: 2,
    name: "Basketball",
    price: 49.99,
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Durable basketball for indoor and outdoor games.",
    specs: ["Official Size", "High Grip", "Long Lasting"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 3,
    name: "Yoga Mat",
    price: 29.99,
    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Non-slip yoga mat for all types of exercises.",
    specs: ["Eco-friendly Material", "6mm Thick", "Lightweight"],
    rating: 4.8,
    reviews: 100
  },
  {
    id: 4,
    name: "Dumbbell Set",
    price: 129.99,
    img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Adjustable dumbbells for strength training at home.",
    specs: ["5-25 kg", "Compact Design", "Durable Coating"],
    rating: 4.6,
    reviews: 100
  },
  {
    id: 5,
    name: "Sports Bag",
    price: 59.99,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    description: "Spacious bag for gym and outdoor sports gear.",
    specs: ["Multiple Compartments", "Water Resistant", "Adjustable Straps"],
    rating: 4.4,
    reviews: 100
  },

  {
    id: 6001,
    name: "Lego Building Set",
    price: 2499,
    img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "Creative building blocks for kids to develop motor skills and creativity.",
    specs: ["Ages 6-12", "500+ pieces", "Educational"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 6002,
    name: "Remote Control Car",
    price: 1999,
    img: "https://images.unsplash.com/photo-1535478044878-3ed83d5456ef?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "High-speed RC car with realistic features and long battery life.",
    specs: ["2.4GHz remote", "30 min playtime", "LED lights"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 6003,
    name: "Barbie Dreamhouse",
    price: 5999,
    img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "Multi-level dollhouse with furniture and accessories included.",
    specs: ["3 floors", "10+ accessories", "Elevator"],
    rating: 4.5,
    reviews: 100
  },
  {
    id: 6004,
    name: "Educational Robot",
    price: 3499,
    img: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=400&q=80",
    category: "Mobile",
    description: "Interactive robot that teaches coding basics to children.",
    specs: ["STEM learning", "App controlled", "Voice interaction"],
    rating: 4.5,
    reviews: 100
  },
  // ... include all your other products
];

// ---------------- Scroll to Top Component ----------------
function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button 
      className={`scroll-to-top ${isVisible ? '' : 'hidden'}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <FaArrowUp />
    </button>
  );
}

// ---------------- Banner ----------------
function Banner({ onShopNowClick }) {
  return (
    <div className="banner">
      <div className="container">
        <div className="banner-content">
          <div className="banner-text">
            <h1>Welcome to DIVAKAR'S Mart</h1>
            <p>Your one-stop online shopping destination</p>
            <button className="shop-now" onClick={onShopNowClick}>Shop Now</button>
          </div>
          <div className="banner-image">
            <img
              src="https://media.istockphoto.com/id/1057872152/photo/shopping-bags-of-women-crazy-shopaholic-person-at-shopping-mall-colorful-paper-shopping-bags.jpg?s=612x612&w=0&k=20&c=DFcsrJWbw1wAAEUzEvY0VTh1Nyoii-EttR0BYR5JBxc="
              alt="banner"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- Product Cards ----------------
function ProductCard({ product, addToCart, currentUser, onRequireLogin }) {
  const navigate = useNavigate();
  
  const productUrl = `/product/${encodeURIComponent(product.name.toLowerCase().replace(/\s+/g, "-"))}`;
  
  const handleProductClick = (e) => {
    if (!currentUser) {
      e.preventDefault();
      onRequireLogin();
    }
  };

  const handleAddToCart = () => {
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="filled" />);
      } else {
        stars.push(<FaStar key={i} />);
      }
    }
    
    return stars;
  };

  return (
    <div className="product-card">
      <Link to={productUrl} onClick={handleProductClick}>
        <div className="product-image">
          <img src={product.img} alt={product.name} />
          <div className="product-rating">
            {renderStars(product.rating)} {product.rating} <span>({product.reviews})</span>
          </div>
        </div>
        <h4>{product.name}</h4>
        <p>₹{product.price.toLocaleString("en-IN")}</p>
      </Link>
      <button onClick={handleAddToCart}>
        {currentUser ? "Add to Cart" : "Login to Add"}
      </button>
    </div>
  );
}

// ---------------- Products Section ----------------
function ProductsSection({ title, products, addToCart, id, currentUser, onRequireLogin }) {
  return (
    <div className="products-section" id={id}>
      <div className="container">
        <h2>{title}</h2>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart} 
              currentUser={currentUser}
              onRequireLogin={onRequireLogin}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- Navbar ----------------
function Navbars({ language, setLanguage, cartItems, currentUser, onLogout, onRequireLogin }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    // First try exact match for direct product navigation
    const matchedProduct = allProducts.find(
      (p) => p.name.toLowerCase().replace(/\s+/g, "-") === query.replace(/\s+/g, "-")
    );

    if (matchedProduct) {
      navigate(`/product/${encodeURIComponent(matchedProduct.name.toLowerCase().replace(/\s+/g, "-"))}`);
    } else {
      // If no exact match, navigate to search results page
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  const handleCartClick = (e) => {
    if (!currentUser) {
      e.preventDefault();
      onRequireLogin();
    } else {
      navigate('/cart');
    }
  };

  return (
    <>
      <nav className="top-navbar">
        <div className="container">
          <div className="top-navbar-left">
            <Link to="/" className="brand-logo">
              🛒 DIVAKAR'S Mart
            </Link>
            <div className="top-navbar-location">
              <FaMapMarkerAlt />
              <span>
                Deliver to <b>Guntur 522508</b>
              </span>
            </div>
          </div>

          <div className="top-navbar-center">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>
              <FaSearch />
            </button>
          </div>

          <div className="top-navbar-right">
            <div className="lang-dropdown">
              <FaGlobe /> {language}
              <div className="lang-options">
                {["EN", "हिन्दी", "తెలుగు", "தமிழ்"].map((lang, idx) => (
                  <span key={idx} onClick={() => setLanguage(lang)}>
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {currentUser ? (
              <div className="user-menu">
                <span className="nav-link user-name">
                  <FaUser /> Hi, {currentUser.name}
                </span>
                <div className="user-dropdown">
                  <span onClick={() => navigate("/profile")}>Profile</span>
                  <span onClick={handleLogout} className="logout-btn">
                    <FaSignOutAlt /> Logout
                  </span>
                </div>
              </div>
            ) : (
              <Link to="/login" className="nav-link login-link">
                <FaUser /> Login
              </Link>
            )}
            
            <div className="nav-link cart-icon" onClick={handleCartClick}>
              <FaShoppingCart />
              {cartItems.length > 0 && currentUser && (
                <span className="cart-badge">
                  {cartItems.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ---------------- Secondary Navbar ---------------- */}
      <nav className="second-navbar">
        <div className="container">
          <Link to="/fashion">Fashion</Link>
          <Link to="/electronics">Electronics</Link>
          <Link to="/mobile">Mobile</Link>
          <Link to="/books">Books</Link>
          <Link to="/grocery">Grocery</Link>
          <Link to="/home-kitchen">Home & Kitchen</Link>
          <Link to="/sports">Sports</Link>
          <Link to="/toys">Toys</Link>
        </div>
      </nav>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="login-prompt-modal">
          <div className="login-prompt-content">
            <h3>Login Required</h3>
            <p>Please login to continue shopping and access all features</p>
            <div className="login-prompt-buttons">
              <button onClick={() => navigate('/login')}>Login</button>
              <button onClick={() => setShowLoginPrompt(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ---------------- Product Detail Page ----------------
function ProductDetailPage({ addToCart, currentUser, onRequireLogin }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const product = allProducts.find(
    (p) => p.name.toLowerCase().replace(/\s+/g, "-") === decodeURIComponent(id).toLowerCase()
  );

  if (!product) {
    return (
      <div className="product-detail-container">
        <div className="container">
          <button className="back-button" onClick={() => navigate(-1)}>
            <FaArrowLeft /> Back
          </button>
          <h2>Product not found</h2>
        </div>
      </div>
    );
  }

  const productImages = product.images || [product.img];
  
  const handleBuyNow = () => {
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    addToCart(product);
    navigate("/cart");
  };

  const handleAddToCart = () => {
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    addToCart(product);
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === productImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? productImages.length - 1 : prevIndex - 1
    );
  };

  const selectImage = (index) => {
    setCurrentImageIndex(index);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="star-icon filled" />);
      } else {
        stars.push(<FaStar key={i} className="star-icon" />);
      }
    }
    
    return stars;
  };

  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-detail-container">
      <div className="container">
        <button className="back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>
        
        <div className="product-detail-content">
          <div className="product-detail-left">
            <div className="product-image-container">
              <img 
                src={productImages[currentImageIndex]} 
                alt={product.name} 
                className="main-product-image"
              />
              {productImages.length > 1 && (
                <>
                  <div className="image-navigation">
                    <button className="nav-btn" onClick={prevImage}>
                      <FaChevronLeft />
                    </button>
                    <button className="nav-btn" onClick={nextImage}>
                      <FaChevronRight />
                    </button>
                  </div>
                  <div className="image-thumbnails">
                    {productImages.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`${product.name} view ${index + 1}`}
                        className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                        onClick={() => selectImage(index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="product-detail-right">
            <h1>{product.name}</h1>
            <div className="product-category">{product.category}</div>
            <div className="product-rating-large">
              <div className="stars">
                {renderStars(product.rating)}
              </div>
              <span>{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
            </div>
            <p className="product-price">₹{product.price.toLocaleString("en-IN")}</p>
            
            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
            
            {product.specs && product.specs.length > 0 && (
              <div className="product-specs">
                <h3>Specifications</h3>
                <ul>
                  {product.specs.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
            
            <div className="product-detail-actions">
              <button className="add-to-cart-btn" onClick={handleAddToCart}>
                {currentUser ? "Add to Cart" : "Login to Add to Cart"}
              </button>
              <button className="buy-now-btn" onClick={handleBuyNow}>
                {currentUser ? "Buy Now" : "Login to Buy"}
              </button>
            </div>
          </div>
        </div>
        
        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2>Related Products</h2>
            <div className="products-grid">
              {relatedProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  addToCart={addToCart} 
                  currentUser={currentUser}
                  onRequireLogin={onRequireLogin}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- Footer ----------------
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>About</h3>
              <ul>
                <li>About Us</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Help</h3>
              <ul>
                <li>Payments</li>
                <li>Shipping</li>
                <li>Returns</li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Policy</h3>
              <ul>
                <li>Privacy</li>
                <li>Terms</li>
                <li>Security</li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Social</h3>
              <ul>
                <li>Facebook</li>
                <li>Twitter</li>
                <li>Instagram</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 TopMart. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------------- Login Prompt Modal ----------------
function LoginPrompt({ show, onClose, onLogin }) {
  if (!show) return null;

  return (
    <div className="login-prompt-overlay">
      <div className="login-prompt-modal">
        <div className="login-prompt-content">
          <h3>🔐 Login Required</h3>
          <p>Please login to continue shopping and access all features</p>
          <div className="login-prompt-buttons">
            <button className="login-btn" onClick={onLogin}>
              Login / Register
            </button>
            <button className="cancel-btn" onClick={onClose}>
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- Main App ----------------
function App() {
  const [language, setLanguage] = useState("EN");
  const [cartItems, setCartItems] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const navigate = useNavigate();

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    setShowLoginPrompt(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCartItems([]);
    localStorage.removeItem('currentUser');
  };

  const handleRequireLogin = () => {
    setShowLoginPrompt(true);
  };

  const handleCloseLoginPrompt = () => {
    setShowLoginPrompt(false);
  };

  const handleLoginPrompt = () => {
    setShowLoginPrompt(false);
    navigate('/login');
  };

  const addToCart = (product) => {
    if (!currentUser) {
      handleRequireLogin();
      return;
    }
    
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const updateCartItemQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const handleShopNowClick = () => {
    const featuredSection = document.getElementById('featured-products');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter products for different sections
  const electronicsProducts = allProducts.filter(p => p.category === "Electronics");
  const fashionProducts = allProducts.filter(p => p.category === "Fashion");
  const mobileProducts = allProducts.filter(p => p.category === "Mobile");
  
  // For featured products, show a mix of Electronics, Fashion and Mobile
  const featuredProducts = [
    ...electronicsProducts.slice(0, 2), 
    ...fashionProducts.slice(0, 2), 
    ...mobileProducts.slice(0, 2)
  ];

  return (
    <div className="app-container">
      <Navbars 
        language={language} 
        setLanguage={setLanguage} 
        cartItems={cartItems}
        currentUser={currentUser}
        onLogout={handleLogout}
        onRequireLogin={handleRequireLogin}
      />

      <div className="main-content">
        <Routes>
          {/* Home page - Public (no login required to view products) */}
          <Route
            path="/"
            element={
              <>
                <Banner onShopNowClick={handleShopNowClick} />
                <ProductsSection 
                  id="featured-products"
                  title="Featured Products" 
                  products={featuredProducts} 
                  addToCart={addToCart} 
                  currentUser={currentUser}
                  onRequireLogin={handleRequireLogin}
                />
                <ProductsSection 
                  title="Electronics" 
                  products={electronicsProducts} 
                  addToCart={addToCart} 
                  currentUser={currentUser}
                  onRequireLogin={handleRequireLogin}
                />
                <ProductsSection 
                  title="Fashion" 
                  products={fashionProducts} 
                  addToCart={addToCart} 
                  currentUser={currentUser}
                  onRequireLogin={handleRequireLogin}
                />
                <ProductsSection 
                  title="Mobile" 
                  products={mobileProducts} 
                  addToCart={addToCart} 
                  currentUser={currentUser}
                  onRequireLogin={handleRequireLogin}
                />
              </>
            }
          />

          {/* Login page */}
          <Route 
            path="/login" 
            element={
              currentUser ? <Navigate to="/" replace /> : <Login onLoginSuccess={handleLoginSuccess} />
            } 
          />

          {/* Product Detail - Public to view, but requires login for actions */}
          <Route 
            path="/product/:id" 
            element={
              <ProductDetailPage 
                addToCart={addToCart} 
                currentUser={currentUser}
                onRequireLogin={handleRequireLogin}
              />
            } 
          />

          {/* Search Results Page */}
          <Route 
            path="/search" 
            element={
              <SearchResults 
                addToCart={addToCart} 
                allProducts={allProducts}
                currentUser={currentUser}
                onRequireLogin={handleRequireLogin}
              />
            } 
          />

          {/* Category pages - Public */}
          <Route 
            path="/fashion" 
            element={<Fashion addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />
          <Route 
            path="/electronics" 
            element={<Electronics addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />
          <Route 
            path="/mobile" 
            element={<Mobile addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />
          <Route 
            path="/books" 
            element={<Books addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />
          <Route 
            path="/grocery" 
            element={<Grocery addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />
          <Route 
            path="/home-kitchen" 
            element={<HomeKitchen addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />
          <Route 
            path="/sports" 
            element={<Sports addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />
          <Route 
            path="/toys" 
            element={<Toys addToCart={addToCart} currentUser={currentUser} onRequireLogin={handleRequireLogin} />} 
          />

          {/* Protected Routes - Require Login */}
          <Route 
            path="/cart" 
            element={
              currentUser ? (
                <Cart 
                  cartItems={cartItems} 
                  updateQuantity={updateCartItemQuantity}
                  removeFromCart={removeFromCart}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/checkout" 
            element={
              currentUser ? (
                <Checkout 
                  cartItems={cartItems}
                  clearCart={clearCart}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/order-confirmation" 
            element={
              currentUser ? <OrderConfirmation /> : <Navigate to="/login" replace />
            } 
          />

          {/* Redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer />
      <ScrollToTop />
      
      {/* Login Prompt Modal */}
      <LoginPrompt 
        show={showLoginPrompt}
        onClose={handleCloseLoginPrompt}
        onLogin={handleLoginPrompt}
      />
    </div>
  );
}

// Wrap App with Router
function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;