import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import OwlCarousel from "react-owl-carousel";
import Skeleton from "../UI/Skeleton";
import Countdown from "../UI/Countdown";

const NewItems = () => {
  const [collections, setNewItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems",
        );

        if (mountedRef.current) {
          setNewItems(response.data);
        }
      } catch (error) {
        console.error("Error fetching new items:", error);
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

  const items = isLoading ? new Array(4).fill(0) : collections;

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {isLoading && collections.length === 0 && (
            <div className="col-lg-12">
              <div className="text-center">Loading new items...</div>
            </div>
          )}

          <OwlCarousel
            key={isLoading ? "loading" : "loaded"}
            className="owl-theme"
            loop={items.length > 4}
            margin={10}
            nav
            dots
            responsive={{
              0: { items: 1 },
              768: { items: 2 },
              1200: { items: 4 },
            }}
          >
            {!isLoading && collections.length === 0 ? (
              <div className="item">
                <div
                  className="nft__item d-flex align-items-center justify-content-center"
                  style={{ minHeight: 200 }}
                >
                  <div className="text-center w-100">No new items found.</div>
                </div>
              </div>
            ) : (
              items.map((item, index) => (
                <div className="item" key={item.id || index}>
                  <div className="nft__item">
                    {isLoading ? (
                      <>
                        <div className="author_list_pp">
                          <Skeleton
                            width="50px"
                            height="50px"
                            borderRadius="50%"
                          />
                        </div>

                        <div className="nft__item_wrap">
                          <Skeleton width="100%" height="75%" />
                        </div>
                        <div className="nft__item_info">
                          <Skeleton width="60%" height="20px" />
                          <div className="nft__item_price">
                            <Skeleton width="50%" height="20px" />
                          </div>
                          <div className="nft__item_like">
                            <i className="fa fa-heart"></i>
                            <Skeleton width="20px" height="20px" />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="author_list_pp">
                          <Link
                            to={`/author/${item.authorId}`}
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Creator: Monica Lucas"
                          >
                            <img
                              className="lazy"
                              src={item.authorImage || AuthorImage}
                              alt=""
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>

                        {item.expiryDate && (
                          <div className="de_countdown">
                            <Countdown expiryDate={item.expiryDate} />
                          </div>
                        )}

                        <div className="nft__item_wrap">
                          <div className="nft__item_extra">
                            <div className="nft__item_buttons">
                              <button>Buy Now</button>
                              <div className="nft__item_share">
                                <h4>Share</h4>
                                <a href="" target="_blank" rel="noreferrer">
                                  <i className="fa fa-facebook fa-lg"></i>
                                </a>
                                <a href="" target="_blank" rel="noreferrer">
                                  <i className="fa fa-twitter fa-lg"></i>
                                </a>
                                <a href="">
                                  <i className="fa fa-envelope fa-lg"></i>
                                </a>
                              </div>
                            </div>
                          </div>

                          <Link to={`/item-details/${item.nftId || ""}`}>
                            <img
                              src={item.nftImage || nftImage}
                              className="lazy nft__item_preview"
                              alt=""
                            />
                          </Link>
                        </div>
                        <div className="nft__item_info">
                          <Link to={`/item-details/${item.nftId || ""}`}>
                            <h4>{item.title || "Pinky Ocean"}</h4>
                          </Link>
                          <div className="nft__item_price">
                            {item.price} ETH
                          </div>
                          <div className="nft__item_like">
                            <i className="fa fa-heart"></i>
                            <span>{item.likes || 69}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </OwlCarousel>
        </div>
      </div>
    </section>
  );
};

export default NewItems;


