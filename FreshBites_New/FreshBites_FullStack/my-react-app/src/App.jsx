import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./navbar";
import Home from "./home";
import PopularFoods from "./PopularFoods";
import HotPizza from "./HotPizza";
import Footer from "./footer";
import Food from "./food";
import Cart from "./cart";
import { CartProvider } from "./CartContext";
import Contact from "./contact";
import PaymentFormPage from "./paymentForm";
import Login from "./login";
import Signup from "./signup";
import Image from "./image";
import MyOrders from "./MyOrders";
import TrackOrder from "./TrackOrder";
import Profile from "./Profile";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/PopularFoods" element={<PopularFoods />} />
        <Route path="/HotPizza" element={<HotPizza />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/food" element={<Food />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/CartContext" element={<CartProvider />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/paymentForm" element={<PaymentFormPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/image" element={<Image />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/track-order/:id" element={<TrackOrder />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
