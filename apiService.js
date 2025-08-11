import { getJSON } from "./utils/getJson.js";

const API_BASE_URL = "https://www.omdbapi.com";

export async function searchVideos(query) {
  const url = `${API_BASE_URL}/?apikey=38a074fe&s=${encodeURIComponent(
    query,
  )}&limit=10`;
  const data = await getJSON(url);
  console.log(data);
  return data["Search"] ?? data["Response"];
}
// https://www.omdbapi.com/?apikey=38a074fe&s=avat

let cache = null;
export async function getDefaultVideos() {
  if (cache) return cache;
  const url = `${API_BASE_URL}/?apikey=38a074fe&s=default&limit=10`;
  const data = await getJSON(url);
  cache = data["Search"];
  return data["Search"];
}
