import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import BrowseByCategory from "../components/home/BrowseByCategory";
import HotCollections from "../components/home/HotCollections";
import Landing from "../components/home/Landing";
import LandingIntro from "../components/home/LandingIntro";
import NewItems from "../components/home/NewItems";
import TopSellers from "../components/home/TopSellers";

let animationsInitialized = false;

const Home = () => {
  useEffect(() => {
    if (animationsInitialized) {
      AOS.refreshHard();
    } else {
      AOS.init({ duration: 1000, easing: "ease", offset: 0, once: false, mirror: true });
      animationsInitialized = true;
    }
  }, []);

  return (
    <div id="wrapper" className="home-page">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
          <Landing />
          <LandingIntro />
          <HotCollections />
          <NewItems />
          <TopSellers />
          <BrowseByCategory />
      </div>
    </div>
  );
};

export default Home;
