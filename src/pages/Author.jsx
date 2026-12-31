import React, { useEffect, useState } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { useParams } from "react-router-dom";
import axios from "axios";
import AOS from "aos";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {
  const { id } = useParams();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState(false);
  const [followers, setFollowers] = useState(0);

  useEffect(() => {
    async function fetchAuthor() {
        setLoading(true);
        setAuthor(null);
        setFollowing(false);

      try {
        const { data } = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/authors",
          { params: { author: id } }
        );
        setAuthor(data);
        setFollowers(data.followers);
      } catch (error) {
        console.error("Error fetching author:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAuthor();
  }, [id]);
  useEffect(() => {
    if (loading) return;

    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        AOS.refreshHard();
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [loading, author]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          data-aos="fade-up"
          data-aos-offset="0"
          data-aos-duration="1500"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) center top / cover no-repeat` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="d_profile de-flex" data-aos={loading ? undefined : "fade-up"} data-aos-offset="0" data-aos-duration="1500">
                  <div className="de-flex-col">
                    <div className="profile_avatar">
                      {loading ? (
                     <Skeleton width="150px" height="150px" borderRadius="50%" />
                     ) : (
  <img src={author?.authorImage} alt={author?.authorName} />
                    )}

                      <i className="fa fa-check"></i>
                      <div className="profile_name">
                        <h4>
                          {loading ? (
                        <Skeleton width="150px" height="24px" />
                      ) : (
                        author?.authorName
                      )}
                      <span className="profile_username">
                        {loading ? (
                          <Skeleton width="100px" height="18px" />
                        ) : (
                          author && `@${author.tag}`
                        )}
                      </span>
                          <span id="wallet" className="profile_wallet">
                        {loading ? (
                          <Skeleton width="180px" height="18px" />
                        ) : (
                          author?.address
                        )}
                      </span>
                      <button
                        id="btn_copy"
                        title="Copy Text"
                        disabled={loading || !author}
                        onClick={() => navigator.clipboard.writeText(author.address)}
                      >
                        Copy
                      </button>
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="profile_follow de-flex">
                    <div className="de-flex-col">
                      <div className="profile_follower">
                      {loading ? (
                        <Skeleton width="100px" height="20px" />
                      ) : (
                        author && `${followers} followers`
                      )}
                    </div>
                    <button
                      className="btn-main"
                      disabled={loading || !author}
                      onClick={() => {
                        setFollowers((prev) => following ? prev - 1 : prev + 1);
                        setFollowing(!following);
                      }}
                    >
                      {following ? "Unfollow" : "Follow"}
                    </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems author={author} loading={loading} />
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
