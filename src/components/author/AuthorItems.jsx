import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";

const AuthorItems = ({
  items = [],
  loading, 
  error, 
  authorImage,
}) => {

  
  return (
    <div className="row">
      {error ? (
        <p role="alert">{error}</p>
      ) : loading ? (
        Array.from({ length: 8 }, (_, index) => (
          <div
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12 explore-item-slide"
            key={`skeleton-${index}`}
          >
            <div className="nft__item skeleton-card" aria-hidden="true">
              <div className="skeleton-block skeleton-image" />
              <div className="skeleton-block skeleton-avatar" />
              <div className="skeleton-block skeleton-title" />
              <div className="skeleton-block skeleton-code" />
            </div>
          </div>
        ))
      ) : items.length === 0 ? (
        <p>No items were returned for this author.</p>
      ) : (
        items.map((item) => (
          <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={item.id}>
            <div className="nft__item">
              <div className="author_list_pp">
                <Link to="">
                  <img
                    className="lazy"
                    src={authorImage || item.authorImage || AuthorImage}
                    alt=""
                  />
                  <i className="fa fa-check"></i>
                </Link>
              </div>
              
              <div className="nft__item_wrap">
                <Link to={`/item-details/${item.nftId}`}>
                  <img
                    src={item.nftImage || nftImage}
                    className="lazy nft__item_preview"
                    alt={item.name || item.title || "NFT"}
                  />
                </Link>
              </div>

              <div className="nft__item_info">
                <Link to={`/item-details/${item.nftId}`}>
                  <h4>{item.name || item.title || item.authorName}</h4>
                </Link>
                <div className="nft__item_price">{item.price ?? "-"} ETH</div>
                <div className="nft__item_like">
                  <i className="fa fa-heart"></i>
                  <span>{item.likes ?? 0}</span>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AuthorItems;
