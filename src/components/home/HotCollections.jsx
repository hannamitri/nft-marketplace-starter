import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Skeleton from "../UI/Skeleton";
import "./HotCollections.css";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    { breakpoint: 992, settings: { slidesToShow: 2 } },
    { breakpoint: 576, settings: { slidesToShow: 1 } },
  ],
};

const HotCollections = () => {

  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const { data } = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections");
        if (active) setCollections(data);
      } catch (error) {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }, 500);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row" data-aos="fade">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="col-lg-12">
          {loading && <div role="status" className="visually-hidden">Loading hot collections...</div>}
          {error ? (
            <p role="alert">Unable to load hot collections. Please try again later.</p>
          ) : (
          <Slider className="hot-collections-slider" {...settings}>
          {loading ? Array.from({ length: 4 }, (_, index) => (
            <div key={index} aria-hidden="true">
              <div className="nft_coll hot-collection-skeleton">
                <div className="nft_wrap">
                  <Skeleton width="100%" height="200px" />
                </div>
                <div className="nft_coll_pp">
                  <Skeleton width="60px" height="60px" borderRadius="50%" />
                </div>
                <div className="nft_coll_info">
                  <Skeleton width="60%" height="16px" borderRadius="4px" />
                  <br />
                  <Skeleton width="35%" height="14px" borderRadius="4px" />
                </div>
              </div>
            </div>
          )) : collections.map((collection) => (
            <div key={collection.id}>
              <div className="nft_coll">
                <div className="nft_wrap">
                  <Link to={`/item-details/${collection.nftId}`}>
                    <img src={collection.nftImage} className="lazy img-fluid" alt="" />
                  </Link>
                </div>
                <div className="nft_coll_pp">
                  <Link to= {`/author/${collection.authorId}`}>
                    <img className="lazy pp-coll" src={collection.authorImage} alt="" />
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
          )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
