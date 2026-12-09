
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    slides: {
      perView: 4,
      spacing: 8,
    },
    breakpoints: {
      "(max-width: 991px)": {
        slides: {
          perView: 2,
          spacing: 16,
        },
      },
      "(max-width: 575px)": {
        slides: {
          perView: 1,
          spacing: 16,
        },
      },
    },
  });

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await fetch(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch collections");
        }

        const data = await response.json();
        setCollections(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        console.error("Error fetching hot collections:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  const renderSkeletonCards = () => {
    return Array.from({ length: 4 }).map((_, index) => (
      <div
        className="keen-slider__slide hot-collections-slide"
        key={`hot-skeleton-${index}`}
      >
        <div className="nft_coll hot-collection-card">
          <div className="nft_wrap hot-collection-artwork">
            <div className="hot-collection-skeleton-image" />
          </div>

          <div className="nft_coll_pp hot-collection-avatar">
            <div className="hot-collection-skeleton-avatar" />
          </div>

          <div className="nft_coll_info hot-collection-info">
            <div className="hot-collection-skeleton-title" />
            <div className="hot-collection-skeleton-code" />
          </div>
        </div>
      </div>
    ));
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
          </div>

          {loading && (
            <div className="col-lg-12 hot-collections-container">
              <div className="keen-slider hot-collections-slider">
                {renderSkeletonCards()}
              </div>
            </div>
          )}

          {error && (
            <p>Unable to load collections. Please try again later.</p>
          )}

          {!loading && !error && collections.length > 0 && (
            <div className="col-lg-12 hot-collections-container">
              <div className="hot-collections-controls">
                <button
                  type="button"
                  className="hot-collections-arrow"
                  aria-label="Previous collection"
                  onClick={() => slider.current?.prev()}
                >
                  &#8249;
                </button>

                <button
                  type="button"
                  className="hot-collections-arrow"
                  aria-label="Next collection"
                  onClick={() => slider.current?.next()}
                >
                  &#8250;
                </button>
              </div>

              <div
                ref={sliderRef}
                className="keen-slider hot-collections-slider"
              >
                {collections.map((collection) => (
                  <div
                    className="keen-slider__slide hot-collections-slide"
                    key={collection.id}
                  >
                    <div className="nft_coll hot-collection-card">
                      <div className="nft_wrap hot-collection-artwork">
                        <Link to="/item-details" state={{ item: collection }}>
                          <img
                            src={collection.nftImage}
                            className="hot-collection-image"
                            alt={collection.title}
                          />
                        </Link>
                      </div>

                      <div className="nft_coll_pp hot-collection-avatar">
                        {collection.authorId ? (
                          <Link to={`/author/${collection.authorId}`}>
                            <img
                              className="hot-collection-avatar-image"
                              src={collection.authorImage}
                              alt={`${collection.title} author`}
                            />
                          </Link>
                        ) : (
                          <img
                            className="hot-collection-avatar-image"
                            src={collection.authorImage}
                            alt={`${collection.title} author`}
                          />
                        )}

                        <i className="fa fa-check"></i>
                      </div>

                      <div className="nft_coll_info hot-collection-info">
                        <Link to="/item-details" state={{ item: collection }}>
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

          {!loading && !error && collections.length === 0 && (
            <p>No collections are available right now.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
