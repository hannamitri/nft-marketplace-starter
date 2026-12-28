import React, { useEffect, useState } from "react";
import axios from "axios";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { Link, useParams } from "react-router-dom";

const Author = () => {
  const { authorId } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!authorId) return;

    let active = true;
    setResult(null);

    async function fetchAuthor() {
      try {
        const { data } = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/authors",
          { params: { author: authorId } }
        );
        if (!data || !data.authorName || !Array.isArray(data.nftCollection)) {
          throw new Error("Invalid author response");
        }
        if (active) setResult({ authorId, author: data });
      } catch (error) {
        if (active) setResult({ authorId, error: true });
      }
    }

    fetchAuthor();
    return () => { active = false; };
  }, [authorId]);

  if (!authorId) {
    return <main className="container"><p role="alert">Select an author to view their profile.</p></main>;
  }
  if (!result || result.authorId !== authorId) {
    return <main className="container"><p role="status">Loading author...</p></main>;
  }
  if (result.error) {
    return <main className="container"><p role="alert">Unable to load author. Please try again later.</p></main>;
  }

  const { author } = result;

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
                      <img src={author.authorImage} alt="" />

                      <i className="fa fa-check"></i>
                      <div className="profile_name">
                        <h4>
                          {author.authorName}
                          <span className="profile_username">@{author.tag}</span>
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
                      <div className="profile_follower">{author.followers} followers</div>
                      <Link to="#" className="btn-main">
                        Follow
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems items={author.nftCollection} authorImage={author.authorImage} />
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
