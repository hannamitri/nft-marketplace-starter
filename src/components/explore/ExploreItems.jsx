import React, {useState} from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import Countdown from "../utils/Countdown";
import Skeleton from "../UI/Skeleton";

const ExploreItems = ({data = [], likedItems, loading, likesLoading, priceHighToLow, priceLowToHigh}) => {
  const [visibleCount, setVisibleCount] = useState(8)
  const [filter, setFilter] = useState("all")
  
  const itemsByFilter = {
    all: data,
    priceLowToHigh: priceLowToHigh,
    priceHighToLow: priceHighToLow,
    likesHighToLow: likedItems,
  }
  

  const displayedItems = itemsByFilter[filter] ?? data
  const isLoading = filter === "likesHighToLow" ? likesLoading : loading;
  return (
    <>
      <div>
        <select id="filter-items" defaultValue="" onChange={(event) => {
          setFilter(event.target.value)
          setVisibleCount(8)
        }}>
          <option value="all">Default</option>
          <option value="priceLowToHigh">Price, Low to High</option>
          <option value="priceHighToLow">Price, High to Low</option>
          <option value="likesHighToLow">Most liked</option>
        </select>
      </div>
      {!isLoading ? (displayedItems.slice(0, visibleCount).map((item) => (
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
                <img className="lazy" src={item.authorImage} alt="" />
                <i className="fa fa-check"></i>
              </Link>
            </div>
            {item.expiryDate != null ? (
                    <Countdown time={item.expiryDate} />
                  )
                  : (null)}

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
                <img src={item.nftImage} className="lazy nft__item_preview" alt="" />
              </Link>
            </div>
            <div className="nft__item_info">
              <Link to={`/item-details/${item.nftId}`}>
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
      ))) : (<div className="container">
              <div className="row">
                <div className="col-lg-12 m-2 skeleton-row">
                  <Skeleton
                    skeleton-box
                    width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                    width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                   width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                   width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                </div>
                <div className="col-lg-12 m-2 skeleton-row">
                  <Skeleton
                    skeleton-box
                    width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                    width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                   width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                   width="350px"
                    height="350px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                </div>
                <div className="flex items-center justify-center"></div>
              </div>
            </div>)}
      <div className="col-md-12 text-center">
        {visibleCount < displayedItems.length && (<Link to="" id="loadmore" onClick={() => setVisibleCount((count) => count + 4)}className="btn-main lead">
          Load more
        </Link>)}
      </div>
    </>
  );
};

export default ExploreItems;
