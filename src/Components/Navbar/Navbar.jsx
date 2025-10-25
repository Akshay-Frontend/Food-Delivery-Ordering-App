import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { StoreContext } from "../../Context Api use/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("Home");  //  ya-ha pe hum koi bhi li fix kr sa-kte hai  home  etc.
  const [openMenu, setOpenMenu] = useState(false);
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className="navbar">
      <Link to={"/"}>
        {" "}
        <img src={assets.logo} alt="" className="logo" />{" "}
      </Link>
      <div className="menu-toggle" onClick={() => setOpenMenu(!openMenu)}>
        <span className={openMenu ? "bar open" : "bar"}></span>
        <span className={openMenu ? "bar open" : "bar"}></span>
        <span className={openMenu ? "bar open" : "bar"}></span>
      </div>

      <ul className={`navbar-menu ${openMenu ? "open" : ""}`}>
        <Link
          to={"/"}
          onClick={() => setMenu("Home")}
          className={menu === "Home" ? "active" : ""}
        >
          Home{" "}
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("Menu")}
          className={menu === "Menu" ? "active" : ""}
        >
          Menu{" "}
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("Mobile-App")}
          className={menu === "Mobile-App" ? "active" : ""}
        >
          Mobile-App
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("Contact-US")}
          className={menu === "Contact-US" ? "active" : ""}
        >
          Contact-US{" "}
        </a>
      </ul>
      <div className="navbar-right">
        {/* <img
          className="display-none-mobile"
          src={assets.search_icon}
          alt={assets.search_icon}
        /> */}
        <div className="navbar-search-icon">
          <Link to={"/cart"}>
            {" "}
            <img  className="mobile-view" src={assets.basket_icon} alt={assets.basket_icon} />{" "}
          </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        <button className="mobSet" onClick={() => setShowLogin(true)}> Sign Up </button>
      </div>
    </div>
  );
};

export default Navbar;
