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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AnimatedGlow />
      <div className="wrapper">
        <div className="main-wrapper">
          <div style={{ position: "relative" }}>
            <div
              className="gradient-circle"
              style={{
                position: "absolute",
                top: "20%",
                right: "-30%",
                width: "1500px",
                height: "1500px",
              }}
            />
            <div
              className="gradient-circle"
              style={{
                position: "absolute",
                bottom: "20%",
                right: "-75%",
                width: "1500px",
                height: "1500px",
              }}
            />
            <SideElement swap={true} empty={false} count={2} />
          </div>

          <div className="container">
            <Navbar />
            <Music />
            <Phase />
            <DiveIn />
          </div>
          <div style={{ position: "relative" }}>
            <div
              className="gradient-circle"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "1500px",
                height: "1500px",
              }}
            />
            <div
              className="gradient-circle"
              style={{
                position: "absolute",
                bottom: "30%",
                right: "10%",
                width: "1500px",
                height: "1500px",
              }}
            />
            <div
              className="gradient-circle"
              style={{
                position: "absolute",
                bottom: "18%",
                right: 0,
                width: "1500px",
                height: "1500px",
              }}
            />
            <SideElement swap={false} empty={false} count={2} />
          </div>
        </div>

        <Footer />
        <NavbarArrow />
      </div>
    </>
  );
}

export default Roadmap;
