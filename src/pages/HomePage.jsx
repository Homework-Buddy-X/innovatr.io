import { useEffect } from "react";
import "../assets/css/style.css";
import "../assets/css/responsive.css";
import "../assets/css/mobile.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SideElement from "../components/SideElement";
import StartProject from "../components/StartProject";
import Built from "../components/Built";
import Revolutionizing from "../components/Revolutionizing";
import Creator from "../components/Creator";
import Platform from "../components/Platform";
import Roadmap from "../components/Roadmap";
import Divein from "../components/DiveIn";
import NavbarArrow from "../components/navbar-arrow";
import AnimatedGlow from "../components/AnimatedGlow";

function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AnimatedGlow />

      <div className="wrapper">
        <div className="main-wrapper">
          <SideElement swap={true} empty={false} className="side-element" />
          <div className="container">
            <Navbar />
            <StartProject />
            <div style={{ position: "relative" }}>
              <div
                className="gradient-circle"
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "1500px",
                  height: "1500px",
                }}
              />
              <Revolutionizing />
            </div>
            <div style={{ position: "relative" }}>
              <div
                className="gradient-circle"
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "1500px",
                  height: "1500px",
                }}
              />
              <Built />
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div
              className="gradient-circle"
              style={{
                position: "absolute",
                top: "10%",
                right: "-20%",
                width: "1500px",
                height: "1500px",
              }}
            />
            <SideElement swap={false} empty={false} className="side-element" />
          </div>
        </div>
        <Creator />
        <Platform />
        <Roadmap />
        <Divein />
        <Footer className="footer" />
        <NavbarArrow />
      </div>
    </>
  );
}

export default HomePage;
