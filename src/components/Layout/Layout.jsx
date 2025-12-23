import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import Cart from "../Cart/Cart";

const Layout = () => {
  const [showCart, setShowCart] = useState(false);

  return (
    <div>
      {/* Navbar always visible */}
      <Navbar openCart={() => setShowCart(true)} />

      {/* Page content */}
      <Outlet />

      {/* Cart Drawer */}
      {showCart && <Cart closeCart={() => setShowCart(false)} />}

      {/* Footer always visible */}
      <Footer />
    </div>
  );
};

export default Layout;
