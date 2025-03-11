import "../../assets/css/about/what-we-do.css";
import icon from "../../assets/images/Blockchain, blocks, new block, lock.svg";
import icon1 from "../../assets/images/Nft, blockchain, pictures, illustrations, design, image.svg";

import icon2 from "../../assets/images/Nft, blockchain, crypto, non-fungible token, globe, flow.svg";

import icon3 from "../../assets/images/Nft, blockchain, graphics, art, design, illustration.svg";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import middleAnimation from "../../assets/lotties/middle.json";
import topAnimation from "../../assets/lotties/topMobile.json";
import bottomAnimation from "../../assets/lotties/botMobile.json";

function WhatWeDo() {
  const navigate = useNavigate();
  return (
    <section
      className="what-we-do"
      style={{
        position: "relative",
      }}
    >
      <div className="lottie-middle">
        <Lottie animationData={middleAnimation} loop={true} />
      </div>
      <div className="lottie-top">
        <Lottie animationData={topAnimation} loop={true} />
      </div>
      <div className="lottie-bottom">
        <Lottie animationData={bottomAnimation} loop={true} />
      </div>
      <h2 className="bai">What We Do</h2>

      <span className="bai">
        Innovatr allows creators to tokenize their music, art, real estate, and
        IP. This <br /> enables fans and investors to own fractional shares in
        the projects they <br /> believe in.
      </span>

      <div className="what-we-do-main">
        <div className="cards-container">
          <div className="card">
            <img src={icon} alt="" />
            <div className="what-we-do-card-text">
              <p>Music</p>
              <span>Invest in tokenized albums, singles, and royalties.</span>
            </div>
          </div>

          <div className="card">
            <img src={icon1} alt="" />
            <div className="what-we-do-card-text">
              <p>Art</p>
              <span>Invest in tokenized albums, singles, and royalties.</span>
            </div>
          </div>
          <div className="card">
            <img src={icon2} alt="" />
            <div className="what-we-do-card-text">
              <p>Real Estate</p>
              <span>Invest in tokenized albums, singles, and royalties.</span>
            </div>
          </div>

          <div className="card">
            <img src={icon3} alt="" />
            <div className="what-we-do-card-text">
              <p>Intellectual Property</p>
              <span>Invest in tokenized albums, singles, and royalties.</span>
            </div>
          </div>
        </div>
      </div>
      <div className="buttons">
        <button onClick={() => navigate("/tokenization")} className="filled">
          Tokenization
        </button>
        <button
          onClick={() =>
            window.open("https://innovatr.gitbook.io/whitepaper", "_blank")
          }
          className="gradient-border-button "
        ></button>
      </div>
    </section>
  );
}

export default WhatWeDo;
