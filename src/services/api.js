import axios from "axios";

const API_URL = "https://us-central1-nft-cloud-functions.cloudfunctions.net";

export const getHotCollections = () => {
  return axios.get(`${API_URL}/hotCollections`);
};

export const getNewItems = () => axios.get(`${API_URL}/newItems`);

export const getTopSellers = () => axios.get(`${API_URL}/topSellers`);

export const getAuthorById = (authorId) =>
  axios.get(`${API_URL}/authors?author=${authorId}`);

export const getExploreItems = (filter = "") => {
  return axios.get(`${API_URL}/explore`, {
    params: filter ? { filter } : {},
  });
};

export const getItemDetails = (nftId) => {
  return axios.get(`${API_URL}/itemDetails`, {
    params: { nftId },
  });
};