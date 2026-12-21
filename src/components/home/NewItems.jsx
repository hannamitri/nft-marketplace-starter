import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Aos from "aos";
import axios from "axios";
import Countdown from "../UI/countdown.jsx";
import NewItemsSkeleton from "../UI/NewItemsSkeleton.jsx";
import { useKeenSlider } from "keen-slider/react";

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchItems() {
    try {
      setLoading(true);

      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems",
      );
      console.log("NFT ID:", id);
console.log("Item details response:", response.data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setItems(response.data);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 4,
      spacing: 20,
    },
    breakpoints: {
      "(max-width: 992px)": {
        slides: {
          perView: 3,
          spacing: 15,
        },
      },
      "(max-width: 768px)": {
        slides: {
          perView: 2,
          spacing: 15,
        },
      },
      "(max-width: 480px)": {
        slides: {
          perView: 1,
          spacing: 10,
        },
      },
    },
  });

  useEffect(() => {
  instanceRef.current?.update();

  if (!loading && items.length > 0) {
    AOS.refreshHard();
  }
}, [items, loading, instanceRef]);

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center" data-aos="fade-up">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div
            className="carousel__container"
            data-aos={loading ? undefined : "fade-up"}
          >
            <div ref={sliderRef} className="keen-slider">
              {loading
                ? new Array(4).fill(0).map((_, index) => (
                    <div
                      className="keen-slider__slide"
                      key={`skeleton-${index}`}
                    >
                      <NewItemsSkeleton />
                    </div>
                  ))
                : items.map((item) => (
                    <div className="keen-slider__slide" key={item.id}>
                      <div className="nft__item">
                        <div className="author_list_pp">
                          <Link
                            to={`/author/${item.authorId}`}
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title={`Creator: ${item.authorName}`}
                          >
                            <img
                              className="lazy"
                              src={item.authorImage}
                              alt=""
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>

                        <Countdown expiryDate={item.expiryDate} />

                        <div className="nft__item_wrap">
                          <div className="nft__item_extra">
                            <div className="nft__item_buttons">
                              <button>Buy Now</button>

                              <div className="nft__item_share">
                                <h4>Share</h4>

                                <a
                                  href="https://www.facebook.com/"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <i className="fa fa-facebook fa-lg"></i>
                                </a>

                                <a
                                  href="https://twitter.com/"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <i className="fa fa-twitter fa-lg"></i>
                                </a>
                                <a
                                  href="https://twitter.com/"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <i className="fa fa-envelope fa-lg"></i>
                                </a>
                              </div>
                            </div>
                          </div>

                          <Link to={`/item-details/${item.nftId}`}>
                            <img
                              src={item.nftImage}
                              className="lazy nft__item_preview"
                              alt={item.title}
                            />
                          </Link>
                        </div>

                        <div className="nft__item_info">
                          <Link to={`/item-details/${item.nftId}`}>
                            <h4>{item.title}</h4>
                          </Link>

                          <div className="nft__item_price">
                            {item.price} ETH
                          </div>

                          <div className="nft__item_like">
                            <i className="fa fa-heart"></i>
                            <span>{item.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>

            <button
              className="carousel__arrow carousel__arrow--left"
              onClick={() => instanceRef.current?.prev()}
              aria-label="Previous item"
              disabled={loading}
            >
              &#10094;
            </button>

            <button
              className="carousel__arrow carousel__arrow--right"
              onClick={() => instanceRef.current?.next()}
              aria-label="Next item"
              disabled={loading}
            >
              &#10095;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
