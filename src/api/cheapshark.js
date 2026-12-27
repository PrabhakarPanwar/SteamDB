import axios from "axios";

const HOST = "https://www.cheapshark.com/api/1.0";
export const PAGE_SIZE = 20;

export async function fetchDeals({ title, pageNumber }) {
  const { data } = await axios.get(`${HOST}/deals`, {
    params: { title, pageNumber, pageSize: PAGE_SIZE },
  });
  return data;
}

export async function fetchDeal(id) {
  const { data } = await axios.get(`${HOST}/deals`, { params: { id } });
  return data;
}

export async function fetchStores() {
  const { data } = await axios.get(`${HOST}/stores`);
  return Object.fromEntries(data.map((s) => [s.storeID, s]));
}
export async function fetchGame({ gameName }) {
  const { data } = await axios.get(`${HOST}/games?title=${gameName}`);
  return data;
}
