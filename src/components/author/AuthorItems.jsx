import React from "react";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";

const AuthorItems = ({ author, loading }) => {
  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">

          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                style={{ display: "block", backgroundSize: "cover" }}
              >
                <div className="nft__item">

                  {/* Author image skeleton */}
                  <div className="author_list_pp">
                    <Skeleton
                      width="50px"
                      height="50px"
                      borderRadius="50%"
                    />
                  </div>

                  {/* NFT image skeleton */}
                  <div className="nft__item_wrap explore-skeleton-image">
                    <Skeleton
                      width="100%"
                      height="100%"
                      borderRadius="6px"
                    />
                  </div>

                  {/* NFT information skeleton */}
                  <div className="nft__item_info">
                    <h4>
                      <Skeleton width="70%" height="18px" />
                    </h4>

                    <div className="nft__item_price">
                      <Skeleton width="80px" height="14px" />
                    </div>

                    <div className="nft__item_like">
                      <Skeleton width="35px" height="14px" />
                    </div>
                  </div>

                </div>
              </div>
            ))
          ) : (
            author?.nftCollection?.map((item) => (
              <div
                className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                key={item.nftId}
                style={{ display: "block", backgroundSize: "cover" }}
              >
                <div className="nft__item">

                  {/* Author image */}
                  <div className="author_list_pp">
                    <Link to="">
                      <img
                        className="lazy"
                        src={author.authorImage}
                        alt={author.authorName}
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>

                  {/* NFT image */}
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

                  {/* NFT information */}
                  <div className="nft__item_info">
                    <Link to="/item-details">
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
            ))
          )}

        </div>
      </div>
    </div>
  );
};

export default AuthorItems;