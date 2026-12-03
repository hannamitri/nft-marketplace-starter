import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NewItemSkeleton from "../home/NewItemSkeleton";
import NewItemCard from "../home/NewItemCard";

const ExploreItems = ({ items, loading, error }) => {
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [sortOption, setSortOption] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  
  const sortedItems = [...items].sort((a, b) => {
    if (sortOption === "price_low_to_high") {
      return a.price - b.price;
    }

    if (sortOption === "price_high_to_low") {
      return b.price - a.price;
    }

    if (sortOption === "likes_high_to_low") {
      return b.likes - a.likes;
    }

    return 0;
  });

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {loading ? (
        new Array(8).fill(0).map((_, index) => (
          <div
            key={index}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          >
            <NewItemSkeleton isSlider={false} />
          </div>
        ))
      ) : error ? (
        <div className="col-md-12 text-center">
          <p>Unable to load Explore items. Please try again later.</p>
        </div>
      ) : items.length === 0 ? (
        <div className="col-md-12 text-center">
          <p>No items found.</p>
        </div>
      ) : (
        sortedItems.slice(0, visibleCount).map((item) => (
          <div
            key={item.id}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
            style={{ display: "block", backgroundSize: "cover" }}
          >
            <NewItemCard item={item} isSlider={false} />
          </div>
        ))
      )}
      {visibleCount < sortedItems.length && (
        <div className="col-md-12 text-center">
          <button
            id="loadmore"
            className="btn-main lead"
            style={{ width: "auto" }}
            onClick={() => setVisibleCount((prev) => prev + 4)}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
