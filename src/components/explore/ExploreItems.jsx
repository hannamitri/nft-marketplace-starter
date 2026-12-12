import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";

// Skeleton card displayed while Explore items are loading.
const ExploreSkeletonCard = () => {
  return (
    <div
      className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
      aria-hidden="true"
    >
      <div className="nft__item explore-skeleton-card">
        <div className="author_list_pp">
          <div className="explore-skeleton explore-skeleton-avatar" />
        </div>

        <div className="de_countdown">
          <div className="explore-skeleton explore-skeleton-countdown" />
        </div>

        <div className="nft__item_wrap">
          <div className="explore-skeleton explore-skeleton-image" />
        </div>

        <div className="nft__item_info">
          <div className="explore-skeleton explore-skeleton-title" />

          <div className="explore-skeleton explore-skeleton-price" />

          <div className="explore-skeleton explore-skeleton-likes" />
        </div>
      </div>
    </div>
  );
};

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    let cancelled = false;

    const fetchItems = async () => {
      setLoading(true);
      setError(false);
      setVisibleCount(8);

      const startTime = Date.now();

      try {
        const url = filter
          ? `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filter}`
          : "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch explore items");
        }

        const data = await response.json();

        if (!cancelled) {
          setItems(Array.isArray(data) ? data : data.data || []);
        }
      } catch (err) {
        console.error("Error fetching explore items:", err);

        if (!cancelled) {
          setError(true);
        }
      } finally {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, 600 - elapsed);

        window.setTimeout(() => {
          if (!cancelled) {
            setLoading(false);
          }
        }, remaining);
      }
    };

    fetchItems();

    return () => {
      cancelled = true;
    };
  }, [filter]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getCountdown = (expiryDate) => {
    const remaining = Number(expiryDate) - currentTime;

    if (!expiryDate || remaining <= 0) {
      return "Expired";
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {/* Skeleton loading cards */}
      {loading && (
        <>
          {Array.from({ length: 8 }).map((_, index) => (
            <ExploreSkeletonCard key={index} />
          ))}
        </>
      )}

      {/* Error message */}
      {error && !loading && (
        <div className="col-md-12 text-center">
          <p>Unable to load items. Please try again.</p>
        </div>
      )}

      {/* Actual NFT cards */}
      {!loading &&
        !error &&
        items.slice(0, visibleCount).map((item) => (
          <div
            key={item.id}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
            style={{ display: "block", backgroundSize: "cover" }}
          >
            <div className="nft__item">
              <div className="author_list_pp">
                <Link
                  to={`/author/${item.authorId}`}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                >
                  <img
                    className="lazy"
                    src={item.authorImage || AuthorImage}
                    alt={item.title}
                  />
                  <i className="fa fa-check"></i>
                </Link>
              </div>

              <div className="de_countdown">
                {getCountdown(item.expiryDate)}
              </div>

              <div className="nft__item_wrap">
                <div className="nft__item_extra">
                  <div className="nft__item_buttons">
                    <button>Buy Now</button>

                    <div className="nft__item_share">
                      <h4>Share</h4>

                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                          window.location.href,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Share on Facebook"
                      >
                        <i className="fa fa-facebook fa-lg"></i>
                      </a>

                      <a
                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                          window.location.href,
                        )}&text=${encodeURIComponent(item.title || "Check out this NFT!")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Share on Twitter"
                      >
                        <i className="fa fa-twitter fa-lg"></i>
                      </a>

                      <a
                        href={`mailto:?subject=${encodeURIComponent(
                          "Check out this NFT",
                        )}&body=${encodeURIComponent(window.location.href)}`}
                        aria-label="Share by email"
                      >
                        <i className="fa fa-envelope fa-lg"></i>
                      </a>
                    </div>
                  </div>
                </div>

                <Link to="/item-details" state={{ item }}>
                  <img
                    src={item.nftImage || nftImage}
                    className="lazy nft__item_preview"
                    alt={item.title}
                  />
                </Link>
              </div>

              <div className="nft__item_info">
                <Link to="/item-details" state={{ item }}>
                  <h4>{item.title}</h4>
                </Link>

                <div className="nft__item_price">
                  {Number(item.price).toFixed(2)} ETH
                </div>

                <div className="nft__item_like">
                  <i className="fa fa-heart"></i>
                  <span>{item.likes}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

      {/* Empty results */}
      {!loading && !error && items.length === 0 && (
        <div className="col-md-12 text-center">
          <p>No items found.</p>
        </div>
      )}

      {/* Load More */}
      {!loading && !error && visibleCount < items.length && (
        <div className="col-md-12 text-center">
          <button
            className="btn-main"
            onClick={() => setVisibleCount((previous) => previous + 8)}
          >
            Load More
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
