import {
  getFavourites,
  addToFavourites,
  removeFromFavourites,
} from "./favourites.js";

export const el = {
  q: document.getElementById("q"),
  status: document.getElementById("status"),
  list: document.getElementById("results"),
  retry: document.getElementById("retry"),
  favourites: document.getElementById("favourites"),
};

let dotsTimerId = null;

function startLoadingDots() {
  stopLoadingDots();
  let dots = 0;
  dotsTimerId = setInterval(() => {
    dots = (dots + 1) % 4;
    el.status.textContent = "Loading" + ".".repeat(dots);
  }, 300);
}

function stopLoadingDots() {
  if (dotsTimerId) {
    clearInterval(dotsTimerId);
    dotsTimerId = null;
  }
}

function makeLi(item) {
  const li = document.createElement("li");
  const completeName = `${item.Title} (${item.Year})`;
  li.textContent = completeName + " ";

  const button = document.createElement("button");

  const currentFav = getFavourites();
  const isPresent = currentFav.includes(completeName);
  button.textContent = isPresent ? "Remove" : "Add";

  button.addEventListener("click", (e) => {
    const currentFav = getFavourites();
    const isPresent = currentFav && currentFav.includes(completeName);

    if (!isPresent) {
      addToFavourites(completeName);
      updateFavourites();
      button.textContent = "Remove";
    } else {
      removeFromFavourites(completeName);
      updateFavourites();
      button.textContent = "Add";
    }
  });

  li.appendChild(button);
  return li;
}

export function render(state) {
  if (state.phase === "loading") {
    startLoadingDots();
  } else {
    stopLoadingDots();
    el.status.textContent = state.message;
  }

  if (state.phase === "success") {
    el.list.replaceChildren(...state.items.map(makeLi));
  } else {
    el.list.replaceChildren();
  }

  el.retry.hidden = state.phase !== "error";
}

function updateFavourites() {
  const favourites = getFavourites();
  const displayList = favourites.map((favourite) => {
    let listItem = document.createElement("li");
    listItem.innerText = favourite;
    return listItem;
  });
  el.favourites.replaceChildren(...displayList);
}

updateFavourites(getFavourites() || []);
