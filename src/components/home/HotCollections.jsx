import React, { useState, useEffect } from "react";
import axios from "axios";
import AOS from "aos";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Skeleton from "../UI/Skeleton";

const HotCollections = () => {
    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(true);
    
    async function fetchCollections() {
    try {
      const { data } = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
      );
      setCollections(data);
    } catch (error) {
      console.error("Failed to fetch collections:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCollections();
  }, []);
    useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading]);
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    draggable: false,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section id="section-collections" className="no-bottom">
  <div className="container" data-aos="fade-up">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <Slider {...settings} className="hot-collections-slider">
  {loading
    ? new Array(4).fill(0).map((_, index) => (
        <div key={index}>
          <div className="nft_coll">
            <div className="nft_wrap">
              <Skeleton width="100%" height="160px" borderRadius="6px" />
            </div>
            <div className="nft_coll_pp">
              <Skeleton width="50px" height="50px" borderRadius="50%" />
            </div>
            <div className="nft_coll_info">
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
                <Skeleton width="100px" height="16px" borderRadius="4px" />
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Skeleton width="60px" height="12px" borderRadius="4px" />
              </div>
            </div>
          </div>
        </div>
      ))
    : collections.map((collection) => (
            <div key={collection.id}>
              <div className="nft_coll">
                <div className="nft_wrap">
                  <Link to={`/item-details/${collection.nftId}`}>
                    <img src={collection.nftImage} className="lazy img-fluid" alt={collection.title} />
                  </Link>
                </div>
                <div className="nft_coll_pp">
                  <Link to={`/author/${collection.authorId}`}>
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
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
