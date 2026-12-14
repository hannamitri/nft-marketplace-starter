import React, {useEffect, useState}from "react";
import { useParams } from "react-router-dom";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { Link } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import axios from "axios";

const Author = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true)
  const [followers, setFollowers] = useState([])
  const [following, setFollowing] = useState(false)
   const { id: authorId } = useParams()
  const url =
    `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${authorId}`
    

  useEffect(() => {
    window.scrollTo(0, 0);
  const controller = new AbortController();
  const { signal } = controller;
const fetch = async () => {
  try {
    const response = await axios.get(url, { signal });
    if (!signal.aborted) {
      setData(response.data);
      setFollowers(response.data.followers);
    }
  } catch (error) {
    if (!signal.aborted) console.error("Error fetching Author items:", error);
  }
};

fetch()

  }, [])
  function follow() {
    if (!following) {
    setFollowers(followers + 1)
    setFollowing(true)
    }
    if (following) {
    setFollowers(followers - 1)
    setFollowing(false)
    }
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
                      <img src={data.authorImage} alt="" />

                      <i className="fa fa-check"></i>
                      <div className="profile_name">
                        <h4>
                          {data.authorName}
                          <span className="profile_username">@{data.tag}</span>
                          <span id="wallet" className="profile_wallet">
                            {data.address}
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
                      <div className="profile_follower" >{followers} followers</div>
                      <Link to="#" className="btn-main" onClick={follow} 
  disabled={loading || following}>{following ? "Following" : "Follow"}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems nfts={data?.nftCollection ?? []} authorImage={data.authorImage} id={data.id} loading={loading}/>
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
