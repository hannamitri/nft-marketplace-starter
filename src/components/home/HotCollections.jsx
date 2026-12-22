import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Skeleton from "../UI/Skeleton";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
const HotCollections = ({settings}) => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getHotCollections() {
    setLoading(true);
    try {
      const { data } = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
      );
      setCollections(data);
    } catch (error) {
      console.error("Failed to load collections ", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getHotCollections();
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
          {loading
            ? (
                <div className="col-12">
                  <Slider {...settings}>
                    {new Array(4).fill(0).map((_, index) => (
                      <div key={index}>
                        <div className="nft_coll">
                          <div className="nft_wrap">
                            <Skeleton
                              width="100%"
                              height="200px"
                              borderRadius="10px 10px 0 0"
                            />
                          </div>
                          <div className="nft_coll_pp">
                            <Skeleton
                              width="60px"
                              height="60px"
                              borderRadius="50%"
                            />
                          </div>
                          <div className="nft_coll_info">
                            <Skeleton
                              width="80%"
                              height="16px"
                              borderRadius="4px"
                            />
                            <br />
                            <Skeleton
                              width="50%"
                              height="14px"
                              borderRadius="4px"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
              )
            : (
                <div className="col-12">
                  <Slider {...settings}>
                    {collections.map((collection) => (
                      <div key={collection.id}>
                        <div className="nft_coll">
                          <div className="nft_wrap">
                            <Link to="/item-details">
                              <img
                                src={collection.nftImage}
                                className="lazy img-fluid"
                                alt=""
                              />
                            </Link>
                          </div>
                          <div className="nft_coll_pp">
                            <Link to="/author">
                              <img
                                className="lazy pp-coll"
                                src={collection.authorImage}
                                alt=""
                              />
                            </Link>
                            <i className="fa fa-check"></i>
                          </div>
                          <div className="nft_coll_info">
                            <Link to="/explore">
                              <h4>{collection.title}</h4>
                            </Link>
                            <span>ERC-{collection.code}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
              )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
