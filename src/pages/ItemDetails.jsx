import React, { useEffect, useState } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import nftImage from "../images/nftImage.jpg";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ItemDetails = () => {
  const { nftId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!nftId) {
      setItem(null);
      setError("");
      setLoading(false);
      return undefined;
    }

    let active = true;
    setItem(null);
    setError("");
    setLoading(true);

    const fetchItem = async () => {
      try {
        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails?nftId=${nftId}`
        );
        if (!response.data || !response.data.nftId) {
          throw new Error("NFT details response is invalid.");
        }
        if (active) {
          setItem(response.data);
        }
      } catch (fetchError) {
        if (active) {
          setError("Unable to load this NFT.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchItem();
    return () => {
      active = false;
    };
  }, [nftId]);

return (
<div id="wrapper">
<div className="no-bottom no-top" id="content">
<div id="top"></div>
<section aria-label="section" className="mt90 sm-mt-0">
<div className="container">
{loading && (
<>
  <p className="visually-hidden" role="status">
    Loading NFT details...
  </p>
  <div className="row" aria-hidden="true">
    <div className="col-md-6 text-center">
      <Skeleton width="100%" height={400} duration={1.5} />
    </div>
    <div className="col-md-6">
      <div className="item_info">
        <Skeleton width="75%" height={36} duration={1.5} />
        <div className="item_info_counts">
          <Skeleton width={60} height={18} duration={1.5} />
          <Skeleton width={60} height={18} duration={1.5} />
        </div>
        <Skeleton count={3} duration={1.5} />
        <div className="d-flex flex-row">
          <div className="mr40">
            <Skeleton width={90} height={18} duration={1.5} />
            <Skeleton circle width={50} height={50} duration={1.5} />
            <Skeleton width={110} height={18} duration={1.5} />
          </div>
        </div>
        <div className="de_tab tab_simple">
          <div className="de_tab_content">
            <Skeleton width={90} height={18} duration={1.5} />
            <Skeleton circle width={50} height={50} duration={1.5} />
            <Skeleton width={110} height={18} duration={1.5} />
            <div className="spacer-40"></div>
            <Skeleton width={70} height={18} duration={1.5} />
            <Skeleton width={100} height={24} duration={1.5} />
          </div>
        </div>
      </div>
    </div>
  </div>
</>
)}
{error && (
<p className="text-center" role="alert">
{error}
</p>
)}
{!loading && !error && !item && (
<p className="text-center">
Select an NFT from Hot Collections or New Items to view its
details.
</p>
)}
{!loading && !error && item && (
<div className="row">
<div className="col-md-6 text-center">
  <img
    src={item.nftImage || nftImage}
    className="img-fluid img-rounded mb-sm-30 nft-image"
    alt={item.title}
  />
</div>
<div className="col-md-6">
  <div className="item_info">
    <h2>
      {item.title} #{item.tag}
    </h2>

    <div className="item_info_counts">
      <div className="item_info_views">
        <i className="fa fa-eye"></i>
        {item.views}
      </div>
      <div className="item_info_like">
        <i className="fa fa-heart"></i>
        {item.likes}
      </div>
    </div>
    <p>{item.description}</p>
<div className="d-flex flex-row">
  <div className="mr40">
    <h6>Owner</h6>
    <div className="item_author">
      <div className="author_list_pp">
        <Link to={`/author/${item.ownerId}`}>
          <img
        className="lazy"
        src={item.ownerImage || AuthorImage}
        alt={item.ownerName}
      />
      <i className="fa fa-check"></i>
    </Link>
  </div>
    <div className="author_list_info">
      <Link to={`/author/${item.ownerId}`}>
        {item.ownerName}
      </Link>
        </div>
      </div>
    </div>
    <div></div>
        </div>
        <div className="de_tab tab_simple">
    <div className="de_tab_content">
  <h6>Creator</h6>
  <div className="item_author">
    <div className="author_list_pp">
      <Link to={`/author/${item.creatorId}`}>
        <img
      className="lazy"
      src={item.creatorImage || AuthorImage}
      alt={item.creatorName}
    />
        <i className="fa fa-check"></i>
      </Link>
                </div>
      <div className="author_list_info">
    <Link to={`/author/${item.creatorId}`}>
  {item.creatorName}
    </Link>
  </div>
</div>
  </div>
      <div className="spacer-40"></div>
      <h6>Price</h6>
      <div className="nft-item-price">
        <img src={EthImage} alt="" />
        <span>{item.price}</span>
      </div>
    </div>
          </div>
        </div>
      </div>
    )}
  </div>
</section>
      </div>
    </div>
  );
};

export default ItemDetails;
