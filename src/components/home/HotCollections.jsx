import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const HotCollections = () => {
  const [nfts, setNfts] = useState([]);
  const [skeleton, setSkeleton] = useState(true);
  async function nftHotCollection() {
    const response = await axios.get(
      "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
    );
    setNfts(response.data);
    setSkeleton(true);
  }
  useEffect(() => {
    setSkeleton(false);
    nftHotCollection();
  }, []);
  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <OwlCarousel
            className="owl-theme"
            loop
            margin={6}
            dots={false}
            responsive={{
              0: { items: 1 },
              768: { items: 3 },
              1080: { items: 4 },
            }}
            nav
          >
            {skeleton
              ? new Array(10).fill(0).map((_, index) => (
                  <div key={index}>
                    <div className="nft_coll ">
                      <div className="nft_wrap ">
                        <Link to="/item-details">
                          <img src="" className="lazy skeleton-box " alt="" />
                        </Link>
                      </div>
                      <div className="skeleton-circle nft_coll_pp "></div>
                      <div className="nft_coll_info ">
                        <Link to="/explore">
                          <h4>...</h4>
                        </Link>
                        <span>ERC-...</span>
                      </div>
                    </div>
                  </div>
                ))
              : nfts.map((nft) => (
                  <div key={nft.id}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to={`/item-details/${nft.nftId}`}>
                          <img
                            src={nft.nftImage}
                            className="lazy img-fluid"
                            alt=""
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to={`/author/${nft.authorId}`}>
                          <img
                            className="lazy pp-coll"
                            src={nft.authorImage}
                            alt=""
                          />
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4>{nft.title}</h4>
                        </Link>
                        <span>ERC-{nft.code}</span>
                      </div>
                    </div>
                  </div>
                ))}
          </OwlCarousel>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
