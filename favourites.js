const FAVOURITES_KEY = "omdb_favourites";

export const addToFavourites = (text) => {
  let current_favourites = JSON.parse(
    localStorage.getItem(FAVOURITES_KEY) ?? "[]",
  );
  if (!current_favourites.includes(text)) {
    current_favourites.push(text);
  }
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(current_favourites));
};

export const getFavourites = () => {
  return JSON.parse(localStorage.getItem(FAVOURITES_KEY) ?? "[]");
};

export const removeFromFavourites = (text) => {
  let current_favourites = JSON.parse(
    localStorage.getItem(FAVOURITES_KEY) ?? "[]",
  );
  current_favourites = current_favourites.filter((item) => item !== text);
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(current_favourites));
};
