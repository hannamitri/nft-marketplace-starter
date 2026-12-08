import React, { useCallback, useEffect, useState } from "react";
import BrowseByCategory from "../components/home/BrowseByCategory";
import HotCollections from "../components/home/HotCollections";
import Landing from "../components/home/Landing";
import LandingIntro from "../components/home/LandingIntro";
import NewItems from "../components/home/NewItems";
import TopSellers from "../components/home/TopSellers";
import { HomeSkeleton } from "../components/UI/PageSkeletons";
import useMinimumLoadingDuration from "../hooks/useMinimumLoadingDuration";

const Home = () => {
  const [areCollectionsLoaded, setAreCollectionsLoaded] = useState(false);
  const isLoading = useMinimumLoadingDuration(areCollectionsLoaded);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCollectionsLoaded = useCallback(() => {
    setAreCollectionsLoaded(true);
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
            <Landing />
            <LandingIntro />
            <HotCollections onLoaded={handleCollectionsLoaded} />
            <NewItems />
            <TopSellers />
            <BrowseByCategory />
          </div>
          {isLoading && <HomeSkeleton />}
        </div>
      </div>
    </div>
  );
};

export default Home;
