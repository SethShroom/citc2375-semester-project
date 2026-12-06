const projectTitle = "SILLY GAMES I HAVE";
const amountOfSampleItems = 3;
const maxRating = 10;
const gameHasBeenBeaten = true;
var scores = [8,9,8];
var sumscores = 0;
scores.forEach((Number) => {
   sumscores = sumscores + Number;
});

sumscores 
const averageScore =  sumscores / amountOfSampleItems;

console.log(averageScore)

const introSentace = "My project is titled " + projectTitle;

console.log(introSentace);

if(gameHasBeenBeaten) {
    console.log("I have completed this game");
} else {
    console.log("I have not completed this game");
}

console.log("The average rating is: " + getAverageRating());
console.log("Id 1 is " + getItemById(1).title);

const itemList = document.querySelector("#item-list");
const ratingFilter = document.querySelector("#rating-filter");

const lastRating = "lastSelectedRating";
ratingFilter.value = localStorage.getItem(RATING_FILTER_KEY) || "all";

const favorites = "favoriteItemIds";

function loadFavoriteIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(favorites) || "[]");
    return new Set(saved);
  } catch {
    return new Set();
  }
}

const favoriteIds = loadFavoriteIds();

function saveFavoriteIds() {
  localStorage.setItem(favorites, JSON.stringify([...favoriteIds]));
}

function renderItems(itemsToRender) {
  itemList.replaceChildren();

  if (itemsToRender.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Nothing has this rating.";
    itemList.append(message);
    return;
  }

  itemsToRender.forEach(item => {
    const card = document.createElement("article");
    card.className = "item-card";

    const title = document.createElement("h2");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = `Description: ${item.description}`;

    const category = document.createElement("p");
    category.textContent = `Category: ${item.category}`;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ${item.rating}/${maxRating}`;

    const link = document.createElement("a");
    link.href = item.link;
    link.textContent = `Steam Page`;
    link.target = "_blank";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `Game Art`;
    image.className = "img";

    const favoriteButton = document.createElement("button");
    favoriteButton.type = "button";
    favoriteButton.setAttribute(
      "aria-pressed",
      String(favoriteIds.has(item.id))
    );
    favoriteButton.textContent = favoriteIds.has(item.id)
      ? "★ Favorited"
      : "☆ Favorite";

    favoriteButton.addEventListener("click", () => {
      if (favoriteIds.has(item.id)) {
        favoriteIds.delete(item.id);
      } else {
        favoriteIds.add(item.id);
      }

      saveFavoriteIds();
      renderItems(getVisibleItems());
    });

    card.append(title, description, category, rating, link, image, favoriteButton);
    itemList.append(card);
  });
}

function getVisibleItems() {
  const selectedRating = ratingFilter.value;

  return selectedRating === "all"
    ? items
    : getItemsByRating(selectedRating);
}

ratingFilter.addEventListener("change", () => {
  ratingFilter.addEventListener("change", () => {
  localStorage.setItem(lastRating, ratingFilter.value);
  renderItems(getVisibleItems());
});
});

renderItems(getVisibleItems());
