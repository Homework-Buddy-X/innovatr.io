import "../assets/css/revolutionizing.css";
import image from "../assets/images/_Layer_.svg";
import image1 from "../assets/images/_Layer_(3).svg";
import image2 from "../assets/images/_Layer_(5).svg";
import { useNavigate } from "react-router-dom";

function Revolutionizing() {
  const navigate = useNavigate();
  return (
    <>
      <section className="revolutionizing">
        <div
          className="gradient-circle"
          style={{
            position: "absolute",
            left: 0,
            transform: "translateX(-50%)",
            width: "1000px",
            height: "1000px",
          }}
        />
        <h2 className="bai">
          Revolutionizing <br />
          Creative Funding & Ownership
        </h2>

        <div className="revo-items-cont">
          <div className="revo-item">
            <div className="revo-item-img">
              <img src={image} alt="" />
            </div>
            <div className="revo-text">
              <p>Tokenize Creativity</p>
              <span>Creators turn their projects into digital assets.</span>
            </div>
          </div>

          <div className="revo-item">
            <div className="revo-item-img">
              <img src={image1} alt="" />
            </div>
            <div className="revo-text">
              <p>Invest & Support</p>
              <span>
                Fans and investors buy and trade tokens, supporting creators.
              </span>
            </div>
          </div>

          <div className="revo-item">
            <div className="revo-item-img">
              <img src={image2} alt="" />
            </div>
            <div className="revo-text">
              <p>Share the Success</p>

              <span>As projects grow, everyone benefits.</span>
            </div>
          </div>
        </div>

        <div className="buttons">
          <button onClick={() => navigate("/contact")} className="filled">
            <span>Start Project</span>
          </button>
          <button
            onClick={() =>
              window.open("https://innovatr.gitbook.io/whitepaper", "_blank")
            }
            className="gradient-border-button"
          >
            <span>Tokenomics</span>
          </button>
        </div>
      </section>
    </>
  );
}

export default Revolutionizing;
