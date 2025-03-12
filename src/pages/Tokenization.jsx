import "../assets/css/style.css";
import "../assets/css/responsive.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SideElement from "../components/SideElement";
import Divein from "../components/DiveIn";
import TokenizationWork from "../components/tokenization/TokenizationWork";
import TokenizationMain from "../components/tokenization/TokenizationMain";
import WhatIsTokenization from "../components/tokenization/WhatIsTokenization";
import TokenizationAction from "../components/tokenization/TokenizationAction";
import WhyTokenize from "../components/tokenization/WhyTokenize";
import GetStarted from "../components/tokenization/GetStarted";
import NavbarArrow from "../components/navbar-arrow";
import AnimatedGlow from "../components/AnimatedGlow";

function Tokenization() {
  window.scrollTo(0, 0);
  return (
    <>
      <div className="wrapper tokenization">
        <div className="main-wrapper">
          <SideElement empty={true} />
          <div className="container" style={{ zIndex: 9999 }}>
            <Navbar />
          </div>

          <SideElement empty={true} />
        </div>
        <TokenizationMain />
        <AnimatedGlow />

        <div style={{ position: "relative" }}>
          <div
            className="gradient-circle"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              transform: "translateX(50%)",
              width: "1500px",
              height: "1500px",
            }}
          />
          <WhatIsTokenization />
        </div>
        <div className="main-wrapper">
          <SideElement empty={true} />

          <div className="container" style={{ position: "relative" }}>
            <div
              className="gradient-circle"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "1500px",
                height: "1500px",
              }}
            />
            <TokenizationWork />
          </div>
          <SideElement empty={true} />
        </div>
        <div style={{ position: "relative" }}>
          <div
            className="gradient-circle"
            style={{
              position: "absolute",
              bottom: 0,
              transform: "translateY(50%)",
              right: 0,
              width: "1500px",
              height: "1500px",
            }}
          />
          <WhyTokenize />
        </div>
        <GetStarted />
        <TokenizationAction />

        <Divein />

        <Footer />
        <NavbarArrow />
      </div>
    </>
  );
}

export default Tokenization;
