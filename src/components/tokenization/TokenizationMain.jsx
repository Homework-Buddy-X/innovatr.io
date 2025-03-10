import { useNavigate } from "react-router-dom";
import "../../assets/css/tokenization/tokenization.css";
import image1 from "../../assets/images/Layer 2.webp";
import image2 from "../../assets/images/Layer 3.webp";
import image3 from "../../assets/images/tokenizationMobile.webp";

function TokenizationMain() {
  const navigate = useNavigate();
  return (
    <>
      <section className="tokenization-main">
        <div className="tokenization-left">
          <img src={image2} alt="" />
        </div>
        <div className="tokenization-center">
          <p
            className="colored bai"
            style={{
              textWrap: "balance",
            }}
          >
            Tokenization is changing the way we invest in creative works.
          </p>
          <h2 className="bai">Unlocking Ownership in Creativity</h2>
          <span>
            At Innovatr, we allow artists, creators, and investors to tokenize
            music, art, real estate, and intellectual property, making
            high-value assets accessible to everyone. <br /> <br /> Whether
            you're a creator looking to raise funds or an investor seeking new
            opportunities, Innovatr empowers you to be part of the future of
            creative ownership.
          </span>
          <div className="buttons">
            <button onClick={() => navigate("/about")} className="filled">
              Read More
            </button>
            <button
              onClick={() =>
                window.open("https://innovatr.gitbook.io/whitepaper", "_blank")
              }
              className="gradient-border-button"
            >
              Whitepaper
            </button>
          </div>
        </div>

        <div className="tokenization-right">
          <img src={image1} alt="" />
        </div>

        <img className="tokenization-mobile" src={image3} alt="" />
      </section>
    </>
  );
}

export default TokenizationMain;
