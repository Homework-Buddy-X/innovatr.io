import Tokenization from "../../pages/Tokenization";
import "../../assets/css/tokenization/whatistokenization.css";

import image from "../../assets/images/tokenomics1 1.png";

function WhatIsTokenization() {
  return (
    <>
      <section className="what-is-tokenization">
        <div className="tokenization-background">
          <div className="what-is-tokenization-left">
            <img src={image} alt="" />
          </div>
          <div className="what-is-tokenization-right">
            <h2 className="bai">What is Tokenization?</h2>
            <p className="colored bai">
              Transforming Creativity into <br /> Investment{" "}
            </p>
            <span>
              Tokenization is the process of converting valuable creative
              assets—such as music, art, real estate, and intellectual property
              (IP)—into digital tokens that represent fractional ownership.{" "}
            </span>{" "}
            <div className="mobile-gap"></div>
            <span>
              {" "}
              At Innovatr, tokenization enables creators to share ownership
              directly with their communities and investors, breaking down
              traditional barriers and allowing wider access to previously
              exclusive assets.
            </span>
            <div className="buttons">
              <button className="filled">Read More</button>
              <button className="gradient-border-button">Whitepaper</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhatIsTokenization;
