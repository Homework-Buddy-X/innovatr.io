import { useState, useEffect } from "react";
import "../../assets/css/tokenization/whytokenize.css";
import image from "../../assets/images/tokenization31 1.png";
import image2 from "../../assets/images/tokenization31 1(1).png";

function WhyTokenize() {
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen width and update state
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 440);
    };

    // Initial check
    handleResize();

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Cleanup event listener
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <section className="why-tokenization">
        <div className="tokenization-background">
          <div className="why-tokenization-right">
            <img src={isMobile ? image2 : image} alt="" />
          </div>
          <div className="why-tokenization-left">
            <h2 className="bai">Why Tokenize?</h2>
            <p className="colored bai">
              Empowering Creators <br />
              and Investors Alike
            </p>

            <span>
              {" "}
              <strong> For Creators </strong> <br />
              Tokenization allows artists to retain control over their work
              while raising funds directly from their community. This creates a
              closer bond between creators and their fans.
            </span>
            <span>
              {" "}
              <strong> For Fans & Investors </strong> <br />
              Fans can now directly invest in the projects they love and benefit
              as those projects grow. Tokenization ensures transparency,
              providing secure ownership in music, art, real estate, and IP.
            </span>
            <span>
              {" "}
              <strong> Greater Engagement </strong> <br />
              Tokenized projects create a deeper connection, enhancing the
              overall investment experience for both parties.
            </span>

            <div className="buttons">
              <button className="filled">Launch App</button>
              <button className="gradient-border-button">Whitepaper</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhyTokenize;