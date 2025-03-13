import "../assets/css/footer.css";
import x from "../assets/images/x.svg";
import dc from "../assets/images/dc.svg";
import gh from "../assets/images/cib_github.svg";
import tg from "../assets/images/Vector(4).svg";
import footerLogo from "../assets/images/Vector(1).svg";
import Lottie from "lottie-react";
import topBotAnimation from "../assets/lotties/topBot.json";
import topMobileAnimation from "../assets/lotties/topMobile.json";
import { useState } from "react";
import axios from "axios";

function Footer() {
  const [isLoading, setIsLoading] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email");

    setIsLoading(true);
    setSubscriptionStatus({ type: "", message: "" });

    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_API_URL}/api/newsletter/subscribe`,
        {
          email,
        },
      );

      setSubscriptionStatus({
        type: "success",
        message: "Successfully subscribed to newsletter!",
      });
      e.target.reset();
    } catch (err) {
      setSubscriptionStatus({
        type: "error",
        message:
          err.response?.data?.error?.issues[0]?.message ||
          "Failed to subscribe. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="footer-container">
        <div className="footer-mobile-nav">
          <nav>
            <div>
              <a href="">
                <img src={x} alt="" />
              </a>
            </div>

            <div>
              <a href="">
                <img src={dc} alt="" />
              </a>
            </div>

            <div>
              <a href="">
                <img src={gh} alt="" />
              </a>
            </div>

            <div>
              <a href="/">
                <img src={tg} alt="" />
              </a>
            </div>
          </nav>
        </div>
        <div className="footer-main">
          <div className="footer-top">
            <a href="/#">
              <img src={footerLogo} alt="Footer" />
            </a>
            <div className="text">
              <span>Revolutionizing ownership</span>
              <span> through blockchain technology.</span>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-left">
              <div className="text">
                <span>It pays to be early</span>
              </div>
              <form onSubmit={handleSubscribe} className="subscribe">
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  style={{
                    color: "white",
                    fontSize: "18px",
                    paddingInlineStart: "10px",
                  }}
                />
                <button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <div className="spinner"></div>
                  ) : (
                    <span>Subscribe</span>
                  )}
                </button>
              </form>
              {subscriptionStatus.message && (
                <div
                  className={`subscription-status ${subscriptionStatus.type}`}
                  style={{
                    marginTop: "10px",
                    color:
                      subscriptionStatus.type === "success"
                        ? "#4CAF50"
                        : "#f44336",
                  }}
                >
                  {subscriptionStatus.message}
                </div>
              )}
            </div>
            <div className="footer-right">
              <nav>
                <div>
                  <a href="">
                    <img src={x} alt="" />
                  </a>
                </div>

                <div>
                  <a href="">
                    <img src={dc} alt="" />
                  </a>
                </div>

                <div>
                  <a href="">
                    <img src={gh} alt="" />
                  </a>
                </div>

                <div>
                  <a href="">
                    <img src={tg} alt="" />
                  </a>
                </div>
              </nav>
            </div>
          </div>

          <div className="footer-bottom-copyright">
            <nav>
              <a href="/about">About</a>
              <a href="/tokenization">Tokenization</a>
              <a href="https://innovatr.gitbook.io/" target="_blank">
                Docs
              </a>
              <a href="/roadmap">Roadmap</a>
              <a href="/contact">Contact</a>
              <a href="#">Terms of Service</a>
              <a href="#">Privacy Policy</a>
            </nav>
            <div className="copyright">
              <span>
                © {new Date().getFullYear()} Innovatr. All rights reserved.
              </span>
            </div>
          </div>
        </div>

        <div className="img footer" style={{ position: "relative" }}>
          <svg
            width="2267"
            height="672"
            viewBox="0 0 2267 672"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M33.2129 671.057C33.2129 671.057 33.2129 555.47 33.2129 412.886V382.174C33.2129 332.992 52.8547 285.846 87.7743 251.212C231.331 109.09 426.082 29 629.014 29L1637.87 29.0001C1840.8 29.0002 2035.55 108.829 2179.11 251.212C2214.11 285.926 2233.79 333.181 2233.79 382.476V412.975C2233.79 555.51 2233.79 671.058 2233.79 671.058L33.2129 671.057Z"
              fill="#D9D9D9"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M33.2129 671.057C33.2129 671.057 33.2129 555.47 33.2129 412.886V382.174C33.2129 332.992 52.8547 285.846 87.7743 251.212C231.331 109.09 426.082 29 629.014 29L1637.87 29.0001C1840.8 29.0002 2035.55 108.829 2179.11 251.212C2214.11 285.926 2233.79 333.181 2233.79 382.476V412.975C2233.79 555.51 2233.79 671.058 2233.79 671.058L33.2129 671.057Z"
              fill="url(#paint0_radial_1037_821)"
            />
            <path
              d="M2233.79 671.058C2233.79 671.058 2233.79 555.51 2233.79 412.975V382.476C2233.79 333.181 2214.11 285.926 2179.11 251.212C2035.55 108.829 1840.8 29.0002 1637.87 29.0001L629.014 29C426.082 29 231.331 109.09 87.7743 251.212C52.8547 285.846 33.2129 332.992 33.2129 382.174V412.886C33.2129 555.47 33.2129 671.057 33.2129 671.057"
              stroke="white"
              strokeOpacity="0.17"
            />
            <defs>
              <radialGradient
                id="paint0_radial_1037_821"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(4583.21 1981) rotate(-172.625) scale(4186.4 3988.85)"
              >
                <stop stopColor="#120B09" />
                <stop offset="1" />
              </radialGradient>
            </defs>
          </svg>

          <div className="lottie-top">
            <Lottie animationData={topBotAnimation} loop={true} />
          </div>
        </div>
        <div className="img-second" style={{ position: "relative" }}>
          <svg
            width="440"
            height="795"
            viewBox="0 0 440 795"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <mask
              id="path-1-outside-1_720_4383"
              maskUnits="userSpaceOnUse"
              x="-25"
              y="0.408203"
              width="489"
              height="2094"
              fill="black"
            >
              <rect
                fill="white"
                x="-25"
                y="0.408203"
                width="489"
                height="2094"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M-24 2013.93C-24 2025.11 -19.5369 2035.82 -11.6024 2043.69C20.1194 2075.15 63.1538 2092.79 107.996 2092.79L330.923 2092.79C375.765 2092.79 418.8 2075.09 450.521 2043.69C458.508 2035.77 463 2024.99 463 2013.74L463 80.3152C463 69.1222 458.53 58.3927 450.583 50.5106C418.861 19.0481 375.827 1.40824 330.985 1.40823L108.057 1.4082C63.2153 1.4082 20.1809 19.1059 -11.5409 50.5106C-19.5148 58.4193 -24 69.185 -24 80.4157L-24 2013.93Z"
              />
            </mask>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M-24 2013.93C-24 2025.11 -19.5369 2035.82 -11.6024 2043.69C20.1194 2075.15 63.1538 2092.79 107.996 2092.79L330.923 2092.79C375.765 2092.79 418.8 2075.09 450.521 2043.69C458.508 2035.77 463 2024.99 463 2013.74L463 80.3152C463 69.1222 458.53 58.3927 450.583 50.5106C418.861 19.0481 375.827 1.40824 330.985 1.40823L108.057 1.4082C63.2153 1.4082 20.1809 19.1059 -11.5409 50.5106C-19.5148 58.4193 -24 69.185 -24 80.4157L-24 2013.93Z"
              fill="#D9D9D9"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M-24 2013.93C-24 2025.11 -19.5369 2035.82 -11.6024 2043.69C20.1194 2075.15 63.1538 2092.79 107.996 2092.79L330.923 2092.79C375.765 2092.79 418.8 2075.09 450.521 2043.69C458.508 2035.77 463 2024.99 463 2013.74L463 80.3152C463 69.1222 458.53 58.3927 450.583 50.5106C418.861 19.0481 375.827 1.40824 330.985 1.40823L108.057 1.4082C63.2153 1.4082 20.1809 19.1059 -11.5409 50.5106C-19.5148 58.4193 -24 69.185 -24 80.4157L-24 2013.93Z"
              fill="url(#paint0_radial_720_4383)"
            />
            <path
              d="M330.985 1.40823V0.408232V1.40823ZM108.057 1.4082V2.4082V1.4082ZM-12.3066 2044.4C19.6038 2076.05 62.8917 2093.79 107.996 2093.79V2091.79C63.4158 2091.79 20.6351 2074.26 -10.8982 2042.98L-12.3066 2044.4ZM107.996 2093.79L330.923 2093.79V2091.79L107.996 2091.79V2093.79ZM330.923 2093.79C376.028 2093.79 419.315 2075.99 451.225 2044.4L449.818 2042.98C418.284 2074.2 375.502 2091.79 330.923 2091.79V2093.79ZM464 2013.74L464 80.3152H462L462 2013.74H464ZM451.287 49.8006C419.377 18.1511 376.089 0.408238 330.985 0.408232V2.40823C375.565 2.40824 418.345 19.9451 449.879 51.2206L451.287 49.8006ZM330.985 0.408232L108.057 0.408203V2.4082L330.985 2.40823V0.408232ZM108.057 0.408203C62.9525 0.408197 19.6651 18.2094 -12.2445 49.7999L-10.8374 51.2212C20.6967 20.0023 63.4781 2.4082 108.057 2.4082V0.408203ZM-25 80.4157L-25 2013.93H-23L-23 80.4157H-25ZM-12.2451 49.8006C-20.4083 57.897 -25 68.9183 -25 80.4157H-23C-23 69.4516 -18.6213 58.9415 -10.8367 51.2206L-12.2451 49.8006ZM464 80.3152C464 68.8556 459.423 57.8705 451.287 49.8006L449.879 51.2206C457.636 58.915 462 69.3888 462 80.3152H464ZM451.226 2044.4C459.401 2036.29 464 2025.25 464 2013.74H462C462 2024.72 457.614 2035.25 449.817 2042.98L451.226 2044.4ZM-10.8982 2042.98C-18.6434 2035.3 -23 2024.84 -23 2013.93H-25C-25 2025.37 -20.4304 2036.34 -12.3066 2044.4L-10.8982 2042.98Z"
              fill="white"
              fillOpacity="0.17"
              mask="url(#path-1-outside-1_720_4383)"
            />
            <defs>
              <radialGradient
                id="paint0_radial_720_4383"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(463 1006.5) rotate(-179.082) scale(874.112 955.537)"
              >
                <stop stopColor="#120B09" />
                <stop offset="1" />
              </radialGradient>
            </defs>
          </svg>
          <div className="lottie-top-mobile">
            <Lottie animationData={topMobileAnimation} loop={true} />
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
