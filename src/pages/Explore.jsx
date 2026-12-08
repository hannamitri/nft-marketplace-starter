import React, { useEffect, useState } from "react";
import SubHeader from "../images/subheader.jpg";
import AuthorImage from "../images/author_thumbnail.jpg";
import nftImage from "../images/nftImage.jpg";
import ExploreItems from "../components/explore/ExploreItems";
import { ExploreSkeleton } from "../components/UI/PageSkeletons";
import useMinimumLoadingDuration from "../hooks/useMinimumLoadingDuration";

const Explore = () => {
  const [areAssetsLoaded, setAreAssetsLoaded] = useState(false);
  const isLoading = useMinimumLoadingDuration(areAssetsLoaded);

  useEffect(() => {
    window.scrollTo(0, 0);

    const sources = [SubHeader, AuthorImage, nftImage];
    let remaining = sources.length;
    const images = sources.map((source) => {
      const image = new Image();
      let isSettled = false;
      const settle = () => {
        if (isSettled) {
          return;
        }

        isSettled = true;
        remaining -= 1;
        if (remaining === 0) {
          setAreAssetsLoaded(true);
        }
      };

      image.onload = settle;
      image.onerror = settle;
      image.src = source;
      if (image.complete) {
        settle();
      }

      return image;
    });

    return () => {
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <div className="page-loading-frame">
          <div
            className={
              isLoading ? "page-loading-frame__content is-loading" : "page-loading-frame__content"
            }
            aria-hidden={isLoading}
          >
            <section
              id="subheader"
              className="text-light"
              style={{ background: `url("${SubHeader}") top` }}
            >
              <div className="center-y relative text-center">
                <div className="container">
                  <div className="row">
                    <div className="col-md-12 text-center">
                      <h1>Explore</h1>
                    </div>
                    <div className="clearfix"></div>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="section">
              <div className="container">
                <div className="row">
                  <ExploreItems />
                </div>
              </div>
            </section>
          </div>
          {isLoading && <ExploreSkeleton />}
        </div>
      </div>
    </div>
  );
};

export default Explore;
