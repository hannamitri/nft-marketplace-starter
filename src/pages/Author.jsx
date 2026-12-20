import React, { useEffect, useRef, useState } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import axios from "axios";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [collections, setCollections] = useState([]);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const fetchAuthorData = async () => {
      try {
        const selectedAuthorId = authorId || "73855012";
        const url = `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${selectedAuthorId}`;
        const response = await axios.get(url);

        if (mountedRef.current) {
          setAuthor(response.data);
          setCollections(response.data.collections || []);
        }
      } catch (error) {
        console.error("Error fetching author data:", error);
      } finally {
        if (mountedRef.current) {
          setIsLoading(false);
        }
      }
    };

    fetchAuthorData();

    return () => {
      mountedRef.current = false;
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

        <section aria-label="section">
          <div className="container">
            <div className="row">
              {isLoading && (
                <div className="col-lg-12">
                  <div className="text-center">Loading author data...</div>
                </div>
              )}

              <React.Fragment>
                <div className="col-md-12">
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        {isLoading ? (
                          <Skeleton
                            width="150px"
                            height="150px"
                            borderRadius="50%"
                          />
                        ) : (
                          <>
                            <img
                              src={author?.authorImage || AuthorImage}
                              alt={author?.authorName}
                            />
                          </>
                        )}
                      </div>

                      <div className="profile_name">
                        {isLoading ? (
                          <h4>
                            <Skeleton width="200px" />
                            <span className="profile_username">
                              <Skeleton width="100px" />
                            </span>
                            <span id="wallet" className="profile_wallet">
                              <Skeleton width="250px" />
                            </span>
                          </h4>
                        ) : (
                          <h4>
                            {author?.authorName}
                            <i className="fa fa-check"></i>
                            <span className="profile_username">
                              @{author?.tag}
                            </span>
                            <span id="wallet" className="profile_wallet">
                              {author?.address ||
                                "UDHUHWudhwd78wdt7edb32uidbwyuidhg7wUHIFUHWewiqdj87dy7"}
                            </span>
                            <button id="btn_copy" title="Copy Text">
                              Copy
                            </button>
                          </h4>
                        )}
                      </div>
                    </div>

                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        {isLoading ? (
                          <>
                            <div className="profile_follower">
                              <Skeleton width="40px" height="20px" />
                            </div>
                            <Skeleton width="100px" height="40px" />
                          </>
                        ) : (
                          <>
                            <div className="profile_follower">
                              {(author?.followers || 0) +
                                (isFollowing ? 1 : 0)}{" "}
                            </div>
                            <button
                              className="btn-main"
                              onClick={() => setIsFollowing(!isFollowing)}
                            >
                              {isFollowing ? "Unfollow" : "Follow"}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="de_tab tab_simple">
                    <AuthorItems authorId={authorId} author={author} />
                  </div>
                </div>
              </React.Fragment>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
