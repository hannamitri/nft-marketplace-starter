
import React from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";

const AuthorItems = ({ items = [], author }) => {
  const creator = {
    authorId: author?.authorId,
    authorName: author?.authorName,
    authorImage: author?.authorImage || AuthorImage,
    followers: author?.followers || 0,
  };

  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {items.map((item) => {
            const selectedItem = {
              ...item,
              authorId: author?.authorId,
              authorName: author?.authorName,
              authorImage: author?.authorImage || AuthorImage,
              creator,
            };

            return (
              <div
                className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                key={item.id}
              >
                <div className="nft__item">
                  <div className="author_list_pp">
                    <Link to={`/author/${author?.authorId}`}>
                      <img
                        className="lazy"
                        src={author?.authorImage || AuthorImage}
                        alt={author?.authorName || "Author"}
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>

                  <div className="nft__item_wrap">
                    <div className="nft__item_extra">
                      <div className="nft__item_buttons">
                        <button type="button">Buy Now</button>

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

                    <Link
                      to="/item-details"
                      state={{ item: selectedItem }}
                    >
                      <img
                        src={item.nftImage}
                        className="lazy nft__item_preview"
                        alt={item.title || "NFT artwork"}
                      />
                    </Link>
                  </div>

                  <div className="nft__item_info">
                    <Link
                      to="/item-details"
                      state={{ item: selectedItem }}
                    >
                      <h4>{item.title}</h4>
                    </Link>

                    <div className="nft__item_price">
                      {item.price} ETH
                    </div>

                    <div className="nft__item_like">
                      <i className="fa fa-heart"></i>
                      <span>{item.likes ?? 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;
