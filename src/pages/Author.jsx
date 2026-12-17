import React, { useEffect, useState } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Author = () => {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(Boolean(authorId));
  const [error, setError] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    setIsFollowing(false);

    if (!authorId) {
      setAuthor(null);
      setError("");
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError("");

    const fetchAuthor = async () => {
      try {
        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${authorId}`
        );
        const profile = response.data;
        if (
          !profile ||
          String(profile.authorId) !== authorId ||
          !Array.isArray(profile.nftCollection)
        ) {
          throw new Error("Author profile response is invalid.");
        }

        if (active) {
          setAuthor(profile);
          setItems(
            profile.nftCollection.map((item) => ({
              ...item,
              authorId: profile.authorId,
              authorName: profile.authorName,
              authorImage: profile.authorImage,
            }))
          );
        }
      } catch {
        if (active) {
          setError("Unable to load this author profile and NFT collection.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchAuthor();
    return () => {
      active = false;
    };
  }, [authorId]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section" aria-busy={loading}>
          <div className="container">
            {loading && (
              <>
                <div className="visually-hidden" role="status">
                  Loading author profile and NFTs...
                </div>
                <div className="row" aria-hidden="true">
                  <div className="col-md-12">
                    <div className="d_profile de-flex">
                      <div className="de-flex-col">
                        <div className="profile_avatar">
                          <Skeleton circle width={100} height={100} />
                          <div className="profile_name">
                            <h4>
                              <Skeleton width={180} height={24} />
                              <span className="profile_username">
                                <Skeleton width={100} height={16} />
                              </span>
                              <span className="profile_wallet">
                                <Skeleton width={220} height={14} />
                              </span>
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="profile_follow de-flex">
                        <div className="de-flex-col">
                          <Skeleton width={100} height={16} />
                          <Skeleton width={90} height={40} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="de_tab tab_simple">
                      <AuthorItems items={[]} loading />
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
            {!loading && !error && !author && (
              <p className="text-center">
                Select an author from Top Sellers to view their profile.
              </p>
            )}
            {!loading && !error && author && (
            <div className="row">
              <div className="col-md-12">
                <div className="d_profile de-flex">
                  <div className="de-flex-col">
                    <div className="profile_avatar">
                      <img
                        src={author.authorImage || AuthorImage}
                        alt={author.authorName}
                      />

                      <i className="fa fa-check"></i>
                      <div className="profile_name">
                        <h4>
                          {author.authorName}
                          {author.tag && (
                            <span className="profile_username">
                              @{author.tag}
                            </span>
                          )}
                          {author.address && (
                            <span id="wallet" className="profile_wallet">
                              {author.address}
                            </span>
                          )}
                        </h4>
                      </div>
                    </div>
                  </div>
                  {author.followers != null && (
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="profile_follower">
                          {author.followers} followers
                        </div>
                        <button
                          type="button"
                          className="btn-main"
                          aria-pressed={isFollowing}
                          onClick={() =>
                            setIsFollowing((following) => !following)
                          }
                        >
                          {isFollowing ? "Unfollow" : "Follow"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems items={items} />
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

export default Author;
