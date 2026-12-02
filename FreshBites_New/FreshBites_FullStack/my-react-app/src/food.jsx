import { useState } from "react";
import Footer from "./footer";
// images
import Chees from "./assets/b-1.jpg";
import Veg from "./assets/b-2.jpg";
import Margherita from "./assets/b-3.jpg";
import French from "./assets/b-4.jpg";
import Cold from "./assets/b-5.png";
import Chicken from "./assets/b-1.jpg"
import Vegetarian from "./assets/p-1.jpg"
import Seafood from "./assets/p-2.jpg"
import Maxican from "./assets/p-3.jpg"
import Mushrom from "./assets/p-4.jpg"
import Image from "./image";
import { useCart } from "./CartContext";
import { useDispatch } from "react-redux";
import { addToCart as addToCartAction } from "./cartSlice";
export default function Food() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const { addToCart, cartItems } = useCart(); 
  const dispatch = useDispatch(); 
  const foods = [
    { id: 1, name: "Cheese Burger", price: 149, image: Chees },
    { id: 2, name: "Veg Burger", price: 129, image: Veg },
    { id: 3, name: "Margherita Pizza", price: 299, image: Margherita },
    { id: 4, name: "French Fries", price: 99, image: French },
    { id: 5, name: "Cold Drink", price: 59, image: Cold },
    {id:6,name:"Chicken",price:100,image:Chicken},
    {id:7,name:"Vegetarian Pizza",price:120,image:Vegetarian},
    {id:8,name:"Seafood Pizza",price:160,image:Seafood},
    {id:9,name:"Maxican Green Wave",price:180,image:Maxican},
    {id:10,name:"Pizza With Mushroom",price:200,image:Mushrom}
  ];

  /* 🔍 SEARCH */
  let filteredFoods = foods.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  
  );

  /* 🔃 SORT */
  if (sort === "az") {
    filteredFoods.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sort === "za") {
    filteredFoods.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (sort === "low") {
    filteredFoods.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredFoods.sort((a, b) => b.price - a.price);
  }
  

  return (
    <div>
      <Image title="All Foods" />

<div className="max-w-7xl mx-auto px-6 py-12">
      {/* SEARCH + SORT BAR */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">

        {/* Search */}
        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="">Sort By</option>
          <option value="az">Name A - Z</option>
          <option value="za">Name Z - A</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
        </select>

      </div>

      {/* FOOD GRID */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
  {filteredFoods.length === 0 ? (
    <p className="col-span-full text-center text-gray-500">
      No food found 😢
    </p>
  ) : (
    filteredFoods.map((food) => (
      <div
        key={food.id}
        className="bg-white border border-gray-100
                  shadow-sm hover:shadow-md transition
                  p-8 flex flex-col"
      >
        {/* Image */}
        <img
          src={food.image}
          alt={food.name}
          className="w-36 h-36 mx-auto object-contain"
        />

        {/* Title */}
        <h3 className="mt-6 font-semibold text-lg text-center text-gray-900">
          {food.name}
        </h3>

        {/* Bottom Row */}
        <div className="mt-auto flex items-center justify-between pt-6">
          {/* Price - Left */}
          <span className="text-red-500 font-bold text-lg">
            ₹{food.price}
          </span>

          {/* Button - Right */}
          <button
            className="bg-red-500 text-white
                       px-5 py-2 rounded-lg
                       hover:bg-red-600 transition"
            onClick={() => dispatch(addToCartAction(food))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    ))
  )}
</div>


      
    </div>
    <Footer/>
    
    </div>
  );
}
