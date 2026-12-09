import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import EthImage from "../images/ethereum.svg";
import AuthorImage from "../images/author_thumbnail.jpg";
import nftImage from "../images/nftImage.jpg";

const API = "https://us-central1-nft-cloud-functions.cloudfunctions.net";

// Reusable skeleton placeholder for NFT details.
const DetailSkeleton = ({ width = "100%", height = "16px" }) => (
  <div
    className="skeleton-box"
    aria-hidden="true"
    style={{
      width,
      height,
      marginBottom: "8px",
    }}
  />
);

const ItemDetails = () => {
  const location = useLocation();
  const item = location.state?.item;
  const nftId = item?.nftId;

  const [details, setDetails] = useState(item || null);
  const [loading, setLoading] = useState(Boolean(nftId));
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch details for the selected NFT.
  useEffect(() => {
    if (!nftId) {
      setDetails(item || null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const fetchItemDetails = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API}/itemDetails?nftId=${encodeURIComponent(nftId)}`,
        );

        if (!response.ok) {
          throw new Error("Unable to load NFT details.");
        }

        const data = await response.json();

        if (!cancelled) {
          setDetails(data);
        }
      } catch (err) {
        console.error("Error fetching NFT details:", err);

        if (!cancelled) {
          setDetails(item || null);
          setError("Showing available item information.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchItemDetails();

    return () => {
      cancelled = true;
    };
  }, [nftId, item]);

  if (!item) {
    return (
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <section className="mt90">
            <div className="container">
              <h2>No NFT selected</h2>
              <p>Please select an NFT from the Explore page.</p>

              <Link to="/explore" className="btn-main">
                Explore NFTs
              </Link>
            </div>
          </section>
        </div>
      </div>
    );
  }

  const title = details?.title || item.title || "Untitled NFT";
  const titleNumber = details?.tag ?? item.tag;

  const displayTitle =
    titleNumber !== undefined && titleNumber !== null
      ? `${title} #${titleNumber}`
      : title;

  // Owner information.
  const ownerName = details?.ownerName || "Owner unavailable";
  const ownerImage = details?.ownerImage || AuthorImage;

  const ownerId =
    details?.ownerId ||
    details?.ownerAuthorId ||
    details?.owner?.authorId ||
    item.ownerId ||
    item.ownerAuthorId ||
    item.owner?.authorId;

  // Creator information.
  const creatorName =
    details?.creatorName || item.creator?.authorName || item.authorName;

  const creatorId =
    details?.creatorId || item.creator?.authorId || item.authorId;

  const creatorImage =
    details?.creatorImage ||
    item.creator?.authorImage ||
    item.authorImage ||
    AuthorImage;

  // Other NFT information.
  const price = details?.price ?? item.price;
  const likes = details?.likes ?? item.likes;
  const views = details?.views ?? item.views ?? item.viewCount;

  const description = details?.description || item.description;

  const artwork = details?.nftImage || item.nftImage || nftImage;

  const hasPrice = price != null && Number.isFinite(Number(price));
  const hasViews = views != null;
  const hasLikes = likes != null;

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            {error && <p className="text-center">{error}</p>}

            <div className="row">
              {/* NFT Artwork */}
              <div className="col-md-6 text-center">
                <img
                  src={artwork}
                  className="img-fluid img-rounded mb-sm-30 nft-image"
                  alt={displayTitle}
                />
              </div>

              {/* NFT Information */}
              <div className="col-md-6">
                <div className="item_info">
                  <h2>
                    {loading && !details?.title && !item.title ? (
                      <DetailSkeleton width="75%" height="30px" />
                    ) : (
                      displayTitle
                    )}
                  </h2>

                  {/* Views and Likes */}
                  <div className="item_info_counts">
                    <div className="item_info_views">
                      <i className="fa fa-eye"></i>
                      {loading && !hasViews ? (
                        <DetailSkeleton width="35px" />
                      ) : hasViews ? (
                        views
                      ) : (
                        "—"
                      )}
                    </div>

                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      {loading && !hasLikes ? (
                        <DetailSkeleton width="35px" />
                      ) : hasLikes ? (
                        likes
                      ) : (
                        0
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  {loading && !description ? (
                    <div className="item-details-description-skeleton">
                      <DetailSkeleton width="100%" />
                      <DetailSkeleton width="90%" />
                      <DetailSkeleton width="65%" />
                    </div>
                  ) : (
                    <p>{description || "No description available."}</p>
                  )}

                  {/* Owner */}
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>

                      <div className="item_author">
                        <div className="author_list_pp item-details-avatar">
                          {loading && !details?.ownerName && !item.ownerName ? (
                            <DetailSkeleton width="50px" height="50px" />
                          ) : ownerId ? (
                            <Link
                              to={`/author/${ownerId}`}
                              className="item-details-creator-link"
                              aria-label={`View ${ownerName}'s profile`}
                            >
                              <img src={ownerImage} alt={ownerName} />
                              <i className="fa fa-check"></i>
                            </Link>
                          ) : (
                            <>
                              <img src={ownerImage} alt={ownerName} />
                              <i className="fa fa-check"></i>
                            </>
                          )}
                        </div>

                        <div className="author_list_info">
                          {loading && !details?.ownerName && !item.ownerName ? (
                            <DetailSkeleton width="110px" />
                          ) : ownerId ? (
                            <Link
                              to={`/author/${ownerId}`}
                              className="item-details-creator-name"
                            >
                              {ownerName}
                            </Link>
                          ) : (
                            <strong style={{ color: "#000000" }}>
                              {ownerName}
                            </strong>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Creator */}
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>

                      <div className="item_author">
                        <div className="author_list_pp item-details-avatar">
                          {loading && !creatorName ? (
                            <DetailSkeleton width="50px" height="50px" />
                          ) : creatorId ? (
                            <Link
                              to={`/author/${creatorId}`}
                              className="item-details-creator-link"
                              aria-label={`View ${creatorName}'s profile`}
                            >
                              <img
                                src={creatorImage}
                                alt={creatorName || "Creator"}
                              />
                              <i className="fa fa-check"></i>
                            </Link>
                          ) : (
                            <img
                              src={creatorImage}
                              alt={creatorName || "Creator"}
                            />
                          )}
                        </div>

                        <div className="author_list_info">
                          {loading && !creatorName ? (
                            <DetailSkeleton width="110px" />
                          ) : creatorId ? (
                            <Link
                              to={`/author/${creatorId}`}
                              className="item-details-creator-name"
                            >
                              {creatorName || "Creator unavailable"}
                            </Link>
                          ) : (
                            <strong>
                              {creatorName || "Creator unavailable"}
                            </strong>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="spacer-40"></div>

                    {/* Price */}
                    <h6>Price</h6>

                    <div className="nft-item-price">
                      <img
                        src={EthImage}
                        alt="Ethereum"
                        style={{
                          width: "22px",
                          height: "22px",
                          objectFit: "contain",
                          marginRight: "5px",
                        }}
                      />

                      {loading && !hasPrice ? (
                        <DetailSkeleton width="65px" height="20px" />
                      ) : (
                        <span>{hasPrice ? Number(price).toFixed(2) : "—"}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
