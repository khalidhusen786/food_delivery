import{ useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Footer from "./components/Footer/Footer";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import { TypeAnimation } from 'react-type-animation';
import { Typist } from 'react-typist';
import gifImage from './assets/gif.png'

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
 
  return (
    <>
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="app">
    
        <Navbar setShowLogin={setShowLogin} />
        {/* <div className="right-side-text">
        <img src={gifImage} alt="GIF Image" className="gif-image" /> */}
       
        {/* </div> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
