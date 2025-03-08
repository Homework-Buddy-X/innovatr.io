import "../assets/css/style.css";
import "../assets/css/responsive.css";

import Footer from "../components/Footer";
import SideElement from "../components/SideElement";
import Navbar from "../components/Navbar";
import Music from "../components/roadmap/Music";
import Phase from "../components/roadmap/Phase";
import DiveIn from "../components/DiveIn";
import NavbarArrow from "../components/navbar-arrow";
import { useEffect } from "react";
import AnimatedGlow from "../components/AnimatedGlow";

function Roadmap() {
  const nonGlowComponents = ["side-element"];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AnimatedGlow nonGlowComponents={nonGlowComponents} />
      <div className="wrapper">
        <div className="main-wrapper">
          <SideElement swap={true} empty={false} count={2} />

          <div className="container">
            <Navbar />
            <Music />
            <Phase />
            <DiveIn />
          </div>
          <SideElement swap={false} empty={false} count={2} />
        </div>

        <Footer />
        <NavbarArrow />
      </div>
    </>
  );
}

export default Roadmap;
