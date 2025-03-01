import Tokenization from "../../pages/Tokenization";
import "../../assets/css/tokenization/tokenizationwork.css";
import image from "../../assets/images/Blockchain, blocks, new block, lock.svg";
import image2 from "../../assets/images/Ethereum, cryptocurrency, Eth, crypto.svg";

import image3 from "../../assets/images/hand, token, gold, treasure(1).svg";

function TokenizationWork() {
  return (
    <>
      <section className="tokenization-work">
        <h2 className="bai work-desk">
          How Does Tokenization Work on Innovatr?
        </h2>
        <h2 className="bai work-mobile">What We Do?</h2>

        <p className="colored bai work-desk">Accessible Ownership for All</p>
        <p className="work-mobile work-mobile-text">
          Innovatr allows creators to tokenize their music, art, real estate,
          and IP. This enables fans and investors to own fractional shares in
          the projects they believe in.
        </p>

        <div className="tokenization-items-cont">
          <div className="tokenization-item">
            <img src={image2} alt="" />
            <div className="tokenization-text">
              <p className="bai">Creators tokenize their work</p>
              <span>
                Music albums, art pieces, properties, or intellectual property.
              </span>
            </div>
          </div>

          <div className="tokenization-item">
            <img src={image} alt="" />
            <div className="tokenization-text">
              <p className="bai">Democratizing access</p>
              <span>
                High-value assets are no longer reserved for the wealthy. Fans
                and investors alike can now own a piece of the future.
              </span>
            </div>
          </div>
          <div className="tokenization-item">
            <img src={image3} alt="" />
            <div className="tokenization-text">
              <p className="bai">Fractional ownership</p>
              <span>
                Ownership is divided into small shares (tokens) that anyone can
                invest in.
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TokenizationWork;
