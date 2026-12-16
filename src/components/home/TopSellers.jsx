import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import axios from "axios";

const TopSellers = () => {
const [sellers, setSellers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
let active = true;
let hideLoadingTimer;
  const minimumLoadingTime = 1500;
  const startedAt = Date.now();

const fetchTopSellers = async () => {
  try {
    const response = await axios.get(
      "https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers"
    );
    if (!Array.isArray(response.data)) {
      throw new Error("Top sellers response must be an array.");
    }
    if (active) {
      setSellers(response.data);
    }
  } catch {
if (active) {
setError("Unable to load top sellers.");
}
} finally {
if (active) {
 const remainingTime = Math.max(
          0,
          minimumLoadingTime - (Date.now() - startedAt)
        );
        hideLoadingTimer = window.setTimeout(
          () => setLoading(false),
          remainingTime
        );
      }
    }
  };


fetchTopSellers();
return () => {
active = false;
};
}, []);

return (
<section id="section-popular" className="pb-5" aria-busy={loading}>
  <div className="container">
  <div className="row">
  <div className="col-lg-12">
<div className="text-center">
  <h2>Top Sellers</h2>
  <div className="small-border bg-color-2"></div>
</div>
</div>
{loading && (
  <>
    <div className="visually-hidden" role="status">
      Loading top sellers...
    </div>
    <div className="col-md-12" aria-hidden="true">
      <ol className="author_list">
        {Array.from({ length: 12 }, (_, index) => (
          <li key={`seller-skeleton-${index}`}>
            <div className="author_list_pp">
              <Skeleton circle width={50} height={50} />
            </div>
            <div className="author_list_info">
              <Skeleton width={120} height={16} />
              <Skeleton width={70} height={14} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  </>
)}
{error && (
  <div className="col-md-12 text-center" role="alert">
    {error}
  </div>
)}
{!loading && !error && sellers.length === 0 && (
  <div className="col-md-12 text-center">
  No top sellers are available.
</div>
)}
{!loading && !error && sellers.length > 0 && (
    <div className="col-md-12">
    <ol className="author_list">
  {sellers.map((seller) => (
<li key={seller.id}>
  <div className="author_list_pp">
    <Link
      to={`/author/${seller.authorId}`}
      title={`View ${seller.authorName}'s profile`}
    >
      <img
        className="lazy pp-author"
        src={seller.authorImage || AuthorImage}
        alt={seller.authorName}
      />
      <i className="fa fa-check"></i>
    </Link>
  </div>
  <div className="author_list_info">
    <Link to={`/author/${seller.authorId}`}>
      {seller.authorName}
    </Link>
    <span>{seller.price} ETH</span>
  </div>
    </li>
  ))}
  </ol>
  </div>
)}
</div>
    </div>
  </section>
);
};

export default TopSellers;
