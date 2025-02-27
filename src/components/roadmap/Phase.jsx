import "../../assets/css/roadmap/phase.css";
import image1 from "../../assets/images/step1.svg";
import image2 from "../../assets/images/step2.svg";
import image3 from "../../assets/images/step3.svg";
import image4 from "../../assets/images/step4.svg";
import image5 from "../../assets/images/step5.svg";

import image1Mob from "../../assets/images/roadmapMob1.svg";
import image2Mob from "../../assets/images/roadmapMob2.svg";
import image3Mob from "../../assets/images/roadmapMob3.svg";
import image4Mob from "../../assets/images/roadmapMob4.svg";
import image5Mob from "../../assets/images/roadmapMob5.svg";





function Phase() {
  return (
    <>
      <section className="phase">
        <div className="phase-item">
          <div className="phase-text phase-text-main">
            <span className="colored">Phase I</span>
            <p>
              Foundation and <br /> Platform Development
            </p>
          </div>
          <div className="phase-step">
            <div className="phase-left phase-left-first">
              <img className="desk" src={image1} alt="" />
              <img className="mob" src={image1Mob} alt="" />

              
              <div className="numbers">
                <div className="num">
                  <p>Q3</p>
                  <span>2024</span>
                </div>
                <div className="num">
                  <p>Q4</p>
                  <span>2024</span>
                </div>
              </div>
            </div>
            <div className="phase-right phase-right-first">
              <div className="phase-text">
                <p>Innovatr Token Launch</p>
                <span>
                  Innovatr introduces its native token ($VATR), which will serve
                  as the backbone for <br /> transactions, staking, and
                  governance across the platform. This token will power <br />{" "}
                  investments, rewards, and ownership in the music industry.
                </span>
              </div>
              <div className="phase-text">
                <p>Smart Contract Development</p>
                <span>
                  The foundation for tokenizing music assets is built through
                  the deployment of smart contracts. These contracts will
                  securely manage fractional ownership, royalties, and
                  revenue-sharing models, allowing fans and artists to transact
                  effortlessly and transparently.
                </span>
              </div>
              <div className="phase-text">
                <p>Platform MVP Launch</p>
                <span>
                  Innovatr’s Minimum Viable Product (MVP) goes live, offering
                  users a first look at the platform’s core features: tokenized
                  music investments, fractional ownership, and the abilityto
                  engage directly with artists. Feedback from early users will
                  be gathered to enhance the platform’s functionality and user
                  experience.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="phase-item">
          <div className="phase-text phase-text-main">
            <span className="colored">Phase II</span>
            <p>
              Community Growth <br />
              and Music Industry Focus
            </p>
          </div>
          <div className="phase-step">
            <div className="phase-left  phase-left-second">
            <img className="desk" src={image2} alt="" />
            <img className="mob" src={image2Mob} alt="" />
              <div className="numbers">
                <div className="num">
                  <p>Q4</p>
                  <span>2024</span>
                </div>
                <div className="num">
                  <p>Q2</p>
                  <span>2025</span>
                </div>
              </div>
            </div>
            <div className="phase-right phase-right-second">
              <div className="phase-text">
                <p>Musuic Industry Launch</p>
                <span>
                  Innovatr officially enters the music industry, providing
                  creators with the tools to tokenize their albums, royalties,
                  and tracks. Fans can begin purchasing shares in their favorite
                  artist's music, providing a new way to invest in and support
                  artists directly.
                </span>
              </div>
              <div className="phase-text">
                <p>Community Building</p>
                <span>
                  Innovatr focuses on growing a strong and active community of
                  creators, fans, and investors. As the platform expands, users
                  will be able to engage with each other through discussions,
                  feedback, and collaboration—building a shared ecosystem around
                  music investments.
                </span>
              </div>
              <div className="phase-text">
                <p>Voting Rights Implementation</p>
                <span>
                  Innovatr introduces governance features, allowing token
                  holders to vote on platform developments and music industry
                  decisions. This ensures that the community has a voice in the
                  future direction of Innovatr and its ecosystem.
                </span>
              </div>

              <div className="phase-text">
                <p>Staking Rewards</p>
                <span>
                  A staking program is launched, allowing users to stake $VATR
                  tokens in exchange for rewards. These rewards will include
                  early access to music projects, exclusive content, and a stake
                  in the growth of the Innovatr ecosystem.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="phase-item">
          <div className="phase-text phase-text-main">
            <span className="colored">Phase III</span>
            <p>
              Multichain Expansion and <br />
              Feature Enhencement
            </p>
          </div>
          <div className="phase-step">
            <div className="phase-left phase-left-third">
              <img className="desk" src={image3} alt="" />
              <img className="mob" src={image3Mob} alt="" />
              <div className="numbers">
                <div className="num">
                  <p>Q1</p>
                  <span>2025</span>
                </div>
                <div className="num">
                  <p>Q3</p>
                  <span>2025</span>
                </div>
              </div>
            </div>
            <div className="phase-right phase-right-third">
              <div className="phase-text">
                <p>Multichain Tokenization</p>
                <span>
                  Innovatr expands its capabilities to support multiple
                  blockchain networks, allowing users to tokenize music across a
                  variety of chains. This expansion increases accessibility for
                  both creators and investors, ensuring flexibility and broader
                  reach for tokenized assets.
                </span>
              </div>
              <div className="phase-text">
                <p>Secondary Marketplace</p>
                <span>
                  A secondary marketplace is introduced, enabling users to buy,
                  sell, and trade their tokenized music shares. This provides
                  liquidity for investments, allowing users to realize the value
                  of their music assets as they increase in popularity.
                </span>
              </div>
              <div className="phase-text">
                <p>Creator Tools</p>
                <span>
                  Innovatr introduces advanced tools for creators to manage
                  their music, tokenize their works, and track investments in
                  real time. These tools enable artists to connect with fans,
                  offer exclusive content, and monitor the growth of their
                  music’s tokenized assets.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="phase-item">
          <div className="phase-text phase-text-main">
            <span className="colored">Phase IV</span>
            <p>
              New Industry Expansion <br />
              and Ecosystem Growth
            </p>
          </div>
          <div className="phase-step">
            <div className="phase-left phase-left-fourth">
              <img className="desk" src={image4} alt="" />
              <img className="mob" src={image4Mob} alt="" />

              <div className="numbers">
                <div className="num">
                  <p>Q3</p>
                  <span>2025</span>
                </div>
                <div className="num">
                  <p>Q4</p>
                  <span>2025</span>
                </div>
              </div>
            </div>
            <div className="phase-right phase-right-fourth">
              <div className="phase-text">
                <p>Strategic Partnerships</p>
                <span>
                  Innovatr forms strategic partnerships with key players in the
                  music and entertainment industries, as well as technology and
                  blockchain companies. These partnerships will accelerate
                  platform growth, expand the artist network, and increase
                  global recognition for Innovatr.
                </span>
              </div>
              <div className="phase-text">
                <p>Expansion to Art, Real Estate and IP</p>
                <span>
                  Innovatr extends its platform beyond music, beginning to
                  tokenize other creative assets like art, real estate, and
                  intellectual property (IP). This expansion provides more
                  investment opportunities and broadens the scope of Innovatr’s
                  ecosystem to include various forms of creative work.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="phase-item">
          <div className="phase-text phase-text-main">
            <span className="colored">Phase V</span>
            <p>
              New Industry Expansion <br />
              and Ecosystem Growth
            </p>
          </div>
          <div className="phase-step">
            <div className="phase-left phase-left-fifth">
            <img className="desk" src={image5} alt="" />
            <img className="mob" src={image5Mob} alt="" />

              <div className="numbers">
                <div className="num">
                  <span className="last">
                    20
                    <br />
                    26
                  </span>
                </div>
              </div>
            </div>
            <div className="phase-right phase-right-fifth">
              <div className="phase-text">
                <p>Full Platform Launch</p>
                <span>
                  Innovatr launches its fully integrated platform, offering a
                  seamless user experience for fans, creators, and investors.
                  The platform will support a wide range of features, from music
                  tokenization to cross-chain transactions and global investment
                  opportunities.
                </span>
              </div>
              <div className="phase-text">
                <p>Global Scaling</p>
                <span>
                  Innovatr expands its reach, moving into new international
                  markets and working with global artists to ensure that fans
                  from around the world can access, invest in, and share
                  ownership of tokenized music projects. This phase marks the
                  beginning of Innovatr’s international presence.
                </span>
              </div>

              <div className="phase-text">
                <p>Continuous Feature Enhancement</p>
                <span>
                  Innovatr will continually improve and expand its platform,
                  introducing new features like AI-powered music discovery,
                  enhanced fan engagement tools, and advanced analytics for
                  creators and investors. The goal is to make Innovatr the go-to
                  platform for creative asset ownership and investment.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Phase;
