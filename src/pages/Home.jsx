import React, { useEffect, useState } from "react";
import BrowseByCategory from "../components/home/BrowseByCategory";
import HotCollections from "../components/home/HotCollections";
import Landing from "../components/home/Landing";
import LandingIntro from "../components/home/LandingIntro";
import NewItems from "../components/home/NewItems";
import TopSellers from "../components/home/TopSellers";
import axios from "axios";

const Home = () => {
  const [hCLoading, setHCLoading] = useState(true);
  const [nILoading, setNILoading] = useState(true);
  const [tSLoading, setTSLoading] = useState(true)
  
  const [hCData, setHCData] = useState([]);
  const [nIData, setNIData] = useState([]);
  const [tSData, setTSData] = useState([])

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const hotCollectionsFetch = async () => {
      try {
        const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections");
        setHCData(response.data);
        setHCLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setHCLoading(false);
      }
    };

    hotCollectionsFetch();
    const newItemsFetch = async () => {
      try {
        const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems")
        setNIData(response.data);
        setNILoading(false);
      }
      catch (error) {
        console.error("Error fetching data:", error);
        setNILoading(false);
      }
    }
    newItemsFetch();

    const topSellersFetch = async () => {
      try {
        const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers");
        setTSData(response.data);
        setTSLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setTSLoading(false);
      }
    }
    topSellersFetch()
  },[]);

  console.log(tSData)
  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <Landing />
        <LandingIntro />
        <HotCollections data={hCData} loading={hCLoading} />
        <NewItems data={nIData} loading = {nILoading}/>
        <TopSellers data={tSData} loading = {tSLoading}/>
        <BrowseByCategory />
      </div>
    </div>
  );
};

export default Home;
