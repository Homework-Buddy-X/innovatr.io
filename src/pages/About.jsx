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
        {/* <svg
          className="bgcircle-about-top"
          width="1943"
          height="1943"
          viewBox="0 0 1943 1943"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            opacity="0.36"
            cx="971.5"
            cy="971.5"
            r="971.5"
            fill="url(#paint0_radial_381_4282)"
            fill-opacity="0.38"
          />
          <defs>
            <radialGradient
              id="paint0_radial_381_4282"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(971.5 971.5) rotate(49.1069) scale(876.348)"
            >
              <stop stop-color="#FFC9B8" />
              <stop offset="1" stop-color="#C0684C" stop-opacity="0" />
            </radialGradient>
          </defs>
        </svg> */}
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

        {/* <svg
          className="bgcircle-about-bottom"
          width="1943"
          height="1943"
          viewBox="0 0 1943 1943"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            opacity="0.36"
            cx="971.5"
            cy="971.5"
            r="971.5"
            fill="url(#paint0_radial_381_4282)"
            fill-opacity="0.38"
          />
          <defs>
            <radialGradient
              id="paint0_radial_381_4282"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(971.5 971.5) rotate(49.1069) scale(876.348)"
            >
              <stop stop-color="#FFC9B8" />
              <stop offset="1" stop-color="#C0684C" stop-opacity="0" />
            </radialGradient>
          </defs>
        </svg> */}
        <NavbarArrow />
      </div>
    </>
  );
}

export default About;
