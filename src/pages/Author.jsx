import React, { useEffect, useLayoutEffect, useState } from "react";
import axios from "axios";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import AuthorSkeleton from "../components/author/AuthorSkeleton";
import { useParams } from "react-router-dom";

const Author = () => {
  const { authorId } = useParams();
  const [result, setResult] = useState(null);
  const [following, setFollowing] = useState({});
  const [copyStatus, setCopyStatus] = useState(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [authorId]);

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
  const loading = !result || result.authorId !== authorId;
  if (!loading && result.error) {
    return <main className="container"><p role="alert">Unable to load author. Please try again later.</p></main>;
  }

  const author = loading ? null : result.author;
  const isFollowing = Boolean(following[authorId]);

  async function copyAddress() {
    try {
      if (!author.address || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(author.address);
      setCopyStatus(null);
    } catch (error) {
      setCopyStatus({ authorId, message: "Unable to copy address. Please copy it manually." });
    }
  }

  return (
    <div id="wrapper" className="author-page">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{
            backgroundImage: `url(${AuthorBanner})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              {loading ? <AuthorSkeleton /> : (
                <>
                  <div className="col-md-12">
                    <div className="d_profile de-flex author-profile">
                      <div className="de-flex-col">
                        <div className="profile_avatar">
                          <img src={author.authorImage} alt="" />

                          <i className="fa fa-check"></i>
                          <div className="profile_name">
                            <h4>
                              {author.authorName}
                              <span className="profile_username">@{author.tag}</span>
                              <span className="author-wallet">
                                <span id="wallet" className="profile_wallet">
                                  {author.address}
                                </span>
                                <button id="btn_copy" type="button" onClick={copyAddress} title="Copy address">
                                  Copy
                                </button>
                                <span role="status">{copyStatus?.authorId === authorId ? copyStatus.message : ""}</span>
                              </span>
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="profile_follow de-flex">
                        <div className="de-flex-col">
                          <div className="profile_follower">
                            {isFollowing ? Number(author.followers) + 1 : author.followers} followers
                          </div>
                          <button
                            type="button"
                            className="btn-main"
                            aria-pressed={isFollowing}
                            onClick={() => setFollowing((current) => ({
                              ...current,
                              [authorId]: !current[authorId],
                            }))}
                          >
                            {isFollowing ? "Unfollow" : "Follow"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="de_tab tab_simple">
                      <AuthorItems items={author.nftCollection} authorImage={author.authorImage} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
