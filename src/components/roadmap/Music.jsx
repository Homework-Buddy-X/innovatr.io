import "../../assets/css/roadmap/music.css";
import image from "../../assets/images/roadmap1 1.webp";
import imageMobile from "../../assets/images/roadmap1 1(1).webp";
import { useNavigate } from "react-router-dom";

function Music() {
  const navigate = useNavigate();
  return (
    <>
      <section className="music-main">
        <div className="music-image-holder">
          <div className="images">
            <img className="imageOne imageDesk" src={image} alt="" />
            <img className="imageOne imageMobile" src={imageMobile} alt="" />
          </div>
        </div>
        <div className="music-text-left">
          <span className="colored bai">What’s ahead for Innovatr</span>
          <h2 className="bai">
            Pioneering the Future <br /> of Music Ownership <br /> and
            Investment
          </h2>
          <span className="music-span">
            Innovatr is redefining music investment by empowering <br />
            creators and connecting fans. Our roadmap outlines the <br />
            journey from tokenizing music to global expansion, <br />
            building a platform where everyone can own a piece of <br /> the
            future.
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

export default Music;
