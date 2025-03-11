import "../assets/css/creator.css";
import image from "../assets/images/Untitled-1 1(1).webp";
import icon from "../assets/images/Blockchain, blocks, new block, lock.svg";
import icon1 from "../assets/images/exchange integration, exchange wallet, money, currency, cryptocurrency.svg";
import icon2 from "../assets/images/user, search, magnifier, person, Nft, blockchain.svg";
import icon3 from "../assets/images/hand, token, gold, treasure.svg";
import icon4 from "../assets/images/laptop, Nft, blockchain, crypto, non-fungible token.svg";
import icon5 from "../assets/images/decentralized autonomous organization, DAO, team, group, tick, network.svg";
import Lottie from "lottie-react";
import middleAnimation from "../assets/lotties/middle.json";
import topAnimation from "../assets/lotties/topMobile.json";
import bottomAnimation from "../assets/lotties/botMobile.json";
function Creator() {
  return (
    <>
      <section className="creatorSec">
        <div className="lottie-middle">
          <Lottie animationData={middleAnimation} loop={true} />
        </div>
        <div className="lottie-top">
          <Lottie animationData={topAnimation} loop={true} />
        </div>
        <div className="lottie-bottom">
          <Lottie animationData={bottomAnimation} loop={true} />
        </div>
        <h2 className="bai">
          Own, Invest, Thrive <br />
          in the Creator Economy
        </h2>

        <div className="main">
          <div className="left">
            <div className="left-aligner">
              <div className="card">
                <img src={icon} alt="" />
                <div className="creator-card-text">
                  <p className="bai">Blockchain Freedom & Security</p>
                  <span>
                    Choose the blockchain that fits your needs <br /> while
                    ensuring transparent, traceable, and <br />
                    secure transactions.
                  </span>
                </div>
              </div>

              <div className="card">
                <img src={icon1} alt="" />
                <div className="creator-card-text">
                  <p className="bai">Integrated Wallet & Marketplace</p>
                  <span>
                    Choose the blockchain that best suits your needs, <br />{" "}
                    ensuring flexibility, scalability, and security.
                  </span>
                </div>
              </div>

              <div className="card">
                <img src={icon2} alt="" />
                <div className="creator-card-text">
                  <p className="bai">Scalable & Community-Driven</p>
                  <span>
                    Designed for growth with multichain <br /> support,
                    exclusive perks, and collaboration <br /> ]opportunities for
                    token holders.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="center">
            <img src={image} alt="" />
          </div>
          <div className="right">
            <div className="card mobile">
              <div className="right-mobile-img">
                <img src={icon} alt="" />
              </div>
              <div className="creator-card-text">
                <p className="bai">Blockchain Freedom & Security</p>
                <span>
                  Choose the blockchain that fits your needs <br /> while
                  ensuring transparent, traceable, and <br />
                  secure transactions.
                </span>
              </div>
            </div>

            <div className="card mobile">
              <div className="right-mobile-img">
                <img src={icon1} alt="" />
              </div>
              <div className="creator-card-text">
                <p className="bai">Integrated Wallet & Marketplace</p>
                <span>
                  Choose the blockchain that <br />
                  best suits your needs, ensuring flexibility, scalability, and
                  security.
                </span>
              </div>
            </div>

            <div className="card mobile">
              <div className="right-mobile-img">
                <img src={icon2} alt="" />
              </div>
              <div className="creator-card-text">
                <p className="bai">Scalable & Community-Driven</p>
                <span>
                  Designed for growth with multichain <br /> support, exclusive
                  perks, and collaboration <br /> ]opportunities for token
                  holders.
                </span>
              </div>
            </div>
            <div className="card">
              <div className="right-mobile-img">
                <img src={icon3} alt="" />
              </div>
              <div className="creator-card-text">
                <p className="bai">
                  Fractional Ownership & <br /> Resale Royalties
                </p>
                <span>
                  Tokenize creative projects, allowing supporters to invest and
                  share in success, with creators earning from secondary sales.
                </span>
              </div>
            </div>

            <div className="card">
              <div className="right-mobile-img">
                <img src={icon4} alt="" />
              </div>

              <div className="creator-card-text">
                <p className="bai">Exclusive Community Access</p>
                <span>
                  Token holders unlock private groups, early <br /> releases,
                  and direct collaboration with <br /> creators..
                </span>
              </div>
            </div>

            <div className="card">
              <div className="right-mobile-img">
                <img src={icon5} alt="" />
              </div>

              <div className="creator-card-text">
                <p className="bai">Direct Community Funding</p>
                <span>
                  Raise funds directly from your audience, <br /> eliminating
                  middlemen and fostering deeper <br /> creator-supporter
                  connections.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Creator;
