import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import AuthorImage from "../images/author_thumbnail.jpg";

const Author = () => {
  const { authorId } = useParams();

  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [followerCount, setFollowerCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchAuthor = async () => {
      setLoading(true);
      setError("");
      setAuthor(null);
      setIsFollowing(false);

      try {
        const response = await fetch(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${authorId}`,
        );

        if (!response.ok) {
          throw new Error("Failed to load author profile.");
        }

        const data = await response.json();

        if (!cancelled) {
          setAuthor(data);
          setFollowerCount(Number(data.followers) || 0);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (authorId) {
      fetchAuthor();
    }

    return () => {
      cancelled = true;
    };
  }, [authorId]);

  const handleFollow = () => {
    if (isFollowing) {
      setFollowerCount((count) => Math.max(0, count - 1));
      setIsFollowing(false);
    } else {
      setFollowerCount((count) => count + 1);
      setIsFollowing(true);
    }
  };

  if (loading) {
    return (
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <div id="top"></div>

          <section
            id="profile_banner"
            aria-label="Loading profile banner"
            className="text-light"
            style={{ background: `url(${AuthorBanner}) top` }}
          ></section>

          <section aria-label="Loading author profile">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="d_profile de-flex author-loading-profile">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <div className="profile-skeleton author-loading-avatar" />

                        <div className="profile_name">
                          <div className="profile-skeleton author-loading-name" />
                          <div className="profile-skeleton author-loading-username" />
                          <div className="profile-skeleton author-loading-wallet" />
                        </div>
                      </div>
                    </div>

                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="profile-skeleton author-loading-followers" />
                        <div className="profile-skeleton author-loading-button" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="row author-loading-items">
                    {Array.from({ length: 4 }).map((_, index) => (
                      <div
                        className="col-lg-3 col-md-6 col-sm-6"
                        key={`author-loading-${index}`}
                      >
                        <div className="nft__item">
                          <div className="author-loading-card-avatar profile-skeleton" />

                          <div className="author-loading-card-image profile-skeleton" />

                          <div className="nft__item_info">
                            <div className="profile-skeleton author-loading-card-title" />
                            <div className="profile-skeleton author-loading-card-price" />
                            <div className="profile-skeleton author-loading-card-likes" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (error || !author) {
    return (
      <div className="container">{error || "Author profile not found."}</div>
    );
  }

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

                          <span className="profile_username">
                            @{author.tag}
                          </span>

                          <span id="wallet" className="profile_wallet">
                            {author.address}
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
                      <div className="profile_follower">
                        {followerCount} followers
                      </div>

                      <button
                        type="button"
                        className="btn-main"
                        onClick={handleFollow}
                      >
                        {isFollowing ? "Unfollow" : "Follow"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems
                    items={author.nftCollection || []}
                    author={author}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
