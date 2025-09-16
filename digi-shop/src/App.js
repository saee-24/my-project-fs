import './App.css';
import Header from './Header';
import Categories from './Categories';
import Offers from './Offers';
import Greetings from './Greetings';
import GreetingsUsers from './GreetingsUsers';
import ProductPanel from './ProductPanel';
import Banner from './Banner';
import Cart from "./Cart";
import CategoryProducts from "./CategoryProducts";
import React, { useState } from "react";
import Product from './Product';



function App() {
  const offersData = [
    { title: "Smartphone Bonanza", discount: 30 },
    { title: "Laptop Mega Sale", discount: 25 },
    { title: "Headphone Fest", discount: 40 }
  ];
  const productsList = [
  { name: "OnePlus 13R", price: 44999, brand: "OnePlus" },
  { name: "iPhone 15", price: 79999, brand: "Apple" },
  { name: "Samsung S24", price: 69999, brand: "Samsung" },
  { name: "Vivo V30", price: 34999, brand: "Vivo" },
  { name: "Pixel 9", price: 84999, brand: "Google" }
];
const [selectedCategory, setSelectedCategory] = useState(null);

  // Greet user (1.a)
  const greeting = "Welcome to Digi Shop!";

  // Compound Interest (1.b)
  const calculateCompoundInterest = (P, r, t) => P * Math.pow((1 + r / 100), t);
  const interest = calculateCompoundInterest(10000, 5, 2).toFixed(2);

  // All products (used for destructuring and price display)
  const allProducts = [
    { name: "OnePlus 13R", price: 44999 },
    { name: "iPhone 15", price: 79999 },
    { name: "Samsung S24", price: 69999 },
    { name: "Vivo V30", price: 34999 },
    { name: "Pixel 9", price: 84999 }
  ];

  // Destructuring (3.a & 3.b)
  const [first, ...midProducts] = allProducts;
  const last = midProducts.pop();

  // Object Destructuring (3.c)
  const { name: firstName, price: firstPrice } = first;
  const { name: lastName, price: lastPrice } = last;

  // Discounted Price (2.b)
  const getDiscountedPrice = (price, discountPercent) => price - (price * discountPercent / 100);

  // Final Display Data
  const discountedOutput = allProducts.map(product => {
    const discountPercent = 11; // example
    const newPrice = getDiscountedPrice(product.price, discountPercent);
    return `${product.name} worth MRP ₹${product.price} is now ₹${newPrice.toFixed(0)}`;
  });
console.log("selectedCategory:", selectedCategory);

  return (
    <div className="App">
      <Header  />
      <Categories />
      <Offers offers={offersData} />
      <Greetings />
      <GreetingsUsers />
      <ProductPanel products={productsList} />
      <Banner />
      <div style={{ marginTop: '10px' }}></div>
      <Cart  />
      {!selectedCategory ? (
  <Categories onCategoryClick={setSelectedCategory} />
) : (
  <CategoryProducts
    category={selectedCategory}
    goBack={() => setSelectedCategory(null)}
  />
)}


      {/* New Visual Output Starts Here */}
      <div className="concepts-section">
        <h2>{greeting}</h2>
        <p>Compound Interest on ₹10,000 at 5% for 2 years = ₹{interest}</p>

        <h3>Discounted Products</h3>
        <ul>
          {discountedOutput.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>

        <h3>Destructured Products</h3>
        <p>First Product: {firstName} - ₹{firstPrice}</p>
        <p>Last Product: {lastName} - ₹{lastPrice}</p>
      </div> 
    </div>
  );
}
export default App;
