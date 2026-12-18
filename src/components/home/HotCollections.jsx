import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Slider from "react-slick";
import Skeleton from "../UI/Skeleton";

const HotCollections = () => {
  const [isLoading,setIsLoading] = useState(true);

  const [hotCollections, setHotCollections] = useState([]);
  
  
  const getSlidesToShow = (width) => {
    if (width <= 576) return 1;
    if (width <= 768) return 2;
    if (width <= 992) return 3;
    return 4;
  };
  
  
  const [slidesToShow, setSlidesToShow] = useState(() =>
    getSlidesToShow(window.innerWidth)
  );

  
  async function fetchData() {
    setIsLoading(true)

    try {

      const { data } = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
      );
      setHotCollections(data);
    } catch (error) {console.log(error.message)

    } finally {setIsLoading(false)}
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlidesToShow(window.innerWidth));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const PreviousArrow = ({ onClick }) => (
    <button
      type="button"
      className="hot-collections-prev"
      aria-label="Previous"
      onClick={onClick}
    >
      &#8249;
    </button>
  );

  const NextArrow = ({ onClick }) => (
    <button
      type="button"
      className="hot-collections-next"
      aria-label="Next"
      onClick={onClick}
    >
      &#8250;
    </button>
  );

  const settings = {
    arrows: true,
    prevArrow: <PreviousArrow />,
    nextArrow: <NextArrow />,
    infinite: true,
    slidesToShow,
    slidesToScroll: 1,
  };

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>

            {isLoading ? (
              <Slider {...settings} className="hot-collections-slider">
                {Array.from({ length: slidesToShow }).map((_, index) => (
                  <div key={index}>
                    <div className="nft_coll nft_coll--skeleton">
                      <div className="nft_wrap nft_wrap--skeleton">
                        <Skeleton width="100%" height="100%" />
                      </div>
                      <div className="nft_coll_pp">
                        <Skeleton
                          width="60px"
                          height="60px"
                          borderRadius="50%"
                        />
                      </div>
                      <div className="nft_coll_info nft_coll_info--skeleton">
                        <Skeleton width="60%" height="16px" />
                        <Skeleton width="35%" height="14px" />
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            ) : (
              hotCollections.length > 0 && (
                <Slider
                {...settings}
                className="hot-collections-slider"
                key={hotCollections.length}
                >
                {hotCollections.map((hotCollection) => (
                  
                  <div key={hotCollection.id} className="nft_coll">
                  <div className="nft_wrap">
                  <Link to="/item-details">
                  <img
                  src={hotCollection.nftImage}
                  className="lazy img-fluid"
                  alt=""
                  />
                  </Link>
                  </div>
                  <div className="nft_coll_pp">
                  <Link to="/author">
                  <img
                  className="lazy pp-coll"
                  src={hotCollection.authorImage}
                  alt=""
                  />
                  </Link>
                  <i className="fa fa-check"></i>
                  </div>
                  <div className="nft_coll_info">
                  <Link to="/explore">
                  <h4>{hotCollection.title}</h4>
                  </Link>
                  <span>ERC-{hotCollection.code}</span>
                  </div>
                  </div>
                  
                ))}
                </Slider>
            )
              )}
              </div>
              </div>
              </div>
              </section>
            );
          };

export default HotCollections;
