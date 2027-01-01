import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import axios from "axios";
import NftTimer from "../home/countdown/NftTimer";




const ExploreItems = () => {
  const [nfts, setNfts] = useState([]);
    const [skeleton, setSkeleton] = useState(true);
    const [itemsToShow, setItemsToShow] = useState(8)

    function loadMore() {
      setItemsToShow((currentCount) => currentCount + 4)
    }

    async function nftNewItems(filter = "") {
  setSkeleton(true);

  try {
    const response = await axios.get(
      "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore",
      {
        params: filter ? { filter } : {},
      }
    );

    setNfts(response.data);
  } catch (error) {
    console.error("Could not load NFTs:", error);
  } finally {
    setSkeleton(false);
  }
}
    useEffect(() => {
      nftNewItems();
    }, []);




  return (
    <>
      <div>
        <select id="filter-items" defaultValue="" onChange={(event) => nftNewItems(event.target.value)}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {skeleton ? (new Array(8).fill(0).map((_, index) => (
        <div
          key={index}
          className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <div className="nft__item">
            <div className="author_list_pp">
              <Link
                to="/author"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <img className="lazy" src="" alt="" />
                <i className="fa fa-check"></i>
              </Link>
            </div>

            <div className="nft__item_wrap skeleton-box">
              <div className="nft__item_extra skeleton-box">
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
              <Link to="/item-details">
                <img src="" className="lazy nft__item_preview skeleton-box" alt="" />
              </Link>
            </div>
            <div className="nft__item_info ">
              <Link to="/item-details">
                <h4>...</h4>
              </Link>
              <div className="nft__item_price">... ETH</div>
              <div className="nft__item_like">
                <i className="fa fa-heart"></i>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      ))): (nfts.slice(0, itemsToShow).map((nft) => (
        <div
          key={nft.id}
          className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <div className="nft__item">
            <div className="author_list_pp">
              <Link
                to={`/author/${nft.authorId}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <img className="lazy" src={nft.authorImage} alt="" />
                <i className="fa fa-check"></i>
              </Link>
            </div>
            {nft.expiryDate && <NftTimer endTime={nft.expiryDate}></NftTimer>}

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
              <Link to={`/item-details/${nft.nftId}`}>
                <img src={nft.nftImage} className="lazy nft__item_preview" alt="" />
              </Link>
            </div>
            <div className="nft__item_info">
              <Link to="/item-details">
                <h4>{nft.title}</h4>
              </Link>
              <div className="nft__item_price">{nft.price} ETH</div>
              <div className="nft__item_like">
                <i className="fa fa-heart"></i>
                <span>{nft.likes}</span>
              </div>
            </div>
          </div>
        </div>
      )))}
      <div className="col-md-12 text-center">
        {itemsToShow == nfts.length ? (<div></div>) : (<Link to="" id="loadmore" onClick={loadMore} className="btn-main lead">
          Load more
        </Link>)}
      </div>
    </>
  );
};

export default ExploreItems;
