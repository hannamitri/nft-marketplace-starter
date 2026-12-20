import React, { useState, useEffect } from "react";
import axios from "axios";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {
  const { id } = useParams();

const [author, setAuthor] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [following, setFollowing] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setFollowing(false);

    async function fetchAuthor() {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${id}`,
        );

        await new Promise((resolve) => setTimeout(resolve, 2000));

        setAuthor(response.data);
      } catch (error) {
        console.error(error);
        setError("Failed to load author.");
      } finally {
        setLoading(false);
      }
    }

    fetchAuthor();
  }, [id]);
  const [copied, setCopied] = useState(false);

  async function copyWallet() {
    try {
      await navigator.clipboard.writeText(author.address);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  }

  function handleFollow() {
    setFollowing((prev) => !prev);
  }

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              {loading ? (
                <div className="col-md-12">
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <Skeleton
                          width="150px"
                          height="150px"
                          borderRadius="50%"
                        />

                        <div className="profile_name">
                          <Skeleton
                            width="180px"
                            height="25px"
                            borderRadius="5px"
                          />

                          <Skeleton
                            width="120px"
                            height="18px"
                            borderRadius="5px"
                          />

                          <Skeleton
                            width="220px"
                            height="18px"
                            borderRadius="5px"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <Skeleton
                          width="100px"
                          height="20px"
                          borderRadius="5px"
                        />

                        <Skeleton
                          width="100px"
                          height="40px"
                          borderRadius="5px"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : error || !author ? (
                <div className="col-md-12 text-center">
                  <h4>{error || "Author not found."}</h4>
                </div>
              ) : (
                <div className="col-md-12">
                  <div className="d_profile de-flex">
                    <div className="de-flex-col" data-aos="fade-up">
                      <div className="profile_avatar">
                        <img
                          src={author.authorImage || AuthorImage}
                          alt={author.authorName}
                        />

                        <i className="fa fa-check"></i>

                        <div className="profile_name">
                          <h4>
                            {author.authorName}

                            <span className="profile_username">
                              @{author.tag}
                            </span>

                            <span id="wallet" className="profile_wallet">
                              {author.address}
                            </span>

                            <button
                              id="btn_copy"
                              title="Copy Text"
                              onClick={copyWallet}
                            >
                              {copied ? "Copied!" : "Copy"}
                            </button>
                          </h4>
                        </div>
                      </div>
                    </div>

                    <div className="profile_follow de-flex" data-aos="fade-up">
                      <div className="de-flex-col">
                        <div className="profile_follower">
                          {Number(author.followers) + (following ? 1 : 0)}{" "}
                          followers
                        </div>

                        <button className="btn-main" onClick={handleFollow}>
                          {following ? "Unfollow" : "Follow"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {!error && (
                <div className="col-md-12">
                  <div className="de_tab tab_simple">
                    <AuthorItems
                      items={author?.nftCollection || []}
                      loading={loading}
                      authorImage={author?.authorImage}
                      authorId={author?.authorId}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
