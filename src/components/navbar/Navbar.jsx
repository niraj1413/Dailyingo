import { FaHeart } from "react-icons/fa6";
import { FaShoppingBag, FaSearch } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { TbMenu3 } from "react-icons/tb";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from  "../../Redux/slices/searchSlice"  



const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact Us", href: "/contact" },
];

const Navbar = ({ openCart }) => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.search.query);
 const cart = useSelector(state => state.cart.cart);

   const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
 

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 bg-white z-50 transition ${
        isScrolled ? "shadow-xl" : ""
      }`}
    >
      <nav className="flex max-w-[1400px] mx-auto justify-between items-center h-[12vh] px-6">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold">
          Dail<span className="text-orange-500 uppercase">Y</span>ingo
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-x-10">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <Link
                to={item.href}
                className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-x-5">
          {/* Search */}
          <div className="hidden md:flex items-center border-2 border-orange-500 p-1 rounded-full">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 bg-transparent px-3 outline-none"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />
            
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white">
              <FaSearch />
            </button>
          </div>

          <FaHeart className="text-2xl cursor-pointer hover:text-orange-500" />
          <div className="relative cursor-pointer" onClick={openCart}>
          <FaShoppingBag className="text-2xl cursor-pointer hover:text-orange-500" />
              {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white px-2 rounded-full text-xs">
                {totalQty}
              </span>
            )}
          </div>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setShowMenu(!showMenu)}
          >
            {showMenu ? <TbMenu3 /> : <GiHamburgerMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <ul
          className={`md:hidden absolute left-1/2 top-24 w-[90%] max-w-sm
          bg-white rounded-xl p-8 flex flex-col gap-y-6 text-center
          transform -translate-x-1/2 transition-all duration-300
          ${showMenu ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        >
           <div className="flex items-center border-2 border-orange-500 p-1 rounded-full">
    <input
      type="text"
      placeholder="Search..."
      className="flex-1 bg-transparent px-3 outline-none"
      value={searchQuery}
      onChange={(e) => dispatch(setSearchQuery(e.target.value))}
    />
    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white">
      <FaSearch />
    </button>
  </div>
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <Link
                to={item.href}
                onClick={() => setShowMenu(false)}
                className="font-semibold text-zinc-800 hover:text-orange-500"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
