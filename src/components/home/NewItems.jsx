import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentTime, setCurrentTime] = useState(Date.now());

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

  // Fetch New Items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch new items");
        }

        const data = await response.json();
        setItems(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        console.error("Error fetching new items:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  // Update countdown timers every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate remaining countdown time
  const getCountdown = (expiryDate) => {
    const difference = Math.max(0, Number(expiryDate) - currentTime);

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  // Loading placeholders
  const renderSkeletonCards = () => {
    return Array.from({ length: 4 }).map((_, index) => (
      <div
        className="keen-slider__slide new-items-slide"
        key={`new-item-skeleton-${index}`}
      >
        <div className="nft__item new-item-card new-item-skeleton-card">
          <div className="author_list_pp">
            <div className="new-item-skeleton-avatar" />
          </div>

          <div className="new-item-skeleton-countdown" />

          <div className="nft__item_wrap">
            <div className="new-item-skeleton-image" />
          </div>

          <div className="nft__item_info">
            <div className="new-item-skeleton-title" />
            <div className="new-item-skeleton-price" />
            <div className="new-item-skeleton-likes" />
          </div>
        </div>
      </div>
    ));
  };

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

          {loading && (
            <div className="col-lg-12 new-items-container">
              <div ref={sliderRef} className="keen-slider new-items-slider">
                {renderSkeletonCards()}
              </div>
            </div>
          )}

          {error && <p>Unable to load new items. Please try again later.</p>}

          {!loading && !error && items.length > 0 && (
            <div className="col-lg-12 new-items-container">
              <div className="new-items-controls">
                <button
                  type="button"
                  className="new-items-arrow"
                  aria-label="Previous item"
                  onClick={() => slider.current?.prev()}
                >
                  &#8249;
                </button>

                <button
                  type="button"
                  className="new-items-arrow"
                  aria-label="Next item"
                  onClick={() => slider.current?.next()}
                >
                  &#8250;
                </button>
              </div>

              <div ref={sliderRef} className="keen-slider new-items-slider">
                {items.map((item) => (
                  <div
                    className="keen-slider__slide new-items-slide"
                    key={item.id}
                  >
                    <div className="nft__item new-item-card">
                      {/* Creator avatar */}
                      <div className="author_list_pp">
                        {item.authorId ? (
                          <Link
                            to={`/author/${item.authorId}`}
                            title={`View creator ${item.authorId}`}
                          >
                            <img
                              src={item.authorImage}
                              alt={`Creator ${item.authorId}`}
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        ) : (
                          <img src={item.authorImage} alt="Creator" />
                        )}
                      </div>

                      {/* Countdown */}
                      <div className="new-item-countdown">
                        {item.expiryDate &&
                        Number(item.expiryDate) > currentTime
                          ? getCountdown(item.expiryDate)
                          : "Expired"}
                      </div>

                      {/* NFT Artwork */}
                      <div className="nft__item_wrap">
                        <div className="nft__item_extra">
                          <div className="nft__item_buttons">
                            <button type="button">Buy Now</button>
                          </div>
                        </div>

                        <Link to="/item-details" state={{ item }}>
                          <img
                            src={item.nftImage}
                            className="nft__item_preview"
                            alt={item.title}
                          />
                        </Link>
                      </div>

                      {/* NFT Information */}
                      <div className="nft__item_info">
                        <Link to="/item-details" state={{ item }}>
                          <h4>{item.title}</h4>
                        </Link>

                        <div className="nft__item_price">{item.price} ETH</div>

                        <div className="nft__item_like">
                          <i className="fa fa-heart"></i>
                          <span>{item.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && !error && items.length === 0 && (
            <p>No new items are available right now.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewItems;
