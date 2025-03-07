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

function Tokenization() {
  window.scrollTo(0, 0);
  return (
    <>
      <div className="wrapper tokenization">
        <div className="main-wrapper">
          <SideElement empty={true} />
          <div className="container">
            <Navbar />
          </div>

          <SideElement empty={true} />
        </div>
        <TokenizationMain />

        <WhatIsTokenization />

        <div className="main-wrapper">
          <SideElement empty={true} />

          <div className="container">
            <TokenizationWork />
          </div>
          <SideElement empty={true} />
        </div>
        <WhyTokenize />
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
