import React, { useEffect } from "react";
import AOS from "aos";
import BrowseByCategory from "../components/home/BrowseByCategory";
import HotCollections from "../components/home/HotCollections";
import Landing from "../components/home/Landing";
import LandingIntro from "../components/home/LandingIntro";
import NewItems from "../components/home/NewItems";
import TopSellers from "../components/home/TopSellers";

const Home = () => {
    useEffect(() => {
    window.scrollTo(0, 0);

    const content = document.getElementById("content");

    const observer = new ResizeObserver(() => {
      AOS.refresh();
    });

    if (content) {
      observer.observe(content);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div id="wrapper">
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
