

// Data is fetched from an api, carousel has been added using react-slick, skeleton loading states have been added for when data is being fetched, a countdown clock was created and implemented.



import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useRef } from "react";
import axios from "axios";
import Slider from "react-slick";
import Countdown from "./Countdown";


const NewItems = () => {
  const [newItems, setNewItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sliderRef = useRef(null);

  const settings = {
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  useEffect(() => {
    async function getNewItems() {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems",
        );
        setNewItems(response.data);
      } catch (error) {
        setError("Could not load new items");
      } finally {
        setLoading(false);
      }
    }
    getNewItems();
  }, []);

  if (error) return <p> {error}</p>;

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
          <div className="newItems-carousel">
            <Slider ref={sliderRef} {...settings}>
              {loading
                ? Array.from({ length: 8 }, (_, index) => (
                    <div className="newItems-slide" key={`skeleton-${index}`}>
                      <div
                        className="nft_coll skeleton-card"
                        aria-hidden="true"
                      >
                        <div className="skeleton-block skeleton-image" />
                        <div className="skeleton-block skeleton-avatar" />
                        <div className="skeleton-block skeleton-title" />
                        <div className="skeleton-block skeleton-code" />
                      </div>
                    </div>
                  ))
                : newItems.map((item) => (
                    <div className="newItems-slide" key={item.id}>
                      <div className="nft__item">
                        <div className="author_list_pp">
                          <Link
                            to="/author"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Creator: Monica Lucas"
                          >
                            <img
                              className="lazy"
                              src={item.authorImage}
                              alt=""
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="de_countdown">
                          <Countdown expiryDate={item.expiryDate} />
                        </div>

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

                          <Link to="/item-details">
                            <img
                              src={item.nftImage}
                              className="lazy nft__item_preview"
                              alt=""
                            />
                          </Link>
                        </div>
                        <div className="nft__item_info">
                          <Link to="/item-details">
                            <h4>{item.name}</h4>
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
            </Slider>
            <div className="newItems-controls">
              <button
                className="newItems-next"
                type="button"
                onClick={() => sliderRef.current?.slickNext()}
                aria-label="Show next collection"
              >
                <i className="fa fa-angle-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;


