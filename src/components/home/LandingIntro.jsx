import React from "react";
import { revealProps } from "../../utils/scrollAnimations";

const LandingIntro = () => {
  return (
    <section id="section-intro" className="no-top no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-sm-30">
            <div className="feature-box f-boxed style-3">
              <i
                className="bg-color-2 i-boxed icon_wallet"
                {...revealProps("fadeInUp")}
              ></i>
              <div className="text">
                <h4 className="" {...revealProps("fadeInUp")}>
                  Set up your wallet
                </h4>
                <p {...revealProps("fadeInUp", 250)}>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium, totam rem.
                </p>
              </div>
              <i className="wm icon_wallet"></i>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-sm-30">
            <div className="feature-box f-boxed style-3">
              <i
                className="bg-color-2 i-boxed icon_cloud-upload_alt"
                {...revealProps("fadeInUp")}
              ></i>
              <div className="text">
                <h4 className="" {...revealProps("fadeInUp")}>
                  Add your NFT's
                </h4>
                <p {...revealProps("fadeInUp", 250)}>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium, totam rem.
                </p>
              </div>
              <i className="wm icon_cloud-upload_alt"></i>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-sm-30">
            <div className="feature-box f-boxed style-3">
              <i
                className="bg-color-2 i-boxed icon_tags_alt"
                {...revealProps("fadeInUp")}
              ></i>
              <div className="text">
                <h4 className="" {...revealProps("fadeInUp")}>
                  Sell your NFT's
                </h4>
                <p {...revealProps("fadeInUp", 250)}>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium, totam rem.
                </p>
              </div>
              <i className="wm icon_tags_alt"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingIntro;
