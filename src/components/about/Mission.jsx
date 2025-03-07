import { useNavigate } from "react-router-dom";
import "../../assets/css/about/mission.css";
import image from "../../assets/images/aristoteln 1.webp";

function Mission() {
  const navigate = useNavigate();
  return (
    <>
      <section className="mission-main">
        <div className="mission-image-holder">
          <div className="images">
            <img className="imageOne" src={image} alt="" />
          </div>
        </div>
        <div className="mission-text-right">
          <span className="colored bai">Innovatr’s Mission</span>
          <h2 className="bai">
            Empowering Creators, <br /> Rewarding Fans and <br />{" "}
            Revolutionizing Ownership
          </h2>
          <span className="mission-span">
            {" "}
            At Innovatr, we are transforming how creative works are <br />{" "}
            owned, invested in, and shared.{" "}
          </span>
          <div className="buttons">
            <button onClick={() => navigate("/contact")} className="filled">
              <span>Start Project</span>
            </button>
            <button
              onClick={() => navigate("/tokenization")}
              className="gradient-border-button "
            >
              <span>Tokenomics</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Mission;
