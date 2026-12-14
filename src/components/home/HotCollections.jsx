import axios from "axios";
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import Skeleton from "../UI/Skeleton";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
        );

        if (mountedRef.current) {
          setCollections(response.data);
        }
      } catch (error) {
        console.error("Error fetching hot collections:", error);
      } finally {
        if (mountedRef.current) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mountedRef.current = false;
    };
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
          <div className="col-lg-12">
            {isLoading ? (
              <div className="row">
                {[1, 2, 3, 4].map((item) => (
                  <div className="col-lg-3 col-sm-6 col-12" key={item}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Skeleton width="100%" height="200px" />
                      </div>
                      <div className="nft_coll_pp">
                        <Skeleton
                          width="50px"
                          height="50px"
                          borderRadius="50%"
                        />
                      </div>

                      <div className="nft_coll_info">
                        <div>
                          <Skeleton width="60%" height="20px" />
                        </div>
                        <div>
                          <Skeleton width="60%" height="15px" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : collections.length > 0 ? (
              <OwlCarousel
                key={collections.length}
                className="owl-theme"
                loop={collections.length > 4}
                margin={10}
                nav
                dots
                responsive={{
                  0: { items: 1 },
                  768: { items: 2 },
                  1200: { items: 4 },
                }}
              >
                {collections.map((item) => (
                  <div className="item" key={item.nftId}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to={`/item-details/${item.nftId}`}>
                          <img
                            src={item.nftImage}
                            className="lazy img-fluid"
                            alt={item.name || "NFT"}
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to={`/author/${item.authorId}`}>
                       
                          <img
                            className="lazy pp-coll"
                            src={item.authorImage}
                            alt="Author"
                          />
                       
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>

                      <div className="nft_coll_info">
                        <Link to="/explore">
                            src={item.authorImage}
                            alt="Author"
                          
                          
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>

                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4>{item.title}</h4>
                        </Link>
                        <span>ERC-{item.code}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </OwlCarousel>
            ) : (
              <div className="text-center">No collections found.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
