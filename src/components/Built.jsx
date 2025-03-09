import "../assets/css/built.css";
import image from "../assets/images/Subtract.webp";
import image1 from "../assets/images/Subtract(1).webp";
import image2 from "../assets/images/Subtract(2).webp";
import { useNavigate } from "react-router-dom";

function Built() {
  const navigate = useNavigate();
  return (
    <>
      <section className="built">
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
        <h2 className="bai">
          Built for Visionaries, <br />
          Backed by Communities
        </h2>

        <div className="built-items-cont">
          <div className="built-item">
            <img src={image} alt="" />
            <div className="built-text">
              <p>Artist & Musicians</p>
              <span>Fund albums, concerts, and exclusive content..</span>
            </div>
            <button
              onClick={() => navigate("/contact")}
              className="gradient-border-button"
            >
              Start Project
            </button>
          </div>

          <div className="built-item">
            <img src={image1} alt="" />

            <div className="built-text">
              <p>Creators & Innovators</p>
              <span>Turn ideas into reality through tokenized ownership.</span>
            </div>
            <button
              onClick={() => navigate("/contact")}
              className="gradient-border-button"
            >
              Start Project
            </button>
          </div>
          <div className="built-item">
            <img src={image2} alt="" />
            <div className="built-text">
              <p>Investors & Fans</p>
              <span>
                Be part of something bigger—own a stake in creativity.
              </span>
            </div>

            <button
              onClick={() => navigate("/contact")}
              className="gradient-border-button"
            >
              Start Project
            </button>
          </div>
        </div>
        <div className="buttons">
          <button onClick={() => navigate("/contact")} className="filled">
            <span>Start Project</span>
          </button>
          <button className="gradient-border-button ">
            <span>Tokenomics</span>
          </button>
        </div>
      </section>
    </>
  );
}

export default Built;
