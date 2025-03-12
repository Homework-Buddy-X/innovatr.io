import "../assets/css/style.css";
import "../assets/css/responsive.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Divein from "../components/DiveIn";
import Mission from "../components/about/Mission";
import WhatWeDo from "../components/about/WhatWeDo";
import SideElement from "../components/SideElement";
import WhyInnovatr from "../components/about/WhyInnovatr";
import NavbarArrow from "../components/navbar-arrow";

function About() {
  window.scrollTo(0, 0);
  return (
    <>
      <div className="wrapper about">
        <div
          className="gradient-circle"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            transform: "translateY(-60%)",
            width: "1500px",
            height: "1500px",
          }}
        />
        <div className="main-wrapper">
          <SideElement swap={true} empty={true} />

          <div className="container">
            <Navbar />
            <Mission />
          </div>
          <SideElement swap={false} empty={true} />
        </div>
        <WhatWeDo />
        <WhyInnovatr />

        <Divein />

        <Footer />

        <NavbarArrow />
      </div>
    </>
  );
}

export default About;
