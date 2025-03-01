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
                <p>Company Formation</p>
                <span>
                  We are laying the foundation for Innovatr by forming the core
                  company structure. This will include all the legal and
                  organizational frameworks needed to scale Innovatr to global
                  heights. Our main focus during this phase will be creating a
                  strong base for future growth.
                </span>
              </div>
              <div className="phase-text">
                <p>Smart Contract Development</p>
                <span>
                  The development of robust and secure smart contracts will
                  ensure the smooth and secure operation of the Innovatr
                  ecosystem. These contracts will facilitate all transactions
                  and ensure trust and transparency for users across the
                  platform.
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
                  <p>Q1</p>
                  <span>2024</span>
                </div>
                <div className="num">
                  <p>Q3</p>
                  <span>2025</span>
                </div>
              </div>
            </div>
            <div className="phase-right phase-right-second">
              <div className="phase-text">
                <p>Community Building</p>
                <span>
                  Our success depends on a vibrant and active community. In this
                  phase, we will focus on building and nurturing our user base,
                  engaging directly with creators, investors, and fans. Through
                  outreach and targeted strategies, we aim to establish Innovatr
                  as a trusted platform within the music industry.
                </span>
              </div>
              <div className="phase-text">
                <p>NFT Launch</p>
                <span>
                  Innovatr will introduce its first series of NFTs to the
                  market, giving early supporters and investors a chance to get
                  involved in the groundbreaking music tokenization process.
                  These NFTs will serve as key access points for exclusive
                  features and content within the platform.
                </span>
              </div>
              <div className="phase-text">
                <p>Innovatr Token Launch</p>
                <span>
                  The launch of the Innovatr token will be a critical milestone.
                  This token will serve as the currency for all transactions
                  within the Innovatr ecosystem, from purchasing shares in music
                  assets to rewarding creators and investors.
                </span>
              </div>

              <div className="phase-text">
                <p>Platform MVP Launch</p>
                <span>
                  The launch of the Innovatr MVP will mark the first version of
                  the platform, allowing users to experience the core features
                  and functionalities. This version will be key for gathering
                  feedback and optimizing the platform for future releases.
                </span>
              </div>

              <div className="phase-text">
                <p>Music Industry Partnership</p>
                <span>
                  Establishing strategic partnerships with key players in the
                  music industry is a priority. We aim to collaborate with
                  artists, labels, and music platforms to expand our reach and
                  impact.
                </span>
              </div>

              <div className="phase-text">
                <p>Voting Rights Implementation</p>
                <span>
                  Voting rights will be implemented, allowing users to have a
                  voice in the governance of the platform. Token holders will be
                  able to vote on key decisions, empowering the community to
                  help shape Innovatr’s future.
                </span>
              </div>

              <div className="phase-text">
                <p>Staking Rewards</p>
                <span>
                  Innovatr will introduce staking features, rewarding token
                  holders with incentives for staking their tokens on the
                  platform. This will encourage engagement and provide
                  additional value to the community.
                </span>
              </div>

              <div className="phase-text">
                <p>Strategic Partnerships</p>
                <span>
                  Throughout this phase, we will continue to seek out and
                  establish partnerships with organizations and companies that
                  align with our vision. These partnerships will help broaden
                  Innovatr’s influence and enhance our offerings.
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
                  <p>Q4</p>
                  <span>2025</span>
                </div>
                <div className="num">
                  <p>Q1</p>
                  <span>2025</span>
                </div>
              </div>
            </div>
            <div className="phase-right phase-right-third">
              <div className="phase-text">
                <p>Creator Tools</p>
                <span>
                  We will introduce a suite of advanced tools for creators to
                  manage their projects, track investment, and engage with their
                  audiences. These tools will be designed to empower artists to
                  better manage their tokenized content and music assets.
                </span>
              </div>
              <div className="phase-text">
                <p>Secondary Marketplace</p>
                <span>
                  Innovatr’s secondary marketplace will allow users to buy and
                  sell shares in tokenized music assets. This will create
                  liquidity and new opportunities for creators and investors
                  alike, further establishing Innovatr as the go-to platform for
                  music ownership and investment.
                </span>
              </div>
              <div className="phase-text">
                <p>Multichain Tokenization</p>
                <span>
                  Expanding beyond the Solana blockchain, we will integrate
                  multiple blockchain networks to allow greater flexibility and
                  reach for users across the world. This will enable us to offer
                  a more seamless and accessible experience.
                </span>
              </div>
              <div className="phase-text">
                <p>Expansion to Other Industries</p>
                <span>
                  While music is our starting point, Innovatr will expand into
                  other creative industries like art, intellectual property
                  (IP), and real estate. The core functionality for tokenizing
                  assets will be adapted for these industries, opening up new
                  investment opportunities.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="phase-item">
          <div className="phase-text phase-text-main">
            <span className="colored">Phase IV</span>
            <p>Multichain Expansion and Feature Enhencement</p>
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
                  The full release of the Innovatr platform will mark a new era
                  in creative investment. This phase will bring all features
                  into full functionality, ensuring that the platform is
                  scalable and user-friendly for everyone—from artists to
                  investors to fans.
                </span>
              </div>
              <div className="phase-text">
                <p>Global Scaling</p>
                <span>
                  Innovatr will scale globally, ensuring that creators and
                  investors from all parts of the world can participate in our
                  ecosystem. Our goal is to create a truly decentralized, global
                  platform for creative asset ownership.
                </span>
              </div>

              <div className="phase-text">
                <p>Continuous Feature Enhancement</p>
                <span>
                  Innovatr’s commitment to continuous improvement means we’ll
                  keep enhancing our platform with new features, updates, and
                  user-driven changes. We’ll continuously evolve based on user
                  feedback and the demands of the creative industries we serve.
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
