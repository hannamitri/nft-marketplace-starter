import React, { useEffect, useState } from "react";
import axios from "axios";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import Skeleton from "../components/UI/Skeleton";

const ItemDetails = () => {
  const { nftId } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [nftId]);

  useEffect(() => {
    if (!nftId) return;

    let active = true;
    setResult(null);

    async function fetchItem() {
      try {
        const { data } = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails",
          { params: { nftId } }
        );
        if (!data || !data.title || !data.nftImage || String(data.nftId) !== nftId) {
          throw new Error("Invalid item response");
        }
        if (active) setResult({ nftId, item: data });
      } catch (error) {
        if (active) setResult({ nftId, error: true });
      }
    }

    fetchItem();
    return () => { active = false; };
  }, [nftId]);

  const loading = nftId && (!result || result.nftId !== nftId);
  const item = nftId && !loading && result?.item;

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            {!nftId && <p role="alert">Select an item to view its details.</p>}
            {loading && (
              <>
                <p role="status" className="visually-hidden">Loading item details...</p>
                <div className="row" aria-hidden="true">
                  <div className="col-md-6 text-center mb-sm-30">
                    <div style={{ aspectRatio: "1 / 1" }}>
                      <Skeleton width="100%" height="100%" borderRadius="8px" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="item_info">
                      <Skeleton width="70%" height="32px" borderRadius="4px" />
                      <div className="item_info_counts">
                        <Skeleton width="75px" height="28px" borderRadius="4px" />
                        <Skeleton width="75px" height="28px" borderRadius="4px" />
                      </div>
                      <div className="mb-4">
                        <Skeleton width="100%" height="16px" borderRadius="4px" />
                        <Skeleton width="90%" height="16px" borderRadius="4px" />
                        <Skeleton width="70%" height="16px" borderRadius="4px" />
                      </div>
                      <div className="mb-4">
                        <Skeleton width="60px" height="16px" borderRadius="4px" />
                        <div className="d-flex align-items-center">
                          <Skeleton width="50px" height="50px" borderRadius="50%" />
                          <div className="ml-3"><Skeleton width="120px" height="16px" borderRadius="4px" /></div>
                        </div>
                      </div>
                      <div className="mb-4">
                        <Skeleton width="60px" height="16px" borderRadius="4px" />
                        <div className="d-flex align-items-center">
                          <Skeleton width="50px" height="50px" borderRadius="50%" />
                          <div className="ml-3"><Skeleton width="120px" height="16px" borderRadius="4px" /></div>
                        </div>
                      </div>
                      <Skeleton width="50px" height="16px" borderRadius="4px" />
                      <br />
                      <Skeleton width="90px" height="24px" borderRadius="4px" />
                    </div>
                  </div>
                </div>
              </>
            )}
            {nftId && !loading && result?.error && (
              <p role="alert">Unable to load item details. Please try again later.</p>
            )}
            {item && (
            <div className="row">
              <div className="col-md-6 text-center">
                <img
                  src={item.nftImage}
                  className="img-fluid img-rounded mb-sm-30 nft-image"
                  alt={item.title}
                />
              </div>
              <div className="col-md-6">
                <div className="item_info">
                  <h2>{item.title}{item.tag != null && ` #${item.tag}`}</h2>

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
                            <img className="lazy" src={item.ownerImage} alt="" />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${item.ownerId}`}>{item.ownerName}</Link>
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
                            <img className="lazy" src={item.creatorImage} alt="" />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${item.creatorId}`}>{item.creatorName}</Link>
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
