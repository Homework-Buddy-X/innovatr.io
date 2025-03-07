import React from "react";
import "../assets/css/navbararrow.css";

const NavbarArrow = () => {
  const handleClick = () => {
    window.scrollTo(0, 0);
  };
  return (
    <img
      onClick={handleClick}
      className="navbar-arrow"
      src="/src/assets/images/navbar-arrow.webp"
      alt=""
    />
  );
};

export default NavbarArrow;
