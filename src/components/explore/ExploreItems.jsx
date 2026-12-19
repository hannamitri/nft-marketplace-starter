import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Countdown from "../UI/countdown.jsx";
import NewItemsSkeleton from "../UI/NewItemsSkeleton";

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [visibleItems, setVisibleItems] = useState(8);
  const [error, setError] = useState("");

  async function fetchItems(filterValue = "") {
  setLoading(true);
  setError("");

  try {
    const baseUrl =
      "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";

    const url = filterValue
      ? `${baseUrl}?filter=${filterValue}`
      : baseUrl;

    const response = await axios.get(url);

    setItems(response.data);

  } catch (error) {
    console.error("Could not fetch items:", error);
    setError("Failed to load NFTs.");
  } finally {
    setLoading(false);
  }
}
  useEffect(() => {
    fetchItems();
  }, []);

  function filterItems(value) {
  setFilter(value);
  setVisibleItems(8);
  fetchItems(value);
}

  function loadMore() {
    setVisibleItems((prev) => prev + 4);
  }

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(event) => filterItems(event.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">
            Price, Low to High
          </option>
          <option value="price_high_to_low">
            Price, High to Low
          </option>
          <option value="likes_high_to_low">
            Most liked
          </option>
        </select>
      </div>

      {error && <p className="text-center">{error}</p>}

     {loading
  ? new Array(8).fill(0).map((_, index) => (
      <div
        key={index}
        className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
        style={{ display: "block", backgroundSize: "cover" }}
      >
        <NewItemsSkeleton />
      </div>
    ))
  : items.slice(0, visibleItems).map((item) => (
            <div
              key={item.id}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{
                display: "block",
                backgroundSize: "cover",
              }}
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
                      src={item.authorImage}
                      alt="Author"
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
          ))}

      {!loading && visibleItems < items.length && (
        <div className="col-md-12 text-center">
          <button
            id="loadmore"
            className="btn-main lead"
            onClick={loadMore}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;