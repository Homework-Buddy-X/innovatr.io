import "../../assets/css/about/whyinnovatr.css";

import image from "../../assets/images/4ben1 1.webp";

function WhyInnovatr() {
  return (
    <>
      <section className="why-innovatr ">
        <div className="why-innovatr-top">
          <h2 className="bai why-innovatr-desk-text">Why Innovatr</h2>
        </div>
        <div className="why-innovatr-bottom">
          <div className="why-innovatr-center">
            <div className="why-innovatr-left">
              <div className="why-innovatr-cards-container">
                <div className="why-innovatr-card">
                  <span className="colored">
                    Empowering Creators <br />
                    Across Industries
                  </span>
                  <p>
                    Creators keep control over <br />
                    their work while raising funds <br />
                    directly from their audience.
                  </p>
                </div>

                <div className="why-innovatr-card">
                  <span className="colored">A Global Community</span>
                  <p>
                    Creators keep control over <br />
                    their work while raising funds <br />
                    directly from their audience.
                  </p>
                </div>
              </div>
            </div>
            <img src={image} alt="" />
            <h2 className="bai why-innovatr-mobile-text">Why Innovatr</h2>

            <div className="why-innovatr-right">
              <div className="why-innovatr-cards-container">
                <div className="why-innovatr-card">
                  <span className="colored">
                    Web3 Integration for <br />
                    Secure Investment
                  </span>
                  <p>
                    Built on blockchain <br />
                    technology, Innovatr ensures <br />
                    security and transparency for <br />
                    all transactions.
                  </p>
                </div>

                <div className="why-innovatr-card">
                  <span className="colored">
                    Accessible <br />
                    Investment for All
                  </span>
                  <p>
                    Fractional ownership makes <br />
                    high-value assets, like music <br />
                    or art, accessible to everyone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhyInnovatr;
