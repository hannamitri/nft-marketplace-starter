import Skeleton from "../UI/Skeleton";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import 'keen-slider/keen-slider.min.css'
import { useKeenSlider } from 'keen-slider/react'


const HotCollections = () => {
  const [sliderRef, slider] = useKeenSlider({
    loop: true,
      slides: {
      perView: 4,
      spacing: 12,
    },
  
    breakpoints: {
      "(max-width: 1200px)": {
        slides: {
          perView: 3,
          spacing: 12,
        },
      },

      "(max-width: 980px)": {
          slides: {
      perView: 2,
      spacing: 12,
    },
    
      },
      "(max-width: 500px)": {
        slides: {
          perView: 1,
          spacing: 12,
        },
      },
    },
  });
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


useEffect(() => {
  const loadCollections = async () => {
    try {
      const response = await fetch(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch hot collections: ${response.status}`);
    }
const data = await response.json();
      setCollections(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  loadCollections();
}, []);


  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
             <button
                 type="button"
                 className="hot-collections-arrow hot-collections-arrow--prev"
                 aria-label="Previous collections"
                 onClick={() => slider.current?.prev()}
               >
               </button>
               <button
                 type="button"
                 className="hot-collections-arrow hot-collections-arrow--next"
                 aria-label="Next collections"
                 onClick={() => slider.current?.next()}
               >
               </button>
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {loading && (
            <div 
              className="hot-collections-skeletons"
            role="status"
            aria-label="Loading hot collections"
            >
              {Array.from({ length: 4 }, (_, index) => (
                <div className="hot-collections-skeleton" key={index}>
                  <Skeleton width="100%" height="180px" borderRadius="8px" />
                  <div className="hot-collections-skeleton__avatar">
                    <Skeleton width="60px" height="60px" borderRadius="50%" />
                  </div>
                  <div className="hot-collections-skeleton__title">
                    <Skeleton width="100%" height="20px" borderRadius="4px" />
                  </div>
                  <div className="hot-collections-skeleton__subtitle">
                    <Skeleton width="100%" height="20px" borderRadius="4px" />
                  </div>
                </div>
              ))}
            </div>
  )}
          
          

          {!loading && !error && (
            <div className="hot-collection-carousel">
              {collections.length > 1 && (
                <>
                </>
              )}

              <div ref={sliderRef} className="keen-slider">
                {collections.map((collection) => (
                  <div className="keen-slider__slide img" key={collection.id}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to="/item-details">
                          <img
                            src={collection.nftImage}
                            className="lazy img-fluid"
                            alt={collection.title}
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
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
