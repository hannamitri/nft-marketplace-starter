import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "./NewItems.css";
import Skeleton from "../UI/Skeleton.jsx";
import Countdown from "../UI/Countdown.jsx";

const NextArrow = ({ onClick }) => (
  <button
    type="button"
    className="ni-arrow ni-arrow-next"
    onClick={onClick}
    aria-label="Next"
  >
    &rsaquo;
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    type="button"
    className="ni-arrow ni-arrow-prev"
    onClick={onClick}
    aria-label="Previous"
  >
    &lsaquo;
  </button>
);

const SkeletonCard = () => (
  <div className="ni-slide">
    <div className="nft__item">
      <Skeleton width="100%" height="350px" borderRadius="8px" />
      <div className="nft__item_info">
        <div className="ni-skeleton-title">
          <Skeleton width="60%" height="16px" borderRadius="4px" />
        </div>
        <div className="ni-skeleton-price">
          <Skeleton width="30%" height="14px" borderRadius="4px" />
        </div>
      </div>
    </div>
  </div>
);

/*  Helper to fix window count issue on smaller screens */
const getSlidesToShow = () => {
  if (window.innerWidth <= 576) return 1;
  if (window.innerWidth <= 992) return 2;
  return 4;
};

const NewItems = () => {
  const [newItems, setNewItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slidesToShow, setSlidesToShow] = useState(getSlidesToShow);

  useEffect(() => {
    const fetchNewItems = async () => {
      try {
        const response = await Axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems",
        );
        setNewItems(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNewItems();
  }, []);

  useEffect(() => {
    const handleResize = () => setSlidesToShow(getSlidesToShow());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const settings = {
    infinite: true,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    speed: 500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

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

          {error && (
            <div className="col-lg-12 text-center">
              <p>Error: {error}</p>
            </div>
          )}

          {!error && (
            <div className="col-lg-12 ni-slider-wrap" data-aos="fade-in">
              {loading ? (
                <div
                  className="ni-skeleton-row"
                  style={{
                    gridTemplateColumns: `repeat(${slidesToShow}, 1fr)`,
                  }}
                  aria-busy="true"
                >
                  {new Array(slidesToShow).fill(0).map((_, index) => (
                    <SkeletonCard key={index} />
                  ))}
                </div>
              ) : (
                <Slider key={slidesToShow} {...settings}>
                  {newItems.map((item) => (
                    <div key={item.id}>
                      <div className="ni-slide">
                        <div className="nft__item">
                          <div className="author_list_pp">
                            <Link
                              to={`/author/${item.authorId}`}
                              data-bs-toggle="tooltip"
                              data-bs-placement="top"
                              title="Creator: Monica Lucas"
                            >
                              <img
                                className="lazy"
                                src={item.authorImage}
                                alt={`Creator of ${item.title}`}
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
                    </div>
                  ))}
                </Slider>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewItems;
