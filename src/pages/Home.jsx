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
  const [tSLoading, setTSLoading] = useState(true);

  const [hCData, setHCData] = useState([]);
  const [nIData, setNIData] = useState([]);
  const [tSData, setTSData] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const controller = new AbortController()
    const apiBase = "https://us-central1-nft-cloud-functions.cloudfunctions.net"

    const fetchSection = async (endpoint, setData,setLoading) => {
      try {
        const response = await axios.get(`${apiBase}/${endpoint}`, {
          signal: controller.signal,
        })
        
        if (!controller.signal.aborted) {
          setData(response.data)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }
     
    fetchSection("hotCollctions", setHCData, setHCLoading)
    fetchSection("hotCollctions", setNIData, setNILoading)
    fetchSection("hotCollctions", setTSData, setTSLoading)
    
    return () => controller.abort()
  },[]);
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
