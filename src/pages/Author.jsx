import React, { useEffect, useRef, useState } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { Link, useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import axios from "axios";

const Author = () => {
  const { id } = useParams();
  const [author, setAuthor] = useState(null);
  const [authorImage, setAuthorImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [collections, setCollections] = useState([]);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const fetchAuthorData = async () => {
      try {
        const url = id
          ? `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${id}`
          : "https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=73855012";
        const response = await axios.get(url);

        if (mountedRef.current) {
          setAuthor(response.data.author);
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
  }, [id]);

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
              {isLoading && collections.length === 0 ? (
                <div className="col-lg-12">
                  <div className="text-center">Loading author data...</div>
                </div>
              ) : (
                <React.Fragment>
                  <div className="col-md-12">
                    <div className="d_profile de-flex">
                      <div className="de-flex-col">
                        <div className="profile_avatar">
                          <img
                            src={author?.authorImage || AuthorImage}
                            alt={author?.authorName}
                          />
                         

                          <i className="fa fa-check"></i>
                          <div className="profile_name">
                            <h4>
                              {author?.authorName}
                              <span className="profile_username">
                                @{author?.authorTag}
                              </span>
                              <span id="wallet" className="profile_wallet">
                                {author?.address ||
                                  "UDHUHWudhwd78wdt7edb32uidbwyuidhg7wUHIFUHWewiqdj87dy7"}
                              </span>
                              <button id="btn_copy" title="Copy Text">
                                Copy
                              </button>
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="profile_follow de-flex">
                        <div className="de-flex-col">
                          <div className="profile_follower">{author?.followerCount || 0} followers  </div>
                          <Link to="#" className="btn-main">
                            Follow
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="de_tab tab_simple">
                      <AuthorItems />
                    </div>
                  </div>
                </React.Fragment>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
