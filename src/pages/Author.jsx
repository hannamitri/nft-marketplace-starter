import React, { useEffect, useState } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { Link } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import { useParams } from "react-router-dom";
import axios from "axios";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {

  const { id } = useParams();

const [author, setAuthor] = useState(null);
const [loading, setLoading] = useState(true);
const [following, setFollowing] = useState(false);

useEffect(() => {
  setLoading(true);
  setFollowing(false);

  axios
    .get(
      "https://us-central1-nft-cloud-functions.cloudfunctions.net/authors",
      {
        params: { author: id },
      }
    )
    .then((res) => {
      setAuthor(res.data);
    })
    .catch((error) => {
      console.error("Error fetching author:", error);
      setAuthor(null);
    })
    .finally(() => {
      setLoading(false);
    });
}, [id]);

if (!loading && !author) {
  return <div>Author not found.</div>;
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
  {loading ? (
    <>
      <div className="de-flex-col">
        <div className="profile_avatar">

          <Skeleton
            width="150px"
            height="150px"
            borderRadius="50%"
          />

          <div className="profile_name">
            <h4>
              <Skeleton width="180px" height="24px" />

              <span className="profile_username">
                <Skeleton width="120px" height="16px" />
              </span>

              <span className="profile_wallet">
                <Skeleton width="200px" height="16px" />
              </span>

              <Skeleton
                width="50px"
                height="25px"
                borderRadius="5px"
              />
            </h4>
          </div>
        </div>
      </div>

      <div className="profile_follow de-flex">
        <div className="de-flex-col">
          <Skeleton width="100px" height="20px" />

          <Skeleton
            width="100px"
            height="38px"
            borderRadius="6px"
          />
        </div>
      </div>
    </>
  ) : (
    <>
      <div className="de-flex-col">
        <div className="profile_avatar">
          <img
            src={author.authorImage}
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
                onClick={() =>
                  navigator.clipboard.writeText(author.address)
                }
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
            {Number(author.followers) + (following ? 1 : 0)} followers
          </div>

          <button
            type="button"
            className="btn-main"
            onClick={() => setFollowing((prev) => !prev)}
          >
            {following ? "Unfollow" : "Follow"}
          </button>
        </div>
      </div>
    </>
  )}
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
