import "../assets/css/navbararrow.css";
import arrow from "../assets/images/navbar-arrow.webp";

const NavbarArrow = () => {
  const handleClick = () => {
    window.scrollTo(0, 0);
  };
  return (
    <img onClick={handleClick} className="navbar-arrow" src={arrow} alt="" />
  );
};

export default NavbarArrow;
