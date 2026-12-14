import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Slider from "react-slick";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const skeletonCount = 4;
  const slideCount = loading ? skeletonCount : collections.length;
  const slidesToShow = Math.max(1, Math.min(4, slideCount));
  const sliderSettings = {
    dots: !loading,
    arrows: !loading,
    infinite: !loading && collections.length > slidesToShow,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(3, slideCount),
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: Math.min(2, slideCount),
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: Math.min(1, slideCount),
        },
      },
    ],
  };

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
        );
        if (!Array.isArray(response.data)) {
          throw new Error("Hot collections response must be an array.");
        }
        setCollections(response.data);
      } catch (fetchError) {
        setError("Unable to load hot collections.");
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  return (
    <section id="section-collections" className="no-bottom" aria-busy={loading}>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          {loading && (
            <>
              <div className="visually-hidden" role="status">
                Loading hot collections...
              </div>
              <div className="col-12" aria-hidden="true">
                <Slider {...sliderSettings}>
                  {Array.from({ length: skeletonCount }, (_, index) => (
                    <div key={`skeleton-${index}`} className="px-2">
                      <div className="nft_coll">
                        <div className="nft_wrap">
                          <Skeleton height={200} />
                        </div>
                        <div className="nft_coll_pp">
                          <Skeleton circle width={60} height={60} />
                        </div>
                        <div className="nft_coll_info">
                          <Skeleton width="70%" height={20} />
                          <Skeleton width="40%" height={16} />
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
            </>
          )}
          {error && (
            <div className="col-lg-12 text-center">
              <p>{error}</p>
            </div>
          )}
          {!loading && !error && collections.length === 0 && (
            <div className="col-lg-12 text-center">
              <p>No hot collections are available.</p>
            </div>
          )}
          {!loading && !error && collections.length > 0 && (
            <div className="col-12">
              <Slider {...sliderSettings}>
                {collections.map((collection) => (
                  <div key={collection.id} className="px-2">
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to={`/item-details/${collection.nftId}`}>
                          <img
                            src={collection.nftImage}
                            className="lazy img-fluid"
                            alt={collection.title}
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to={`/author/${collection.authorId}`}>
                          <img
                            className="lazy pp-coll"
                            src={collection.authorImage}
                            alt={collection.title}
                          />
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <Link to={`/item-details/${collection.nftId}`}>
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
